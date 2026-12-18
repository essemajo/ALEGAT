import { labelSlot } from '@/lib/schedule.ts';
import { notFound } from 'next/navigation';
import { clientLabel, getAppointment } from '@/lib/cases.ts';
import { video } from '@/lib/providers/video.ts';
import { requireLawyer } from '@/lib/session.ts';
import { ExternalRoom } from '@/components/external-room';
import { Room } from '@/components/room';
import { PanelShell } from '@/components/panel';

export default async function SalaAbogada({ params }: { params: Promise<{ id: string }> }) {
  const { user } = await requireLawyer();
  const { id } = await params;
  const a = getAppointment(id);
  if (!a || a.status !== 'confirmada') notFound();
  const title = `${clientLabel(a.client_id).alias} · ${labelSlot(a.slot)}`;
  try {
    const room = await video().roomFor({ appointmentId: id, startsAt: a.startsAt, durationMin: a.duration, audioOnly: a.mode === 'llamada', userName: user.alias, isLawyer: true });
    if (room.kind === 'externa') return <ExternalRoom url={room.url} title={title} exitTo={`/panel/consulta/${id}`} />;
  } catch (e) {
    console.error('sala', e);
    return <PanelShell title="Videollamada" back={`/panel/consulta/${id}`}><div className="nota rojo">No pudimos abrir la sala. Revisa la configuración de Daily.</div></PanelShell>;
  }
  return <Room title={title} audioOnly={a.mode === 'llamada'} exitTo={`/panel/consulta/${id}`} />;
}
