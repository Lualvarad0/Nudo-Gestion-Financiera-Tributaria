import { computed, DestroyRef, inject, signal } from '@angular/core';

/** Categorías de gasto personal que muestran las maquetas (mismas que la app). */
export type CategoriaDemo = 'Vivienda' | 'Salud' | 'Alimentación' | 'Educación' | 'Vestimenta';

export interface FacturaDemo {
  id: number;
  emisor: string;
  categoria: CategoriaDemo;
  monto: number;
}

/** Facturas de ejemplo que "llegan" a las maquetas de la landing, en este orden y en bucle. */
const FACTURAS: readonly Omit<FacturaDemo, 'id'>[] = [
  { emisor: 'Farmacia del Valle', categoria: 'Salud', monto: 24.8 },
  { emisor: 'Supermercado La Colina', categoria: 'Alimentación', monto: 86.35 },
  { emisor: 'Inmobiliaria Andes', categoria: 'Vivienda', monto: 450 },
  { emisor: 'Colegio San Marcos', categoria: 'Educación', monto: 180 },
  { emisor: 'Clínica Norte', categoria: 'Salud', monto: 65 },
  { emisor: 'Almacenes Quito', categoria: 'Vestimenta', monto: 42.9 },
];

/** Lo deducido en el año antes de las facturas de la demo, y el tope de ejemplo. */
export const DEDUCIBLE_INICIAL = 3220;
export const TOPE_DEMO = 5752.6;

const INTERVALO = 3200;
const VERIFICACION = 1300;
const AVISO = 1600;

/**
 * Estado compartido de las maquetas: cada pocos segundos llega una factura nueva, se queda unos instantes
 * "verificando con el SRI" y luego suma al deducible. Debe llamarse en el constructor de un componente.
 */
export function crearLlegadas(visibles: number) {
  let siguiente = 0;
  let id = 0;
  const tomar = (): FacturaDemo => {
    const f = { ...FACTURAS[siguiente % FACTURAS.length], id: ++id };
    siguiente++;
    return f;
  };

  const facturas = signal<FacturaDemo[]>(Array.from({ length: visibles }, tomar).reverse());
  const verificando = signal<number | null>(null);
  /** La factura que se acaba de verificar, durante un instante (para la notificación del teléfono). */
  const recienVerificada = signal<FacturaDemo | null>(null);
  const sumado = signal(0);
  const pendientes = new Set<ReturnType<typeof setTimeout>>();
  const despues = (ms: number, fn: () => void) => {
    const t = setTimeout(() => {
      pendientes.delete(t);
      fn();
    }, ms);
    pendientes.add(t);
  };

  const reloj = setInterval(() => {
    const nueva = tomar();
    facturas.update((lista) => [nueva, ...lista].slice(0, visibles));
    verificando.set(nueva.id);
    despues(VERIFICACION, () => {
      verificando.set(null);
      recienVerificada.set(nueva);
      sumado.update((s) => (s + nueva.monto > TOPE_DEMO - DEDUCIBLE_INICIAL ? 0 : s + nueva.monto));
      despues(AVISO, () => recienVerificada.set(null));
    });
  }, INTERVALO);
  inject(DestroyRef).onDestroy(() => {
    clearInterval(reloj);
    pendientes.forEach(clearTimeout);
  });

  const deducible = computed(() => DEDUCIBLE_INICIAL + sumado());
  const avance = computed(() => Math.min(100, (deducible() / TOPE_DEMO) * 100));
  return { facturas, verificando, recienVerificada, deducible, avance };
}
