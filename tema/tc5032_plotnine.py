"""TC5032 · Tema de plotnine (espejo de tema/theme_tc5032.R).

Mismos valores que tema/tc5032.css y tema/theme_tc5032.R. Si cambias uno, cámbialo en los tres.
Uso:
    import sys; sys.path.append("tema")
    from tc5032_plotnine import theme_tc5032, scale_color_tc5032, TC5032
    (ggplot(df, aes(...)) + geom_line() + theme_tc5032() + scale_color_tc5032())
Tipografía: instala Inter e Inter Tight; si no están, matplotlib usa la de sistema.
"""
try:  # plotnine es opcional: quien use seaborn solo necesita usar_estilo_tc5032()
    from plotnine import (element_blank, element_line, element_rect, element_text,
                          scale_color_manual, scale_fill_gradientn, scale_fill_manual,
                          theme, theme_minimal)
except ImportError:
    pass

TC5032 = {
    "papel": "#fbfaf7", "tinta": "#161616", "suave": "#6b6a66",
    "rejilla": "#eeece6", "contexto": "#a7a49b",
    "serie": ["#2754c5", "#e0533d", "#0e8aa0", "#a97b00"],  # azul, coral, cian, oro
    "enfasis": "#e0533d", "verdad": "#2754c5",
    "seq": ["#dbe4fb", "#a9bdf2", "#7193e6", "#3f68d1", "#2754c5", "#1a3d94", "#0b1f4b"],
    "div": ["#b8321f", "#e0533d", "#f4a291", "#d9d6cf", "#9db8ff", "#3f68d1", "#1a3d94"],
}


def theme_tc5032(base_size=13, base_family="Inter", titulo_family="Inter Tight"):
    t = TC5032
    return theme_minimal(base_size=base_size, base_family=base_family) + theme(
        plot_background=element_rect(fill=t["papel"], color="none"),
        panel_background=element_rect(fill=t["papel"], color="none"),
        panel_grid_major_x=element_blank(),
        panel_grid_minor=element_blank(),
        panel_grid_major_y=element_line(color=t["rejilla"], size=0.4),
        axis_text=element_text(color=t["suave"], size=base_size * 0.85),
        axis_title=element_text(color=t["suave"], size=base_size * 0.85),
        axis_ticks=element_blank(),
        plot_title=element_text(family=titulo_family, weight="bold", size=base_size * 1.5,
                                color=t["tinta"], ha="left"),
        plot_subtitle=element_text(color=t["suave"], size=base_size, ha="left"),
        plot_caption=element_text(color=t["suave"], size=base_size * 0.7, ha="left"),
        plot_title_position="plot", plot_caption_position="plot",
        legend_position="none",  # anotación directa en lugar de leyenda
        strip_text=element_text(weight="bold", color=t["tinta"], ha="left"),
    )


def scale_color_tc5032(**kw):
    return scale_color_manual(values=TC5032["serie"], **kw)


def scale_fill_tc5032(**kw):
    return scale_fill_manual(values=TC5032["serie"], **kw)


def scale_fill_tc5032_seq(**kw):
    return scale_fill_gradientn(colors=TC5032["seq"], **kw)


def scale_fill_tc5032_div(**kw):
    return scale_fill_gradientn(colors=TC5032["div"], **kw)


def usar_estilo_tc5032():
    """Aplica la identidad a matplotlib y seaborn (que dibuja con matplotlib)."""
    import matplotlib as mpl
    from cycler import cycler
    t = TC5032
    mpl.rcParams.update({
        "figure.facecolor": t["papel"], "axes.facecolor": t["papel"], "savefig.facecolor": t["papel"],
        "font.family": "sans-serif", "font.sans-serif": ["Inter", "DejaVu Sans"],
        "text.color": t["tinta"], "axes.labelcolor": t["suave"],
        "xtick.color": t["suave"], "ytick.color": t["suave"],
        "axes.edgecolor": t["rejilla"], "axes.spines.top": False, "axes.spines.right": False,
        "axes.spines.left": False, "axes.grid": True, "axes.grid.axis": "y",
        "grid.color": t["rejilla"], "grid.linewidth": 0.6,
        "axes.titlelocation": "left", "axes.titleweight": "bold", "axes.titlesize": 18,
        "axes.prop_cycle": cycler(color=t["serie"]), "legend.frameon": False,
        "xtick.major.size": 0, "ytick.major.size": 0,
    })
