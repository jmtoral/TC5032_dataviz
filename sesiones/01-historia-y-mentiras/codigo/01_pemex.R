pemex <- read_csv("datos/pemex_produccion_crudo.csv")
pico <- pemex |> slice_max(mbd)

ggplot(pemex, aes(anio, mbd)) +
  geom_line(colour = tc5032$verdad, linewidth = 1) +
  geom_point(data = pico, colour = tc5032$enfasis, size = 3) +
  annotate("text", x = pico$anio, y = pico$mbd + 250, label = "Pico: 2004") +
  scale_y_continuous(limits = c(0, NA), labels = scales::label_comma()) +
  labs(
    title = "PEMEX produce la mitad que en 2004",
    subtitle = "Crudo y condensados, miles de barriles diarios. El eje empieza en cero.",
    x = NULL, y = NULL,
    caption = "Fuente: PEMEX, Base de Datos Institucional (AEPSPEP6)"
  ) +
  theme_tc5032()
