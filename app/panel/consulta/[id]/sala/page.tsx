import { notFound } from 'next/navigation';
import { clientLabel, getAppointment } from '@/lib/cases.ts';
import { requireLawyer } from '@/lib/session.ts';
import { Room } from '@/components/room';

export default async function SalaAbogada({ params }: { params: Promise<{ id: string }> }) {
  await requireLawyer();
  const { id } = await params;
  const a = getAppointment(id);
  if (!a || a.status !== 'confirmada') notFound();
  return <Room title={`${clientLabel(a.client_id).alias} · ${a.label}`} audioOnly={a.mode === 'llamada'} exitTo={`/panel/consulta/${id}`} />;
}
