import { NextResponse, type NextRequest } from 'next/server';
import { CaseError, saveDocument } from '@/lib/cases.ts';
import { actorFrom, sameOrigin } from '@/lib/http.ts';

export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return NextResponse.json({ error: 'Petición rechazada.' }, { status: 403 });
  const { client } = actorFrom(req);
  if (!client) return NextResponse.json({ error: 'Tu sesión terminó. Entra de nuevo.' }, { status: 401 });
  try {
    const f = await req.formData();
    const file = f.get('pdf');
    if (!(file instanceof Blob)) throw new CaseError('Falta el documento.');
    const id = await saveDocument(client.id, 'client', {
      person: String(f.get('persona') ?? ''), type: String(f.get('tipo') ?? ''), title: String(f.get('titulo') ?? ''),
    }, Buffer.from(await file.arrayBuffer()));
    return NextResponse.json({ id });
  } catch (e) {
    if (e instanceof CaseError) return NextResponse.json({ error: e.message }, { status: 400 });
    console.error(e);
    return NextResponse.json({ error: 'No pudimos guardar el documento. Intenta de nuevo.' }, { status: 500 });
  }
}
