# Cómo poner Ampara en internet (con cobros, correos y videollamadas reales)

El código ya está listo para trabajar con servicios reales. Lo que falta son **cuentas a tu nombre** (o al de tu empresa), porque cobran dinero, piden tus datos fiscales y aceptan contratos que solo tú puedes firmar.
Cada servicio te da unas **llaves** (claves largas). Esas llaves se pegan en la configuración del servidor, nunca en el chat ni en el código.

## 0. Forma de cobro elegida: transferencia directa
Por ahora la app cobra **solo por transferencia a tu cuenta, sin comisión**:
- El cliente ve tu CLABE, el monto exacto y una referencia (ej. `AMP3CZU3A`). Transfiere y toca «Ya hice la transferencia».
- En el panel de la abogada aparece en «Transferencias por revisar». Quien revise el banco toca **«Sí llegó»** (la consulta se confirma y al cliente le llega un mensaje) o **«No llegó»** (se le avisa que lo intente de nuevo).
- Si no avisa en 1 hora, el horario se libera. Solo se puede pagar así si la consulta es en 3 horas o más.
- La promoción de $199 aplica a la primera consulta pagada por transferencia.
- Configuración: `PAYMENTS_PROVIDER=transferencia`, `TRANSFER_CLABE`, `TRANSFER_BANK`, `TRANSFER_HOLDER`.
- **Stripe no es necesario por ahora.** Si después quieres tarjeta y OXXO, sigue la sección 3 y cambia a `PAYMENTS_PROVIDER=stripe`.

## 1. Cuentas que necesitas
| Para qué | Servicio | Qué te pide | Llaves que vas a copiar |
|---|---|---|---|
| (Opcional, después) Cobrar con tarjeta y OXXO | **Stripe** (stripe.com/mx) | RFC, CLABE donde te depositan, identificación | `STRIPE_SECRET_KEY` y `STRIPE_WEBHOOK_SECRET` |
| Mandar el código de entrada por correo | **Brevo** (brevo.com, en español; plan gratis con límite diario) | Correo y verificar tu dominio | `BREVO_API_KEY` y `MAIL_FROM` |
| Videollamadas y llamadas en la app | **Daily** (daily.co) | Correo; tiene plan gratis para empezar | `DAILY_API_KEY` y tu subdominio `DAILY_DOMAIN` |
| Servidor donde vive la app | **Railway** (railway.com) u otro que acepte Docker | Tarjeta | — |
| Dirección web | Un dominio (amparaapp.mx) | Pago anual | — |
| Guardar el código | **GitHub** conectado a Claude | — | — |

Revisa los precios vigentes en la página de cada servicio. Brevo es gratis hasta cierto número de correos al día; Daily, por minuto después del plan gratis; Railway, una mensualidad.

## 2. Publicar en Railway (sin comandos)
Railway es el servidor: la computadora en internet que mantiene Ampara encendida. Toma el código de GitHub y lo publica solo; cada mejora que se suba al repositorio se actualiza sola.

1. Entra a railway.com → **Login → con GitHub**. Autoriza el acceso al repositorio **ampara**.
2. **New Project → Deploy from GitHub repo → ampara**. Railway detecta el `Dockerfile` solo. El primer intento puede fallar porque aún no hay variables: es normal.
3. En el servicio: clic derecho o **⌘K → Add Volume**, móntalo en `/data`. Ahí viven la base de datos y los documentos cifrados.
4. **Variables → Raw Editor**, pega esto y cambia solo lo que está en MAYÚSCULAS:
   ```
   AMPARA_SECRET=${{secret(64)}}
   DATA_DIR=/data
   RAILWAY_RUN_UID=0
   SETUP_CODE=ESCRIBE-AQUI-UN-CODIGO-LARGO
   LAWYER_NAME=Lic. NOMBRE APELLIDO
   LAWYER_CEDULA=NUMERO
   LAWYER_AREAS=Penal,Civil,Familiar
   LAWYER_BIO=DOS LINEAS DE EXPERIENCIA
   PAYMENTS_PROVIDER=prueba
   MAIL_PROVIDER=prueba
   VIDEO_PROVIDER=prueba
   ```
   - `AMPARA_SECRET`: Railway la genera sola. Después de guardar, ábrela, cópiala y **guárdala en un lugar seguro** (gestor de contraseñas). Si se pierde, nadie puede volver a leer los datos. **Nunca la cambies** después de tener clientes.
   - `RAILWAY_RUN_UID=0`: deja que la app escriba en el disco de Railway. Sin esta línea la app no puede guardar datos.
   - `SETUP_CODE`: un código de al menos 12 caracteres que solo tú conozcas. Sirve una sola vez.
5. **Settings → Networking → Generate Domain**. Te da una dirección gratis tipo `ampara-production.up.railway.app` con candado.
6. Abre `https://TU-DIRECCION/panel/alta`, escribe el código de alta y los datos de la abogada, y escanea el código QR con Google Authenticator en su celular. La página se cierra sola después.
7. Cuando tengas el dominio: **Settings → Networking → Custom Domain → amparaapp.mx**, sigue las instrucciones en tu proveedor de dominio y agrega `APP_URL=https://amparaapp.mx`. Las huellas registradas con la dirección de prueba no pasan al dominio nuevo: cada quien la vuelve a activar.
8. Para cobrar de verdad cambia `PAYMENTS_PROVIDER=transferencia` y agrega `TRANSFER_CLABE`, `TRANSFER_BANK`, `TRANSFER_HOLDER`. Para correos reales, la sección 2b; para videollamadas, `VIDEO_PROVIDER=daily` con `DAILY_API_KEY` y `DAILY_DOMAIN`.

9. **Zona horaria de la agenda**: por defecto los horarios de la abogada están en hora de Sonora. Si ella trabaja desde Tijuana agrega `AGENDA_ZONA=America/Tijuana`; desde Baja California Sur, `AGENDA_ZONA=America/Mazatlan`. Cada cliente ve las horas en la zona de su estado.
10. **Aviso de privacidad**: agrega `AVISO_RESPONSABLE` (nombre completo de la abogada o razón social del despacho), `AVISO_DOMICILIO` y `AVISO_CORREO` (correo para derechos ARCO). Mientras falten, el aviso muestra una alerta roja. Opcionales: `AVISO_ENCARGADO` y `AVISO_CONSERVACION`. Si cambias el texto del aviso en el código, cambia también `AVISO_VERSION` en `lib/privacy.ts`: la app pedirá a cada cliente aceptarlo de nuevo.

11. **Instagram y días libres** (opcionales):
    - `INSTAGRAM_USER=tu_usuario` (sin @): aparece en la página «¿Somos nosotros?» (`/verifica`) como canal oficial.
    - `LAWYER_WHATSAPP=52XXXXXXXXXX`: si lo pones, también aparece ahí, marcado como «solo para coordinar, nunca para cobrar».
    - `AGENDA_DIAS_LIBRES=2026-12-24,2026-12-31,2027-04-01..2027-04-05`: días sin consultas (vacaciones, días personales). Los días de descanso oficiales (1 de enero, 5 de febrero, 21 de marzo, 1 de mayo, 16 de septiembre, 20 de noviembre y 25 de diciembre, en sus lunes cuando toca) ya se bloquean solos.
12. **Links para Instagram** (miden de dónde llega la gente; se ve en el panel, en «De dónde llegan»):
    - Bio: `https://TU-DIRECCION/ig`
    - Para contestar a quien escribe «199»: `https://TU-DIRECCION/199`
    - Otra campaña: `https://TU-DIRECCION/r/nombre` (por ejemplo `/r/tiktok` o `/r/volante-hermosillo`).

Mientras algún servicio siga en `prueba`, la app muestra un aviso amarillo de modo de prueba: no la compartas con clientes reales hasta quitarlo.

(Alternativa con terminal: `node --experimental-strip-types scripts/seed.ts correo@abogada.mx "Lic. Nombre Apellido"`.)

## 2b. Correo del código de entrada (Brevo)
1. Crea tu cuenta en brevo.com.
2. En **Remitentes, dominios e IP → Dominios**, agrega tu dominio (amparaapp.mx) y copia los registros DNS que te da en tu proveedor de dominio. Sin esto los correos caen en spam. No uses un remitente @gmail.com: casi siempre lo bloquean.
3. En **SMTP y API → Claves API**, crea una clave y pégala en `BREVO_API_KEY` (en el servidor, no en el chat).
4. `MAIL_FROM=Ampara <codigos@amparaapp.mx>`.

## 3. (Opcional, después) Conectar Stripe
En Stripe: **Desarrolladores → Webhooks → Agregar destino**
- URL: `https://amparaapp.mx/api/pagos/webhook`
- Eventos: `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.async_payment_failed`, `checkout.session.expired`
- Copia el «signing secret» (empieza con `whsec_`) en `STRIPE_WEBHOOK_SECRET`.
- En **Configuración → Métodos de pago**, activa Tarjetas, OXXO y Transferencias bancarias.

Empieza con las llaves **de prueba** de Stripe (`sk_test_…`) y paga con la tarjeta de prueba `4242 4242 4242 4242`. Cuando todo funcione, cambia a las llaves reales (`sk_live_…`) y registra el webhook otra vez en modo real.

## 4. Antes de recibir al primer cliente real
- [ ] Aviso de privacidad y términos finales, firmados por la abogada (`app/privacidad/page.tsx`).
- [ ] Contrato entre Ampara y la abogada: cuánto le toca de cada consulta, quién responde por qué.
- [ ] Horarios, cupo diario y precios correctos en `lib/config.ts`.
- [ ] Prueba completa con dinero real de $199: agendar, transferir, confirmar en el panel, entrar a la videollamada y resumen.
- [ ] Decidir quién revisa el banco y en qué horario (los clientes esperan su confirmación).
- [ ] Respaldos automáticos del volumen `/data` (Railway → Volumes → Backups) y la `AMPARA_SECRET` guardada aparte.
- [ ] Que una persona desarrolladora revise el código y la configuración antes de abrir al público.

## Lo que la app ya hace sola
- Si hay que devolver un pago (conflicto de interés, cita cancelada), aparece en el panel como «Dinero por devolver a mano». Con transferencia, las devoluciones siempre son a mano.
- La sala de video es privada para cada consulta, admite 2 personas, no graba y se cierra sola al terminar el horario.
- Mientras algún servicio siga en «prueba», la app muestra un aviso amarillo arriba.
