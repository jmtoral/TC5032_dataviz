encig = pd.read_csv("datos/encig_salud.csv").query("anio == 2023")
orden = encig.sort_values("satisfechos_pct").institucion
encig["institucion"] = pd.Categorical(encig.institucion, categories=orden)

(ggplot(encig, aes("institucion", "satisfechos_pct"))
 + geom_linerange(aes(ymin="li_90", ymax="ls_90"), color=TC5032["contexto"], size=3)
 + geom_point(color=TC5032["verdad"], size=3)
 + coord_flip()
 + labs(title="El dato más alto es también el más incierto",
        subtitle="Usuarios satisfechos con el servicio de salud, 2023 (%), con intervalo de confianza al 90%",
        x="", y="", caption="Fuente: INEGI, ENCIG 2023 (población urbana de localidades de 100 mil y más)")
 + theme_tc5032())
