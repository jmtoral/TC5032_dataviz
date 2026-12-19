pemex = pd.read_csv("datos/pemex_produccion_crudo.csv")
pico = pemex.nlargest(1, "mbd")

(ggplot(pemex, aes("anio", "mbd"))
 + geom_line(color=TC5032["verdad"], size=1)
 + geom_point(data=pico, color=TC5032["enfasis"], size=3)
 + annotate("text", x=pico.anio.iloc[0], y=pico.mbd.iloc[0] + 250, label="Pico: 2004")
 + scale_y_continuous(limits=(0, None))
 + labs(title="PEMEX produce la mitad que en 2004",
        subtitle="Crudo y condensados, miles de barriles diarios. El eje empieza en cero.",
        x="", y="", caption="Fuente: PEMEX, Base de Datos Institucional (AEPSPEP6)")
 + theme_tc5032())
