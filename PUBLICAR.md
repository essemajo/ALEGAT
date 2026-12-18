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

## 2. Publicar en Railway
1. Sube el código a GitHub (Claude lo hace en cuanto conectes tu GitHub).
2. En Railway: **New Project → Deploy from GitHub repo → ALEGAT** (tu repositorio). Railway detecta el `Dockerfile` solo.
3. En el servicio: **Settings → Volumes → Add volume**, y móntalo en `/data`. Ahí viven la base de datos y los documentos cifrados. Sin volumen, se borran en cada actualización.
4. **Variables**: copia todas las de `.env.example` y llénalas:
   - `AMPARA_SECRET`: genera una nueva (el comando está en `.env.example`). **Guárdala también en otro lugar seguro**, por ejemplo un gestor de contraseñas. Si se pierde, nadie puede volver a leer los datos.
   - `DATA_DIR=/data`
   - `APP_URL=https://amparaapp.mx`
   - Los datos de la abogada, los datos de tu cuenta para transferencias y las llaves de Brevo y Daily.
   - `PAYMENTS_PROVIDER=transferencia`, `MAIL_PROVIDER=brevo`, `VIDEO_PROVIDER=daily`.
5. **Settings → Networking → Custom domain**: agrega tu dominio y sigue las instrucciones para tu proveedor de dominio.
6. Crea la cuenta de la abogada una sola vez. En Railway abre la terminal del servicio y escribe:
   `node --experimental-strip-types scripts/seed.ts correo@abogada.mx "Lic. Nombre Apellido"`
   Escribe la contraseña (12 caracteres o más). La abogada agrega la clave que aparece a su app de autenticación (Google Authenticator o similar).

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
