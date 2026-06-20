/**
 * Versión C: Programación Dinámica Lineal (Kadane).
 */
export function VersionC_Kadane(arr) {
  // Si el array está vacio, retornamos 0
  if (arr.length === 0) return 0;

  let maxActual = arr[0];
  let maxGlobal = arr[0];

  // Recorremos el array en una sola pasada
  for (let i = 1; i < arr.length; i++) {
    // Actualizamos el maximo actual.
    // Si al sumar da menos, entonces guardamos el nuevo valor
    maxActual = Math.max(arr[i], maxActual + arr[i]);

    // Si el actual pasa al global, entonces lo actualizamos
    if (maxActual > maxGlobal) {
      maxGlobal = maxActual;
    }
  }

  return maxGlobal;
}
