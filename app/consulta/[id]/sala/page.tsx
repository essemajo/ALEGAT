import { notFound } from 'next/navigation';
import { getAppointment } from '@/lib/cases.ts';
import { LAWYER } from '@/lib/config.ts';
import { video } from '@/lib/providers/video.ts';
import { requireClient } from '@/lib/session.ts';
import { ExternalRoom } from '@/components/external-room';
import { Room } from '@/components/room';
import { Top } from '@/components/ui';

export default async function Sala({ params }: { params: Promise<{ id: string }> }) {
  const { user } = await requireClient();
  const { id } = await params;
  const a = getAppointment(id);
  if (!a || a.client_id !== user.id || a.status !== 'confirmada') notFound();
  const title = `Consulta con ${LAWYER.name} · ${a.label}`;
  try {
    const room = await video().roomFor({ appointmentId: id, startsAt: a.startsAt, durationMin: a.duration, audioOnly: a.mode === 'llamada', userName: user.alias, isLawyer: false });
    if (room.kind === 'externa') return <ExternalRoom url={room.url} title={title} exitTo={`/consulta/${id}`} />;
  } catch (e) {
    console.error('sala', e);
    return <main className="app"><Top title="Videollamada" back={`/consulta/${id}`} /><div className="cuerpo"><div className="nota rojo">No pudimos abrir la sala. Intenta en un minuto o escríbele a tu abogada por Mensajes.</div></div></main>;
  }
  return <Room title={title} audioOnly={a.mode === 'llamada'} exitTo={`/consulta/${id}`} />;
}
