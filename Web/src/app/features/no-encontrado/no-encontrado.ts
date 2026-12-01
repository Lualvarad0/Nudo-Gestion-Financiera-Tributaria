import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Location } from '@angular/common';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import { LucideArrowLeft, LucideHouse } from '@lucide/angular';
import { AuthService } from '@core/auth';
import { EstadoNoEncontrado, SugerenciaNoEncontrado } from '@core/http';
import { Marca } from '@shared/components';

/**
 * Página 404: cualquier dirección que no existe en la app. La ilustración (un hilo enredado que forma el
 * "0", una lupa que busca y una factura perdida) es animada; con "reducir movimiento" queda quieta.
 * También la muestran en su lugar las páginas de detalle (comprobante, factura) cuando el registro no existe
 * o no es de la cuenta: llegan con la dirección pedida y sus sugerencias en el estado de navegación.
 */
@Component({
  selector: 'app-no-encontrado',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Marca, LucideHouse, LucideArrowLeft],
  styleUrl: './no-encontrado.css',
  templateUrl: './no-encontrado.html',
})
export class NoEncontrado {
  private readonly auth = inject(AuthService);
  private readonly location = inject(Location);
  private readonly router = inject(Router);
  /**
   * Lo que deja una página de detalle al mostrar la 404 en su lugar (nada si se escribió una dirección rota).
   * Se vuelve a leer en cada navegación: el router reutiliza esta página al pasar de una 404 a otra.
   */
  private readonly estado = signal(this.leerEstado());
  /** La dirección que se escribió, para mostrarla tal cual (sin parámetros). */
  protected readonly ruta = computed(
    () => this.estado().pedido?.ruta ?? this.estado().url.split(/[?#]/)[0],
  );

  constructor() {
    this.router.events
      .pipe(
        filter((e) => e instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.estado.set(this.leerEstado()));
  }

  private readonly conSesion = computed(() => !!this.auth.usuario());
  protected readonly inicio = computed(() => (this.conSesion() ? this.auth.rutaInicio() : '/'));
  /** Volver solo si se llegó desde otra página de la app (no al abrir el enlace en una pestaña nueva). */
  protected readonly puedeVolver = typeof history !== 'undefined' && history.length > 1;

  protected readonly sugerencias = computed<SugerenciaNoEncontrado[]>(() => {
    if (!this.conSesion())
      return [
        { texto: 'Planes', ruta: '/', fragmento: 'planes' },
        { texto: 'Iniciar sesión', ruta: '/login' },
        { texto: 'Crear cuenta', ruta: '/registro' },
      ];
    const propias = this.estado().pedido?.sugerencias;
    if (propias?.length) return propias;
    return [
      ...(this.auth.esProfesional() ? [{ texto: 'Resumen', ruta: '/resumen' }] : []),
      { texto: 'Mis cuentas', ruta: '/cuentas' },
      { texto: 'Configuración', ruta: '/configuracion' },
    ];
  });

  private leerEstado(): { url: string; pedido?: EstadoNoEncontrado } {
    const pedido = this.router.currentNavigation()?.extras.state as EstadoNoEncontrado | undefined;
    return { url: this.router.url, pedido: pedido?.ruta ? pedido : undefined };
  }

  protected volver(): void {
    this.location.back();
  }
}
