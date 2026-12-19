inegi = pd.read_csv("datos/homicidios_inegi_anual.csv")
poblacion = pd.read_csv("datos/poblacion_conapo_anual.csv")
# Años calendario: aproximación (cada sexenio empieza el 1 de diciembre).
# Año de registro. Sin Salinas: los datos empiezan en 1990 y su sexenio quedaría incompleto.
sexenios = pd.DataFrame({
    "sexenio": ["Zedillo", "Fox", "Calderón", "Peña Nieto", "López Obrador"],
    "inicio": [1995, 2001, 2007, 2013, 2019],
    "fin": [2000, 2006, 2012, 2018, 2024],
})

df = inegi.merge(poblacion, on="anio")
df["sexenio"] = pd.cut(df.anio, bins=[1994] + sexenios.fin.tolist(), labels=sexenios.sexenio)
tasas = (df.assign(tasa=df.homicidios_inegi_registro / df.poblacion * 1e5)
         .dropna(subset=["sexenio"])
         .groupby("sexenio", observed=True, as_index=False).tasa.mean())

(ggplot(tasas, aes("sexenio", "tasa"))
 + geom_col(fill=TC5032["verdad"], width=0.7)
 + geom_text(aes(label="tasa"), format_string="{:.1f}", va="bottom", nudge_y=0.5)
 + labs(title="Tasa anual promedio de homicidios por sexenio",
        subtitle="Homicidios por cada 100 mil habitantes; solo sexenios completos",
        x="", y="", caption="Fuentes: INEGI, defunciones por homicidio; CONAPO, población")
 + theme_tc5032())
