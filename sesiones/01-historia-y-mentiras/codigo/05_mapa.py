import geopandas as gpd

estados = gpd.read_file("datos/mexico_estados.geojson")
estatal = pd.read_csv("datos/homicidios_estatal.csv", dtype={"cve_ent": str})
mapa = estados.merge(estatal, on="cve_ent", validate="one_to_one")
mapa["tasa"] = mapa.homicidios / mapa.poblacion * 1e5

(ggplot(mapa)
 + geom_map(aes(fill="tasa"), color=TC5032["papel"], size=0.3)
 + scale_fill_tc5032_seq(name="por 100 mil")
 + labs(title="Homicidios por cada 100 mil habitantes",
        subtitle="La tasa, no el conteo: si no, el mapa solo muestra dónde vive más gente",
        caption="Fuentes: INEGI, defunciones por homicidio; CONAPO, población")
 + theme_tc5032()
 + theme(axis_text=element_blank(), panel_grid=element_blank(), legend_position="right"))
