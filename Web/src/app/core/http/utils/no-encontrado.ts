import { effect, inject, Signal, untracked } from '@angular/core';
import { Router } from '@angular/router';
import { Carga } from '../models/carga.model';

/** Enlace sugerido en la página 404. */
export interface SugerenciaNoEncontrado {
  texto: string;
  ruta: string;
  fragmento?: string;
}

/** Lo que una página de detalle le pasa a la 404 al mostrarla en su lugar. */
export interface EstadoNoEncontrado {
  /** La dirección que se pidió, para mostrarla tal cual. */
  ruta: string;
  sugerencias?: SugerenciaNoEncontrado[];
}

/** Dirección interna (sin ruta propia) que cae en la página 404 comodín. */
export const RUTA_NO_ENCONTRADO = '/no-encontrado';

/** Sugerencias para cuando un comprobante o una factura no existe. */
export const SUGERENCIAS_REGISTROS: SugerenciaNoEncontrado[] = [
  { texto: 'Gastos', ruta: '/gastos' },
  { texto: 'Ingresos', ruta: '/ingresos' },
  { texto: 'Facturas', ruta: '/facturacion' },
];

/**
 * Si la carga de un registro termina en "no encontrado" (404 o 403), muestra la página 404 en su lugar.
 * La barra del navegador conserva la dirección pedida y "Volver atrás" regresa a la página anterior.
 * Debe llamarse en un contexto de inyección (inicializador de campo o constructor).
 */
export function mostrar404SiNoExiste(
  carga: Signal<Carga<unknown>>,
  sugerencias: SugerenciaNoEncontrado[] = SUGERENCIAS_REGISTROS,
): void {
  const router = inject(Router);
  effect(() => {
    if (!carga().noEncontrado) return;
    // Si la persona ya va hacia otra página, no se la interrumpe con la 404.
    if (untracked(() => router.currentNavigation())) return;
    const estado: EstadoNoEncontrado = { ruta: router.url.split(/[?#]/)[0], sugerencias };
    void router.navigateByUrl(RUTA_NO_ENCONTRADO, { skipLocationChange: true, state: { ...estado } });
  });
}
