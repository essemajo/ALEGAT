import { createHmac } from 'node:crypto';
import { callJson, need } from './http.ts';

export interface RoomRequest { appointmentId: string; startsAt: number; durationMin: number; audioOnly: boolean; userName: string; isLawyer: boolean }
export type Room = { kind: 'prueba' } | { kind: 'externa'; url: string };
export interface VideoProvider { name: string; roomFor(r: RoomRequest): Promise<Room> }

// Prueba: la sala solo muestra la cámara propia.
const testProvider: VideoProvider = { name: 'prueba', roomFor: async () => ({ kind: 'prueba' }) };

// Daily.co: una sala privada por consulta, sin grabación, máximo 2 personas, que se cierra
// sola al terminar el horario. Solo se entra con una llave de un solo uso que genera el servidor.
const daily: VideoProvider = {
  name: 'daily',
  async roomFor(r) {
    const key = need('DAILY_API_KEY');
    const domain = need('DAILY_DOMAIN').replace(/^https?:\/\//, '').replace(/\/.*$/, '');
    const headers = { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' };
    const name = 'alegato-' + createHmac('sha256', key).update(r.appointmentId).digest('hex').slice(0, 20);
    const exp = Math.floor((r.startsAt + (r.durationMin + 30) * 60_000) / 1000);
    const nbf = Math.floor((r.startsAt - 15 * 60_000) / 1000);
    try {
      await callJson(`https://api.daily.co/v1/rooms`, {
        method: 'POST', headers,
        body: JSON.stringify({ name, privacy: 'private', properties: { exp, nbf, max_participants: 2, eject_at_room_exp: true, enable_chat: false, enable_recording: false, start_video_off: r.audioOnly, lang: 'es' } }),
      }, 'Daily');
    } catch (e) {
      if (!String(e).includes('already exists')) throw e;
    }
    const t = await callJson<{ token: string }>(`https://api.daily.co/v1/meeting-tokens`, {
      method: 'POST', headers,
      body: JSON.stringify({ properties: { room_name: name, exp, user_name: r.userName, is_owner: r.isLawyer, start_video_off: r.audioOnly, enable_recording: false } }),
    }, 'Daily');
    return { kind: 'externa', url: `https://${domain}/${name}?t=${encodeURIComponent(t.token)}` };
  },
};

export function video(): VideoProvider {
  const p = process.env.VIDEO_PROVIDER || 'prueba';
  if (p === 'prueba') return testProvider;
  if (p === 'daily') return daily;
  throw new Error(`Proveedor de video «${p}» no existe. Usa "prueba" o "daily".`);
}
