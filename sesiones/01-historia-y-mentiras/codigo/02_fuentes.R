inegi <- read_csv("datos/homicidios_inegi_anual.csv")
sesnsp <- read_csv("datos/homicidios_sesnsp_anual.csv")

fuentes <- inegi |>
  select(anio, INEGI = homicidios_inegi) |>
  inner_join(sesnsp |> select(anio, SESNSP = victimas_homicidio_doloso), by = join_by(anio)) |>
  pivot_longer(-anio, names_to = "fuente", values_to = "homicidios")

ggplot(fuentes, aes(anio, homicidios, colour = fuente)) +
  geom_line(linewidth = 1) +
  geom_text(data = fuentes |> slice_max(anio, by = fuente),
            aes(label = fuente), hjust = -0.15, fontface = "bold") +
  scale_colour_tc5032() +
  scale_y_continuous(limits = c(0, NA), labels = scales::label_comma()) +
  scale_x_continuous(breaks = seq(2015, 2025, 2), expand = expansion(mult = c(0.02, 0.12))) +
  labs(
    title = "Dos cifras oficiales, dos historias",
    subtitle = "INEGI cuenta certificados de defunción; el SESNSP, víctimas en carpetas de investigación",
    x = NULL, y = NULL, caption = "Fuentes: INEGI, defunciones por homicidio; SESNSP, víctimas"
  ) +
  theme_tc5032()
