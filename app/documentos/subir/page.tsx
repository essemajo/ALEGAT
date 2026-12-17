import { listDocuments } from '@/lib/cases.ts';
import { DOC_TYPES } from '@/lib/config.ts';
import { requireClient } from '@/lib/session.ts';
import { IdleGuard } from '@/components/guards';
import { Top, TestBanner } from '@/components/ui';
import { Uploader } from '@/components/uploader';

export default async function Subir() {
  const { user } = await requireClient();
  const people = ['Tú', ...new Set(listDocuments(user.id).map((d) => d.person).filter((p) => p !== 'Tú'))];
  return (
    <main className="app">
      <IdleGuard to="/bloqueo" lock />
      <TestBanner />
      <Top title="Subir documento" back="/documentos" />
      <div className="cuerpo"><Uploader people={people} types={DOC_TYPES} /></div>
    </main>
  );
}
