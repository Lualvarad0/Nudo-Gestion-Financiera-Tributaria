/**
 * Ejercicios fiscales con reglas tributarias cargadas en el backend
 * (Back/Tributacion/ReglasTributarias.cs). Agregar el año cuando se carguen sus reglas.
 */
export const EJERCICIOS_TRIBUTARIOS: readonly number[] = [2026, 2027];

/**
 * Salario básico unificado por año (USD). Una carga familiar no puede tener ingresos
 * gravados anuales superiores a un SBU.
 * 2026: Ministerio del Trabajo. 2027: Decreto Ejecutivo 538 del 23-11-2026.
 */
export const SBU: Readonly<Record<number, number>> = {
  2026: 482,
  2027: 500,
};

/** Ejercicio con reglas más cercano al año elegido en la barra superior. */
export function ejercicioTributario(anio: number): number {
  const primero = EJERCICIOS_TRIBUTARIOS[0]!;
  const ultimo = EJERCICIOS_TRIBUTARIOS[EJERCICIOS_TRIBUTARIOS.length - 1]!;
  return Math.min(Math.max(anio, primero), ultimo);
}
