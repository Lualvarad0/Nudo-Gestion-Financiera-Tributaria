import { ChangeDetectionStrategy, Component, computed, DestroyRef, inject, signal } from '@angular/core';
import {
  LucideCheck,
  LucideHeartPulse,
  LucideLoader,
  LucideMail,
  LucideShieldCheck,
} from '@lucide/angular';
import { Contador } from './contador';

/** Los cuatro momentos que vive una factura dentro de Nudo. */
const PASOS = [
  { titulo: 'Llega a tu correo', texto: 'Reenvías la factura a tu buzón de Nudo.' },
  { titulo: 'El SRI la verifica', texto: 'Comprobamos que sea auténtica y esté a tu nombre.' },
  { titulo: 'Se clasifica sola', texto: 'Queda como gasto de salud, deducible.' },
  { titulo: 'Suma a tu deducible', texto: 'Ves cuánto llevas y cuánto te falta.' },
] as const;

const DURACION_PASO = 2600;
const DEDUCIBLE_ANTES = 1240;
const MONTO = 24.8;

/**
 * Animación de la landing en móvil: una sola factura recorre los cuatro pasos (correo → SRI →
 * categoría → deducible) en bucle. Reemplaza en pantallas pequeñas a la demo del panel y al diagrama
 * del flujo, que no caben. Con "reducir movimiento" los pasos cambian sin desplazamientos.
 */
@Component({
  selector: 'app-recorrido-factura',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Contador, LucideMail, LucideShieldCheck, LucideLoader, LucideCheck, LucideHeartPulse],
  template: `
    <div class="rounded-2xl border border-border bg-muted p-4">
      <!-- Escenario -->
      <div class="relative h-[284px] overflow-hidden rounded-xl border border-border bg-card p-4">
        <p class="flex items-center justify-between text-xs text-muted-fg">
          <span>Octubre · ejemplo</span>
          <span class="flex items-center gap-1.5">
            <span class="size-1.5 rounded-full bg-primary"></span> En vivo
          </span>
        </p>

        @for (c of [ciclo()]; track c) {
          <!-- La factura -->
          <div
            class="mt-4 rounded-lg border border-border bg-card p-3.5 shadow-dashboard animate-deslizar"
          >
            <div class="flex items-start justify-between gap-3">
              <div class="min-w-0">
                <p class="truncate text-sm font-semibold text-fg">Farmacia del Valle</p>
                <p class="text-xs text-muted-fg">Factura 001-002-000184</p>
              </div>
              <p class="text-sm font-semibold text-fg tabular-nums">$24,80</p>
            </div>

            <!-- Estado de la factura según el paso -->
            <div class="mt-3 flex flex-wrap items-center gap-2 text-xs">
              @if (paso() === 0) {
                <span class="pildora bg-warning-soft text-warning">
                  <svg lucideMail class="size-3.5" aria-hidden="true"></svg> Recibida por correo
                </span>
              } @else if (paso() === 1) {
                <span class="pildora bg-muted text-muted-fg">
                  <svg lucideLoader class="size-3.5 animate-spin" aria-hidden="true"></svg>
                  Verificando con el SRI
                </span>
              } @else {
                <span class="pildora estado-ok">
                  <svg lucideShieldCheck class="size-3.5" aria-hidden="true"></svg> Autorizada por el
                  SRI
                </span>
              }
              @if (paso() >= 2) {
                <span class="pildora bg-primary-soft text-primary animate-deslizar">
                  <svg lucideHeartPulse class="size-3.5" aria-hidden="true"></svg> Salud · deducible
                </span>
              }
            </div>
          </div>
        }

        <!-- Deducible del año -->
        <div
          class="absolute inset-x-4 bottom-4 transition-opacity duration-500"
          [class.opacity-40]="paso() < 3"
        >
          <div class="flex items-baseline justify-between text-xs">
            <span class="text-muted-fg">Gastos deducibles del año</span>
            @if (paso() === 3) {
              <span class="font-medium text-primary animate-aparecer [--desde:6px]">+ $24,80</span>
            }
          </div>
          <p class="mt-1 text-xl font-semibold tracking-tight text-fg tabular-nums">
            <app-contador [valor]="deducible()" />
          </p>
          <div class="mt-2 h-1.5 overflow-hidden rounded-sm bg-muted">
            <div
              class="h-full bg-primary transition-[width] duration-700 ease-out"
              [style.width.%]="paso() === 3 ? 42 : 40"
            ></div>
          </div>
        </div>
      </div>

      <!-- Pasos -->
      <ol class="mt-4 grid grid-cols-4 gap-1.5" aria-hidden="true">
        @for (p of pasos; track p.titulo; let i = $index) {
          <li
            class="h-1 rounded-full transition-colors duration-300"
            [class]="i <= paso() ? 'bg-primary' : 'bg-border'"
          ></li>
        }
      </ol>
      <div class="mt-3 min-h-[52px]" aria-live="polite">
        <p class="text-sm font-semibold text-fg">
          <span class="font-mono text-muted-fg">0{{ paso() + 1 }}</span>
          {{ actual().titulo }}
        </p>
        <p class="mt-0.5 text-sm text-muted-fg">{{ actual().texto }}</p>
      </div>
    </div>
  `,
})
export class RecorridoFactura {
  protected readonly pasos = PASOS;
  protected readonly paso = signal(0);
  /** Cambia en cada vuelta para que la factura vuelva a entrar. */
  protected readonly ciclo = signal(0);
  protected readonly actual = computed(() => PASOS[this.paso()]);
  protected readonly deducible = computed(() =>
    this.paso() === 3 ? DEDUCIBLE_ANTES + MONTO : DEDUCIBLE_ANTES,
  );

  constructor() {
    const reloj = setInterval(() => {
      const siguiente = (this.paso() + 1) % PASOS.length;
      if (siguiente === 0) this.ciclo.update((c) => c + 1);
      this.paso.set(siguiente);
    }, DURACION_PASO);
    inject(DestroyRef).onDestroy(() => clearInterval(reloj));
  }
}
