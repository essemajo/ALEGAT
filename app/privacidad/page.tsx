import { Top } from '@/components/ui';

export default function Privacidad() {
  return (
    <main className="app">
      <Top title="Aviso de privacidad" back="/registro" />
      <div className="cuerpo" style={{ lineHeight: 1.6 }}>
        <div className="nota rojo">Borrador. El texto final lo redacta y firma la abogada o un despacho antes de abrir la app al público.</div>
        <p><b>Responsable:</b> [NOMBRE O RAZÓN SOCIAL], con domicilio en [DOMICILIO].</p>
        <p><b>Datos que pedimos:</b> celular, estado, nombre (opcional), el tema de tu consulta, el nombre de la otra parte (opcional) y los documentos que subas. Algunos pueden ser datos sensibles.</p>
        <p><b>Para qué:</b> agendar y dar tu consulta, cobrarla y revisar conflictos de interés. Promociones solo si las aceptas.</p>
        <p><b>Cómo los cuidamos:</b> todo se guarda cifrado; tu celular y tu nombre se guardan separados de tu caso; tu abogada ve solo un alias si eliges consulta anónima; cada vez que alguien abre tu expediente queda registrado y tú lo ves.</p>
        <p><b>Con quién se comparten:</b> el proveedor de pagos (no vemos tu tarjeta), el de SMS y el de videollamadas, solo para dar el servicio.</p>
        <p><b>Tus derechos ARCO:</b> puedes pedir acceso, corrección, cancelación u oposición en [CORREO DE CONTACTO]. Respondemos en [PLAZO].</p>
        <p><b>Conservación:</b> [PLAZO DE CONSERVACIÓN].</p>
      </div>
    </main>
  );
}
