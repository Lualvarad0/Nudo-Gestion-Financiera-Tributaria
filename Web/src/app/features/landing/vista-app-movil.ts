import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  LucideBell,
  LucideCalculator,
  LucideCircleCheck,
  LucideHouse,
  LucideLoader,
  LucideReceipt,
  LucideSettings,
} from '@lucide/angular';
import { DineroPipe } from '@shared/pipes';
import { Contador } from './contador';
import { crearLlegadas, TOPE_DEMO } from './llegadas-demo';

/**
 * Maqueta de la app en un teléfono para el hero móvil: saldo deducible, facturas que llegan y se verifican
 * con el SRI, y la notificación de cada una. Distinta a la de escritorio a propósito. Datos de ejemplo.
 */
@Component({
  selector: 'app-vista-app-movil',
  host: { class: 'block', 'aria-hidden': 'true' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    Contador,
    DineroPipe,
    LucideBell,
    LucideCircleCheck,
    LucideLoader,
    LucideHouse,
    LucideReceipt,
    LucideCalculator,
    LucideSettings,
  ],
  template: `
    <!-- Teléfono -->
    <div
      class="relative mx-auto h-[560px] w-[282px] overflow-hidden rounded-[46px] border-[9px] border-deep bg-bg shadow-dashboard"
    >
      <!-- Barra de estado -->
      <div class="flex h-9 items-center justify-between px-6 pt-1 text-[11px] font-semibold text-fg">
        <span>9:41</span>
        <span class="h-[22px] w-[84px] rounded-full bg-deep"></span>
        <span class="tabular-nums">100%</span>
      </div>

      <!-- Notificación de factura nueva -->
      <div
        class="absolute inset-x-3 top-10 z-20 flex items-center gap-2.5 rounded-2xl bg-card/95 p-2.5 shadow-dashboard backdrop-blur transition-all duration-500"
        [class]="notificacion() ? 'translate-y-0 opacity-100' : '-translate-y-6 opacity-0'"
      >
        <span class="grid size-8 shrink-0 place-items-center rounded-lg bg-deep">
          <svg lucideBell class="size-4 text-brand"></svg>
        </span>
        <div class="min-w-0 text-[11px] leading-tight">
          <p class="font-semibold text-fg">Factura verificada con el SRI</p>
          <p class="truncate text-muted-fg">{{ notificacion()?.emisor }} · {{ notificacion()?.monto | dinero }}</p>
        </div>
      </div>

      <div class="px-4">
        <p class="mt-2 text-[11px] text-muted-fg">Octubre 2026</p>
        <p class="text-[17px] font-semibold text-fg">Hola, Andrea</p>

        <!-- Saldo deducible -->
        <div class="mt-3 rounded-2xl bg-deep p-4 text-white">
          <p class="text-[11px] text-white/65">Puedes deducir este año</p>
          <p class="mt-1 text-[24px] font-semibold tracking-tight tabular-nums">
            <app-contador [valor]="llegadas.deducible()" />
          </p>
          <div class="mt-2.5 h-1.5 overflow-hidden rounded-sm bg-white/15">
            <div
              class="h-full bg-brand transition-[width] duration-700 ease-out"
              [style.width.%]="llegadas.avance()"
            ></div>
          </div>
          <p class="mt-1.5 text-[10px] text-white/55">de {{ tope | dinero }} · rebaja en tu renta</p>
        </div>

        <!-- Facturas -->
        <p class="mt-4 mb-2 flex justify-between text-[11px]">
          <span class="font-semibold text-fg">Facturas recibidas</span>
          <span class="text-muted-fg">Hoy</span>
        </p>
        <ul class="space-y-2">
          @for (f of llegadas.facturas(); track f.id) {
            <li class="flex items-center gap-2.5 rounded-xl bg-card p-2.5 animate-deslizar">
              <span
                class="grid size-8 shrink-0 place-items-center rounded-lg bg-brand-soft text-[11px] font-semibold text-brand-ink"
                >{{ f.emisor.charAt(0) }}</span
              >
              <div class="min-w-0 flex-1 leading-tight">
                <p class="truncate text-[12px] font-medium text-fg">{{ f.emisor }}</p>
                @if (llegadas.verificando() === f.id) {
                  <p class="flex items-center gap-1 text-[10px] whitespace-nowrap text-muted-fg">
                    <svg lucideLoader class="size-3 animate-spin"></svg> Verificando con el SRI
                  </p>
                } @else {
                  <p class="flex items-center gap-1 truncate text-[10px] whitespace-nowrap text-success">
                    <svg lucideCircleCheck class="size-3"></svg> {{ f.categoria }} · deducible
                  </p>
                }
              </div>
              <span class="text-[12px] font-semibold text-fg tabular-nums">{{ f.monto | dinero }}</span>
            </li>
          }
        </ul>
      </div>

      <!-- Barra de pestañas -->
      <nav
        class="absolute inset-x-0 bottom-0 flex justify-around border-t border-border bg-card px-4 pt-2.5 pb-5 text-[9px] text-muted-fg"
      >
        <span class="flex flex-col items-center gap-0.5 text-primary">
          <svg lucideHouse class="size-[18px]"></svg> Inicio
        </span>
        <span class="flex flex-col items-center gap-0.5">
          <svg lucideReceipt class="size-[18px]"></svg> Gastos
        </span>
        <span class="flex flex-col items-center gap-0.5">
          <svg lucideCalculator class="size-[18px]"></svg> Impuestos
        </span>
        <span class="flex flex-col items-center gap-0.5">
          <svg lucideSettings class="size-[18px]"></svg> Ajustes
        </span>
      </nav>
    </div>
  `,
})
export class VistaAppMovil {
  protected readonly llegadas = crearLlegadas(4);
  protected readonly tope = TOPE_DEMO;
  /** Al terminar la verificación, la factura aparece un instante como notificación. */
  protected readonly notificacion = this.llegadas.recienVerificada;
}
