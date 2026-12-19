encig <- read_csv("datos/encig_salud.csv") |>
  filter(anio == 2023)

ggplot(encig, aes(fct_reorder(institucion, satisfechos_pct), satisfechos_pct)) +
  geom_linerange(aes(ymin = li_90, ymax = ls_90), colour = tc5032$contexto, linewidth = 3) +
  geom_point(colour = tc5032$verdad, size = 3) +
  coord_flip() +
  labs(
    title = "El dato más alto es también el más incierto",
    subtitle = "Usuarios satisfechos con el servicio de salud, 2023 (%), con intervalo de confianza al 90%",
    x = NULL, y = NULL, caption = "Fuente: INEGI, ENCIG 2023 (población urbana de localidades de 100 mil y más)"
  ) +
  theme_tc5032()
