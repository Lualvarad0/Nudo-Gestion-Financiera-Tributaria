import { CANASTA_ENERO, PORCENTAJE_REBAJA } from '../constants/gastos-personales';
import { TopeGastos } from '../models/tope-gastos.model';
import { redondear } from '../../utils/formato';
export function canastasPorCargas(cargas: number, enfermedadCatastrofica: boolean): number {
  if (enfermedadCatastrofica) return 100;
  if (cargas <= 0) return 7;
  if (cargas === 1) return 9;
  if (cargas === 2) return 11;
  if (cargas === 3) return 14;
  if (cargas === 4) return 17;
  return 20;
}

/** Año de la canasta aplicable: la del propio año o, si aún no se publica, la última anterior. */
function anioCanastaPara(anio: number): number | null {
  const anteriores = Object.keys(CANASTA_ENERO)
    .map(Number)
    .filter((a) => a <= anio);
  return anteriores.length ? Math.max(...anteriores) : null;
}

/**
 * Tope de gastos personales del año. Si la canasta de enero aún no está publicada usa la del
 * último año disponible y lo marca como provisional. Devuelve null para años anteriores a la
 * primera canasta registrada.
 */
export function calcularTope(
  anio: number,
  cargas: number,
  enfermedadCatastrofica: boolean,
): TopeGastos | null {
  const anioCanasta = anioCanastaPara(anio);
  if (anioCanasta === null) return null;
  const canasta = CANASTA_ENERO[anioCanasta]!;
  const canastas = canastasPorCargas(cargas, enfermedadCatastrofica);
  const tope = redondear(canasta * canastas);
  return {
    anio,
    canasta,
    canastas,
    tope,
    rebajaMaxima: redondear(tope * PORCENTAJE_REBAJA),
    anioCanasta,
    provisional: anioCanasta !== anio,
  };
}

export function rebajaEstimada(gastoDeducible: number, tope: TopeGastos): number {
  return redondear(Math.min(Math.max(gastoDeducible, 0), tope.tope) * PORCENTAJE_REBAJA);
}
