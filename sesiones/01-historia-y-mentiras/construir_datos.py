"""Convierte los CSV de datos/ en datos.js para que la página funcione sin servidor.

Uso: python construir_datos.py   (desde esta carpeta)
Solo actualiza lo que sale de datos/; las demás series de datos.js (Snow, Challenger, obesidad...) se conservan.
"""
import csv
import json
from pathlib import Path

AQUI = Path(__file__).parent
D = AQUI / "datos"


def leer(nombre):
    with open(D / nombre, encoding="utf-8", newline="") as f:
        filas = list(csv.DictReader(f))
    for fila in filas:
        for k, v in fila.items():
            try:
                fila[k] = float(v) if "." in v else int(v)
            except (ValueError, TypeError):
                fila[k] = None if v == "" else v
    return filas


datos = {
    "nightingale": leer("nightingale.csv"),
    "playfair": leer("playfair.csv"),
    "pemex": leer("pemex_produccion_crudo.csv"),
    "encig": leer("encig_salud.csv"),
    "inegi": leer("homicidios_inegi_anual.csv"),
    "sesnsp": leer("homicidios_sesnsp_anual.csv"),
    "poblacion": leer("poblacion_conapo_anual.csv"),
    "estatal": leer("homicidios_estatal.csv"),
    "estados": json.loads((D / "mexico_estados.geojson").read_text(encoding="utf-8")),
}
# cve_ent se queda como texto ("01"), no como número
for fila in datos["estatal"]:
    fila["cve_ent"] = f"{int(fila['cve_ent']):02d}"

# lo que no viene de un CSV se toma del datos.js actual
actual = (AQUI / "datos.js").read_text(encoding="utf-8")


def leer_js(nombre):
    marca = f"window.{nombre} = "
    return json.JSONDecoder().raw_decode(actual, actual.index(marca) + len(marca))[0]


datos = {**leer_js("DATOS"), **datos}
codigo = leer_js("CODIGO")

(AQUI / "datos.js").write_text(
    "// Generado por construir_datos.py: actualiza lo que sale de datos/*.csv y conserva el resto.\n"
    "window.DATOS = " + json.dumps(datos, ensure_ascii=False, separators=(",", ":")) + ";\n",
    encoding="utf-8",
)
print("datos.js listo:", {k: len(v) if isinstance(v, list) else "geojson" for k, v in datos.items()})

# Código espejo: cada caso en R y Python, leído de codigo/ para que la página no lo duplique
for r in sorted((AQUI / "codigo").glob("0[1-9]_*.R")):
    caso = r.stem.split("_", 1)[1]
    codigo[caso] = {"r": r.read_text(encoding="utf-8").strip(),
                    "py": r.with_suffix(".py").read_text(encoding="utf-8").strip()}
with open(AQUI / "datos.js", "a", encoding="utf-8") as f:
    f.write("window.CODIGO = " + json.dumps(codigo, ensure_ascii=False) + ";\n")
print("código:", list(codigo))
