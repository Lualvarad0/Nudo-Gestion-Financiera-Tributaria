import { PlanesLanding } from './planes';
import { PreguntasLanding } from './preguntas';
import { LandingMovil } from './landing-movil';
import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  LucideCalculator,
  LucideCalendarCheck,
  LucideChartPie,
  LucideHandCoins,
  LucideLock,
  LucideMail,
  LucideMenu,
  LucideScale,
  LucideShieldCheck,
  LucideLandmark,
  LucideFileText,
  LucideUsers,
  LucideWallet,
  LucideX,
} from '@lucide/angular';
import { CANASTA_ENERO, calcularTope } from '@core/perfil';
import { NOMBRE_APP } from '@core/ui';
import { ETIQUETA_PLAN, FUNCIONES_LANDING, PASOS_LANDING, SEGURIDAD_LANDING } from './landing-datos';
import { Credito, Marca } from '@shared/components';
import { DineroPipe } from '@shared/pipes';
import { DemoPanel } from './demo-panel';
import { FlujoFacturas } from './flujo-facturas';
/** Landing pública: hero con vista previa del panel + secciones de producto (todo en código, sin imágenes). */
@Component({
  selector: 'app-landing',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LandingMovil,
    PlanesLanding,
    PreguntasLanding,
    RouterLink,
    Marca,
    Credito,
    DemoPanel,
    FlujoFacturas,
    DineroPipe,
    LucideMail,
    LucideHandCoins,
    LucideChartPie,
    LucideScale,
    LucideCalculator,
    LucideCalendarCheck,
    LucideWallet,
    LucideFileText,
    LucideLandmark,
    LucideUsers,
    LucideShieldCheck,
    LucideLock,
    LucideMenu,
    LucideX,
  ],
  templateUrl: './landing.html',
})
export class Landing {
  protected readonly nombre = NOMBRE_APP;
  protected readonly anio = new Date().getFullYear();
  /** Teléfonos ven su propia landing (LandingMovil); tabletas y computadoras, esta. */
  protected readonly esMovil = signal(false);

  constructor() {
    if (typeof matchMedia === 'undefined') return;
    const consulta = matchMedia('(max-width: 767px)');
    this.esMovil.set(consulta.matches);
    const alCambiar = (e: MediaQueryListEvent) => this.esMovil.set(e.matches);
    consulta.addEventListener('change', alCambiar);
    inject(DestroyRef).onDestroy(() => consulta.removeEventListener('change', alCambiar));
  }

  /** Menú a pantalla completa en móvil. */
  protected readonly menuAbierto = signal(false);

  /** Tope real del año en curso (canasta de enero del INEC), si ya está registrado. */
  protected readonly tope = calcularTope(
    Math.max(...Object.keys(CANASTA_ENERO).map(Number)),
    0,
    false,
  );

  protected readonly pasos = PASOS_LANDING;

  protected readonly funciones = FUNCIONES_LANDING;

  protected readonly etiquetaPlan = ETIQUETA_PLAN;

  protected readonly seguridad = SEGURIDAD_LANDING;
}
