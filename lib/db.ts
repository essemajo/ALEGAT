import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import path from 'node:path';

const SCHEMA = `
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  role TEXT NOT NULL CHECK (role IN ('client','lawyer')),
  alias TEXT NOT NULL,              -- «Cliente 4821» o el nombre profesional de la abogada
  state TEXT,                       -- estado de la República del cliente
  contact_index TEXT UNIQUE,        -- huella del correo (no el correo)
  email TEXT UNIQUE,                -- solo abogada
  password_hash TEXT,               -- solo abogada
  totp_secret_enc TEXT,             -- solo abogada, cifrado
  pin_hash TEXT,
  pin_attempts INTEGER NOT NULL DEFAULT 0,
  pin_locked_until INTEGER NOT NULL DEFAULT 0,
  marketing INTEGER NOT NULL DEFAULT 0,
  consent_at INTEGER,
  created_at INTEGER NOT NULL
);

-- Identidad separada del caso: la abogada nunca lee esta tabla en consultas anónimas.
CREATE TABLE IF NOT EXISTS identities (
  user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  contact_enc TEXT NOT NULL,        -- correo cifrado
  name_enc TEXT,
  name_index TEXT
);

CREATE TABLE IF NOT EXISTS otps (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  contact_index TEXT NOT NULL,
  code_hash TEXT NOT NULL,
  expires_at INTEGER NOT NULL,
  attempts INTEGER NOT NULL DEFAULT 0,
  consumed INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS otps_contact ON otps(contact_index, created_at);

CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at INTEGER NOT NULL,
  last_seen INTEGER NOT NULL,
  expires_at INTEGER NOT NULL,
  locked INTEGER NOT NULL DEFAULT 0,
  mfa_ok INTEGER NOT NULL DEFAULT 0,
  device TEXT
);

CREATE TABLE IF NOT EXISTS appointments (
  id TEXT PRIMARY KEY,
  client_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  mode TEXT NOT NULL,
  slot TEXT NOT NULL,               -- 'AAAA-MM-DD HH:MM' en la zona de la agenda (AGENDA_ZONA)
  duration INTEGER NOT NULL,
  price_cents INTEGER NOT NULL,
  anonymous INTEGER NOT NULL DEFAULT 1,
  status TEXT NOT NULL,             -- pendiente_pago, confirmada, revision_conflicto, terminada, cancelada
  topic_enc TEXT,
  other_party_enc TEXT,
  other_party_index TEXT,
  created_at INTEGER NOT NULL
);
CREATE UNIQUE INDEX IF NOT EXISTS appointments_slot ON appointments(slot)
  WHERE status IN ('pendiente_pago','confirmada','revision_conflicto');

CREATE TABLE IF NOT EXISTS payments (
  id TEXT PRIMARY KEY,
  appointment_id TEXT NOT NULL REFERENCES appointments(id) ON DELETE CASCADE,
  provider TEXT NOT NULL,
  provider_ref TEXT,
  amount_cents INTEGER NOT NULL,
  method TEXT NOT NULL,
  status TEXT NOT NULL,             -- iniciando, pendiente, pagado, fallido, cancelado, reembolsado, reembolso_pendiente
  created_at INTEGER NOT NULL,
  notified_at INTEGER               -- transferencia: cuándo avisó el cliente que ya pagó
);

CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  client_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  sender TEXT NOT NULL CHECK (sender IN ('client','lawyer')),
  body_enc TEXT NOT NULL,
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS documents (
  id TEXT PRIMARY KEY,
  client_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  person TEXT NOT NULL,
  type TEXT NOT NULL,
  title_enc TEXT NOT NULL,
  pages INTEGER NOT NULL,
  size INTEGER NOT NULL,
  uploaded_by TEXT NOT NULL CHECK (uploaded_by IN ('client','lawyer')),
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS summaries (
  appointment_id TEXT PRIMARY KEY REFERENCES appointments(id) ON DELETE CASCADE,
  body_enc TEXT NOT NULL,
  updated_at INTEGER NOT NULL
);

-- Calificación que deja el cliente tras recibir su resumen. Solo números reales, nunca inventados.
CREATE TABLE IF NOT EXISTS ratings (
  appointment_id TEXT PRIMARY KEY REFERENCES appointments(id) ON DELETE CASCADE,
  stars INTEGER NOT NULL CHECK (stars BETWEEN 1 AND 5),
  comment_enc TEXT,
  created_at INTEGER NOT NULL
);

-- Registro de accesos al expediente: no se borra al editar, solo con la cuenta.
CREATE TABLE IF NOT EXISTS access_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  actor_id TEXT NOT NULL,
  actor_role TEXT NOT NULL,
  client_id TEXT NOT NULL,
  document_id TEXT,
  action TEXT NOT NULL,
  at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS access_client ON access_log(client_id, at);

-- Personas que la abogada ya representa o contra quienes litiga (solo huellas).
CREATE TABLE IF NOT EXISTS conflict_parties (
  name_index TEXT PRIMARY KEY,
  added_at INTEGER NOT NULL
);

-- Huella o cara (llaves de acceso / passkeys). Solo se guarda la llave pública; la huella nunca sale del celular.
CREATE TABLE IF NOT EXISTS passkeys (
  id TEXT PRIMARY KEY,              -- identificador de la llave (base64url)
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  public_key TEXT NOT NULL,         -- base64url
  counter INTEGER NOT NULL DEFAULT 0,
  transports TEXT,
  device TEXT,
  created_at INTEGER NOT NULL,
  last_used INTEGER
);
CREATE INDEX IF NOT EXISTS passkeys_user ON passkeys(user_id);

-- Bandeja de mensajes en modo de prueba (correos simulados).
CREATE TABLE IF NOT EXISTS test_outbox (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  channel TEXT NOT NULL,
  to_hint TEXT NOT NULL,
  body TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
`;

const g = globalThis as unknown as { __amparaDb?: DatabaseSync };

export function dataDir(): string {
  return path.resolve(process.env.DATA_DIR || './data');
}

export function db(): DatabaseSync {
  if (g.__amparaDb) return g.__amparaDb;
  const dir = dataDir();
  mkdirSync(path.join(dir, 'docs'), { recursive: true });
  const conn = new DatabaseSync(process.env.DB_FILE || path.join(dir, 'ampara.db'));
  conn.exec(SCHEMA);
  // Bases creadas antes de que existiera la columna.
  const cols = conn.prepare('PRAGMA table_info(payments)').all() as { name: string }[];
  if (!cols.some((c) => c.name === 'notified_at')) conn.exec('ALTER TABLE payments ADD COLUMN notified_at INTEGER');
  const ucols = (conn.prepare('PRAGMA table_info(users)').all() as { name: string }[]).map((c) => c.name);
  if (!ucols.includes('consent_version')) conn.exec('ALTER TABLE users ADD COLUMN consent_version TEXT');
  if (!ucols.includes('sensitive_consent_at')) conn.exec('ALTER TABLE users ADD COLUMN sensitive_consent_at INTEGER');
  // De dónde llegó (p. ej. «instagram»). Solo una etiqueta propia, sin rastreo de terceros.
  if (!ucols.includes('source')) conn.exec('ALTER TABLE users ADD COLUMN source TEXT');
  const acols = (conn.prepare('PRAGMA table_info(appointments)').all() as { name: string }[]).map((c) => c.name);
  // Número de WhatsApp (cifrado) cuando la consulta es por WhatsApp; y si viene con alguien de confianza.
  if (!acols.includes('phone_enc')) conn.exec('ALTER TABLE appointments ADD COLUMN phone_enc TEXT');
  if (!acols.includes('companion')) conn.exec('ALTER TABLE appointments ADD COLUMN companion INTEGER NOT NULL DEFAULT 0');
  g.__amparaDb = conn;
  return conn;
}

export function tx<T>(fn: () => T): T {
  const d = db();
  d.exec('BEGIN IMMEDIATE');
  try {
    const r = fn();
    d.exec('COMMIT');
    return r;
  } catch (e) {
    d.exec('ROLLBACK');
    throw e;
  }
}

type Row = Record<string, unknown>;
export function one<T = Row>(sql: string, ...params: unknown[]): T | undefined {
  return db().prepare(sql).get(...(params as never[])) as T | undefined;
}
export function all<T = Row>(sql: string, ...params: unknown[]): T[] {
  return db().prepare(sql).all(...(params as never[])) as T[];
}
export function run(sql: string, ...params: unknown[]) {
  return db().prepare(sql).run(...(params as never[]));
}
