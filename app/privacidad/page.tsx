import Link from 'next/link';
import { Top } from '@/components/ui';
import { AVISO_FECHA, aviso } from '@/lib/privacy.ts';

export const dynamic = 'force-dynamic';

// Aviso de privacidad integral. Ley Federal de Protección de Datos Personales en Posesión de los Particulares
// (DOF 20-03-2025, última reforma DOF 14-11-2025). Los números de artículo se citan para facilitar la revisión legal.
function encargados(): string[] {
  const l = ['Railway (Estados Unidos): servidor donde vive la app y se guardan tus datos, cifrados.'];
  const mail = process.env.MAIL_PROVIDER;
  if (mail === 'brevo') l.push('Brevo (Francia): envío del código de entrada a tu correo.');
  if (mail === 'resend') l.push('Resend (Estados Unidos): envío del código de entrada a tu correo.');
  if (process.env.VIDEO_PROVIDER === 'daily') l.push('Daily (Estados Unidos): videollamadas y llamadas; no se graban.');
  if (process.env.PAYMENTS_PROVIDER === 'stripe') l.push('Stripe (Estados Unidos): cobro con tarjeta u OXXO; nosotros no vemos ni guardamos tu tarjeta.');
  return l;
}

export default function Privacidad() {
  const a = aviso();
  const H = ({ id, children }: { id?: string; children: React.ReactNode }) => <h2 id={id} className="serif" style={{ fontSize: 22, margin: '18px 0 4px' }}>{children}</h2>;
  return (
    <main className="app">
      <Top title="Aviso de privacidad" back="/registro" />
      <div className="cuerpo" style={{ lineHeight: 1.6 }}>
        {a.faltan.length > 0 && <div className="nota rojo">Faltan datos del responsable ({a.faltan.join(', ')}). No abras la app al público hasta completarlos y hasta que la abogada revise este texto.</div>}
        <p className="ayuda" style={{ margin: 0 }}>Aviso de privacidad integral · Última actualización: {AVISO_FECHA}</p>

        <H>1. Quién es responsable de tus datos</H>
        <p><b>{a.responsable}</b>, con domicilio en {a.domicilio}, es responsable del tratamiento de tus datos personales en Ampara. Para cualquier tema de privacidad escribe a <b>{a.correo}</b>; ahí te atiende {a.encargado}, designada para dar trámite a tus solicitudes.</p>

        <H>2. Qué datos tratamos</H>
        <ul>
          <li><b>Identificación y contacto:</b> correo electrónico, estado donde vives y, si lo das, tu nombre. Si eliges consulta por WhatsApp, tu número de celular, que solo ve la abogada para marcarte (aunque la consulta sea anónima).</li>
          <li><b>Cómo nos conociste:</b> si llegas por un enlace nuestro (por ejemplo, el de Instagram), guardamos solo esa etiqueta para saber qué publicaciones ayudan a la gente. No usamos rastreadores de terceros.</li>
          <li><b>De tu caso:</b> el tema de tu consulta, lo que escribas en mensajes, los documentos que subas y el resumen que te entregue la abogada.</li>
          <li><b>De otras personas:</b> si lo das, el nombre de la otra parte de tu asunto, solo para revisar que la abogada no tenga conflicto de interés.</li>
          <li><b>Patrimoniales o financieros:</b> monto, forma y estado de tus pagos y la referencia de tu transferencia, y lo que tu caso revele sobre bienes, deudas o ingresos. <b>No guardamos números de tarjeta ni de cuenta bancaria.</b></li>
          <li><b>De seguridad:</b> el tipo de dispositivo (por ejemplo «iPhone · Safari»), fechas de acceso, tu PIN en forma irreversible, la llave pública de huella o cara y el registro de quién abrió tu expediente. Tu huella y tu cara nunca salen de tu celular.</li>
        </ul>
        <p><b>Datos sensibles.</b> Según tu caso, puedes compartir datos que la ley considera sensibles: estado de salud, vida sexual, creencias religiosas o morales, origen étnico, opiniones políticas o información genética. Los tratamos solo con tu <b>consentimiento expreso</b>, que das al marcar la casilla correspondiente y confirmar con el código enviado a tu correo, y solo lo indispensable para tu asesoría.</p>

        <H>3. Para qué los usamos</H>
        <p><b>Finalidades necesarias</b> para darte el servicio (no requieren consentimiento adicional porque derivan de la relación que estableces con nosotros):</p>
        <ul>
          <li>Crear tu cuenta y verificar que eres tú.</li>
          <li>Agendar, dar y dar seguimiento a tu consulta legal por video, llamada o chat.</li>
          <li>Revisar conflictos de interés antes de confirmar la consulta.</li>
          <li>Cobrar, confirmar pagos y hacer devoluciones.</li>
          <li>Guardar tus documentos y entregarte el resumen de la consulta.</li>
          <li>Proteger tu cuenta y tu expediente, y cumplir obligaciones legales.</li>
        </ul>
        <p><b>Finalidad que requiere tu consentimiento:</b> enviarte promociones. Es opcional; si no marcaste la casilla no te las mandamos, y puedes quitarlas cuando quieras en «Mis datos». Negarte no afecta tu consulta.</p>
        <p>No vendemos tus datos, no los usamos para publicidad de terceros y no tomamos decisiones sobre ti de forma automática.</p>

        <H>4. Cómo puedes limitar el uso de tus datos</H>
        <ul>
          <li><b>Consulta anónima:</b> la abogada ve solo un alias, como «Cliente 4821», y no tu correo ni tu nombre.</li>
          <li><b>Tus documentos:</b> puedes borrarlos en cualquier momento.</li>
          <li><b>Promociones:</b> actívalas o quítalas en «Mis datos».</li>
          <li><b>Revisar quién vio tu expediente:</b> cada acceso queda registrado y lo puedes ver.</li>
          <li><b>Revocar tu consentimiento:</b> escribe a {a.correo}. La revocación no tiene efectos hacia atrás y, si se refiere a los datos de tu caso, implica que ya no podamos atenderlo.</li>
        </ul>

        <H>5. Con quién se comparten</H>
        <p>Para operar, usamos proveedores que tratan datos <b>solo por nuestra cuenta</b> (encargados), sin usarlos para sus propios fines:</p>
        <ul>{encargados().map((x) => <li key={x}>{x}</li>)}</ul>
        <p><b>WhatsApp.</b> Si eliges consulta por WhatsApp, la llamada pasa por WhatsApp (Meta), que trata tus datos con su propio aviso de privacidad. Por eso te pedimos subir tus documentos aquí en la app y no por WhatsApp.</p>
        <p>Algunos de estos servidores están fuera de México. Además, el proveedor del servidor puede conservar registros técnicos de conexión (como la dirección IP) por seguridad.</p>
        <p><b>No hacemos transferencias que requieran tu consentimiento.</b> Solo compartiríamos tus datos con terceros en los casos en que la ley lo permite sin él, por ejemplo por orden de autoridad competente o para la defensa de un derecho en un proceso judicial.</p>
        <p>La abogada está obligada al <b>secreto profesional</b> respecto de todo lo que le confíes.</p>

        <H>6. Cómo los protegemos</H>
        <p>Todo se guarda cifrado. Tu correo y tu nombre se guardan separados de tu caso. Las consultas son en salas privadas que no se graban. Si ocurre una vulneración de seguridad que afecte de forma significativa tus derechos, te avisaremos de inmediato para que puedas protegerte.</p>

        <H>7. Cuánto tiempo los conservamos</H>
        <p>Conservamos tus datos durante {a.conservacion}. Cuando pidas cancelarlos, primero se bloquean: solo se guardan para atender posibles responsabilidades legales hasta que estas prescriban, sin otro uso, y después se eliminan y te avisamos.</p>

        <H id="arco">8. Tus derechos ARCO</H>
        <p>Puedes pedir <b>Acceso</b> a tus datos, su <b>Rectificación</b> si están mal, su <b>Cancelación</b> o <b>Oponerte</b> a su uso. Escribe a <b>{a.correo}</b> con:</p>
        <ul>
          <li>Tu nombre y un medio para responderte (puede ser tu correo).</li>
          <li>Una identificación tuya o, si es tu representante, la que acredite su identidad y representación.</li>
          <li>Qué derecho quieres ejercer y sobre qué datos. Si es rectificación, qué hay que corregir y el documento que lo respalde.</li>
          <li>Cualquier dato que ayude a ubicar tu información, como el alias que ves en la app.</li>
        </ul>
        <p>Te respondemos en un máximo de <b>20 días</b> y, si procede, lo hacemos efectivo en los <b>15 días</b> siguientes. Estos plazos pueden ampliarse una sola vez por un periodo igual si el caso lo justifica. Es <b>gratis</b>; solo podrían cobrarse costos de copias o envío. Además, en la app puedes ver tus datos en «Mis datos».</p>
        <p>Si no te respondemos o no estás de acuerdo con la respuesta, puedes acudir a la <b>Secretaría Anticorrupción y Buen Gobierno</b>, autoridad en materia de protección de datos personales, dentro de los 15 días siguientes a nuestra respuesta.</p>

        <H>9. Cookies</H>
        <p>Usamos solo cookies necesarias para que funcione tu sesión y mantenerla segura. No usamos cookies de publicidad ni de rastreo.</p>

        <H>10. Menores de edad</H>
        <p>Ampara es para personas mayores de 18 años. Si un asunto involucra a una persona menor de edad, la consulta debe hacerla quien tenga su representación legal.</p>

        <H>11. Cambios a este aviso</H>
        <p>Si cambiamos este aviso, te lo mostraremos en la app la próxima vez que entres, con la fecha de actualización, y te pediremos aceptarlo antes de continuar. También lo publicaremos en esta página.</p>

        <H id="terminos">Términos del servicio</H>
        <ul>
          <li>La consulta es orientación legal con una abogada con cédula profesional verificada. No sustituye a un juicio ni a un trámite ante autoridad.</li>
          <li>Si estás en peligro, llama al 911.</li>
          <li>La consulta se confirma cuando se recibe el pago y se descarta un conflicto de interés. Si hay conflicto y no se puede atender, se devuelve el pago.</li>
        </ul>
        <p className="ayuda">Este texto debe revisarlo la abogada o un despacho antes de abrir la app al público.</p>
        <p><Link href="/registro">Volver</Link></p>
      </div>
    </main>
  );
}
