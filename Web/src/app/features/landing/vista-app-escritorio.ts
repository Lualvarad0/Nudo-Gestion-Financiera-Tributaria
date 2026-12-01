import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  LucideCalculator,
  LucideChartPie,
  LucideCircleCheck,
  LucideFileText,
  LucideHandCoins,
  LucideHouse,
  LucideInbox,
  LucideLoader,
  LucideReceipt,
} from '@lucide/angular';
import { Marca } from '@shared/components';
import { DineroPipe } from '@shared/pipes';
import { Contador } from './contador';
import { crearLlegadas, TOPE_DEMO } from './llegadas-demo';

/**
 * Maqueta de la app en escritorio para el hero: la ventana del Resumen del mes, a la que llegan facturas
 * por correo, se verifican con el SRI y suman al deducible del año. Datos de ejemplo.
 */
@Component({
  selector: 'app-vista-app-escritorio',
  host: { class: 'block', 'aria-hidden': 'true' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    Marca,
    Contador,
    DineroPipe,
    LucideHouse,
    LucideReceipt,
    LucideHandCoins,
    LucideFileText,
    LucideCalculator,
    LucideChartPie,
    LucideInbox,
    LucideCircleCheck,
    LucideLoader,
  ],
  template: `
    <div class="overflow-hidden rounded-xl bg-card shadow-dashboard">
      <!-- Barra de la ventana -->
      <div class="flex h-10 items-center gap-2 border-b border-border bg-muted px-4">
        <span class="size-2.5 rounded-full bg-border"></span>
        <span class="size-2.5 rounded-full bg-border"></span>
        <span class="size-2.5 rounded-full bg-border"></span>
        <span
          class="mx-auto rounded-md bg-card px-3 py-0.5 font-mono text-[11px] text-muted-fg"
          >app.nudo.ec/resumen</span
        >
      </div>

      <div class="grid grid-cols-[190px_1fr] text-left">
        <!-- Menú lateral -->
        <aside class="border-r border-border bg-card p-4">
          <app-marca [tamano]="22" />
          <nav class="mt-6 space-y-1 text-[13px]">
            @for (m of menu; track m.texto; let i = $index) {
              <span
                class="flex items-center gap-2.5 rounded-md px-2.5 py-1.5"
                [class]="i === 0 ? 'bg-primary-soft font-medium text-primary' : 'text-muted-fg'"
              >
                @switch (m.icono) {
                  @case ('resumen') {
                    <svg lucideHouse class="size-4"></svg>
                  }
                  @case ('gastos') {
                    <svg lucideReceipt class="size-4"></svg>
                  }
                  @case ('ingresos') {
                    <svg lucideHandCoins class="size-4"></svg>
                  }
                  @case ('facturas') {
                    <svg lucideFileText class="size-4"></svg>
                  }
                  @default {
                    <svg lucideCalculator class="size-4"></svg>
                  }
                }
                {{ m.texto }}
              </span>
            }
          </nav>
        </aside>

        <!-- Contenido: Resumen de octubre -->
        <div class="min-w-0 bg-bg p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-lg font-semibold text-fg">Resumen de octubre</p>
              <p class="text-xs text-muted-fg">Datos de ejemplo</p>
            </div>
            <span
              class="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-2.5 py-1 text-xs text-muted-fg"
            >
              <svg lucideInbox class="size-3.5 text-success"></svg> Buzón activo
            </span>
          </div>

          <!-- Cifras del mes -->
          <div class="mt-5 grid grid-cols-4 gap-3">
            @for (k of cifras; track k.texto) {
              <div class="rounded-lg border border-border bg-card p-3.5">
                <p class="text-[11px] text-muted-fg">{{ k.texto }}</p>
                <p class="mt-1 text-[17px] font-semibold tracking-tight text-fg tabular-nums">
                  {{ k.valor | dinero }}
                </p>
              </div>
            }
          </div>

          <div class="mt-4 grid grid-cols-[1.45fr_1fr] gap-4">
            <!-- Facturas que llegan -->
            <div class="rounded-lg border border-border bg-card">
              <p class="flex items-center justify-between border-b border-border px-4 py-2.5 text-xs">
                <span class="font-semibold text-fg">Facturas recibidas</span>
                <span class="text-muted-fg">Llegan por correo</span>
              </p>
              <ul class="divide-y divide-border">
                @for (f of llegadas.facturas(); track f.id) {
                  <li class="flex items-center gap-3 px-4 py-2.5 text-[13px] animate-resaltar">
                    <div class="min-w-0 flex-1">
                      <p class="truncate font-medium text-fg">{{ f.emisor }}</p>
                      <p class="text-[11px] text-muted-fg">{{ f.categoria }} · deducible</p>
                    </div>
                    @if (llegadas.verificando() === f.id) {
                      <span class="inline-flex items-center gap-1 text-[11px] text-muted-fg">
                        <svg lucideLoader class="size-3.5 animate-spin"></svg> Verificando
                      </span>
                    } @else {
                      <span class="inline-flex items-center gap-1 text-[11px] font-medium text-success">
                        <svg lucideCircleCheck class="size-3.5"></svg> SRI
                      </span>
                    }
                    <span class="w-20 text-right font-semibold text-fg tabular-nums">{{
                      f.monto | dinero
                    }}</span>
                  </li>
                }
              </ul>
            </div>

            <!-- Deducible del año -->
            <div class="rounded-lg border border-border bg-card p-4">
              <p class="flex items-center gap-1.5 text-xs font-semibold text-fg">
                <svg lucideChartPie class="size-3.5 text-brand"></svg> Gastos deducibles 2026
              </p>
              <p class="mt-3 text-2xl font-semibold tracking-tight text-fg tabular-nums">
                <app-contador [valor]="llegadas.deducible()" />
              </p>
              <p class="text-[11px] text-muted-fg">de {{ tope | dinero }} posibles</p>
              <div class="mt-3 h-1.5 overflow-hidden rounded-sm bg-muted">
                <div
                  class="h-full bg-brand transition-[width] duration-700 ease-out"
                  [style.width.%]="llegadas.avance()"
                ></div>
              </div>
              <ul class="mt-4 space-y-2 text-[11px]">
                @for (c of categorias; track c.nombre) {
                  <li>
                    <div class="flex justify-between text-muted-fg">
                      <span>{{ c.nombre }}</span><span class="tabular-nums">{{ c.monto | dinero }}</span>
                    </div>
                    <div class="mt-1 h-1 rounded-sm bg-muted">
                      <div class="h-full rounded-sm bg-primary" [style.width.%]="c.parte"></div>
                    </div>
                  </li>
                }
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class VistaAppEscritorio {
  protected readonly llegadas = crearLlegadas(5);
  protected readonly tope = TOPE_DEMO;
  protected readonly menu = [
    { icono: 'resumen', texto: 'Resumen' },
    { icono: 'gastos', texto: 'Gastos' },
    { icono: 'ingresos', texto: 'Ingresos' },
    { icono: 'facturas', texto: 'Facturación' },
    { icono: 'impuestos', texto: 'Impuestos' },
  ] as const;
  protected readonly cifras = [
    { texto: 'Ingresos del mes', valor: 3967.5 },
    { texto: 'Gastos del mes', valor: 856.06 },
    { texto: 'IVA a pagar', valor: 312.4 },
    { texto: 'Te queda', valor: 2799.04 },
  ];
  protected readonly categorias = [
    { nombre: 'Vivienda', monto: 1800, parte: 100 },
    { nombre: 'Salud', monto: 720, parte: 40 },
    { nombre: 'Alimentación', monto: 520, parte: 29 },
    { nombre: 'Educación', monto: 180, parte: 10 },
  ];
}
