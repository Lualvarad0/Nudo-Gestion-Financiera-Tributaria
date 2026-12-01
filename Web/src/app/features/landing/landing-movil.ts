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
import {
  LucideCalculator,
  LucideCalendarCheck,
  LucideChartPie,
  LucideCheck,
  LucideChevronDown,
  LucideFileText,
  LucideHandCoins,
  LucideLandmark,
  LucideLock,
  LucideMail,
  LucideScale,
  LucideShieldCheck,
  LucideUsers,
  LucideWallet,
} from '@lucide/angular';
import { CANASTA_ENERO, calcularTope } from '@core/perfil';
import { AVISO_LANZAMIENTO, Periodicidad, PLANES } from '@core/suscripcion';
import { NOMBRE_APP } from '@core/ui';
import { Credito, Marca } from '@shared/components';
import { DineroPipe } from '@shared/pipes';
import { ETIQUETA_PLAN, FUNCIONES_LANDING, PASOS_LANDING, SEGURIDAD_LANDING } from './landing-datos';
import { FuncionLanding } from './models/landing.model';
import { PreguntasLanding } from './preguntas';
import { RecorridoFactura } from './recorrido-factura';

type PlanFuncion = FuncionLanding['plan'];

/** Lo que hace Nudo, en tarjetas que se deslizan con el dedo. */
const CAPACIDADES = [
  {
    icono: 'correo',
    titulo: 'Recibe tus facturas',
    texto: 'Reenvíalas desde tu correo a tu buzón de Nudo o sube el reporte mensual del SRI.',
  },
  {
    icono: 'sri',
    titulo: 'Las verifica con el SRI',
    texto: 'Cada comprobante se valida uno por uno y se revisa que esté a tu nombre.',
  },
  {
    icono: 'orden',
    titulo: 'Ordena tu mes',
    texto: 'Ingresos y gastos separados, por categoría: vivienda, salud, educación y más.',
  },
  {
    icono: 'impuestos',
    titulo: 'Calcula tus impuestos',
    texto: 'Cuánto puedes deducir en renta, el IVA del mes y tus vencimientos según tu RUC.',
  },
] as const;

/**
 * Landing para teléfonos: no es la de escritorio encogida, sino una experiencia propia con barra fija,
 * tarjetas deslizables, funciones por plan y un botón de registro siempre a mano.
 */
@Component({
  selector: 'app-landing-movil',
  host: { class: 'block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterLink,
    Marca,
    Credito,
    DineroPipe,
    RecorridoFactura,
    PreguntasLanding,
    LucideMail,
    LucideShieldCheck,
    LucideChartPie,
    LucideCalculator,
    LucideWallet,
    LucideFileText,
    LucideHandCoins,
    LucideScale,
    LucideCalendarCheck,
    LucideLandmark,
    LucideUsers,
    LucideLock,
    LucideCheck,
    LucideChevronDown,
  ],
  templateUrl: './landing-movil.html',
})
export class LandingMovil {
  protected readonly nombre = NOMBRE_APP;
  protected readonly anio = new Date().getFullYear();
  protected readonly capacidades = CAPACIDADES;
  protected readonly pasos = PASOS_LANDING;
  protected readonly seguridad = SEGURIDAD_LANDING;
  protected readonly etiquetaPlan = ETIQUETA_PLAN;
  protected readonly avisoLanzamiento = AVISO_LANZAMIENTO;
  protected readonly tope = calcularTope(
    Math.max(...Object.keys(CANASTA_ENERO).map(Number)),
    0,
    false,
  );

  // ---- Tarjetas deslizables ----
  protected readonly tarjetaActual = signal(0);
  private readonly carrusel = viewChild<ElementRef<HTMLElement>>('carrusel');

  protected alDeslizar(contenedor: HTMLElement): void {
    const primera = contenedor.firstElementChild as HTMLElement | null;
    if (!primera) return;
    const paso = primera.offsetWidth + 12; // ancho de tarjeta + gap-3
    this.tarjetaActual.set(Math.round(contenedor.scrollLeft / paso));
  }

  protected irATarjeta(indice: number): void {
    const contenedor = this.carrusel()?.nativeElement;
    const tarjeta = contenedor?.children[indice] as HTMLElement | undefined;
    if (contenedor && tarjeta) contenedor.scrollTo({ left: tarjeta.offsetLeft - 24, behavior: 'smooth' });
  }

  // ---- Funciones por plan ----
  protected readonly planesFuncion: readonly PlanFuncion[] = ['Personal', 'Profesional', 'Contadores'];
  protected readonly planFuncion = signal<PlanFuncion>('Profesional');
  protected readonly funcionesDelPlan = computed(() =>
    FUNCIONES_LANDING.filter((f) => f.plan === this.planFuncion()),
  );

  // ---- Planes ----
  protected readonly planes = PLANES;
  protected readonly periodicidad = signal<Periodicidad>('Mensual');
  protected readonly planElegido = signal(PLANES.find((p) => p.destacado)?.id ?? PLANES[0].id);
  protected readonly plan = computed(() => PLANES.find((p) => p.id === this.planElegido())!);
  protected readonly verTodo = signal(false);
  protected readonly beneficios = computed(() =>
    this.verTodo() ? this.plan().incluye : this.plan().incluye.slice(0, 5),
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
