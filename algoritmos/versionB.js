/**
 * Versión B: Divide y Conquista.
 */

function sumarCruce(arr, izquierdo, medio, derecho) {
  // Suma máxima del lado izquierdo
  let suma = 0;
  let maxIzquierdo = -Infinity;
  for (let i = medio; i >= izquierdo; i--) {
    suma += arr[i];
    if (suma > maxIzquierdo) {
      maxIzquierdo = suma;
    }
  }

  // Suma máxima de lado a la derecha
  suma = 0;
  let maxDerecho = -Infinity;
  for (let i = medio + 1; i <= derecho; i++) {
    suma += arr[i];
    if (suma > maxDerecho) {
      maxDerecho = suma;
    }
  }

  return maxIzquierdo + maxDerecho;
}

export function VersionB_DivideYConquista(arr, izquierdo, derecho) {
  // Inicialización de parámetros en la primera llamada externa
  if (izquierdo === undefined) izquierdo = 0;
  if (derecho === undefined) derecho = arr.length - 1;

  // Si el array está vacío
  if (arr.length === 0) return 0;

  // Si el intervalo tiene un solo elemento
  if (izquierdo === derecho) return arr[izquierdo];

  // Calculamos el punto medio
  const medio = Math.floor((izquierdo + derecho) / 2);

  // 1. Calculamos la suma máxima del lado izquierdo
  const maxIzquierdo = VersionB_DivideYConquista(arr, izquierdo, medio);
  // 2. Calculamos la suma máxima del lado derecho
  const maxDerecho = VersionB_DivideYConquista(arr, medio + 1, derecho);
  // 3. Calcular la suma máxima en el medio
  const maxCruce = sumarCruce(arr, izquierdo, medio, derecho);

  // Devolvemos el mayor de los tres
  return Math.max(maxIzquierdo, maxDerecho, maxCruce);
}
