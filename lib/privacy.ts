// Aviso de privacidad conforme a la LFPDPPP (DOF 20-03-2025, última reforma DOF 14-11-2025).
// Los datos del responsable se configuran en el servidor, sin tocar el código.
import { one, run } from './db.ts';

// Cambia esta fecha cada vez que cambie el aviso: la app pedirá aceptarlo de nuevo (art. 15, fr. VI).
export const AVISO_VERSION = '2026-12-18';
export const AVISO_FECHA = '18 de diciembre de 2026';

export function aviso() {
  const v = (k: string) => (process.env[k] ?? '').trim();
  const responsable = v('AVISO_RESPONSABLE');
  const domicilio = v('AVISO_DOMICILIO');
  const correo = v('AVISO_CORREO');
  const faltan = [!responsable && 'AVISO_RESPONSABLE', !domicilio && 'AVISO_DOMICILIO', !correo && 'AVISO_CORREO'].filter(Boolean) as string[];
  return {
    responsable: responsable || '[NOMBRE COMPLETO O RAZÓN SOCIAL DEL RESPONSABLE]',
    domicilio: domicilio || '[DOMICILIO COMPLETO]',
    correo: correo || '[CORREO PARA DATOS PERSONALES]',
    encargado: v('AVISO_ENCARGADO') || 'la persona responsable',
    conservacion: v('AVISO_CONSERVACION') || 'el tiempo que dure la relación contigo y, después, el plazo de prescripción de las acciones legales que deriven de ella',
    faltan,
  };
}

export function recordConsent(userId: string, now = Date.now()) {
  run('UPDATE users SET consent_at = ?, consent_version = ?, sensitive_consent_at = COALESCE(sensitive_consent_at, ?) WHERE id = ?', now, AVISO_VERSION, now, userId);
}

export function needsConsent(userId: string): boolean {
  const u = one<{ consent_version: string | null }>('SELECT consent_version FROM users WHERE id = ?', userId);
  return !!u && u.consent_version !== AVISO_VERSION;
}

export function setMarketing(userId: string, on: boolean) {
  run('UPDATE users SET marketing = ? WHERE id = ?', on ? 1 : 0, userId);
}
