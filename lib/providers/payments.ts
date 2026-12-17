import { randomUUID } from 'node:crypto';

// Proveedor de pagos tipo marketplace. La app nunca recibe ni guarda números de tarjeta:
// el proveedor real muestra su propio formulario y nos avisa el resultado.
export type Method = 'tarjeta' | 'oxxo' | 'spei';
export interface Checkout { ref: string; status: 'pagado' | 'pendiente'; instructions?: string }
export interface PaymentsProvider {
  name: string;
  charge(amountCents: number, method: Method, description: string): Promise<Checkout>;
  refund(ref: string, amountCents: number): Promise<void>;
}

const testProvider: PaymentsProvider = {
  name: 'prueba',
  async charge(_amount, method) {
    const ref = 'prueba_' + randomUUID();
    if (method === 'tarjeta') return { ref, status: 'pagado' };
    if (method === 'oxxo') return { ref, status: 'pendiente', instructions: 'Referencia OXXO de prueba: 9300 0000 0000 0000' };
    return { ref, status: 'pendiente', instructions: 'CLABE de prueba: 000 000 00000000000 0' };
  },
  async refund() {},
};

export function payments(): PaymentsProvider {
  const p = process.env.PAYMENTS_PROVIDER || 'prueba';
  if (p === 'prueba') return testProvider;
  throw new Error(`Proveedor de pagos «${p}» no configurado todavía.`);
}
