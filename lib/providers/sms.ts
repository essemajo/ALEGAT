import { run } from '../db.ts';
import { callJson, formEncode, need } from './http.ts';

export interface SmsProvider {
  name: string;
  send(phoneE164: string, body: string): Promise<void>;
}

// En modo de prueba no se envía nada: el código queda en una bandeja que solo se muestra en pantalla.
const testProvider: SmsProvider = {
  name: 'prueba',
  async send(phone, body) {
    run('INSERT INTO test_outbox (channel, to_hint, body, created_at) VALUES (?,?,?,?)', 'sms', '••' + phone.slice(-4), body, Date.now());
  },
};

// Twilio. Usa un «Messaging Service» (recomendado para México) o un número remitente.
const twilio: SmsProvider = {
  name: 'twilio',
  async send(phone, body) {
    const sid = need('TWILIO_ACCOUNT_SID');
    const auth = Buffer.from(`${sid}:${need('TWILIO_AUTH_TOKEN')}`).toString('base64');
    const from = process.env.TWILIO_MESSAGING_SERVICE_SID ? { MessagingServiceSid: process.env.TWILIO_MESSAGING_SERVICE_SID } : { From: need('TWILIO_FROM') };
    await callJson(`https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`, {
      method: 'POST',
      headers: { Authorization: `Basic ${auth}`, 'Content-Type': 'application/x-www-form-urlencoded' },
      body: formEncode({ To: phone, Body: body, ...from }).toString(),
    }, 'Twilio');
  },
};

export function sms(): SmsProvider {
  const p = process.env.SMS_PROVIDER || 'prueba';
  if (p === 'prueba') return testProvider;
  if (p === 'twilio') return twilio;
  throw new Error(`Proveedor de SMS «${p}» no existe. Usa "prueba" o "twilio".`);
}

// Muestra el aviso «modo de prueba» si cualquier proveedor sigue simulado.
export function isTestMode(): boolean {
  return ['SMS_PROVIDER', 'PAYMENTS_PROVIDER', 'VIDEO_PROVIDER'].some((k) => (process.env[k] || 'prueba') === 'prueba');
}
export function smsIsTest(): boolean {
  return (process.env.SMS_PROVIDER || 'prueba') === 'prueba';
}
