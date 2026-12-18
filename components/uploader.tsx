'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { PDFDocument } from 'pdf-lib';
import { Icon, I } from './icons';

// Convierte las fotos en un PDF dentro del celular. Al redibujarlas se borran los datos
// ocultos de la foto (ubicación, modelo del celular) y se reduce su peso.
async function photoToJpeg(file: File): Promise<Uint8Array> {
  const bmp = await createImageBitmap(file, { imageOrientation: 'from-image' } as ImageBitmapOptions);
  const scale = Math.min(1, 2000 / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas');
  c.width = Math.round(bmp.width * scale); c.height = Math.round(bmp.height * scale);
  c.getContext('2d')!.drawImage(bmp, 0, 0, c.width, c.height);
  const blob = await new Promise<Blob>((ok, bad) => c.toBlob((b) => (b ? ok(b) : bad(new Error('foto'))), 'image/jpeg', 0.82));
  return new Uint8Array(await blob.arrayBuffer());
}
async function buildPdf(files: File[]): Promise<Blob> {
  if (files.length === 1 && files[0].type === 'application/pdf') return files[0];
  const pdf = await PDFDocument.create();
  for (const f of files) {
    if (f.type === 'application/pdf') {
      const src = await PDFDocument.load(await f.arrayBuffer());
      (await pdf.copyPages(src, src.getPageIndices())).forEach((p) => pdf.addPage(p));
      continue;
    }
    const img = await pdf.embedJpg(await photoToJpeg(f));
    const w = 595, h = 842, m = 24; // tamaño carta aproximado, con margen
    const s = Math.min((w - 2 * m) / img.width, (h - 2 * m) / img.height);
    const page = pdf.addPage([w, h]);
    page.drawImage(img, { x: (w - img.width * s) / 2, y: (h - img.height * s) / 2, width: img.width * s, height: img.height * s });
  }
  pdf.setProducer('Ampara'); pdf.setCreator('Ampara');
  return new Blob([new Uint8Array(await pdf.save())], { type: 'application/pdf' });
}

export function Uploader({ people, types }: { people: string[]; types: readonly string[] }) {
  const router = useRouter();
  const [files, setFiles] = useState<File[]>([]);
  const [persons, setPersons] = useState(people);
  const [person, setPerson] = useState(people[0]);
  const [nueva, setNueva] = useState('');
  const [type, setType] = useState('');
  const [title, setTitle] = useState('');
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');

  async function send() {
    setError('');
    if (!files.length) return setError('Agrega al menos una foto o un PDF.');
    if (!type) return setError('Elige el tipo de documento.');
    try {
      setBusy('Armando el PDF…');
      const pdf = await buildPdf(files);
      if (pdf.size > 10 * 1024 * 1024) throw new Error('El PDF pesa más de 10 MB. Sube menos fotos a la vez.');
      setBusy('Guardando cifrado…');
      const fd = new FormData();
      fd.set('pdf', pdf, 'documento.pdf'); fd.set('persona', person); fd.set('tipo', type); fd.set('titulo', title);
      const res = await fetch('/api/documentos', { method: 'POST', body: fd });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(j.error || 'No pudimos guardar el documento.');
      router.push('/documentos');
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'No pudimos armar el PDF.');
      setBusy('');
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="campo">
        <label htmlFor="fotos">Fotos o PDF</label>
        <label className="btn sec" style={{ cursor: 'pointer', textTransform: 'none', letterSpacing: 0, fontSize: 15, color: 'var(--tinta)' }}>
          Tomar foto o elegir archivos
          <input id="fotos" type="file" accept="image/*,application/pdf" multiple className="sr"
            onChange={(e) => { const nuevos = Array.from(e.target.files ?? []); setFiles((prev) => [...prev, ...nuevos]); e.target.value = ''; }} />
        </label>
        {files.length > 0 && (
          <div className="ayuda">{files.length} {files.length === 1 ? 'archivo' : 'archivos'}: cada foto será una página. <button type="button" onClick={() => setFiles([])} style={{ background: 'none', border: 0, textDecoration: 'underline', color: 'var(--rojo)', cursor: 'pointer' }}>Quitar todo</button></div>
        )}
      </div>
      <div className="campo">
        <label>¿De quién son estos papeles?</label>
        <div className="chips">
          {persons.map((p) => <button key={p} type="button" className="chip" aria-pressed={p === person} onClick={() => setPerson(p)}>{p}</button>)}
        </div>
        <div className="fila">
          <input className="input" placeholder="Otra persona (ej. Mi hijo)" value={nueva} maxLength={40} onChange={(e) => setNueva(e.target.value)} aria-label="Otra persona" />
          <button type="button" className="btn chico sec" style={{ height: 48 }} onClick={() => { const n = nueva.trim(); if (n) { setPersons((ps) => ps.includes(n) ? ps : [...ps, n]); setPerson(n); setNueva(''); } }}>Agregar</button>
        </div>
      </div>
      <div className="campo">
        <label>Tipo de documento</label>
        <div className="chips">{types.map((t) => <button key={t} type="button" className="chip" aria-pressed={t === type} onClick={() => setType(t)}>{t}</button>)}</div>
      </div>
      <div className="campo">
        <label htmlFor="titulo">Nombre del documento (opcional)</label>
        <input id="titulo" className="input" value={title} maxLength={80} onChange={(e) => setTitle(e.target.value)} placeholder="Ej. INE por ambos lados" />
      </div>
      <div className="nota verde">Se guarda cifrado. La foto no queda en tu galería ni se envía por WhatsApp.</div>
      {error && <p className="error" role="alert">{error}</p>}
      <button type="button" className="btn" disabled={!!busy} onClick={send}>{busy ? <><span className="balanza-carga" aria-hidden><Icon d={I.scale} size={20} /></span>{busy}</> : 'Guardar como PDF'}</button>
    </div>
  );
}
