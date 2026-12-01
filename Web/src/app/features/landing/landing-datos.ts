import { FuncionLanding } from './models/landing.model';

// Textos de la landing que comparten la versión de escritorio y la de móvil.
// Regla: una idea por frase y frases cortas; el detalle vive dentro de la app.

export const PASOS_LANDING = [
  {
    titulo: 'Empieza gratis',
    texto: 'Anota lo que ganas y tus cuentas del mes.',
  },
  {
    titulo: 'Trae tus facturas',
    texto: 'Reenvíalas desde tu correo. El SRI verifica cada una.',
  },
  {
    titulo: 'Tu mes, en orden',
    texto: 'Ingresos, gastos, IVA y deducibles listos para declarar.',
  },
];

/** Cada función con el plan desde el que se incluye (los planes superiores incluyen lo de los inferiores). */
export const FUNCIONES_LANDING: readonly FuncionLanding[] = [
  {
    icono: 'cuentas',
    plan: 'Personal',
    titulo: 'Mis cuentas del mes',
    texto: 'Lo que pagas y cuánto te queda.',
  },
  {
    icono: 'factura',
    plan: 'Profesional',
    titulo: 'Facturación electrónica',
    texto: 'Facturas, notas de crédito y retenciones.',
  },
  {
    icono: 'ingresos',
    plan: 'Profesional',
    titulo: 'Ingresos y clientes',
    texto: 'Lo que vendes, separado por cliente.',
  },
  {
    icono: 'categorias',
    plan: 'Profesional',
    titulo: 'Gastos por categoría',
    texto: 'Vivienda, salud, educación y más.',
  },
  {
    icono: 'tope',
    plan: 'Profesional',
    titulo: 'Tope deducible',
    texto: 'Cuánto te falta para la rebaja máxima.',
  },
  {
    icono: 'iva',
    plan: 'Profesional',
    titulo: 'IVA y declaraciones',
    texto: 'IVA del mes y tus vencimientos.',
  },
  {
    icono: 'conciliacion',
    plan: 'Profesional',
    titulo: 'Conciliación con el SRI',
    texto: 'Encuentra las facturas que no llegaron.',
  },
  {
    icono: 'bancos',
    plan: 'Profesional',
    titulo: 'Cobros, pagos y bancos',
    texto: 'Cada movimiento con su factura.',
  },
  {
    icono: 'cartera',
    plan: 'Contadores',
    titulo: 'Cartera de contribuyentes',
    texto: 'Hasta 15 RUC desde una sola cuenta.',
  },
];

export const ETIQUETA_PLAN: Record<FuncionLanding['plan'], string> = {
  Personal: 'Gratis',
  Profesional: 'Profesional',
  Contadores: 'Contadores',
};

export const SEGURIDAD_LANDING = [
  {
    titulo: 'Sin tu clave del SRI',
    texto: 'Nunca te la pedimos.',
  },
  {
    titulo: 'Sin acceso a tu correo',
    texto: 'Tú decides qué reenviar.',
  },
  {
    titulo: 'Avisos de cada ingreso',
    texto: 'Te escribimos si alguien entra a tu cuenta.',
  },
];
