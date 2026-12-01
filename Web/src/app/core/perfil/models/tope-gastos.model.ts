export interface TopeGastos {
  anio: number;
  canasta: number;
  canastas: number;
  tope: number;
  rebajaMaxima: number;
  /** Año de la canasta usada; difiere de `anio` cuando la del año aún no se publica. */
  anioCanasta: number;
  /** El tope usa la canasta de un año anterior hasta que el INEC publique la de enero. */
  provisional: boolean;
}
