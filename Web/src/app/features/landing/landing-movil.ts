import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideCheck, LucideChevronDown, LucideLock } from '@lucide/angular';
import { Periodicidad, PLANES } from '@core/suscripcion';
import { NOMBRE_APP } from '@core/ui';
import { Credito, Marca } from '@shared/components';
import { PASOS_LANDING } from './landing-datos';
import { PreguntasLanding } from './preguntas';
import { RecorridoFactura } from './recorrido-factura';

/**
 * Landing para teléfonos: una experiencia propia con barra fija, la factura que muestra lo que hace
 * Nudo, tres pasos, el plan a la vista y un botón de registro siempre a mano.
 */
@Component({
  selector: 'app-landing-movil',
  host: { class: 'block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterLink,
    Marca,
    Credito,
    RecorridoFactura,
    PreguntasLanding,
    LucideLock,
    LucideCheck,
    LucideChevronDown,
  ],
  templateUrl: './landing-movil.html',
})
export class LandingMovil {
  protected readonly nombre = NOMBRE_APP;
  protected readonly anio = new Date().getFullYear();
  protected readonly pasos = PASOS_LANDING;

  // ---- Planes ----
  protected readonly planes = PLANES;
  protected readonly opcionesPago: readonly Periodicidad[] = ['Mensual', 'Anual'];
  protected readonly periodicidad = signal<Periodicidad>('Mensual');
  protected readonly planElegido = signal(PLANES.find((p) => p.destacado)?.id ?? PLANES[0].id);
  protected readonly plan = computed(() => PLANES.find((p) => p.id === this.planElegido())!);
  protected readonly verTodo = signal(false);
  protected readonly beneficios = computed(() =>
    this.verTodo() ? this.plan().incluye : this.plan().incluye.slice(0, 4),
  );
  protected readonly precio = computed(() =>
    this.periodicidad() === 'Anual' ? this.plan().precioAnual : this.plan().precio,
  );
  protected readonly periodo = computed(() => {
    if (!this.plan().periodo) return '';
    return this.periodicidad() === 'Anual' ? '/año + IVA' : this.plan().periodo;
  });
  protected readonly parametrosPlan = computed(() => {
    const p = this.plan();
    return p.periodo ? { plan: p.id, periodicidad: this.periodicidad() } : { plan: p.id };
  });

  protected elegirPlan(id: (typeof PLANES)[number]['id']): void {
    this.planElegido.set(id);
    this.verTodo.set(false);
  }

  // ---- Barra superior y botón fijo inferior ----
  /** La barra superior gana borde al bajar. */
  protected readonly conBorde = signal(false);
  /** El botón inferior aparece cuando el botón del hero sale de la pantalla. */
  protected readonly mostrarBarraInferior = signal(false);
  private readonly ctaHero = viewChild<ElementRef<HTMLElement>>('ctaHero');

  constructor() {
    const destruir = inject(DestroyRef);
    afterNextRender(() => {
      const alBajar = () => this.conBorde.set(window.scrollY > 8);
      window.addEventListener('scroll', alBajar, { passive: true });
      destruir.onDestroy(() => window.removeEventListener('scroll', alBajar));

      const cta = this.ctaHero()?.nativeElement;
      if (!cta || typeof IntersectionObserver === 'undefined') return;
      const observador = new IntersectionObserver(([e]) =>
        // Solo cuando quedó arriba (ya se pasó), no antes de llegar a él.
        this.mostrarBarraInferior.set(!e.isIntersecting && e.boundingClientRect.top < 0),
      );
      observador.observe(cta);
      destruir.onDestroy(() => observador.disconnect());
    });
  }
}
