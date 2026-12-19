'use server';
import { redirect } from 'next/navigation';
import { cookies, headers } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { AuthError, createClient, createSession, endOtherSessions, endSession, endSessionByHash, findClientByEmail, lockSession, loginLawyer, readSession, requestOtp, setPin, unlockWithPin, validEmail, verifyLawyerMfa, verifyOtp } from '@/lib/auth.ts';
import { CaseError, addConflictParty, cancelPendingPayment, confirmTransfer, createAppointment, notifyTransfer, deleteDocument, getAppointment, markManualRefundDone, markPendingPaid, payAppointment, rateAppointment, resolveConflict, saveSummary, sendMessage } from '@/lib/cases.ts';
import { ALL_STATES } from '@/lib/config.ts';
import { payments, type Method } from '@/lib/providers/payments.ts';
import { hasPasskey } from '@/lib/passkeys.ts';
import { createFirstLawyer } from '@/lib/setup.ts';
import { recordConsent, setMarketing } from '@/lib/privacy.ts';
import { decrypt, encrypt } from '@/lib/crypto.ts';
import { verifyTotp } from '@/lib/totp.ts';
import { REF_COOKIE, cleanRef } from '@/lib/fuente.ts';
import { CLIENT_COOKIE, LAWYER_COOKIE, clearCookie, clearPending, device, rawCookie, readPending, requireClient, requireLawyer, setPending, setSessionCookie } from '@/lib/session.ts';

export type FormState = { error?: string; ok?: string } | undefined;

// Los errores esperados se muestran al usuario; cualquier otro se registra y se muestra genérico.
async function guard(fn: () => Promise<FormState | void>): Promise<FormState> {
  try {
    return (await fn()) ?? undefined;
  } catch (e) {
    if (e instanceof AuthError || e instanceof CaseError) return { error: e.message };
    if (e && typeof e === 'object' && 'digest' in e && String((e as { digest: string }).digest).startsWith('NEXT_REDIRECT')) throw e;
    console.error(e);
    return { error: 'Algo falló de nuestro lado. Intenta de nuevo.' };
  }
}
const str = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

// ---------- Cliente: registro y entrada
export async function empezarRegistro(_: FormState, f: FormData): Promise<FormState> {
  const r = await guard(async () => {
    const email = validEmail(str(f, 'correo'));
    if (!email) return { error: 'Escribe un correo válido.' };
    const state = str(f, 'estado');
    if (!(ALL_STATES as readonly string[]).includes(state)) return { error: 'Elige tu estado.' };
    if (f.get('aviso') !== 'on') return { error: 'Para continuar acepta el aviso de privacidad y los términos.' };
    if (f.get('sensibles') !== 'on') return { error: 'Para darte asesoría necesitamos tu consentimiento expreso para tratar los datos sensibles y patrimoniales de tu caso.' };
    await requestOtp(email);
    await setPending({ email, state, marketing: f.get('promos') === 'on', name: str(f, 'nombre').slice(0, 60) || undefined });
  });
  if (r) return r;
  redirect('/verificar');
}

export async function empezarEntrada(_: FormState, f: FormData): Promise<FormState> {
  const r = await guard(async () => {
    const email = validEmail(str(f, 'correo'));
    if (!email) return { error: 'Escribe un correo válido.' };
    // Misma respuesta exista o no la cuenta, para no revelar quién usa la app.
    await requestOtp(email);
    await setPending({ email });
  });
  if (r) return r;
  redirect('/verificar');
}

export async function reenviarCodigo(): Promise<FormState> {
  return guard(async () => {
    const p = await readPending();
    if (!p) return { error: 'Empieza de nuevo.' };
    await requestOtp(p.email);
    return { ok: 'Te mandamos un código nuevo.' };
  });
}

export async function verificarCodigo(_: FormState, f: FormData): Promise<FormState> {
  let dest = '/inicio';
  const r = await guard(async () => {
    const p = await readPending();
    if (!p) return { error: 'El código venció. Empieza de nuevo.' };
    const email = verifyOtp(p.email, str(f, 'codigo'));
    let user = findClientByEmail(email);
    if (!user) {
      if (!p.state) return { error: 'No encontramos una cuenta con ese correo. Crea una cuenta.' };
      user = createClient(email, p.state, { name: p.name, marketing: !!p.marketing, source: cleanRef((await cookies()).get(REF_COOKIE)?.value) });
    }
    await setSessionCookie(CLIENT_COOKIE, createSession(user.id, await device(), { mfaOk: true }));
    await clearPending();
    if (!user.pin_hash) dest = '/pin';
  });
  if (r) return r;
  redirect(dest);
}

export async function guardarPin(_: FormState, f: FormData): Promise<FormState> {
  let dest = '/inicio';
  const r = await guard(async () => {
    const raw = await rawCookie(CLIENT_COOKIE);
    const s = readSession(raw);
    if (s.status !== 'ok') return { error: 'Tu sesión terminó. Entra de nuevo.' };
    const pin = str(f, 'pin');
    if (pin !== str(f, 'pin2')) return { error: 'Los dos PIN no coinciden.' };
    setPin(s.user.id, pin);
    if (!hasPasskey(s.user.id)) dest = '/huella';
  });
  if (r) return r;
  redirect(dest);
}

export async function desbloquear(_: FormState, f: FormData): Promise<FormState> {
  const r = await guard(async () => {
    const raw = await rawCookie(CLIENT_COOKIE);
    if (!raw) return { error: 'Tu sesión terminó. Entra de nuevo.' };
    unlockWithPin(raw, str(f, 'pin'));
  });
  if (r) return r;
  redirect('/inicio');
}

export async function bloquearAhora(): Promise<void> {
  const raw = await rawCookie(CLIENT_COOKIE);
  if (raw) lockSession(raw);
}

export async function cerrarSesion(): Promise<void> {
  const raw = await rawCookie(CLIENT_COOKIE);
  if (raw) endSession(raw);
  await clearCookie(CLIENT_COOKIE);
  redirect('/');
}

export async function cerrarOtrosCelulares(): Promise<void> {
  const { user, raw } = await requireClient();
  endOtherSessions(user.id, raw);
  revalidatePath('/inicio');
}
export async function cerrarUnCelular(f: FormData): Promise<void> {
  const { user } = await requireClient();
  endSessionByHash(user.id, str(f, 'h'));
  revalidatePath('/inicio');
}

// ---------- Cliente: agenda, pago, consulta, documentos
export async function agendar(_: FormState, f: FormData): Promise<FormState> {
  let id = '';
  const r = await guard(async () => {
    const { user } = await requireClient();
    const slot = str(f, 'horario');
    if (!slot) return { error: 'Elige un horario.' };
    id = createAppointment({
      clientId: user.id, state: user.state, mode: str(f, 'modo'), slot, duration: Number(str(f, 'duracion')),
      topic: [str(f, 'area'), str(f, 'tema')].filter(Boolean).join(': '), otherParty: str(f, 'contraparte'), anonymous: f.get('anonimo') === 'on',
      phone: str(f, 'whatsapp'), companion: f.get('acompanante') === 'on',
    });
  });
  if (r) return r;
  redirect(`/pago/${id}`);
}

// Dirección pública de la app, para que el proveedor de pagos sepa a dónde regresar.
async function appUrl(): Promise<string> {
  if (process.env.APP_URL) return process.env.APP_URL.replace(/\/$/, '');
  const h = await headers();
  return `${h.get('x-forwarded-proto') ?? 'http'}://${h.get('x-forwarded-host') ?? h.get('host')}`;
}

export async function pagar(_: FormState, f: FormData): Promise<FormState> {
  const id = str(f, 'cita');
  let dest = `/pago/${id}`;
  const r = await guard(async () => {
    const { user } = await requireClient();
    const base = await appUrl();
    const res = await payAppointment(id, user.id, str(f, 'metodo') as Method, { successUrl: `${base}/pago/${id}?regreso=1`, cancelUrl: `${base}/pago/${id}` });
    if (res.redirectUrl) dest = res.redirectUrl;
    else if (res.status === 'pagado') dest = `/consulta/${id}`;
  });
  if (r) return r;
  redirect(dest);
}

export async function avisarTransferencia(_: FormState, f: FormData): Promise<FormState> {
  const id = str(f, 'cita');
  const r = await guard(async () => {
    const { user } = await requireClient();
    notifyTransfer(id, user.id);
  });
  if (r) return r;
  redirect(`/pago/${id}`);
}

export async function confirmarTransferencia(f: FormData): Promise<void> {
  await requireLawyer();
  await confirmTransfer(str(f, 'ref'), f.get('llego') === 'si');
  revalidatePath('/panel');
}

export async function cambiarFormaDePago(f: FormData): Promise<void> {
  const { user } = await requireClient();
  const id = str(f, 'cita');
  await cancelPendingPayment(id, user.id);
  redirect(`/pago/${id}`);
}

export async function simularPagoRecibido(f: FormData): Promise<void> {
  if (payments().name !== 'prueba') return;
  const { user } = await requireClient();
  const id = str(f, 'cita');
  const a = getAppointment(id);
  if (a && a.client_id === user.id) await markPendingPaid(id);
  redirect(`/consulta/${id}`);
}

export async function enviarMensaje(_: FormState, f: FormData): Promise<FormState> {
  return guard(async () => {
    const { user } = await requireClient();
    sendMessage(user.id, 'client', str(f, 'mensaje'));
    revalidatePath('/mensajes');
    return { ok: 'enviado' };
  });
}

export async function borrarDocumento(f: FormData): Promise<void> {
  const { user } = await requireClient();
  deleteDocument(str(f, 'doc'), user.id);
  revalidatePath('/documentos');
}

// ---------- Abogada
export async function entrarAbogada(_: FormState, f: FormData): Promise<FormState> {
  const r = await guard(async () => {
    const raw = loginLawyer(str(f, 'correo'), String(f.get('contrasena') ?? ''), await device());
    await setSessionCookie(LAWYER_COOKIE, raw);
  });
  if (r) return r;
  redirect('/panel/verificar');
}

export async function verificarAbogada(_: FormState, f: FormData): Promise<FormState> {
  const r = await guard(async () => {
    const raw = await rawCookie(LAWYER_COOKIE);
    if (!raw) return { error: 'Tu sesión terminó. Entra de nuevo.' };
    verifyLawyerMfa(raw, str(f, 'codigo'));
  });
  if (r) return r;
  redirect('/panel');
}

export async function salirAbogada(): Promise<void> {
  const raw = await rawCookie(LAWYER_COOKIE);
  if (raw) endSession(raw);
  await clearCookie(LAWYER_COOKIE);
  redirect('/panel/entrar');
}

export async function responderCliente(_: FormState, f: FormData): Promise<FormState> {
  return guard(async () => {
    await requireLawyer();
    sendMessage(str(f, 'cliente'), 'lawyer', str(f, 'mensaje'));
    revalidatePath('/panel/expediente/[clientId]', 'page');
    return { ok: 'enviado' };
  });
}

export async function decidirConflicto(f: FormData): Promise<void> {
  await requireLawyer();
  await resolveConflict(str(f, 'cita'), f.get('decision') === 'conflicto');
  revalidatePath('/panel');
}

export async function marcarDevuelto(f: FormData): Promise<void> {
  await requireLawyer();
  markManualRefundDone(str(f, 'cita'));
  revalidatePath('/panel');
}

export async function agregarConflicto(_: FormState, f: FormData): Promise<FormState> {
  return guard(async () => {
    await requireLawyer();
    const name = str(f, 'nombre');
    if (name.length < 3) return { error: 'Escribe el nombre completo.' };
    addConflictParty(name);
    return { ok: 'Guardado. Solo se guarda una huella del nombre, no el nombre.' };
  });
}

export async function guardarResumen(_: FormState, f: FormData): Promise<FormState> {
  const id = str(f, 'cita');
  const r = await guard(async () => {
    await requireLawyer();
    saveSummary(id, String(f.get('resumen') ?? ''));
  });
  if (r) return r;
  redirect('/panel?resumen=ok');
}

// ---------- Alta de la abogada (una sola vez)
const ALTA_COOKIE = 'ampara_alta';

export async function altaAbogada(_: FormState, f: FormData): Promise<FormState> {
  const r = await guard(async () => {
    const secret = createFirstLawyer({
      code: str(f, 'codigo'), email: str(f, 'correo'), alias: str(f, 'nombre'),
      password: String(f.get('contrasena') ?? ''), repeat: String(f.get('repetir') ?? ''),
    });
    (await cookies()).set(ALTA_COOKIE, encrypt(JSON.stringify({ secret, email: str(f, 'correo').toLowerCase() }), 'alta'),
      { httpOnly: true, sameSite: 'strict', secure: process.env.NODE_ENV === 'production', path: '/panel/alta', maxAge: 30 * 60 });
  });
  if (r) return r;
  redirect('/panel/alta/listo');
}

export async function comprobarAlta(_: FormState, f: FormData): Promise<FormState> {
  const r = await guard(async () => {
    const c = (await cookies()).get(ALTA_COOKIE)?.value;
    if (!c) return { error: 'Esta página ya expiró. Entra al panel con tu correo y contraseña.' };
    const { secret } = JSON.parse(decrypt(c, 'alta')) as { secret: string };
    if (!verifyTotp(secret, str(f, 'codigo'))) return { error: 'El código no coincide. Revisa que la hora del celular esté en automático.' };
    (await cookies()).delete({ name: ALTA_COOKIE, path: '/panel/alta' });
  });
  if (r) return r;
  redirect('/panel/entrar?alta=1');
}

// ---------- Privacidad: aceptar cambios del aviso y promociones
export async function aceptarAviso(): Promise<void> {
  const { user } = await requireClient();
  recordConsent(user.id);
  revalidatePath('/inicio');
  redirect('/inicio');
}

export async function cambiarPromos(f: FormData): Promise<void> {
  const { user } = await requireClient();
  setMarketing(user.id, f.get('on') === '1');
  revalidatePath('/mis-datos');
}

export async function calificar(_: FormState, f: FormData): Promise<FormState> {
  return guard(async () => {
    const { user } = await requireClient();
    const id = str(f, 'cita');
    rateAppointment(id, user.id, Number(str(f, 'estrellas')), str(f, 'comentario'));
    revalidatePath(`/consulta/${id}`);
    return { ok: '¡Gracias! Tu opinión ayuda a mejorar cada consulta.' };
  });
}
