import { notFound } from 'next/navigation';
import { getAppointment } from '@/lib/cases.ts';
import { LAWYER } from '@/lib/config.ts';
import { requireClient } from '@/lib/session.ts';
import { Room } from '@/components/room';

export default async function Sala({ params }: { params: Promise<{ id: string }> }) {
  const { user } = await requireClient();
  const { id } = await params;
  const a = getAppointment(id);
  if (!a || a.client_id !== user.id || a.status !== 'confirmada') notFound();
  return <Room title={`Consulta con ${LAWYER.name} · ${a.label}`} audioOnly={a.mode === 'llamada'} exitTo={`/consulta/${id}`} />;
}
