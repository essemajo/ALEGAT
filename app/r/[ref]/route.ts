import { refRedirect } from '@/lib/ref-redirect.ts';
// Link con etiqueta libre para medir otra campaña: tudominio/r/tiktok, tudominio/r/volante-hermosillo…
export async function GET(_: Request, { params }: { params: Promise<{ ref: string }> }) {
  const { ref } = await params;
  return refRedirect(ref);
}
