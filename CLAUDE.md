# TC5032 Visualización de datos

Plan del curso: `plan_curso.md`. Identidad visual: `tema/` (CSS, ggplot2, plotnine/matplotlib; mismos valores en los tres).

## Código R
Sigue la guía "Modern R Development Guide": https://gist.github.com/sj-io/3828d64d0969f2a0f05297e59e6c15ad
- Pipe nativo `|>`, nunca `%>%`.
- dplyr 1.1+: `.by =` en lugar de `group_by() |> ... |> ungroup()`; `join_by()` en los joins; `pick()`, `across()`, `reframe()`.
- Guía de estilo tidyverse: snake_case, `<-` para asignar.
- Gráficas con ggplot2 + `theme_tc5032()` de `tema/theme_tc5032.R`.

## Código Python
Espejo del código R con plotnine (misma gramática que ggplot2) y `theme_tc5032()` de `tema/tc5032_plotnine.py`.
Para matplotlib o seaborn, `usar_estilo_tc5032()` del mismo archivo aplica la identidad.
