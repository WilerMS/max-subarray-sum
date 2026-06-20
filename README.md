# Actividad 1 - Análisis de Algoritmos

Este proyecto compara el rendimiento de tres versiones diferentes de algoritmos para encontrar la suma máxima de subarrays.

## Descripción

El objetivo es analizar y comparar la eficiencia de tres enfoques distintos:

- **Versión A**: Recursividad ingenua
- **Versión B**: Divide y conquista
- **Versión C**: Algoritmo de Kadane

Para cada versión se mide:

- La suma máxima encontrada
- El tiempo promedio de ejecución
- El uso de memoria

## Estructura del Proyecto

```
.
├── index.js              # Archivo principal que ejecuta las pruebas
├── package.json          # Configuración del proyecto
├── algoritmos/           # Implementaciones de los algoritmos
│   ├── versionA.js       # Recursividad ingenua
│   ├── versionB.js       # Divide y conquista
│   └── versionC.js       # Algoritmo de Kadane
└── utils/                # Utilidades
    ├── ejecutarAlgoritmo.js      # Función para ejecutar y medir
    └── generadorArray.js         # Generador de arrays aleatorios
```

## Instalación

No se requieren dependencias externas.

## Uso

Ejecutar las pruebas de rendimiento:

```bash
npm start
```

El programa ejecutará los tres algoritmos sobre arrays de diferentes tamaños (desde 30 hasta 3 millones de elementos) y mostrará tablas comparativa con los resultados.
