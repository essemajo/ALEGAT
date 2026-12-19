import { refRedirect } from '@/lib/ref-redirect.ts';
// Link para contestar a quien escribe «199» por mensaje: tudominio/199
export function GET() { return refRedirect('instagram-199'); }
