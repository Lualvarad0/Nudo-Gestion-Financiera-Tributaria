export interface Carga<T> {
  cargando: boolean;
  datos: T | null;
  error: string | null;
  /** La API respondió 404 o 403: el registro no existe o no es de esta cuenta (no se distingue a propósito). */
  noEncontrado?: boolean;
}
