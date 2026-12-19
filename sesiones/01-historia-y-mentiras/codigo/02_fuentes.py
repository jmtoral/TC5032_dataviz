inegi = pd.read_csv("datos/homicidios_inegi_anual.csv")
sesnsp = pd.read_csv("datos/homicidios_sesnsp_anual.csv")

fuentes = (inegi[["anio", "homicidios_inegi"]].rename(columns={"homicidios_inegi": "INEGI"})
           .merge(sesnsp[["anio", "victimas_homicidio_doloso"]]
                  .rename(columns={"victimas_homicidio_doloso": "SESNSP"}), on="anio")
           .melt(id_vars="anio", var_name="fuente", value_name="homicidios"))
ultimos = fuentes[fuentes.anio == fuentes.anio.max()]

(ggplot(fuentes, aes("anio", "homicidios", color="fuente"))
 + geom_line(size=1)
 + geom_text(data=ultimos, mapping=aes(label="fuente"), ha="left", nudge_x=0.3, fontweight="bold")
 + scale_color_tc5032()
 + scale_x_continuous(breaks=range(2015, 2026, 2), limits=(2015, 2026.8))
 + scale_y_continuous(limits=(0, None))
 + labs(title="Dos cifras oficiales, dos historias",
        subtitle="INEGI cuenta certificados de defunción; el SESNSP, víctimas en carpetas de investigación",
        x="", y="", caption="Fuentes: INEGI, defunciones por homicidio; SESNSP, víctimas")
 + theme_tc5032())
