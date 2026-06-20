/**
 * Versión A: Recursiva ingenua.
 * Genera todos los intervalos posibles con recursivas.
 */

function sumarIntervalo(arr, inicio, fin) {
  if (inicio > fin) return 0;
  if (inicio === fin) return arr[inicio];
  return arr[inicio] + sumarIntervalo(arr, inicio + 1, fin);
}

export function VersionA_RecursividadIngenua(arr, inicio, fin) {
  // Inicialización por si no se pasan los parametros
  if (inicio === undefined) inicio = 0;
  if (fin === undefined) fin = arr.length - 1;

  // Si el array está vacío o el intervalo es inválido
  // Entonces retornamos -Infinity, así no afecta a las sumas
  if (arr.length === 0 || inicio > fin) return -Infinity;

  // Si el intervalo es de un solo elemento, retornamos ese elemento
  if (inicio === fin) return arr[inicio];

  // 1. Calculamos la suma del intervalo actual (inicio a fin)
  const sumaIntervaloActual = sumarIntervalo(arr, inicio, fin);

  // 2. Calculamos el intervalo de la izquierda (inicio + 1 a fin)
  const maxSubiendoInicio = VersionA_RecursividadIngenua(arr, inicio + 1, fin);

  // 3. Calculamos el intervalo de la derecha (inicio a fin - 1)
  const maxBajandoFin = VersionA_RecursividadIngenua(arr, inicio, fin - 1);

  // Retornamos el maximo de los tres valores calculados
  return Math.max(sumaIntervaloActual, maxSubiendoInicio, maxBajandoFin);
}
