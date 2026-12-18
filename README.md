# Alegato · versión 1

App web instalable en el celular para consultas legales con una sola abogada.
Cliente: registro con código por correo, PIN, agenda, pago, consulta (video, llamada o chat), documentos (fotos → PDF) y resumen.
Abogada: entrada con contraseña + código de verificación, panel del día, expediente, conflictos de interés y resumen.

## Probarla en tu computadora
Necesitas Node.js 22.13 o más nuevo.

```bash
npm install
npm run seed -- correo@de-la-abogada.mx "Lic. Nombre Apellido"   # crea .env.local y la cuenta de la abogada
npm run dev                                                        # abre http://localhost:3000
```
- Cliente: http://localhost:3000 · Abogada: http://localhost:3000/panel
- En **modo de prueba** no se cobra ni se mandan correos: el código aparece en pantalla y hay un botón para simular que llegó el pago.
- `npm test` corre las pruebas de la lógica y la seguridad.

## Publicarla con servicios reales
Sigue **[PUBLICAR.md](PUBLICAR.md)**: cobro por transferencia, Brevo (correo con el código), Daily (videollamada) y Railway (servidor), paso a paso.

## Antes de abrirla al público
1. **Guardar la llave `ALEGATO_SECRET`** (en `.env.local`) en un lugar seguro. Si se pierde, los datos no se pueden leer.
2. Poner los datos de tu cuenta para transferencias y las llaves de Brevo y Daily en la configuración (ver PUBLICAR.md). Sin llaves, la app funciona en modo «prueba».
3. Llenar los datos de la abogada en `.env.local`: `LAWYER_NAME`, `LAWYER_CEDULA`, `LAWYER_AREAS`, `LAWYER_BIO`, `LAWYER_WHATSAPP` (opcional, solo números con 52).
4. Texto final del aviso de privacidad y términos (`app/privacidad/page.tsx`), revisado por la abogada.
5. Ajustar horarios, cupo diario y precios en `lib/config.ts`.
6. Servidor con HTTPS, disco cifrado y respaldos diarios cifrados de la carpeta `data/` (la base de datos y los documentos).
7. Revisión de seguridad por una persona desarrolladora antes de recibir datos reales.

## Dónde está cada cosa
- `lib/` reglas del negocio y seguridad (cifrado, sesiones, agenda, pagos, documentos). Probadas en `tests/`.
- `app/` pantallas del cliente; `app/panel/` pantallas de la abogada; `app/api/documentos/` subir y abrir documentos.
- `capturas/` cómo se ve cada pantalla.
