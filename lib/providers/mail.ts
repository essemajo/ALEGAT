import { run } from '../db.ts';
import { callJson, need } from './http.ts';

// Envío del código de acceso por correo.
export interface Mail { to: string; subject: string; text: string; html: string }
export interface MailProvider { name: string; send(m: Mail): Promise<void> }

export function maskEmail(email: string): string {
  const [user, domain] = email.split('@');
  return `${user.slice(0, 1)}•••@${domain}`;
}

// Prueba: no se envía nada; el correo queda en una bandeja que solo se muestra en pantalla.
const testProvider: MailProvider = {
  name: 'prueba',
  async send(m) {
    run('INSERT INTO test_outbox (channel, to_hint, body, created_at) VALUES (?,?,?,?)', 'correo', maskEmail(m.to), m.text, Date.now());
  },
};

function from() {
  // Ej.: "Alegato <codigos@alegato.mx>". El dominio debe estar verificado en el proveedor.
  const raw = need('MAIL_FROM');
  const m = raw.match(/^\s*(.*?)\s*<([^>]+)>\s*$/);
  return m ? { name: m[1] || 'Alegato', email: m[2] } : { name: 'Alegato', email: raw.trim() };
}

// Brevo (antes Sendinblue): panel en español y plan gratuito con un límite diario de correos.
const brevo: MailProvider = {
  name: 'brevo',
  async send(m) {
    await callJson('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': need('BREVO_API_KEY'), 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ sender: from(), to: [{ email: m.to }], subject: m.subject, textContent: m.text, htmlContent: m.html }),
    }, 'Brevo');
  },
};

// Resend: alternativa con plan gratuito mensual.
const resend: MailProvider = {
  name: 'resend',
  async send(m) {
    const f = from();
    await callJson('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${need('RESEND_API_KEY')}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: `${f.name} <${f.email}>`, to: [m.to], subject: m.subject, text: m.text, html: m.html }),
    }, 'Resend');
  },
};

export function mail(): MailProvider {
  const p = process.env.MAIL_PROVIDER || 'prueba';
  if (p === 'prueba') return testProvider;
  if (p === 'brevo') return brevo;
  if (p === 'resend') return resend;
  throw new Error(`Proveedor de correo «${p}» no existe. Usa "prueba", "brevo" o "resend".`);
}
export function mailIsTest(): boolean {
  return (process.env.MAIL_PROVIDER || 'prueba') === 'prueba';
}
// Muestra el aviso «modo de prueba» si cualquier servicio sigue simulado.
export function isTestMode(): boolean {
  return ['MAIL_PROVIDER', 'PAYMENTS_PROVIDER', 'VIDEO_PROVIDER'].some((k) => (process.env[k] || 'prueba') === 'prueba');
}

export function codeEmail(to: string, code: string): Mail {
  const text = `Tu código para entrar a Alegato es ${code}.\n\nVence en 5 minutos. No lo compartas con nadie: nadie de Alegato te lo va a pedir.\n\nSi tú no lo pediste, ignora este correo.`;
  const html = `<!doctype html><html lang="es"><body style="margin:0;background:#F6F3EC;font-family:Arial,Helvetica,sans-serif;color:#14181F">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" style="max-width:440px;background:#fff;border:1px solid #E4DED1;border-radius:6px" cellpadding="0" cellspacing="0">
<tr><td style="background:#5A1A2A;color:#fff;padding:18px 22px;border-bottom:3px solid #A8832F;font-family:Georgia,serif;font-size:22px">Alegato</td></tr>
<tr><td style="padding:22px">
<p style="margin:0 0 12px;font-size:15px">Tu código para entrar es:</p>
<p style="margin:0 0 16px;font-size:34px;letter-spacing:8px;font-weight:bold;color:#5A1A2A">${code}</p>
<p style="margin:0 0 8px;font-size:13px;color:#625B4E">Vence en 5 minutos. No lo compartas con nadie: nadie de Alegato te lo va a pedir.</p>
<p style="margin:0;font-size:13px;color:#625B4E">Si tú no lo pediste, ignora este correo.</p>
</td></tr></table></td></tr></table></body></html>`;
  return { to, subject: `${code} es tu código de Alegato`, text, html };
}
