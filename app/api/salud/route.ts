import { NextResponse } from 'next/server';
import { one } from '@/lib/db.ts';

// Para el servicio de hospedaje: confirma que la app y la base de datos responden.
export function GET() {
  one('SELECT 1');
  return NextResponse.json({ ok: true });
}
