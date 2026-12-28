# TC5032 Visualización de datos — plan acordado

Optativa de maestría (Políticas Públicas / Economía). Viernes 18:30–21:30, híbrido (Mixcoac + Zoom).
11 sesiones, del 15 de enero al 2 de abril de 2027 (sin Viernes Santo, 26 de marzo).

## Temario

| # | Sesión | Datos |
|---|---|---|
| 1 | Historia y cómo mienten las gráficas (Cairo) | SESNSP, INEGI, PEMEX |
| 2 | Percepción y gramática: Cleveland y McGill, Bertin, ggplot / plotnine | ENIGH |
| 3 | Diseño: Tufte contra Bateman, color, tipografía, anotación (Scherer) | CONEVAL |
| 4 | Manejo de la información: fuentes, limpieza, denominadores, ficha de datos | Dataset propio |
| 5 | Mentir con estadística: Simpson, agregación, tasas | Encuestas INEGI |
| 6 | Mapas: coropletas, cartogramas, proyecciones | INE |
| 7 | Incertidumbre: encuestas, pronósticos, intervalos | Banxico, encuestas |
| 8 | IA y agentes: roast-my-chart, auditar a la IA | Tarea de la sesión 1 |
| 9 | Narrativa y persuasión: Datawrapper, Flourish, storytelling; D3 generado con IA | Libre |
| 10 | Redes y contratos públicos | Compranet |
| 11 | Defensa del proyecto estático | Propio |

## Herramientas
- R con ggplot es el lenguaje principal; plotnine es el espejo en Python. Cada quien elige lenguaje para su proyecto.
- Datawrapper o Flourish para publicar.
- D3: el alumnado no lo programa a mano; lo genera con agentes de IA para tener ejemplos interactivos y los audita.

## Evaluación
| Peso | Entrega | Cuándo |
|---|---|---|
| 20% | Avance 1: dataset propio, ficha de datos (Gebru) y tres gráficas exploratorias | Sesión 4 |
| 20% | Avance 2: borrador de la pieza estática, con crítica entre pares | Sesión 8 |
| 40% | Final: pieza estática hecha con código (estilo Scherer), reproducible, y defensa | Sesión 11 |
| 20% | Tareas: gráfica horrible (S1), comparación con roast-my-chart (S8), ejercicios cortos | Varias |

## Sesión 1
Una sola página HTML que se guía en vivo y queda de consulta. Cada sección ocupa una pantalla, navegación con flechas, letra legible proyectada.

| Hora | Bloque |
|---|---|
| 18:30–18:45 | Arranque: gráfica de satisfacción con IMSS-Bienestar; voto antes y después |
| 18:45–19:35 | Historia corta con contexto social: Playfair y Nightingale interactivos; Minard y Du Bois anotados (dominio público) |
| 19:35–19:45 | Descanso |
| 19:45–21:00 | Las cinco mentiras de Cairo: demostración interactiva y pregunta de defensa |
| 21:00–21:25 | Ejercicio de detective con gráficas reconstruidas (enlace a la original) |
| 21:25–21:30 | Tarea |

Casos, reconstruidos con datos de la fuente:

| Mentira | Caso |
|---|---|
| Mal diseño | PEMEX o CNDH, eje cortado |
| Datos dudosos | Homicidios: SESNSP (carpetas) contra INEGI (defunciones) |
| Datos insuficientes | Homicidios por sexenio: total contra tasa, sexenio completo contra incompleto |
| Incertidumbre | Cifras preliminares del SESNSP, o margen de error de la ENCIG |
| Patrones engañosos | Mapa de COVID por municipio: casos contra tasa |

- Código de cada demostración en pestañas R / Python.
- Lectura previa: introducción y capítulo 1 de *How Charts Lie*; genealogía como apoyo.
- Tarea: encontrar una gráfica horrible de política pública mexicana, diagnosticarla con Cairo y rediseñarla en R o Python.

## Identidad
Sistema de diseño de tres capas (base, uso, componentes) a partir de la paleta de la genealogía (azul tinta, dorado, coral, cian), revisando contraste y daltonismo. Genera el CSS de las páginas, un tema de ggplot y un estilo de plotnine/matplotlib. Referencia: Cédric Scherer (tipografía cuidada, anotación directa, fondos sobrios).

## Repositorio
`jmtoral/TC5032_dataviz` con GitHub Pages:

```
index.html                          portada: temario y calendario
sesiones/01-historia-y-mentiras/    presentación, código R y Python, datos
recursos/genealogia/  recursos/lecturas/
tema/                               CSS, tema ggplot, estilo plotnine/matplotlib
bibliografia/referencias.md
legacy/                             versiones anteriores
```

Fuera del repositorio (`.gitignore`): `bibliografia/libros/`, `bibliografia/articulos/`, `presentaciones_previas/`, `imagenes/`.

Estado (18 de diciembre de 2026): sesión 1 publicada en GitHub Pages. Siguiente: sesión 2.

## Pendientes
- Hecho: los datos de los cinco casos de la sesión 1 se verificaron y están en `sesiones/01-historia-y-mentiras/datos/` con sus fuentes. Cambios: el mapa usa homicidios por estado (no COVID por municipio) y Playfair interactivo usa sus datos de trigo y salarios de 1821.
- Por verificar antes de la sesión 8: la licencia de los skills de data-to-viz (github.com/holtzy/dataviz-skills).
