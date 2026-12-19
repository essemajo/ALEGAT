// De dónde llega la gente (Instagram, la bio, el mensaje «199»…), para saber qué publicaciones traen consultas.
// Solo una etiqueta propia en una cookie de la app: sin píxeles ni rastreo de terceros.
import { all } from './db.ts';

export const REF_COOKIE = 'ampara_ref';
export const REF_MAX_AGE = 30 * 24 * 3600; // segundos

// Etiquetas cortas y seguras: minúsculas, números y guiones.
export function cleanRef(v: string | null | undefined): string | null {
  const s = (v ?? '').trim().toLowerCase();
  return /^[a-z0-9][a-z0-9-]{0,23}$/.test(s) ? s : null;
}

// Nombres para el panel.
const NOMBRE: Record<string, string> = { instagram: 'Instagram (link de la bio)', 'instagram-199': 'Instagram (mensaje «199»)', directo: 'Directo o no sabemos' };
export const refLabel = (r: string) => NOMBRE[r] ?? r;

export interface SourceRow { source: string; label: string; registros: number; pagadas: number }

// Registros y consultas pagadas por origen en los últimos `days` días.
export function sourceStats(days = 30, now = Date.now()): SourceRow[] {
  const since = now - days * 86400_000;
  const rows = all<{ source: string; registros: number; pagadas: number }>(
    `SELECT COALESCE(u.source, 'directo') source, COUNT(*) registros,
            SUM(CASE WHEN EXISTS (SELECT 1 FROM appointments a WHERE a.client_id = u.id AND a.status IN ('confirmada','revision_conflicto','terminada')) THEN 1 ELSE 0 END) pagadas
       FROM users u WHERE u.role = 'client' AND u.created_at > ? GROUP BY COALESCE(u.source, 'directo') ORDER BY registros DESC`, since);
  return rows.map((r) => ({ ...r, label: refLabel(r.source), pagadas: Number(r.pagadas) || 0 }));
}
