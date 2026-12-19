inegi <- read_csv("datos/homicidios_inegi_anual.csv")
poblacion <- read_csv("datos/poblacion_conapo_anual.csv")
# Años calendario: aproximación (cada sexenio empieza el 1 de diciembre).
# Año de registro. Sin Salinas: los datos empiezan en 1990 y su sexenio quedaría incompleto.
sexenios <- tribble(
  ~sexenio,        ~inicio, ~fin,
  "Zedillo",       1995, 2000,
  "Fox",           2001, 2006,
  "Calderón",      2007, 2012,
  "Peña Nieto",    2013, 2018,
  "López Obrador", 2019, 2024
)

tasas <- inegi |>
  inner_join(poblacion, by = join_by(anio)) |>
  inner_join(sexenios, by = join_by(between(anio, inicio, fin))) |>
  summarise(tasa = mean(homicidios_inegi_registro / poblacion * 1e5), .by = c(sexenio, inicio))

ggplot(tasas, aes(fct_reorder(sexenio, inicio), tasa)) +
  geom_col(fill = tc5032$verdad, width = 0.7) +
  geom_text(aes(label = round(tasa, 1)), vjust = -0.5) +
  labs(
    title = "Tasa anual promedio de homicidios por sexenio",
    subtitle = "Homicidios por cada 100 mil habitantes; solo sexenios completos",
    x = NULL, y = NULL, caption = "Fuentes: INEGI, defunciones por homicidio; CONAPO, población"
  ) +
  theme_tc5032()
