import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideLock } from '@lucide/angular';
import { NOMBRE_APP } from '@core/ui';
import { Credito, Marca } from '@shared/components';
import { PASOS_LANDING } from './landing-datos';
import { LandingMovil } from './landing-movil';
import { PlanesLanding } from './planes';
import { PreguntasLanding } from './preguntas';
import { RecorridoFactura } from './recorrido-factura';
import { VistaAppEscritorio } from './vista-app-escritorio';

/**
 * Landing pública. Explica una sola idea: reenvías tus facturas, Nudo las revisa con el SRI y sabes qué
 * declarar. Los teléfonos ven su propia versión (LandingMovil).
 */
@Component({
  selector: 'app-landing',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LandingMovil,
    RecorridoFactura,
    VistaAppEscritorio,
    PlanesLanding,
    PreguntasLanding,
    RouterLink,
    Marca,
    Credito,
    LucideLock,
  ],
  templateUrl: './landing.html',
})
export class Landing {
  protected readonly nombre = NOMBRE_APP;
  protected readonly anio = new Date().getFullYear();
  protected readonly pasos = PASOS_LANDING;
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
}
