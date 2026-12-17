import { NextResponse, type NextRequest } from 'next/server';
import { CaseError, readDocument } from '@/lib/cases.ts';
import { actorFrom } from '@/lib/http.ts';

// El cliente abre sus documentos tal cual. La abogada siempre los recibe con marca de agua
// (su nombre, fecha y hora) y cada apertura queda en el registro que ve el cliente.
export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { client, lawyer } = actorFrom(req);
  const asLawyer = req.nextUrl.searchParams.get('como') === 'abogada';
  const actor = asLawyer ? lawyer : client;
  if (!actor) return new NextResponse('Tu sesión terminó.', { status: 401 });
  try {
    const pdf = await readDocument(id, { id: actor.id, role: actor.role, alias: actor.alias }, actor.role === 'lawyer');
    return new NextResponse(new Uint8Array(pdf), {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `${asLawyer ? 'attachment' : 'inline'}; filename="documento.pdf"`,
        'Cache-Control': 'no-store, private',
      },
    });
  } catch (e) {
    if (e instanceof CaseError) return new NextResponse(e.message, { status: 404 });
    console.error(e);
    return new NextResponse('Error', { status: 500 });
  }
}
