import Link from 'next/link';
import { accessLog, listDocuments } from '@/lib/cases.ts';
import { requireClient } from '@/lib/session.ts';
import { borrarDocumento } from '../actions';
import { IdleGuard } from '@/components/guards';
import { CarpetaVacia } from '@/components/ilustraciones';
import { Icon, I, Nav, Top, TestBanner, fecha } from '@/components/ui';

export default async function Documentos() {
  const { user } = await requireClient();
  const docs = listDocuments(user.id);
  const porPersona = new Map<string, Map<string, typeof docs>>();
  for (const d of docs) {
    const p = porPersona.get(d.person) ?? new Map();
    p.set(d.type, [...(p.get(d.type) ?? []), d]);
    porPersona.set(d.person, p);
  }
  const titulos = new Map(docs.map((d) => [d.id, d.title]));
  const log = accessLog(user.id, 15);
  return (
    <main className="app">
      <IdleGuard to="/bloqueo" lock />
      <TestBanner />
      <Top title="Mis documentos" sub="Cifrados · solo tú y tu abogada" />
      <div className="cuerpo">
        <Link href="/documentos/subir" className="btn"><Icon d={I.plus} />Subir documento</Link>
        {docs.length === 0 && (
          <section className="tarjeta vacio">
            <CarpetaVacia />
            <div className="serif" style={{ fontSize: 21, marginTop: 6 }}>Tu expediente empieza aquí</div>
            <p className="ayuda">Toma fotos de tus papeles: las convertimos en PDF, las ordenamos por persona y tipo, y las guardamos cifradas.</p>
          </section>
        )}
        {[...porPersona].map(([persona, tipos]) => (
          <section key={persona} className="tarjeta">
            <h2 className="serif" style={{ fontSize: 22, margin: '0 0 6px' }}>{persona}</h2>
            {[...tipos].map(([tipo, lista]) => (
              <div key={tipo} style={{ marginTop: 8 }}>
                <h3 className="etq" style={{ fontSize: 12 }}>{tipo}</h3>
                <div className="lista">
                  {lista.map((d) => (
                    <div key={d.id} className="fila" style={{ justifyContent: 'space-between' }}>
                      <a href={`/api/documentos/${d.id}`} target="_blank" rel="noopener" style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{d.title}</div>
                        <div className="ayuda">{d.pages} pág · {d.size < 1024 * 1024 ? Math.max(1, Math.round(d.size / 1024)) + ' KB' : (d.size / 1024 / 1024).toFixed(1) + ' MB'} · {d.uploaded_by === 'lawyer' ? 'de tu abogada' : fecha(d.created_at)}</div>
                      </a>
                      {d.uploaded_by === 'client' && (
                        <form action={borrarDocumento}><input type="hidden" name="doc" value={d.id} /><button className="btn chico peligro" aria-label={`Borrar ${d.title}`}>Borrar</button></form>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </section>
        ))}
        {log.length > 0 && (
          <section className="tarjeta">
            <h2 className="etq">Quién abrió tu expediente</h2>
            <div className="lista">
              {log.map((l, i) => (
                <div key={i} className="ayuda">{l.actor_role === 'lawyer' ? 'Tu abogada' : 'Tú'} {l.action} {l.document_id ? `«${titulos.get(l.document_id) ?? 'documento borrado'}»` : ''} · {fecha(l.at)}</div>
              ))}
            </div>
          </section>
        )}
      </div>
      <Nav at="documentos" />
    </main>
  );
}
