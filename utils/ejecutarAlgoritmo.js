/**
 * Funcion para ejecutar un algoritmo y medir el tiempo de ejecución y el uso de memoria.
 * @param {string} nombre - Nombre del algoritmo para los logs.
 * @param {Function} algoritmo - La función del algoritmo.
 * @param {number[]} arr - El aryya de datos.
 */
export function ejecutarAlgoritmo(nombre, algoritmo, arr) {
  const NUM_EJECUCIONES = 5;
  let sumaTiempos = 0;
  let resultado = 0;

  // Guardamos la memoria antes de la ejecución
  const memInicial = process.memoryUsage().rss;

  // Bucle para hacer varias pasadas y calcular la media
  for (let e = 0; e < NUM_EJECUCIONES; e++) {
    const startTime = process.hrtime.bigint();
    resultado = algoritmo(arr);
    const endTime = process.hrtime.bigint();

    sumaTiempos += Number(endTime - startTime) / 1e6;
  }

  // Memoria despues de terminar
  const memFinal = process.memoryUsage().rss;

  const tiempoMedio = sumaTiempos / NUM_EJECUCIONES;
  const diferenciaMemoria = (memFinal - memInicial) / 1024 / 1024;
  const totalRssMb = memFinal / 1024 / 1024;

  return {
    Algoritmo: nombre,
    "Suma Máx": resultado,
    "Tiempo Medio (ms)": parseFloat(tiempoMedio.toFixed(4)),
    "Diferencia Memoria (MB)": parseFloat(diferenciaMemoria.toFixed(4)),
    "Memoria Residente (MB)": parseFloat(totalRssMb.toFixed(2)),
  };
}
