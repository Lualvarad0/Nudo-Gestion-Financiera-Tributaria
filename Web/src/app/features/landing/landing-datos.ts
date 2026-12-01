import { FuncionLanding } from './models/landing.model';

// Textos de la landing que comparten la versión de escritorio y la de móvil.

export const PASOS_LANDING = [
  {
    titulo: 'Empieza gratis',
    texto:
      'Dinos cuánto ganas y anota tus cuentas del mes. Marca el día en que pagas cada una y mira cuánto te queda.',
  },
  {
    titulo: 'Trae tus facturas',
    texto:
      'Con Profesional reenvías tus facturas a tu buzón propio o subes el reporte del SRI. Cada XML se verifica con el SRI.',
  },
  {
    titulo: 'Tu mes, en orden',
    texto:
      'Ingresos, gastos, clientes, IVA y deducibles listos. Al cierre, concilia y prepara tu declaración.',
  },
];

/** Cada función con el plan desde el que se incluye (los planes superiores incluyen lo de los inferiores). */
export const FUNCIONES_LANDING: readonly FuncionLanding[] = [
  {
    icono: 'cuentas',
    plan: 'Personal',
    titulo: 'Mis cuentas del mes',
    texto:
      'Anota arriendo, servicios y deudas; marca el día en que pagas cada una y ve cuánto te queda de lo que ganas.',
  },
  {
    icono: 'factura',
    plan: 'Profesional',
    titulo: 'Facturación electrónica',
    texto:
      'Emite facturas, notas de crédito y retenciones firmadas con tu firma electrónica y autorizadas por el SRI.',
  },
  {
    icono: 'ingresos',
    plan: 'Profesional',
    titulo: 'Ingresos y clientes',
    texto:
      'Lo que facturas con tu RUC se separa solo, con tus clientes y lo que te compró cada uno.',
  },
  {
    icono: 'categorias',
    plan: 'Profesional',
    titulo: 'Gastos por categoría',
    texto:
      'Sube tus facturas o tráelas por correo: vivienda, salud, educación, alimentación, vestimenta y turismo.',
  },
  {
    icono: 'tope',
    plan: 'Profesional',
    titulo: 'Alerta de tope deducible',
    texto:
      'Ve cuánto te falta para la rebaja máxima del impuesto a la renta según tus cargas familiares.',
  },
  {
    icono: 'iva',
    plan: 'Profesional',
    titulo: 'IVA y declaraciones',
    texto:
      'IVA cobrado frente a pagado, vencimientos según tu RUC y la preparación de tus declaraciones.',
  },
  {
    icono: 'conciliacion',
    plan: 'Profesional',
    titulo: 'Conciliación con el SRI',
    texto:
      'Sube el reporte mensual del SRI y detecta las facturas que nunca llegaron a tu correo.',
  },
  {
    icono: 'bancos',
    plan: 'Profesional',
    titulo: 'Cobros, pagos y bancos',
    texto:
      'Registra cobros y pagos, importa tu estado de cuenta y concilia cada movimiento con su factura.',
  },
  {
    icono: 'cartera',
    plan: 'Contadores',
    titulo: 'Cartera de contribuyentes',
    texto:
      'Atiende varios RUC desde una cuenta: cada cliente te autoriza con permiso de consulta o edición.',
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
    texto: 'Nunca te pedimos usuario ni contraseña de SRI en Línea.',
  },
  {
    titulo: 'Sin acceso a tu correo',
    texto:
      'Tú decides qué reenviar al buzón; no entramos a tu bandeja ni guardamos su contraseña.',
  },
  {
    titulo: 'Avisos de cada ingreso',
    texto:
      'Te avisamos por correo cada vez que alguien entra a tu cuenta o cambia su configuración.',
  },
];
