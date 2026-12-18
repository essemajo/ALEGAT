'use client';
import { Fragment, useActionState } from 'react';
import { calificar } from '@/app/actions';
import { Icon, I } from './icons';

// Cierre memorable (regla pico-final): la experiencia termina con un gesto sencillo y un agradecimiento.
export function Calificar({ cita }: { cita: string }) {
  const [state, action, pending] = useActionState(calificar, undefined);
  if (state?.ok) return <div className="nota verde" role="status" style={{ textAlign: 'center' }}>{state.ok}</div>;
  return (
    <form action={action} className="tarjeta" style={{ textAlign: 'center' }}>
      <input type="hidden" name="cita" value={cita} />
      <h2 className="etq">¿Cómo te sentiste con tu consulta?</h2>
      <div className="estrellas" role="radiogroup" aria-label="Calificación" style={{ margin: '12px 0' }}>
        {[5, 4, 3, 2, 1].map((n) => (
          <Fragment key={n}>
            <input type="radio" id={`e${n}`} name="estrellas" value={n} required />
            <label htmlFor={`e${n}`} aria-label={`${n} estrella${n > 1 ? 's' : ''}`}><Icon d={I.star} size={34} /></label>
          </Fragment>
        ))}
      </div>
      <textarea name="comentario" className="input" maxLength={500} placeholder="Si quieres, cuéntanos algo (opcional y privado)" style={{ minHeight: 64 }} />
      {state?.error && <p className="error" role="alert">{state.error}</p>}
      <button className="btn" style={{ marginTop: 10 }} disabled={pending}>{pending ? 'Un momento…' : 'Enviar'}</button>
    </form>
  );
}
