import { VersionA_RecursividadIngenua } from "./algoritmos/versionA.js";
import { generarArrayAleatorio } from "./utils/generadorArray.js";
import { ejecutarAlgoritmo } from "./utils/ejecutarAlgoritmo.js";
import { VersionB_DivideYConquista } from "./algoritmos/versionB.js";
import { VersionC_Kadane } from "./algoritmos/versionC.js";

const tamaños = [30, 10000, 30000, 100000, 300000, 1000000, 3000000];

for (const tam of tamaños) {
  console.log(`\nTamaño de array: ${tam}`);

  const arr = generarArrayAleatorio(tam);
  const resultados = [];

  // VERSIÓN A (Solo el más pequeño porque tarda mucho)
  if (tam <= 30) {
    const resultadosA = ejecutarAlgoritmo(
      "Versión A",
      VersionA_RecursividadIngenua,
      arr,
    );
    resultados.push(resultadosA);
  } else {
    resultados.push({
      Algoritmo: "Versión A",
      "Suma Máx": "Omitida",
      "Tiempo Medio (ms)": "Omitida",
      "Diferencia Memoria (MB)": "Omitida",
    });
  }

  // Version B
  const resultadosB = ejecutarAlgoritmo(
    "Versión B",
    VersionB_DivideYConquista,
    arr,
  );
  resultados.push(resultadosB);

  // Version C
  const resultadosC = ejecutarAlgoritmo("Versión C", VersionC_Kadane, arr);
  resultados.push(resultadosC);

  console.table(resultados);
}
