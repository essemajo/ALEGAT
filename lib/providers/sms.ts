import { run } from '../db.ts';

// Proveedor de SMS. En modo de prueba no se envía nada: el código queda en una bandeja
// que solo se muestra mientras SMS_PROVIDER=prueba.
export interface SmsProvider {
  name: string;
  send(phoneE164: string, body: string): Promise<void>;
}

const testProvider: SmsProvider = {
  name: 'prueba',
  async send(phone, body) {
    run('INSERT INTO test_outbox (channel, to_hint, body, created_at) VALUES (?,?,?,?)', 'sms', '••' + phone.slice(-4), body, Date.now());
  },
};

export function sms(): SmsProvider {
  const p = process.env.SMS_PROVIDER || 'prueba';
  if (p === 'prueba') return testProvider;
  throw new Error(`Proveedor de SMS «${p}» no configurado todavía.`);
}
export function isTestMode(): boolean {
  return (process.env.SMS_PROVIDER || 'prueba') === 'prueba';
}
