/**
 * Esta función genera un array de números enteros aleatorios.
 * @param {number} size - Tamaño del vector.
 * @returns {number[]} Array de números enteros.
 */
export function generarArrayAleatorio(size) {
  const arr = new Array(size);
  const maxVal = 100;

  for (let i = 0; i < size; i++) {
    const isNegative = Math.random() < 0.5;
    // Generar un número entre 1 y maxVal
    let num = Math.floor(Math.random() * maxVal) + 1;

    if (isNegative) {
      num = -num;
    } else if (Math.random() < 0.05) {
      num = 0; // Introducir algunos ceros ocasionales
    }

    arr[i] = num;
  }
  return arr;
}
