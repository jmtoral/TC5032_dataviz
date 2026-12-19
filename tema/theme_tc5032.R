# TC5032 · Tema de ggplot2
# Mismos valores que tema/tc5032.css y tema/tc5032_plotnine.py. Si cambias uno, cámbialo en los tres.
# Uso:  source("tema/theme_tc5032.R");  ggplot(...) + theme_tc5032() + scale_colour_tc5032()
# Tipografía: instala Inter e Inter Tight (Google Fonts); si no están, R usa la de sistema.

library(ggplot2)

tc5032 <- list(
  papel = "#fbfaf7", tinta = "#161616", suave = "#6b6a66",
  rejilla = "#eeece6", contexto = "#a7a49b",
  serie = c(azul = "#2754c5", coral = "#e0533d", cian = "#0e8aa0", oro = "#a97b00"),
  enfasis = "#e0533d", verdad = "#2754c5",
  seq = c("#dbe4fb", "#a9bdf2", "#7193e6", "#3f68d1", "#2754c5", "#1a3d94", "#0b1f4b"),
  div = c("#b8321f", "#e0533d", "#f4a291", "#d9d6cf", "#9db8ff", "#3f68d1", "#1a3d94")
)

theme_tc5032 <- function(base_size = 13, base_family = "Inter", titulo_family = "Inter Tight") {
  theme_minimal(base_size = base_size, base_family = base_family) %+replace%
    theme(
      plot.background = element_rect(fill = tc5032$papel, colour = NA),
      panel.background = element_rect(fill = tc5032$papel, colour = NA),
      panel.grid.major.x = element_blank(),
      panel.grid.minor = element_blank(),
      panel.grid.major.y = element_line(colour = tc5032$rejilla, linewidth = 0.4),
      axis.text = element_text(colour = tc5032$suave, size = rel(0.85)),
      axis.title = element_text(colour = tc5032$suave, size = rel(0.85)),
      axis.ticks = element_blank(),
      plot.title = element_text(family = titulo_family, face = "bold", size = rel(1.5),
                                colour = tc5032$tinta, hjust = 0, margin = margin(b = 6)),
      plot.subtitle = element_text(colour = tc5032$suave, size = rel(1), hjust = 0,
                                   lineheight = 1.2, margin = margin(b = 14)),
      plot.caption = element_text(colour = tc5032$suave, size = rel(0.7), hjust = 0, margin = margin(t = 12)),
      plot.title.position = "plot",
      plot.caption.position = "plot",
      legend.position = "none",          # anotación directa en lugar de leyenda
      strip.text = element_text(face = "bold", colour = tc5032$tinta, hjust = 0),
      plot.margin = margin(20, 24, 16, 20)
    )
}

scale_colour_tc5032 <- function(...) scale_colour_manual(values = unname(tc5032$serie), ...)
scale_fill_tc5032   <- function(...) scale_fill_manual(values = unname(tc5032$serie), ...)
scale_fill_tc5032_seq <- function(...) scale_fill_gradientn(colours = tc5032$seq, ...)
scale_fill_tc5032_div <- function(...) scale_fill_gradientn(colours = tc5032$div, ...)
