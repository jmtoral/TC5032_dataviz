# Fuentes: homicidios, población y mapa estatal

Fecha de descarga de todos los archivos: 18 de diciembre de 2026.
Ningún valor fue capturado a mano: todo sale de los archivos oficiales descargados y se procesó con un script (pandas).

## homicidios_inegi_anual.csv (36 filas, 1990-2025)

- **Fuente:** INEGI, Estadísticas de Defunciones Registradas (EDR), consulta interactiva "Defunciones por homicidios" (cubo OLAP `Mortalidad por homicidios`, medida `Defunciones por homicidio`).
  - Página: https://www.inegi.org.mx/sistemas/olap/proyectos/bd/continuas/mortalidad/defuncioneshom.asp?s=est
  - Exportación CSV del mismo sistema: https://www.inegi.org.mx/sistemas/olap/exporta/exporta.aspx
  - La página indica: "Información de 1990 a 2025" y que desde el 10 de noviembre de 2026 los datos de 2025 son **definitivos**.
- **Consulta:** filas = año de ocurrencia; columnas = año de registro (1990-2025).
- **Procesamiento:**
  - `homicidios_inegi` = **año de ocurrencia**: suma de cada fila a lo largo de todos los años de registro de 1990 a 2025.
  - `homicidios_inegi_registro` (columna extra) = total por **año de registro**. Es la cifra que suele salir en los boletines y la prensa.
  - Se verificó que, en cada columna, la suma de las filas sea igual al total.
- **Licencia:** Términos de Libre Uso de la Información del INEGI (https://www.inegi.org.mx/inegi/terminos.html). Permiten usar, copiar y redistribuir citando la fuente: "Fuente: INEGI. Estadísticas de mortalidad".

## homicidios_sesnsp_anual.csv (11 filas, 2015-2025)

- **Fuente:** SESNSP, Datos abiertos de incidencia delictiva, archivo "2015 - 2025 (Fuero Común - Víctimas). Incidencia delictiva estatal".
  - Página: https://www.gob.mx/sesnsp/acciones-y-programas/datos-abiertos-de-incidencia-delictiva
  - Enlace: https://sspcgob-my.sharepoint.com/:u:/g/personal/cni_sspc_gob_mx/IQBxvbqOXcLdSZC_Iyw4AM4GAU1VvVaRWMjU0hjR981gOJw?e=i9gYzR
  - Archivo: `Estatal-Víctimas-2015-2025_oct2026.zip`, que contiene `Estatal-Víctimas-2015-2025_oct2026.csv` (corte de octubre de 2026; Last-Modified: 19 de noviembre de 2026).
- **Procesamiento:**
  - `victimas_homicidio_doloso`: se filtró `Subtipo de delito == "Homicidio doloso"` (todas las modalidades, sexos y edades) y se sumaron los 12 meses y las 32 entidades.
  - `victimas_feminicidio` (columna extra): el mismo cálculo con el subtipo "Feminicidio". **No** está incluida en homicidio doloso.
- **Nota:** a partir de enero de 2026 el SESNSP publica con una nueva metodología, el "Registro Nacional de Incidencia Delictiva" (RNID), en archivos separados (`RNID-Víctimas_Estatal-2026-oct2026`). Ese año no se incluyó porque está incompleto y no es comparable sin revisarlo.
- **Licencia:** la página del SESNSP no declara una licencia específica. Solo dice que la legalidad, veracidad y calidad de la información son responsabilidad de la dependencia. Los datos abiertos del Gobierno de México se rigen en general por los Términos de Libre Uso MX (https://datos.gob.mx/libreusomx). No se pudo comprobar que esa página carga, porque bloquea las descargas automáticas. Cítese: "Fuente: SESNSP, datos abiertos de incidencia delictiva".

## poblacion_conapo_anual.csv (37 filas, 1990-2026)

- **Fuente:** CONAPO, "Conciliación Demográfica de México 1950-2019 y Proyecciones de la población de México y de las entidades federativas 2020-2070" (versión 2023).
  - Página: https://www.gob.mx/conapo/documentos/bases-de-datos-de-la-conciliacion-demografica-1950-a-2019-y-proyecciones-de-la-poblacion-de-mexico-2020-a-2070
  - Archivo: https://conapo.segob.gob.mx/work/models/CONAPO/pry23/DB/ConDem50a19_ProyPob20a70.zip (Last-Modified: 4 de agosto de 2023)
  - Tabla usada: `0_Pob_Mitad_1950_2070.xlsx` (población a mitad de año, es decir, al 1 de julio).
- **Procesamiento:** para la República Mexicana (`CVE_GEO == 0`) se sumaron todas las edades y ambos sexos de cada año.
- **Licencia:** Creative Commons Atribución 4.0, según la ficha del conjunto "Proyecciones de población" en https://www.datos.gob.mx/dataset/proyecciones-de-poblacion.

## homicidios_estatal.csv (32 filas, año 2025)

- **Homicidios:** salen del mismo cubo INEGI. Filas = entidad de **ocurrencia**; filtro: año de ocurrencia = 2025; se sumaron todos los años de registro.
  - Las 32 entidades suman 27,911. Además hay 178 defunciones con entidad "No especificado" que no aparecen en el archivo, para un total nacional de 28,089.
- **Población:** CONAPO, `0_Pob_Mitad_1950_2070.xlsx`, año 2025, por `CVE_GEO`, sumando todas las edades y ambos sexos.
- **Claves:** `cve_ent` usa dos dígitos (01-32). Se verificó que los nombres de las entidades coincidan con los de INEGI y con los del GeoJSON.

## mexico_estados.geojson (32 polígonos, unos 328 KB)

- **Fuente:** INEGI, Marco Geoestadístico de diciembre de 2025, áreas geoestadísticas estatales.
  - Servicio web del Catálogo Único de Claves Geoestadísticas: https://gaia.inegi.org.mx/wscatgeo/v2/geo/mgee/ (GeoJSON original de unos 28.8 MB; coordenadas en grados, EPSG:6365).
- **Procesamiento** (shapely 2.0):
  - Simplificación Douglas-Peucker por polígono, con tolerancia de 0.005° (unos 500 m) y conservando la topología.
  - Se eliminaron islas de menos de unos 1.2 km².
  - Las coordenadas se redondearon a 4 decimales y se corrigieron las geometrías inválidas con `make_valid`.
  - Propiedades conservadas: `cve_ent`, `entidad` y `nom_abrev`.
  - Como cada estado se simplificó por separado, puede haber huecos o traslapes mínimos en las fronteras. No se notan a escala nacional, pero el archivo no sirve para análisis geométrico fino.
- **Licencia:** Términos de Libre Uso de la Información del INEGI (https://www.inegi.org.mx/inegi/terminos.html). Cítese: "Fuente: INEGI. Marco Geoestadístico, diciembre 2025".
