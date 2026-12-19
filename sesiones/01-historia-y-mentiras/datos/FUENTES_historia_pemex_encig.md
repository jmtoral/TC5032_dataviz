# Fuentes: Nightingale, Playfair, PEMEX, ENCIG

Fecha de descarga de todos los archivos: 2026-12-18.
Las descargas originales están fuera de este repositorio. Solo se guardan aquí los CSV limpios.

## nightingale.csv (24 filas, abril 1854 – marzo 1856)

- **URL:** https://vincentarelbundock.github.io/Rdatasets/csv/HistData/Nightingale.csv
  Documentación: https://vincentarelbundock.github.io/Rdatasets/doc/HistData/Nightingale.html
- **Origen:** paquete de R `HistData` (Friendly), dataset `Nightingale`. Los datos provienen de Pearson, M. y Short, I. (2007), *Understanding Uncertainty: Mathematics of the Coxcomb*, quienes los toman de Nightingale (1858), *Notes on Matters Affecting the Health, Efficiency, and Hospital Administration of the British Army*.
- **Procesamiento:**
  - `Date` se recortó a `YYYY-MM` para formar `fecha`.
  - Se conservaron `Army`, `Disease`, `Wounds` y `Other`, renombradas como `ejercito`, `enfermedad` (enfermedades zimóticas, es decir, prevenibles), `heridas` y `otras`. Son muertes por mes.
  - `ejercito` es la fuerza mensual promedio estimada del ejército británico en Oriente.
  - Se descartaron las tasas (`*.rate`). Si se necesitan, se calculan como `12*1000*muertes/ejercito`.
- **Licencia:** `HistData` se distribuye bajo GPL-2 | GPL-3. Los datos históricos subyacentes son de dominio público.

## playfair.csv (53 filas, 1565–1821)

- **Dataset usado:** HistData `Wheat`, que reproduce la gráfica de Playfair de 1821 sobre el precio del trigo y los salarios. **No** es la gráfica de Dinamarca y Noruega de 1786.
  - Busqué un dataset citable y digitalizado de *Exports and Imports to and from Denmark & Norway* (1786) o de la gráfica de las Indias Orientales y no lo encontré.
  - El paquete CRAN `ggplayfair` (v0.1.1) solo trae geoms y no incluye datos.
  - El repositorio github.com/sdutrapereira/playfair contiene únicamente la serie de Inglaterra (1700–1782), sin licencia ni método de digitalización documentados. Por eso se descartó.
- **URL:** https://vincentarelbundock.github.io/Rdatasets/csv/HistData/Wheat.csv
  Documentación: https://vincentarelbundock.github.io/Rdatasets/doc/HistData/Wheat.html
- **Fuente original:** Playfair, W. (1821). *A Letter on our Agricultural Distresses, Their Causes and Remedies*. Londres: W. Sams. Según la documentación, los valores se digitalizaron de la gráfica (datavis.ca) y ahora se toman de `protovis/ex/wheat.js` (M. Bostock).
- **Columnas:**
  - `anio`: intervalos de 5 años, más 1821.
  - `precio_trigo_chelines_quarter`: precio del trigo en chelines por *quarter*.
  - `salario_semanal_chelines`: salario semanal de un "buen mecánico". Está vacío en 1815, 1820 y 1821 porque es NA en la fuente.
- **Licencia:** GPL-2 | GPL-3 (`HistData`). Los datos históricos son de dominio público.

## pemex_produccion_crudo.csv (36 filas, 1990–2025)

- **Fuente:** PEMEX, Base de Datos Institucional (eBDI), cuadro **AEPSPEP6**, "Producción de hidrocarburos líquidos por región y tipo" (Pemex Exploración y Producción), en miles de barriles diarios. Se consultó con datos observados, periodicidad anual, de enero de 1990 a diciembre de 2025.
  - URL: https://ebdi.pemex.com/bdi/bdiController.do?action=cuadro&cvecua=AEPSPEP6
  - Para obtener la serie anual hay que usar "Opciones" → periodicidad ANUAL → 1990–2025.
- **Fila usada:** "Hidrocarburos líquidos", el total nacional de PEP.
- **Condensados: SÍ están incluidos.** La nota (a) del cuadro dice: "Crudo y condensados producidos en campo".
  - El cuadro INDI01 de la misma eBDI añade dos notas: desde 2018 la producción de PEMEX **incluye a sus socios**, y el tipo "superligero" incluye condensados.
  - La eBDI no publica una serie anual de "crudo sin condensados" desde 1990, así que `mbd` = crudo + condensados.
  - Los líquidos de plantas de gas (PTRI) **no** están incluidos.
- **Procesamiento:** se extrajo la fila total del HTML anual y se redondeó a 1 decimal. Se verificaron 1990 = 2,548.009, 2004 = 3,382.898 (máximo) y 2025 = 1,635.486.
- **Último año completo:** 2025. En 2026 había datos mensuales hasta octubre (noviembre aparece como N/D).
- **Términos:** "Condiciones de uso" de PEMEX, http://www.pemex.com/Paginas/limite_de_responsabilidad.aspx. Es información pública. Hay que citar a PEMEX, Base de Datos Institucional. El aviso de la eBDI indica que los datos del mes previo se validan tras publicarse las Estadísticas Petroleras.

## encig_salud.csv (19 filas)

- **Fuente:** INEGI, Encuesta Nacional de Calidad e Impacto Gubernamental (ENCIG) 2017, 2019, 2021, 2023 y 2025. Tabulados básicos, "II. Evaluación de servicios públicos bajo demanda".
  - Páginas de cada edición: https://www.inegi.org.mx/programas/encig/{2017,2019,2021,2023,2025}/ (pestaña Tabulados).
  - Archivos (`{AAAA}` = año):
    - Estimaciones: `https://www.inegi.org.mx/contenidos/programas/encig/{AAAA}/tabulados/II_evaluacion_servicios_bajo_demanda_encig{AAAA}_est.xlsx`
    - Intervalos de confianza: `..._int.xlsx`
    - Coeficientes de variación: `..._cv.xlsx`
    - También existen errores estándar: `_err.xlsx` en 2021–2025 y `_se.xlsx` en 2017–2019.
- **Cuadros:**
  - 2.3: IMSS.
  - 2.4: ISSSTE.
  - 2.5: servicio de salud estatal. Se llama "salud estatal o Seguro Popular" en 2017 y 2019, "salud estatal o INSABI" en 2021 y 2023, y "centros de salud y hospitales del gobierno de su estado" en 2025.
  - 2.6: "IMSS-Bienestar (antes IMSS-Prospera)". Solo existe en 2023 y 2025, presentado por región.
  - De cada cuadro se toma la fila "Estados Unidos Mexicanos" y la columna "Satisfecha", en valores relativos.
- **Columnas:**
  - `satisfechos_pct`: % de la población usuaria de 18 años y más que dice estar "Muy satisfecho(a)" o "Satisfecho(a)".
  - `li_90` y `ls_90`: límites del **intervalo de confianza al 90 %** publicado por INEGI (así lo indica cada archivo `_int`).
  - `cv_pct`: coeficiente de variación (%) publicado.
  - `usuarios_expandidos`: población usuaria estimada, en absolutos del cuadro.
- **Procesamiento:** valores redondeados a 1 decimal (CV a 2). El script verifica que li ≤ estimación ≤ ls.
- **Filas calculadas (2025, sin IC):** "Centros de salud estatales en 24 entidades adheridas a IMSS-Bienestar (calculado)" = 47.0 y "en 8 entidades no adheridas" = 57.3.
  - Se calcularon sumando absolutos por entidad del cuadro 2.5 de 2025 (satisfechos / usuarios).
  - Las 8 entidades no adheridas son Aguascalientes, Coahuila, Chihuahua, Durango, Guanajuato, Jalisco, Nuevo León y Querétaro.
  - El 47.0 coincide con la cifra publicada en INEGI, *ENCIG 2025. Principales resultados*, p. 17: https://www.inegi.org.mx/contenidos/programas/encig/2025/doc/encig2025_principales_resultados.pdf
  - No se pueden derivar los IC de estas filas desde los tabulados.
- **Advertencias para la clase:**
  - **Cobertura:** la ENCIG solo cubre áreas urbanas de 100 mil habitantes y más.
  - **Qué es "IMSS-Bienestar (antes IMSS-Prospera)":** es el programa rural histórico del IMSS, no el organismo federalizado. En 2023 tiene pocos usuarios en la muestra (503 mil expandidos), un CV de 6.7 % y un IC amplio (51.5–64.3).
  - **Cambio de redacción:** la pregunta sobre servicios estatales cambió entre ediciones.
- **Licencia:** Términos de Libre Uso de la Información del INEGI (https://www.inegi.org.mx/inegi/terminos.html). Se permite usar, copiar y redistribuir citando la fuente: "Fuente: INEGI. Encuesta Nacional de Calidad e Impacto Gubernamental (ENCIG), 2017–2025".

## Contexto: la gráfica de satisfacción con IMSS-Bienestar

- **Debate del 7 de abril de 2024:** Claudia Sheinbaum, entonces candidata, mostró en el primer debate presidencial una gráfica basada en la ENCIG.
  - Comparaba 57.9 % de satisfacción con IMSS-Bienestar (ENCIG 2023) contra cerca de 47 % con el Seguro Popular.
  - Verificado MX atribuye el 47 % a la ENCIG 2015. La columna de Cecilia Soto lo atribuye a la ENCIG 2019 (47.2 %, igual al cuadro 2.5 de 2019).
- **Críticas:**
  - Verificado MX la calificó de "Engañoso": las cifras coinciden con INEGI, pero se omite que IMSS-Bienestar atendía a unos 11.5 millones de personas, contra 55–57 millones del Seguro Popular, y que el promedio estatal 2023 era 58.1 %. https://verificado.com.mx/claudia-sheinbaum-debate-presidencial/
  - Salomón Chertorivski dijo que comparaba "peras con manzanas": el 57.9 % corresponde al viejo IMSS-Bienestar/Prospera (~11 millones de personas), no al nuevo sistema. https://www.elfinanciero.com.mx/opinion/confidencial/2024/04/09/cherto-entra-al-posdebate/
  - Cecilia Soto (Excélsior, 15 de abril de 2024) señaló que la ENCIG 2019 no separa Seguro Popular de los servicios estatales. https://www.excelsior.com.mx/opinion/cecilia-soto/mentir-el-otro-clasismo/1646579
- **ENCIG 2025 (publicada en mayo de 2026):** los servicios estatales en entidades adheridas a IMSS-Bienestar tienen 47.0 % de satisfacción, contra 57.3 % en las no adheridas.
  - El Financiero, J. M. Lira, 2 de junio de 2026: https://www.elfinanciero.com.mx/opinion/colaborador-invitado/2026/06/02/la-encig-2025-y-la-realidad-incomoda-del-sistema-de-salud/
  - SDP Noticias: https://www.sdpnoticias.com/mexico/inegi-revela-caida-general-en-el-sector-salud-pese-a-liderazgo-de-imss-bienestar/
- **No verificado:** no encontré la versión estenográfica de una mañanera con esta gráfica ni una publicación de Óscar Estrada sobre ella.
