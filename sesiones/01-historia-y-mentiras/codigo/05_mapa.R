library(sf)
estados <- read_sf("datos/mexico_estados.geojson")
estatal <- read_csv("datos/homicidios_estatal.csv", col_types = cols(cve_ent = "c"))

mapa <- estados |>
  inner_join(estatal, by = join_by(cve_ent), unmatched = "error") |>
  mutate(tasa = homicidios / poblacion * 1e5)

ggplot(mapa) +
  geom_sf(aes(fill = tasa), colour = tc5032$papel, linewidth = 0.3) +
  scale_fill_tc5032_seq(name = "por 100 mil") +
  labs(
    title = "Homicidios por cada 100 mil habitantes",
    subtitle = "La tasa, no el conteo: si no, el mapa solo muestra dónde vive más gente",
    caption = "Fuentes: INEGI, defunciones por homicidio; CONAPO, población"
  ) +
  theme_tc5032() +
  theme(axis.text = element_blank(), panel.grid = element_blank(), legend.position = "right")
