/* TC5032 · Sesión 1, edición Coral · gráficas interactivas (d3 v7).
   Adaptado de legacy/01-historia-y-mentiras/sesion01.js: mismas gráficas y datos (datos.js), sin la navegación por scroll. */
const D = window.DATOS;
const fmt = d3.format(",.0f");
const fmt1 = d3.format(",.1f");
const pct = v => fmt1(v) + "%";
const W = 760; // ancho del viewBox: angosto para que el texto se lea grande al proyectar

/* ── utilidades ─────────────────────────────────────────── */
const tip = d3.select(".tip");
function conTip(sel, texto) {
  sel.on("pointerenter pointermove", (ev, d) => {
    tip.html(texto(d)).style("opacity", 1)
      .style("left", Math.min(ev.clientX + 14, innerWidth - 270) + "px")
      .style("top", ev.clientY + 14 + "px");
  }).on("pointerleave", () => tip.style("opacity", 0));
}
// ancho del viewBox: 960 para figuras a lo ancho; menor en columnas y tarjetas para que el texto no se encoja
function lienzo(id, h, m = { t: 56, r: 24, b: 36, l: 56 }, ancho = W) {
  const svg = d3.select(id).html("").append("svg").attr("viewBox", `0 0 ${ancho} ${h}`).attr("role", "img");
  const g = svg.append("g").attr("transform", `translate(${m.l},${m.t})`);
  return { svg, g, w: ancho - m.l - m.r, h: h - m.t - m.b, m };
}
function titulo(svg, t, s) {
  svg.append("text").attr("class", "tit").attr("x", 0).attr("y", 22).style("fill", "var(--tinta)").text(t);
  if (s) svg.append("text").attr("class", "sub").attr("x", 0).attr("y", 44).style("fill", "var(--tinta-suave)").text(s);
}
function ejeY(g, y, w, f = fmt, n = 5) {
  const e = g.append("g").attr("class", "rej");
  e.selectAll("line").data(y.ticks(n)).join("line").attr("x1", 0).attr("x2", w).attr("y1", y).attr("y2", y);
  const t = g.append("g").attr("class", "eje");
  t.selectAll("text").data(y.ticks(n)).join("text").attr("x", -8).attr("y", y).attr("dy", "0.32em")
    .attr("text-anchor", "end").text(f);
}
function ejeX(g, x, h, valores, f = d => d) {
  g.append("g").attr("class", "eje").selectAll("text").data(valores).join("text")
    .attr("x", x).attr("y", h + 22).attr("text-anchor", "middle").text(f);
}
function conmutador(sel, attr, alCambiar) {
  const botones = document.querySelectorAll(`${sel} button[data-${attr}]`);
  botones.forEach(b => b.addEventListener("click", () => {
    botones.forEach(o => o.setAttribute("aria-pressed", String(o === b)));
    alCambiar(b.dataset[attr]);
  }));
}
const poblacion = new Map(D.poblacion.map(d => [d.anio, d.poblacion]));

/* ── arranque: el argumento del debate ─────────────────── */
function arranque() {
  const datos = [
    { k: "Seguro Popular (2015)", v: 47, c: "var(--dato-contexto)" },
    { k: "IMSS-Bienestar (2023)", v: 57.9, c: "var(--dato-enfasis)" },
  ];
  const { svg, g, w, h } = lienzo("#g-arranque", 340, { t: 70, r: 80, b: 10, l: 4 }, 520);
  titulo(svg, "+10.9 puntos de satisfacción", "Usuarios satisfechos con el servicio de salud (%)");
  const y = d3.scaleBand().domain(datos.map(d => d.k)).range([0, h]).padding(0.35);
  const x = d3.scaleLinear().domain([0, 60]).range([0, w]);
  const fila = g.selectAll("g").data(datos).join("g").attr("transform", d => `translate(0,${y(d.k)})`);
  fila.append("text").attr("class", "lbl").attr("y", -8).text(d => d.k);
  fila.append("rect").attr("height", y.bandwidth()).attr("width", d => x(d.v)).attr("rx", 4).style("fill", d => d.c);
  fila.append("text").attr("x", d => x(d.v) + 8).attr("y", y.bandwidth() / 2).attr("dy", "0.35em")
    .style("font", "800 28px var(--f-titulo)").style("fill", "var(--tinta)").text(d => d.v + "%");
}

/* ── Playfair: dos ejes contra razón ───────────────────── */
function playfair() {
  const datos = D.playfair;
  let vista = "dos";
  const r = document.getElementById("r-playfair"), o = document.getElementById("o-playfair");
  function dibujar() {
    const tope = +r.value;
    o.textContent = tope + " chelines";
    r.disabled = vista === "razon";
    const { svg, g, w, h } = lienzo("#g-playfair", 440, { t: 64, r: 64, b: 36, l: 56 });
    const x = d3.scaleBand().domain(datos.map(d => d.anio)).range([0, w]).padding(0.15);
    ejeX(g, d => x(d) + x.bandwidth() / 2, h, [1565, 1600, 1650, 1700, 1750, 1800, 1821]);
    if (vista === "dos") {
      titulo(svg, "Precio del trigo (barras) y salario semanal (línea)", tope === 100
        ? "Una sola escala en chelines, como Playfair: chelines por quarter y chelines por semana"
        : `El salario en otra escala (tope: ${tope} chelines): es como medirlo en otra unidad`);
      const y = d3.scaleLinear().domain([0, 100]).range([h, 0]);
      const y2 = d3.scaleLinear().domain([0, tope]).range([h, 0]);
      ejeY(g, y, w);
      if (tope !== 100) g.append("g").attr("class", "eje").selectAll("text").data(y2.ticks(5)).join("text")
        .attr("x", w + 8).attr("y", y2).attr("dy", "0.32em").style("fill", "var(--dato-enfasis)").text(fmt);
      conTip(g.selectAll("rect").data(datos).join("rect").attr("x", d => x(d.anio)).attr("width", x.bandwidth())
        .attr("y", d => y(d.precio_trigo_chelines_quarter)).attr("height", d => h - y(d.precio_trigo_chelines_quarter))
        .style("fill", "var(--dato-contexto)"), d => `${d.anio}: trigo ${d.precio_trigo_chelines_quarter} chelines`);
      const conSalario = datos.filter(d => d.salario_semanal_chelines != null);
      g.append("path").datum(conSalario).attr("fill", "none").style("stroke", "var(--dato-enfasis)").attr("stroke-width", 3)
        .attr("d", d3.line().x(d => x(d.anio) + x.bandwidth() / 2).y(d => y2(Math.min(d.salario_semanal_chelines, tope * 1.15))));
      const ult = conSalario.at(-1);
      g.append("text").attr("class", "anot").attr("x", x(ult.anio)).attr("y", y2(Math.min(ult.salario_semanal_chelines, tope * 1.1)) - 10)
        .attr("text-anchor", "end").style("fill", "var(--dato-enfasis)").text("salario");
      g.append("text").attr("class", "anot").attr("x", 4).attr("y", 14).text("trigo");
    } else {
      const razon = datos.filter(d => d.salario_semanal_chelines != null)
        .map(d => ({ anio: d.anio, semanas: d.precio_trigo_chelines_quarter / d.salario_semanal_chelines }));
      titulo(svg, "Semanas de salario para comprar un quarter de trigo", "Precio del trigo ÷ salario semanal. Un solo eje, sin trucos.");
      const y = d3.scaleLinear().domain([0, d3.max(razon, d => d.semanas)]).nice().range([h, 0]);
      ejeY(g, y, w, d3.format(".0f"));
      conTip(g.selectAll("rect").data(razon).join("rect").attr("x", d => x(d.anio)).attr("width", x.bandwidth())
        .attr("y", d => y(d.semanas)).attr("height", d => h - y(d.semanas)).attr("rx", 2).style("fill", "var(--dato-verdad)"),
        d => `${d.anio}: ${fmt1(d.semanas)} semanas`);
      const ult = razon.at(-1);
      g.append("text").attr("class", "anot").attr("x", x(ult.anio) + x.bandwidth()).attr("y", y(ult.semanas) - 10)
        .attr("text-anchor", "end").text(`${ult.anio}: ${fmt1(ult.semanas)} semanas`);
    }
  }
  r.addEventListener("input", dibujar);
  conmutador("#playfair", "vista", v => { vista = v; dibujar(); });
  dibujar();
}

/* ── Nightingale: rosa por área, rosa por radio, barras ── */
function nightingale(id = "#g-nightingale", vistaInicial = "area", chico = false) {
  const meses = D.nightingale.slice(0, 12).map(d => ({
    fecha: d.fecha,
    enfermedad: d.enfermedad / d.ejercito * 12000,
    heridas: d.heridas / d.ejercito * 12000,
    otras: d.otras / d.ejercito * 12000,
  }));
  const causas = [["enfermedad", "Enfermedades prevenibles", "var(--serie-1)"], ["otras", "Otras causas", "var(--dato-contexto)"], ["heridas", "Heridas", "var(--serie-2)"]];
  const nombreMes = f => new Date(f + "-15").toLocaleDateString("es-MX", { month: "short", year: "2-digit" });
  function dibujar(vista) {
    const alto = chico ? 280 : 460;
    const { svg, g, w, h } = lienzo(id, alto, chico ? { t: 10, r: 10, b: 10, l: 10 } : { t: 64, r: 24, b: 48, l: 56 }, chico ? 420 : W);
    if (!chico) titulo(svg, "Mortalidad del ejército británico en Oriente, abril de 1854 a marzo de 1855",
      "Muertes anuales por cada 1,000 soldados, por causa");
    const max = d3.max(meses, d => d.enfermedad);
    if (vista === "barras") {
      const x = d3.scaleBand().domain(meses.map(d => d.fecha)).range([0, w]).padding(0.2);
      const y = d3.scaleLinear().domain([0, d3.max(meses, d => d.enfermedad + d.heridas + d.otras)]).nice().range([h, 0]);
      ejeY(g, y, w);
      ejeX(g, d => x(d) + x.bandwidth() / 2, h, meses.map(d => d.fecha), nombreMes);
      const pila = d3.stack().keys(causas.map(c => c[0]))(meses);
      pila.forEach((serie, i) => conTip(g.append("g").selectAll("rect").data(serie).join("rect")
        .attr("x", d => x(d.data.fecha)).attr("width", x.bandwidth()).attr("y", d => y(d[1]) + 1)
        .attr("height", d => Math.max(0, y(d[0]) - y(d[1]) - 2)).style("fill", causas[i][2]),
        d => `${nombreMes(d.data.fecha)} · ${causas[i][1]}: ${fmt(d.data[causas[i][0]])} por 1,000`));
      causas.forEach((c, i) => g.append("text").attr("class", "anot").attr("x", 6).attr("y", 14 + i * 18).style("fill", c[2]).text(c[1]));
      return;
    }
    const R = Math.min(w, h) / 2 - (chico ? 4 : 10);
    const radio = vista === "area" ? d3.scaleSqrt().domain([0, max]).range([0, R]) : d3.scaleLinear().domain([0, max]).range([0, R]);
    const c = g.append("g").attr("transform", `translate(${w / 2},${h / 2})`);
    const paso = 2 * Math.PI / 12;
    // ponytail: cuñas superpuestas por causa, la mayor detrás (como Nightingale); no es una pila
    [...causas].forEach(([k, nombre, color]) => {
      conTip(c.append("g").selectAll("path").data(meses).join("path")
        .attr("d", (d, i) => d3.arc()({ innerRadius: 0, outerRadius: radio(d[k]), startAngle: i * paso, endAngle: (i + 1) * paso }))
        .style("fill", color).style("fill-opacity", k === "enfermedad" ? 0.85 : 0.95).style("stroke", "var(--fondo)").attr("stroke-width", 1),
        d => `${nombreMes(d.fecha)} · ${nombre}: ${fmt(d[k])} por 1,000`);
    });
    if (!chico) {
      c.selectAll("text.mes").data(meses).join("text").attr("class", "lbl")
        .attr("x", (d, i) => Math.sin((i + 0.5) * paso) * (R + 16)).attr("y", (d, i) => -Math.cos((i + 0.5) * paso) * (R + 16))
        .attr("text-anchor", "middle").attr("dy", "0.35em").text(d => nombreMes(d.fecha));
      causas.forEach((cc, i) => g.append("text").attr("class", "anot").attr("x", 0).attr("y", 14 + i * 18).style("fill", cc[2]).text(cc[1]));
      g.append("text").attr("class", "lbl").attr("x", w / 2).attr("y", h + 34).attr("text-anchor", "middle")
        .text(vista === "area" ? "Área ∝ tasa: enero se ve unas 3 veces mayor que septiembre" : "Radio ∝ tasa: el área crece con el cuadrado y exagera");
    }
  }
  if (!chico) conmutador("#nightingale", "vista", dibujar);
  dibujar(vistaInicial);
}

/* ── láminas con pines y notas (Playfair, Minard) ──────── */
function pines(id) {
  const nota = document.getElementById("n-" + id);
  const botones = document.querySelectorAll(`#l-${id} .pin`);
  botones.forEach(p => p.addEventListener("click", () => {
    botones.forEach(o => o.setAttribute("aria-expanded", String(o === p)));
    nota.textContent = p.textContent + ". " + p.dataset.nota;
  }));
}

/* ── galerías: un botón cambia la lámina grande y su texto ─ */
function galeria(sel) {
  const raiz = document.querySelector(sel), grande = raiz.querySelector("[data-grande]");
  conmutador(sel, "ver", v => {
    const b = raiz.querySelector(`[data-ver=${v}]`);
    grande.src = b.dataset.src ?? b.querySelector("img").getAttribute("src");
    grande.alt = b.dataset.desc;
    raiz.querySelectorAll("[data-texto]").forEach(t => { t.hidden = t.dataset.texto !== v; });
  });
}

/* ── Vidas de los pioneros, al estilo de Priestley ─────── */
function tumbas() {
  const vidas = [["John Tukey", 1915, 2000], ["W. E. B. Du Bois", 1868, 1963], ["Francis Walker", 1840, 1897], ["Eadweard Muybridge", 1830, 1904],
    ["Étienne-Jules Marey", 1830, 1904], ["Francis Galton", 1822, 1911], ["Florence Nightingale", 1820, 1910], ["John Snow", 1813, 1858],
    ["André-Michel Guerry", 1802, 1866, 1], ["Charles Joseph Minard", 1781, 1870, 1], ["William Playfair", 1759, 1823, 1],
    ["Joseph Priestley", 1733, 1804], ["Michael van Langren", 1598, 1675, 1]].map(([n, a, b, buscado]) => ({ n, a, b, buscado }));
  const { svg, g, w, h } = lienzo("#g-tumbas", 376, { t: 54, r: 10, b: 26, l: 6 });
  titulo(svg, "Cada línea es una vida", "En coral, los cuatro que buscaron");
  const x = d3.scaleLinear().domain([1590, 2005]).range([0, w]);
  const y = d3.scalePoint().domain(vidas.map(d => d.n)).range([8, h - 10]);
  g.append("g").attr("class", "rej").selectAll("line").data(d3.range(1600, 2001, 100)).join("line").attr("x1", x).attr("x2", x).attr("y1", 0).attr("y2", h);
  ejeX(g, x, h, d3.range(1600, 2001, 100));
  const color = d => d.buscado ? "var(--coral)" : "var(--dato-contexto)";
  g.selectAll("rect").data(vidas).join("rect").attr("class", "m-barra-h").attr("x", d => x(d.a)).attr("y", d => y(d.n) - 3)
    .attr("width", d => x(d.b) - x(d.a)).attr("height", 6).style("fill", color);
  g.selectAll("circle").data(vidas).join("circle").attr("cx", d => x(d.a)).attr("cy", d => y(d.n)).attr("r", 5.5).style("fill", color);
  // van Langren nace casi en el borde izquierdo: su nombre va a la derecha
  const derecha = d => d.a < 1700;
  g.selectAll(".nombre").data(vidas).join("text").attr("class", "nombre").attr("x", d => derecha(d) ? x(d.b) + 9 : x(d.a) - 11).attr("y", d => y(d.n)).attr("dy", "0.34em")
    .attr("text-anchor", d => derecha(d) ? "start" : "end").style("font-size", d => d.buscado ? "17px" : "14px").style("font-weight", d => d.buscado ? 700 : 400)
    .style("fill", d => d.buscado ? "var(--coral-osc)" : "var(--tinta-suave)").text(d => d.n);
}

/* ── Playfair: del termómetro a la línea (datos inventados) ─ */
function termometros() {
  const temp = [9, 11, 10, 13, 16, 15, 18, 17, 14, 15, 19, 21, 20, 17].map((t, i) => ({ dia: i + 1, t }));
  function dibujar(vista) {
    const { svg, g, w, h } = lienzo("#g-termometros", 440, { t: 66, r: 16, b: 44, l: 48 });
    titulo(svg, { tubos: "1. Un termómetro por día", puntos: "2. Queda solo la punta del mercurio", linea: "3. Une los puntos: una serie de tiempo" }[vista], "Temperatura máxima (°C), ejemplo inventado");
    const x = d3.scalePoint().domain(temp.map(d => d.dia)).range([22, w - 22]), y = d3.scaleLinear().domain([0, 24]).range([h - 16, 0]);
    ejeY(g, y, w); ejeX(g, x, h, temp.map(d => d.dia));
    g.append("text").attr("class", "lbl").attr("x", w / 2).attr("y", h + 40).attr("text-anchor", "middle").text("Día");
    const tenue = vista === "tubos" ? 1 : vista === "puntos" ? 0.16 : 0;
    const tubo = g.append("g").style("opacity", tenue).selectAll("g").data(temp).join("g").attr("transform", d => `translate(${x(d.dia)},0)`);
    tubo.append("rect").attr("x", -8).attr("y", -6).attr("width", 16).attr("height", h - 6).attr("rx", 8).style("fill", "var(--blanco)").style("stroke", "var(--tinta)").style("stroke-width", 1.5);
    tubo.append("rect").attr("class", "m-barra").attr("x", -3.5).attr("y", d => y(d.t)).attr("width", 7).attr("height", d => h - 14 - y(d.t)).style("fill", "var(--coral)");
    tubo.append("circle").attr("cy", h - 14).attr("r", 12).style("fill", "var(--coral)").style("stroke", "var(--tinta)").style("stroke-width", 1.5);
    if (vista === "linea") g.append("path").attr("class", "m-linea").attr("pathLength", 1).attr("d", d3.line(d => x(d.dia), d => y(d.t))(temp)).style("fill", "none").style("stroke", "var(--azul-2)").style("stroke-width", 4);
    if (vista !== "tubos") g.append("g").selectAll("circle").data(temp).join("circle").attr("cx", d => x(d.dia)).attr("cy", d => y(d.t)).attr("r", 6.5).style("fill", "var(--azul-2)");
  }
  conmutador("#termometros", "vista", dibujar);
  dibujar("tubos");
}

/* ── 1. PEMEX: eje recortado y ventana de tiempo ───────── */
function pemex(id = "#g-pemex", y0Fijo, t0Fijo, chico = false, t1 = 9999) {
  const ry = document.getElementById("r-pemex-y"), rt = document.getElementById("r-pemex-t");
  function dibujar() {
    const y0 = y0Fijo ?? +ry.value, t0 = t0Fijo ?? +rt.value;
    if (!chico) { document.getElementById("o-pemex-y").textContent = fmt(y0); document.getElementById("o-pemex-t").textContent = t0; }
    const datos = D.pemex.filter(d => d.anio >= t0 && d.anio <= t1);
    const { svg, g, w, h } = lienzo(id, chico ? 280 : 440, chico ? { t: 16, r: 56, b: 30, l: 50 } : { t: 64, r: 80, b: 36, l: 64 }, chico ? 420 : W);
    if (!chico) titulo(svg, "Producción de crudo y condensados de PEMEX", `Miles de barriles diarios. A la derecha, el cambio de ${t0} a ${datos.at(-1).anio}.`);
    const x = d3.scaleLinear().domain(d3.extent(datos, d => d.anio)).range([0, w]);
    const y = d3.scaleLinear().domain([y0, d3.max(datos, d => d.mbd) * 1.04]).range([h, 0]);
    ejeY(g, y, w, fmt, chico ? 4 : 5);
    ejeX(g, x, h, x.ticks(chico ? 4 : 8), d3.format("d"));
    g.append("path").datum(datos).attr("fill", "none").style("stroke", "var(--dato-verdad)").attr("stroke-width", 2.5)
      .attr("d", d3.line().x(d => x(d.anio)).y(d => y(d.mbd)));
    conTip(g.selectAll("circle").data(datos).join("circle").attr("cx", d => x(d.anio)).attr("cy", d => y(d.mbd)).attr("r", chico ? 3 : 5)
      .style("fill", "var(--dato-verdad)").style("stroke", "var(--fondo)"), d => `${d.anio}: ${fmt(d.mbd)} mil barriles diarios`);
    const a = datos[0], b = datos.at(-1), cambio = (b.mbd / a.mbd - 1) * 100;
    g.append("text").attr("class", "anot").attr("x", w + 6).attr("y", y(b.mbd)).attr("dy", "0.35em")
      .style("fill", cambio < 0 ? "var(--alerta)" : "var(--acento)").text((cambio > 0 ? "+" : "") + fmt1(cambio) + "%");
  }
  if (!chico) { ry.addEventListener("input", dibujar); rt.addEventListener("input", dibujar); }
  dibujar();
}

/* ── 2. Fuentes: INEGI contra SESNSP ───────────────────── */
function fuentes() {
  const inegi = D.inegi.filter(d => d.anio >= 2015).map(d => ({ anio: d.anio, v: d.homicidios_inegi }));
  const sesnsp = D.sesnsp.map(d => ({ anio: d.anio, v: d.victimas_homicidio_doloso }));
  const series = { inegi: ["INEGI (defunciones, año de ocurrencia)", inegi, "var(--serie-1)"], sesnsp: ["SESNSP (víctimas en carpetas)", sesnsp, "var(--serie-2)"] };
  function dibujar(cual) {
    const { svg, g, w, h } = lienzo("#g-fuentes", 420, { t: 64, r: 230, b: 36, l: 64 });
    titulo(svg, "Homicidios en México, 2015–2025", "Personas por año, según cada fuente oficial");
    const x = d3.scaleLinear().domain([2015, 2025]).range([0, w]);
    const y = d3.scaleLinear().domain([0, 40000]).range([h, 0]);
    ejeY(g, y, w); ejeX(g, x, h, d3.range(2015, 2026, 2));
    const activas = cual === "ambas" ? ["inegi", "sesnsp"] : [cual];
    activas.forEach(k => {
      const [nombre, datos, color] = series[k];
      g.append("path").datum(datos).attr("fill", "none").style("stroke", color).attr("stroke-width", 2.5)
        .attr("d", d3.line().x(d => x(d.anio)).y(d => y(d.v)));
      conTip(g.append("g").selectAll("circle").data(datos).join("circle").attr("cx", d => x(d.anio)).attr("cy", d => y(d.v)).attr("r", 5)
        .style("fill", color).style("stroke", "var(--fondo)"), d => `${nombre}<br>${d.anio}: ${fmt(d.v)}`);
      const u = datos.at(-1), p = datos.at(-2);
      g.append("text").attr("class", "anot").attr("x", w + 10).attr("y", y(u.v) + (k === "sesnsp" && cual === "ambas" ? 14 : -4))
        .text(`${k === "inegi" ? "INEGI" : "SESNSP"}: ${fmt(u.v)} (${fmt1((u.v / p.v - 1) * 100)}%)`);
    });
  }
  conmutador("#m2", "fuente", dibujar);
  dibujar("sesnsp");
}

/* ── 3. Sexenios: total, promedio, tasa ────────────────── */
function sexenios() {
  const def = [["Salinas", 1989, 1994], ["Zedillo", 1995, 2000], ["Fox", 2001, 2006], ["Calderón", 2007, 2012],
    ["Peña Nieto", 2013, 2018], ["López Obrador", 2019, 2024], ["Sheinbaum", 2025, 2030]];
  const filas = def.map(([n, a, b]) => {
    const anios = D.inegi.filter(d => d.anio >= a && d.anio <= b);
    const total = d3.sum(anios, d => d.homicidios_inegi_registro);
    return { n, a, b, anios: anios.length, completo: anios.length === 6, total, promedio: total / anios.length,
      tasa: d3.mean(anios, d => d.homicidios_inegi_registro / poblacion.get(d.anio) * 1e5) };
  });
  let medida = "total";
  const chk = document.getElementById("c-incompletos");
  const etiquetas = { total: ["Homicidios acumulados en el sexenio", fmt], promedio: ["Homicidios por año, en promedio", fmt], tasa: ["Homicidios por cada 100 mil habitantes, promedio anual", fmt1] };
  function dibujar() {
    const datos = filas.filter(d => chk.checked || d.completo);
    const { svg, g, w, h } = lienzo("#g-sexenios", 420, { t: 64, r: 24, b: 48, l: 72 });
    titulo(svg, etiquetas[medida][0], "INEGI, defunciones por homicidio por año de registro; población de CONAPO");
    const x = d3.scaleBand().domain(datos.map(d => d.n)).range([0, w]).padding(0.3);
    const y = d3.scaleLinear().domain([0, d3.max(datos, d => d[medida])]).nice().range([h, 0]);
    ejeY(g, y, w, etiquetas[medida][1]);
    ejeX(g, d => x(d) + x.bandwidth() / 2, h, datos.map(d => d.n));
    g.append("g").attr("class", "eje").selectAll("text").data(datos).join("text").attr("x", d => x(d.n) + x.bandwidth() / 2)
      .attr("y", h + 40).attr("text-anchor", "middle").style("font-size", "12px")
      .text(d => d.completo ? `${d.a}–${d.b}` : `${d.anios} ${d.anios === 1 ? "año" : "años"} de datos`);
    conTip(g.selectAll("rect").data(datos).join("rect").attr("x", d => x(d.n)).attr("width", x.bandwidth())
      .attr("y", d => y(d[medida])).attr("height", d => h - y(d[medida])).attr("rx", 4)
      .style("fill", d => d.completo ? "var(--dato-verdad)" : "var(--dato-contexto)"),
      d => `${d.n}: ${etiquetas[medida][1](d[medida])}${d.completo ? "" : " · incompleto"}`);
    g.selectAll("text.v").data(datos).join("text").attr("class", "anot").attr("x", d => x(d.n) + x.bandwidth() / 2)
      .attr("y", d => y(d[medida]) - 8).attr("text-anchor", "middle").text(d => etiquetas[medida][1](d[medida]));
  }
  conmutador("#m3", "medida", m => { medida = m; dibujar(); });
  chk.addEventListener("change", dibujar);
  dibujar();
}

/* ── 4. ENCIG: punto, intervalo, usuarios ──────────────── */
function encig(id = "#g-encig", capaInicial = 0) {
  const pick = (anio, inst) => D.encig.find(d => d.anio === anio && d.institucion.startsWith(inst));
  const filas = [
    ["Seguro Popular o salud estatal, 2019", pick(2019, "Salud estatal")],
    ["IMSS, 2023", pick(2023, "IMSS,") ?? D.encig.find(d => d.anio === 2023 && d.institucion === "IMSS")],
    ["ISSSTE, 2023", pick(2023, "ISSSTE")],
    ["Salud estatal o INSABI, 2023", pick(2023, "Salud estatal")],
    ["IMSS-Bienestar (antes Prospera), 2023", pick(2023, "IMSS-Bienestar")],
  ].map(([k, d]) => ({ k, ...d }));
  function dibujar(capa) {
    capa = +capa;
    const { svg, g, w, h } = lienzo(id, 420, { t: 64, r: 150, b: 36, l: 290 }, 900);
    titulo(svg, "Usuarios satisfechos con el servicio de salud", "Porcentaje, ENCIG del INEGI" + (capa ? "; la barra gris es el intervalo de confianza al 90%" : ""));
    const y = d3.scaleBand().domain(filas.map(d => d.k)).range([0, h]).padding(0.4);
    const x = d3.scaleLinear().domain([40, 70]).range([0, w]);
    g.append("g").attr("class", "rej").selectAll("line").data(x.ticks(6)).join("line").attr("x1", x).attr("x2", x).attr("y2", h);
    ejeX(g, x, h, x.ticks(6), d => d + "%");
    g.append("g").selectAll("text").data(filas).join("text").attr("class", "lbl").attr("x", -12)
      .attr("y", d => y(d.k) + y.bandwidth() / 2).attr("dy", "0.35em").attr("text-anchor", "end").style("font-size", "14px").text(d => d.k);
    if (capa >= 1) g.append("g").selectAll("line").data(filas).join("line").attr("x1", d => x(d.li_90)).attr("x2", d => x(d.ls_90))
      .attr("y1", d => y(d.k) + y.bandwidth() / 2).attr("y2", d => y(d.k) + y.bandwidth() / 2)
      .style("stroke", "var(--dato-contexto)").attr("stroke-width", 10).attr("stroke-linecap", "round");
    const r = d3.scaleSqrt().domain([0, 17e6]).range([0, 22]);
    conTip(g.append("g").selectAll("circle").data(filas).join("circle").attr("cx", d => x(d.satisfechos_pct))
      .attr("cy", d => y(d.k) + y.bandwidth() / 2).attr("r", d => capa >= 2 ? Math.max(3, r(d.usuarios_expandidos)) : 8)
      .style("fill", d => d.k.startsWith("IMSS-B") ? "var(--dato-enfasis)" : "var(--dato-verdad)").style("fill-opacity", capa >= 2 ? 0.75 : 1)
      .style("stroke", "var(--fondo)"),
      d => `${d.k}: ${pct(d.satisfechos_pct)}<br>IC 90%: ${pct(d.li_90)}–${pct(d.ls_90)}<br>${fmt1(d.usuarios_expandidos / 1e6)} millones de usuarios`);
    g.append("g").selectAll("text").data(filas).join("text").attr("class", "anot").attr("x", w + 10)
      .attr("y", d => y(d.k) + y.bandwidth() / 2).attr("dy", "0.35em")
      .text(d => capa >= 2 ? `${fmt1(d.usuarios_expandidos / 1e6)} M usuarios` : capa >= 1 ? `${fmt1(d.li_90)}–${fmt1(d.ls_90)}` : pct(d.satisfechos_pct));
  }
  if (id === "#g-encig") conmutador("#m4", "capa", dibujar);
  dibujar(capaInicial);
}

/* ── 5. Mapa: conteo contra tasa ───────────────────────── */
function mapa() {
  const porClave = new Map(D.estatal.map(d => [d.cve_ent, { ...d, tasa: d.homicidios / d.poblacion * 1e5 }]));
  function dibujar(cual) {
    const { svg, g, w, h } = lienzo("#g-mapa", 560, { t: 64, r: 10, b: 10, l: 10 });
    const k = cual === "conteo" ? "homicidios" : "tasa";
    titulo(svg, cual === "conteo" ? "Homicidios por entidad, 2025" : "Homicidios por cada 100 mil habitantes, 2025",
      "INEGI, defunciones por homicidio por entidad de ocurrencia" + (cual === "tasa" ? "; población de CONAPO" : ""));
    const proy = d3.geoMercator().fitSize([w, h], D.estados);
    const valores = [...porClave.values()].map(d => d[k]);
    const color = d3.scaleQuantile().domain(valores).range(["var(--seq-1)", "var(--seq-2)", "var(--seq-3)", "var(--seq-5)", "var(--seq-7)"]);
    conTip(g.selectAll("path").data(D.estados.features).join("path").attr("d", d3.geoPath(proy))
      .style("fill", d => color(porClave.get(d.properties.cve_ent)[k])).style("stroke", "var(--fondo)").attr("stroke-width", 0.8),
      d => { const e = porClave.get(d.properties.cve_ent); return `${e.entidad}<br>${fmt(e.homicidios)} homicidios · ${fmt1(e.tasa)} por 100 mil`; });
    const top = [...porClave.values()].sort((a, b) => b[k] - a[k]).slice(0, 3);
    g.append("text").attr("class", "anot").attr("x", w).attr("y", 10).attr("text-anchor", "end").text("Los tres más altos:");
    top.forEach((e, i) => g.append("text").attr("class", "lbl").attr("x", w).attr("y", 32 + i * 20).attr("text-anchor", "end")
      .text(`${e.entidad}: ${cual === "conteo" ? fmt(e.homicidios) : fmt1(e.tasa)}`));
    const lg = g.append("g").attr("transform", `translate(${w - 230},${h - 40})`);
    const cortes = [d3.min(valores), ...color.quantiles()];
    lg.selectAll("rect").data(color.range()).join("rect").attr("x", (d, i) => i * 46).attr("width", 44).attr("height", 12).style("fill", d => d);
    lg.selectAll("text").data(cortes).join("text").attr("class", "lbl").attr("x", (d, i) => i * 46).attr("y", 28).style("font-size", "11px")
      .text(d => (cual === "conteo" ? fmt : fmt1)(d) + "+");
  }
  conmutador("#m5", "mapa", dibujar);
  dibujar("conteo");
}

/* ── Caso: obesidad infantil, conteo, tasa y tendencia ─── */
function obesidad() {
  const color = d => d.pais === "México" ? "var(--dato-enfasis)" : "var(--dato-contexto)";
  function ranking(k, tit, sub, f, pie) {
    const datos = [...D.obesidad].sort((a, b) => b[k] - a[k]);
    const { svg, g, w, h } = lienzo("#g-obesidad", 460, { t: 62, r: 70, b: 26, l: 130 });
    titulo(svg, tit, sub);
    const y = d3.scaleBand().domain(datos.map(d => d.pais)).range([0, h]).padding(0.24);
    const x = d3.scaleLinear().domain([0, d3.max(datos, d => d[k])]).range([0, w]);
    const medio = d => y(d.pais) + y.bandwidth() / 2;
    conTip(g.append("g").selectAll("rect").data(datos).join("rect").attr("x", 0).attr("y", d => y(d.pais)).attr("height", y.bandwidth())
      .attr("width", d => x(d[k])).style("fill", color),
      d => `${d.pais}<br>${d.menores_obesidad_millones} millones · ${fmt1(d.prevalencia_pct)} de cada 100<br>Lugar mundial en proporción: ${d.lugar_prevalencia} de 195`);
    g.append("g").selectAll("text").data(datos).join("text").attr("class", d => d.pais === "México" ? "anot" : "lbl").attr("x", -12)
      .attr("y", medio).attr("dy", "0.35em").attr("text-anchor", "end").style("font-size", "15px").text((d, i) => `${i + 1}. ${d.pais}`);
    g.append("g").selectAll("text").data(datos).join("text").attr("class", "anot").attr("x", d => x(d[k]) + 8)
      .attr("y", medio).attr("dy", "0.35em").style("font-size", "15px").text(d => f(d[k]));
    g.append("text").attr("class", "lbl").attr("x", -130).attr("y", h + 20).text(pie);
  }
  const vistas = {
    conteo: () => ranking("menores_obesidad_millones", "Menores con obesidad, en millones", "Personas de 5 a 19 años, 2025. Lo que publicó el gobierno.", d => d + " M",
      "Los diez países con más menores con obesidad."),
    tasa: () => ranking("prevalencia_pct", "De cada 100 menores, cuántos viven con obesidad", "Personas de 5 a 19 años, 2025. Los mismos diez países.", fmt1,
      "Entre 195 países y territorios, México ocupa el lugar 44."),
    tiempo: () => {
      const datos = D.obesidad_mx;
      const { svg, g, w, h } = lienzo("#g-obesidad", 460, { t: 64, r: 90, b: 36, l: 40 });
      titulo(svg, "México: menores con obesidad, en millones", "Personas de 5 a 19 años, 2000–2025, según el mismo Atlas");
      const x = d3.scaleLinear().domain([2000, 2025]).range([0, w]);
      const y = d3.scaleLinear().domain([0, 7]).range([h, 0]);
      ejeY(g, y, w, fmt, 7); ejeX(g, x, h, [2000, 2005, 2010, 2015, 2018, 2025]);
      g.append("path").datum(datos).attr("fill", "none").style("stroke", "var(--dato-enfasis)").attr("stroke-width", 4)
        .attr("d", d3.line().x(d => x(d.anio)).y(d => y(d.menores_obesidad_millones)));
      const hitos = datos.filter(d => [2000, 2018, 2025].includes(d.anio));
      conTip(g.selectAll("circle").data(hitos).join("circle").attr("cx", d => x(d.anio)).attr("cy", d => y(d.menores_obesidad_millones)).attr("r", 7)
        .style("fill", "var(--dato-enfasis)").style("stroke", "#fff").attr("stroke-width", 2), d => `${d.anio}: ${fmt1(d.menores_obesidad_millones)} millones`);
      g.append("g").selectAll("text").data(hitos).join("text").attr("class", "anot").attr("x", d => x(d.anio)).attr("y", d => y(d.menores_obesidad_millones) - 16)
        .attr("text-anchor", d => d.anio === 2000 ? "start" : "middle").style("font-size", "18px").text(d => fmt1(d.menores_obesidad_millones) + " M");
    },
  };
  conmutador("#obesidad", "vista", v => vistas[v]());
  vistas.conteo();
}

function barras(id, datos, y0, horizontal = false, f = fmt) {
  const { g, w, h } = lienzo(id, 280, horizontal ? { t: 10, r: 60, b: 10, l: 150 } : { t: 30, r: 10, b: 30, l: 10 }, 420);
  if (horizontal) {
    const y = d3.scaleBand().domain(datos.map(d => d[0])).range([0, h]).padding(0.25);
    const x = d3.scaleLinear().domain([0, d3.max(datos, d => d[1])]).range([0, w]);
    g.selectAll("rect").data(datos).join("rect").attr("y", d => y(d[0])).attr("height", y.bandwidth()).attr("width", d => x(d[1])).attr("rx", 3).style("fill", "var(--dato-enfasis)");
    g.selectAll("text.k").data(datos).join("text").attr("class", "lbl").attr("x", -8).attr("y", d => y(d[0]) + y.bandwidth() / 2).attr("dy", "0.35em").attr("text-anchor", "end").style("font-size", "15px").text(d => d[0]);
    g.selectAll("text.v").data(datos).join("text").attr("class", "anot").attr("x", d => x(d[1]) + 6).attr("y", d => y(d[0]) + y.bandwidth() / 2).attr("dy", "0.35em").style("font-size", "15px").text(d => f(d[1]));
    return;
  }
  const x = d3.scaleBand().domain(datos.map(d => d[0])).range([0, w]).padding(0.3);
  const y = d3.scaleLinear().domain([y0, d3.max(datos, d => d[1])]).range([h, 0]);
  g.selectAll("rect").data(datos).join("rect").attr("x", d => x(d[0])).attr("width", x.bandwidth()).attr("y", d => y(d[1])).attr("height", d => h - y(d[1])).attr("rx", 3)
    .style("fill", (d, i) => i ? "var(--dato-enfasis)" : "var(--dato-contexto)");
  g.selectAll("text.v").data(datos).join("text").attr("class", "anot").attr("x", d => x(d[0]) + x.bandwidth() / 2).attr("y", d => y(d[1]) - 6).attr("text-anchor", "middle").style("font-size", "18px").text(d => f(d[1]));
  ejeX(g, d => x(d) + x.bandwidth() / 2, h - 4, datos.map(d => d[0]));
}
function dosEjes(id) {
  const datos = D.playfair.filter(d => d.salario_semanal_chelines != null);
  const { g, w, h } = lienzo(id, 280, { t: 24, r: 10, b: 30, l: 10 }, 420);
  const x = d3.scaleLinear().domain(d3.extent(datos, d => d.anio)).range([0, w]);
  const y = d3.scaleLinear().domain([0, 100]).range([h, 0]);
  const y2 = d3.scaleLinear().domain([0, 18]).range([h, 0]);
  g.append("path").datum(datos).attr("fill", "none").style("stroke", "var(--dato-contexto)").attr("stroke-width", 3).attr("d", d3.line().x(d => x(d.anio)).y(d => y(d.precio_trigo_chelines_quarter)));
  g.append("path").datum(datos).attr("fill", "none").style("stroke", "var(--dato-enfasis)").attr("stroke-width", 3).attr("d", d3.line().x(d => x(d.anio)).y(d => y2(Math.min(d.salario_semanal_chelines, 20))));
  g.append("text").attr("class", "anot").attr("x", 4).attr("y", 14).text("trigo (gris) y salario (coral)");
  ejeX(g, x, h - 4, [1600, 1700, 1800], d3.format("d"));
}

/* ── Tufte: factor de mentira con PEMEX 2019 contra 2023 ── */
function factorMentira() {
  const a = D.pemex.find(d => d.anio === 2019), b = D.pemex.find(d => d.anio === 2023);
  const r = document.getElementById("r-fm"), o = document.getElementById("o-fm"), oy = document.getElementById("o-fm-y");
  const cambioDatos = b.mbd / a.mbd - 1;
  function dibujar() {
    const y0 = +r.value;
    oy.textContent = fmt(y0);
    const { g, w, h } = lienzo("#g-fm", 420, { t: 30, r: 20, b: 40, l: 20 }, 560);
    const x = d3.scaleBand().domain(["2019", "2023"]).range([0, w]).padding(0.35);
    const y = d3.scaleLinear().domain([y0, 1950]).range([h, 0]);
    const datos = [["2019", a.mbd], ["2023", b.mbd]];
    g.selectAll("rect").data(datos).join("rect").attr("x", d => x(d[0])).attr("width", x.bandwidth())
      .attr("y", d => y(d[1])).attr("height", d => h - y(d[1])).style("fill", (d, i) => i ? "var(--dato-enfasis)" : "var(--dato-contexto)");
    g.selectAll("text.v").data(datos).join("text").attr("class", "anot").attr("x", d => x(d[0]) + x.bandwidth() / 2)
      .attr("y", d => y(d[1]) - 10).attr("text-anchor", "middle").style("font-size", "22px").text(d => fmt(d[1]));
    ejeX(g, d => x(d) + x.bandwidth() / 2, h + 4, ["2019", "2023"]);
    const cambioGrafica = (b.mbd - y0) / (a.mbd - y0) - 1;
    const fm = cambioGrafica / cambioDatos;
    o.textContent = fmt1(fm);
    o.dataset.mal = String(fm > 1.05);
  }
  r.addEventListener("input", dibujar);
  dibujar();
}

/* ── Tufte: borrar la tinta que no es dato ─────────────── */
function tinta() {
  const def = [["Zedillo", 1995, 2000], ["Fox", 2001, 2006], ["Calderón", 2007, 2012], ["Peña Nieto", 2013, 2018], ["López Obrador", 2019, 2024]];
  const datos = def.map(([n, a, b]) => ({ n, v: d3.mean(D.inegi.filter(d => d.anio >= a && d.anio <= b), d => d.homicidios_inegi_registro / poblacion.get(d.anio) * 1e5) }));
  const pasos = [
    "Todo el adorno: fondo, marco, sombra 3D, degradado, rejilla pesada y leyenda.",
    "Sin fondo ni marco: no son datos.",
    "Sin sombra 3D ni degradado: la profundidad no existe en los datos.",
    "Rejilla tenue y sin leyenda: la leyenda repetía el título.",
    "Sin eje: cada barra lleva su valor. Solo queda tinta de datos (y un color que señala el máximo).",
  ];
  const r = document.getElementById("r-tinta"), o = document.getElementById("o-tinta");
  function dibujar() {
    const p = +r.value;
    o.textContent = pasos[p];
    const { svg, g, w, h } = lienzo("#g-tinta", 440, { t: 64, r: 24, b: 40, l: p < 4 ? 56 : 16 });
    titulo(svg, "Homicidios por cada 100 mil habitantes, promedio anual por sexenio", "INEGI y CONAPO; sexenios completos");
    if (p < 1) {
      svg.insert("rect", ":first-child").attr("x", 1).attr("y", 52).attr("width", W - 2).attr("height", 386)
        .style("fill", "#e4ddd0").style("stroke", "#141414").attr("stroke-width", 4);
    }
    const x = d3.scaleBand().domain(datos.map(d => d.n)).range([0, w]).padding(0.3);
    const y = d3.scaleLinear().domain([0, 30]).range([h, 0]);
    if (p < 3) {
      g.append("g").selectAll("line").data(y.ticks(10)).join("line").attr("x1", 0).attr("x2", w).attr("y1", y).attr("y2", y)
        .style("stroke", "#4a4a4a").attr("stroke-width", 1.4);
    } else if (p < 4) ejeY(g, y, w, fmt, 3);
    if (p < 3) g.append("g").attr("class", "eje").selectAll("text").data(y.ticks(10)).join("text")
      .attr("x", -8).attr("y", y).attr("dy", "0.32em").attr("text-anchor", "end").text(fmt);
    if (p < 2) {
      const grad = svg.append("defs").append("linearGradient").attr("id", "degradado").attr("x1", 0).attr("x2", 0).attr("y1", 0).attr("y2", 1);
      grad.append("stop").attr("offset", "0%").attr("stop-color", "#7d97dd");
      grad.append("stop").attr("offset", "100%").attr("stop-color", "#13286b");
      g.selectAll("rect.sombra").data(datos).join("rect").attr("class", "sombra").attr("x", d => x(d.n) + 12).attr("width", x.bandwidth())
        .attr("y", d => y(d.v) - 12).attr("height", d => h - y(d.v)).style("fill", "#6b6458");
    }
    g.selectAll("rect.barra").data(datos).join("rect").attr("class", "barra").attr("x", d => x(d.n)).attr("width", x.bandwidth())
      .attr("y", d => y(d.v)).attr("height", d => h - y(d.v))
      .style("fill", d => p < 2 ? "url(#degradado)" : p === 4 && d.v === d3.max(datos, e => e.v) ? "var(--dato-enfasis)" : "var(--dato-verdad)");
    ejeX(g, d => x(d) + x.bandwidth() / 2, h, datos.map(d => d.n));
    if (p === 4) g.selectAll("text.v").data(datos).join("text").attr("class", "anot").attr("x", d => x(d.n) + x.bandwidth() / 2)
      .attr("y", d => y(d.v) - 10).attr("text-anchor", "middle").style("font-size", "18px").text(d => fmt1(d.v));
    if (p < 3) {
      const l = g.append("g").attr("transform", `translate(${w - 190},4)`);
      l.append("rect").attr("width", 186).attr("height", 34).style("fill", "#fff").style("stroke", "#141414");
      l.append("rect").attr("x", 10).attr("y", 10).attr("width", 14).attr("height", 14).style("fill", "#2f55c6");
      l.append("text").attr("class", "lbl").attr("x", 32).attr("y", 22).text("Tasa de homicidios");
    }
  }
  r.addEventListener("input", dibujar);
  dibujar();
}

/* ── código espejo R / Python en un cuadro de diálogo ──── */
function codigo() {
  const prep = { r: 'library(tidyverse)\nsource("../../tema/theme_tc5032.R")', py: 'import sys\nimport pandas as pd\nfrom plotnine import *\nsys.path.append("../../tema")\nfrom tc5032_plotnine import TC5032, theme_tc5032, scale_color_tc5032, scale_fill_tc5032_seq' };
  const dlg = document.getElementById("dlg-codigo"), code = dlg.querySelector("code"), tit = dlg.querySelector("h2");
  let caso = null;
  const mostrar = l => {
    code.textContent = `# Correr desde sesiones/01-historia-y-mentiras\n${prep[l]}\n\n${window.CODIGO[caso][l]}`;
    dlg.querySelectorAll("[data-l]").forEach(b => b.setAttribute("aria-selected", String(b.dataset.l === l)));
  };
  dlg.querySelectorAll("[data-l]").forEach(b => b.addEventListener("click", () => mostrar(b.dataset.l)));
  dlg.querySelector(".cerrar").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", ev => { if (ev.target === dlg) dlg.close(); });
  document.querySelectorAll(".ver-codigo").forEach(b => b.addEventListener("click", () => {
    caso = b.dataset.caso; tit.textContent = b.dataset.titulo; mostrar("r"); dlg.showModal();
  }));
}

/* ── detective: seis gráficas con respuesta oculta ─────── */
function detective() {
  const casos = [
    { t: "«La producción petrolera se recupera»", f: "PEMEX, 2019–2023",
      r: "Mal diseño: el eje empieza en 1,650 y la ventana empieza en el punto más bajo. Desde 2004 la producción cayó a la mitad.", p: "¿Dónde empieza el eje? ¿Qué periodo se escogió?",
      dib: id => pemex(id, 1650, 2019, true, 2023) },
    { t: "«Los homicidios bajan 21% en un año»", f: "SESNSP, 2024 contra 2025",
      r: "Datos dudosos: una sola fuente, con cifras que se revisan cada mes. El INEGI registra una baja de 14%, que todavía puede achicarse con registros tardíos.", p: "¿Quién contó y hay otra fuente?",
      dib: id => barras(id, [["2024", 30060], ["2025", 23855]], 22000) },
    { t: "«Las muertes por enfermedad se dispararon»", f: "Rosa de Nightingale, radio proporcional",
      r: "Mal diseño: el radio, no el área, es proporcional a la tasa. Los meses altos se ven muchas veces más grandes de lo que son.", p: "¿La forma respeta la proporción de los datos?",
      dib: id => nightingale(id, "radio", true) },
    { t: "«Los estados más violentos»", f: "Homicidios de 2025, conteo",
      r: "Datos insuficientes: sin dividir entre la población, el ranking premia a los estados más poblados. Con tasa, el orden cambia.", p: "¿Comparado con qué, y con qué denominador?",
      dib: id => barras(id, [...D.estatal].sort((a, b) => b.homicidios - a.homicidios).slice(0, 6).map(d => [d.entidad.replace(" de Ignacio de la Llave", "").replace(" de Zaragoza", "").replace(" de Ocampo", ""), d.homicidios]), 0, true) },
    { t: "«Se desploma la satisfacción con el ISSSTE»", f: "ENCIG 2021 contra 2023",
      r: "Incertidumbre oculta: 51.8% contra 49.3%, pero los intervalos (49.0–54.5 y 46.6–52.0) se traslapan. Además, el eje empieza en 49.",
      p: "¿Qué tan seguro es el número?", dib: id => barras(id, [["2021", 51.8], ["2023", 49.3]], 49, false, fmt1) },
    { t: "«Los salarios ya superan al trigo»", f: "Playfair, 1565–1810, dos ejes",
      r: "Patrón engañoso: con dos ejes, quien dibuja decide dónde se cruzan las líneas. Hay que comparar en una sola escala.", p: "¿El patrón está en los datos o en la escala?",
      dib: id => dosEjes(id) },
  ];
  const cont = d3.select("#casos");
  casos.forEach((c, i) => {
    const art = cont.append("article").attr("class", "caso");
    art.append("h3").text(`${i + 1}. ${c.t}`);
    art.append("p").attr("class", "caso-fuente").text(c.f);
    art.append("figure").attr("class", "fig-caso").attr("id", "det" + i);
    const resp = art.append("div").attr("class", "respuesta").attr("hidden", true);
    resp.append("p").text(c.r);
    resp.append("p").html(`<b>Pregunta de defensa:</b> ${c.p}`);
    art.append("button").attr("type", "button").attr("class", "boton-resp").text("Ver respuesta")
      .on("click", function () { const ver = resp.attr("hidden") !== null; resp.attr("hidden", ver ? null : true); this.textContent = ver ? "Ocultar" : "Ver respuesta"; });
    c.dib("#det" + i);
  });
}

/* ── votos ─────────────────────────────────────────────── */
function votos() {
  const guardar = (k, v) => { try { localStorage.setItem("tc5032-s1-" + k, v); } catch (e) { /* sin almacenamiento */ } };
  const leer = k => { try { return localStorage.getItem("tc5032-s1-" + k); } catch (e) { return null; } };
  const texto = { si: "te convencía", no: "no te convencía" };
  document.querySelectorAll(".voto").forEach((grupo, i) => {
    const k = i ? "cierre" : "inicio";
    grupo.querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
      grupo.querySelectorAll("button").forEach(o => o.setAttribute("aria-pressed", String(o === b)));
      guardar(k, b.dataset.voto);
      if (k === "cierre") {
        const antes = leer("inicio");
        document.getElementById("n-voto").textContent = antes
          ? `Al principio ${texto[antes]}; ahora ${b.dataset.voto === "si" ? "te convence" : "no te convence"}.` : "";
      }
    }));
  });
}

/* ── Cairo: andamiaje contra codificación ──────────────── */
function andamiaje() {
  const datos = D.pemex;
  function dibujar(modo) {
    const { svg, g, w, h } = lienzo("#g-andamiaje", 440, { t: 64, r: 140, b: 58, l: 64 });
    const x = d3.scaleLinear().domain(d3.extent(datos, d => d.anio)).range([0, w]);
    const y = d3.scaleLinear().domain([0, 3600]).range([h, 0]);
    const etq = (sel, xx, yy, texto, ancla = "start") => sel.append("text").attr("class", "etq").attr("x", xx).attr("y", yy).attr("text-anchor", ancla).text(texto);
    if (modo !== "codificacion") {
      titulo(svg, "Producción de crudo y condensados de PEMEX, 1990–2025", "Miles de barriles diarios");
      ejeY(g, y, w);
      ejeX(g, x, h, d3.range(1990, 2026, 5), d3.format("d"));
      g.append("text").attr("class", "lbl").attr("x", 0).attr("y", h + 48).text("Fuente: PEMEX, Base de Datos Institucional (AEPSPEP6)");
      if (modo === "andamiaje") {
        etq(svg, W - 4, 22, "① título y unidades", "end");
        etq(g, w + 30, y(3000), "② escala");
        etq(g, w + 30, y(0) - 22, "empieza en 0");
        etq(g, w + 30, h + 22, "③ tiempo");
        etq(g, w + 30, h + 48, "④ fuente");
      }
    }
    if (modo !== "andamiaje") {
      g.append("path").datum(datos).attr("fill", "none").style("stroke", "var(--dato-verdad)").attr("stroke-width", 3)
        .attr("d", d3.line().x(d => x(d.anio)).y(d => y(d.mbd)));
      conTip(g.selectAll("circle").data(datos).join("circle").attr("cx", d => x(d.anio)).attr("cy", d => y(d.mbd)).attr("r", 4.5)
        .style("fill", "var(--dato-verdad)").style("stroke", "var(--fondo)"), d => `${d.anio}: ${fmt(d.mbd)} mil barriles diarios`);
      if (modo === "codificacion") {
        etq(g, x(2004), y(3383) - 16, "altura = producción", "middle");
        etq(g, w, h - 6, "posición horizontal = año →", "end");
        etq(g, 0, -30, "Sin andamiaje: ¿qué mide? ¿desde cuándo? ¿dónde empieza el eje?");
      }
    }
  }
  conmutador("#andamiaje", "modo", dibujar);
  dibujar("andamiaje");
}

/* ── color: los trabajos del color (Wilke) y el énfasis (Berinato) ── */
function colorDemo() {
  const datos = D.estatal.map(d => ({ ...d, tasa: d.homicidios / d.poblacion * 1e5 }));
  const porClave = new Map(datos.map(d => [d.cve_ent, d]));
  const top = [...datos].sort((a, b) => b.tasa - a.tasa).slice(0, 3);
  const enTop = new Set(top.map(d => d.cve_ent));
  const valores = datos.map(d => d.tasa);
  const rangos = {
    // arcoíris de 7 pasos: la luminosidad sube y baja, así que el orden no se lee
    arcoiris: d3.quantize(t => d3.interpolateRainbow(t * 0.8), 7),
    secuencial: ["var(--seq-1)", "var(--seq-2)", "var(--seq-3)", "var(--seq-5)", "var(--seq-7)"],
  };
  const titulos = {
    arcoiris: ["Arcoíris: cada color, un tramo", "¿Qué es más: verde o morado? Sin la leyenda no se sabe"],
    secuencial: ["Secuencial: de claro a oscuro", "Más oscuro, más homicidios: el orden se lee sin leyenda"],
    resaltar: ["Resaltar: gris para el contexto", "Un acento para lo que importa: las tres tasas más altas"],
  };
  function dibujar(modo) {
    const { svg, g, w, h } = lienzo("#g-color", 560, { t: 64, r: 10, b: 10, l: 10 });
    titulo(svg, `${titulos[modo][0]} · homicidios por 100 mil, 2025`, titulos[modo][1]);
    const proy = d3.geoMercator().fitSize([w, h], D.estados);
    const color = modo === "resaltar" ? null : d3.scaleQuantile().domain(valores).range(rangos[modo]);
    const relleno = d => {
      const e = porClave.get(d.properties.cve_ent);
      return color ? color(e.tasa) : enTop.has(e.cve_ent) ? "var(--coral)" : "var(--dato-contexto)";
    };
    conTip(g.selectAll("path").data(D.estados.features).join("path").attr("d", d3.geoPath(proy))
      .style("fill", relleno).style("stroke", "var(--fondo)").attr("stroke-width", 0.8),
      d => { const e = porClave.get(d.properties.cve_ent); return `${e.entidad}: ${fmt1(e.tasa)} por 100 mil`; });
    if (color) {
      const lg = g.append("g").attr("transform", `translate(${w - 46 * color.range().length},${h - 40})`);
      lg.selectAll("rect").data(color.range()).join("rect").attr("x", (d, i) => i * 46).attr("width", 44).attr("height", 12).style("fill", d => d);
      lg.selectAll("text").data([d3.min(valores), ...color.quantiles()]).join("text").attr("class", "lbl")
        .attr("x", (d, i) => i * 46).attr("y", 28).style("font-size", "11px").text(d => fmt1(d) + "+");
    } else {
      top.forEach((e, i) => g.append("text").attr("class", "anot").attr("x", w).attr("y", 10 + i * 22).attr("text-anchor", "end")
        .style("fill", "var(--coral-osc)").text(`${e.entidad}: ${fmt1(e.tasa)}`));
    }
  }
  conmutador("#color", "color", dibujar);
  conmutador("#color", "vision", v => { document.getElementById("g-color").dataset.vision = v; });
  dibujar("arcoiris");
}

/* ── la era oscura: la tabla de 1934 y su gráfica ──────── */
function oscura() {
  const datos = D.mortalidad_eeuu;
  function dibujar(vista) {
    document.getElementById("n-oscura").hidden = vista === "tabla";
    if (vista === "tabla") {
      d3.select("#g-oscura").html('<img src="img/mortalidad_eeuu_1934_tabla.png" alt="Tabla de 1934: 36 renglones de causas de muerte por 15 columnas de años, sin ningún énfasis" style="display:block;width:100%;height:100%;object-fit:contain">');
      return;
    }
    const { svg, g, w, h } = lienzo("#g-oscura", 465, { t: 74, r: 178, b: 34, l: 44 });
    titulo(svg, "El corazón sube mientras la tuberculosis cae", "Muertes por cada 100 mil habitantes, Estados Unidos, 1900–1932");
    const x = d3.scaleLinear().domain([1900, 1932]).range([0, w]);
    const y = d3.scaleLinear().domain([0, 230]).range([h, 0]);
    ejeY(g, y, w);
    ejeX(g, x, h, [1900, 1910, 1920, 1932]);
    g.append("rect").attr("x", x(1910)).attr("y", 0).attr("width", x(1920) - x(1910)).attr("height", h).style("fill", "var(--tinta)").style("opacity", 0.06);
    g.append("text").attr("class", "anot").attr("x", x(1915)).attr("y", h - 26).attr("text-anchor", "middle").text("Sin datos en la tabla:");
    g.append("text").attr("class", "anot").attr("x", x(1915)).attr("y", h - 8).attr("text-anchor", "middle").text("aquí cae 1918");
    const series = [["influenza_neumonia", "Influenza y neumonía", "#8d857a", 2.5], ["cancer", "Cáncer", "#8d857a", 2.5],
      ["tuberculosis", "Tuberculosis", "var(--azul-2)", 4], ["corazon", "Corazón", "var(--coral)", 5]];
    series.forEach(([k, nombre, color, grosor]) => {
      // los años que la tabla se salta van con línea punteada
      d3.pairs(datos.filter(d => d.anio <= 1920)).forEach(([a, b]) => g.append("line").attr("x1", x(a.anio)).attr("y1", y(a[k])).attr("x2", x(b.anio)).attr("y2", y(b[k]))
        .style("stroke", color).attr("stroke-width", grosor * 0.7).attr("stroke-dasharray", "3 6"));
      g.append("path").datum(datos.filter(d => d.anio >= 1920)).attr("fill", "none").style("stroke", color).attr("stroke-width", grosor)
        .attr("d", d3.line().x(d => x(d.anio)).y(d => y(d[k])));
      conTip(g.append("g").selectAll("circle").data(datos).join("circle").attr("cx", d => x(d.anio)).attr("cy", d => y(d[k])).attr("r", 4).style("fill", color),
        d => `${nombre}, ${d.anio}: ${fmt1(d[k])}`);
      const fin = datos[datos.length - 1];
      g.append("text").attr("class", "anot").attr("x", w + 10).attr("y", y(fin[k]) + (k === "cancer" ? 12 : k === "influenza_neumonia" ? -5 : 0)).attr("dy", "0.32em")
        .style("fill", k === "corazon" ? "var(--coral-osc)" : k === "tuberculosis" ? "var(--azul)" : "var(--tinta-suave)").text(nombre);
    });
  }
  conmutador("#oscura", "vista", dibujar);
  dibujar("tabla");
}

/* ── Tufte: el Challenger, por fecha o por temperatura ─── */
function tufte() {
  const datos = D.challenger.map(d => ({ ...d, c: (d.temp_f - 32) * 5 / 9 }));
  const conDato = datos.filter(d => d.dano !== null);
  function dibujar(vista) {
    const temp = vista === "temp";
    const { svg, g, w, h } = lienzo("#g-tufte", 465, { t: 82, r: 20, b: 56, l: 44 });
    titulo(svg, temp ? "Por debajo de 18 °C, todos los vuelos tuvieron daño" : "Vuelo por vuelo, no hay un patrón claro",
      "Índice de daño en las juntas de los cohetes, vuelos anteriores al Challenger");
    const x = temp ? d3.scaleLinear().domain([-2, 28]).range([0, w]) : d3.scaleLinear().domain([0.3, 24.7]).range([0, w]);
    const y = d3.scaleLinear().domain([0, 12]).range([h, 0]);
    ejeY(g, y, w, fmt, 4);
    if (temp) {
      ejeX(g, x, h + 4, [0, 5, 10, 15, 20, 25], d => d + " °C");
      g.append("rect").attr("x", x(-1.4)).attr("y", 0).attr("width", x(0.2) - x(-1.4)).attr("height", h).style("fill", "var(--coral)").style("opacity", 0.28);
      g.append("text").attr("class", "etq").attr("x", x(0.6)).attr("y", 16).text("−0.6 °C: el pronóstico para");
      g.append("text").attr("class", "etq").attr("x", x(0.6)).attr("y", 35).text("el lanzamiento del Challenger");
      g.append("text").attr("class", "anot").attr("x", x(5.6)).attr("y", h / 2 + 10).attr("text-anchor", "middle").text("Nunca se había volado");
      g.append("text").attr("class", "anot").attr("x", x(5.6)).attr("y", h / 2 + 29).attr("text-anchor", "middle").text("con menos de 11.7 °C");
    } else {
      ejeX(g, x, h + 4, [1, 6, 12, 18, 24]);
      g.append("text").attr("class", "lbl").attr("x", w / 2).attr("y", h + 48).attr("text-anchor", "middle").text("Orden de los vuelos, 1981–1986. Del cuarto no hay datos.");
    }
    conTip(g.append("g").selectAll("circle").data(conDato).join("circle").attr("cx", d => x(temp ? d.c : d.orden)).attr("cy", d => y(d.dano)).attr("r", 8)
      .style("fill", d => d.dano > 0 ? "var(--coral)" : "var(--tinta)").style("fill-opacity", d => d.dano > 0 ? 0.85 : 0.45),
      d => `Vuelo ${d.vuelo}: ${fmt1(d.c)} °C, índice de daño ${d.dano}`);
  }
  conmutador("#tufte", "vista", dibujar);
  dibujar("fecha");
}

/* ── John Snow: el mapa, la bomba más cercana y los días ── */
function snow() {
  const { muertes, bombas, calles, fechas } = D.snow;
  const broad = bombas.findIndex(b => b.bomba === "Broad St");
  function mapa() {
    d3.select("#g-snow").html('<img src="img/snow_mapa_1855.png" alt="Mapa original de Snow: barras negras apiladas en cada casa con muertes, concentradas alrededor de la bomba de Broad Street" style="display:block;width:100%;height:100%;object-fit:contain">');
  }
  function porBomba() {
    const { svg, g, w, h } = lienzo("#g-snow", 465, { t: 58, r: 0, b: 2, l: 0 });
    // escala igual en ambos ejes; recorte alrededor de las muertes
    const k = h / 13.6, x = v => w / 2 + (v - 12.2) * k, y = v => h / 2 - (v - 11.6) * k;
    const celdas = d3.Delaunay.from(bombas, b => x(b.x), b => y(b.y));
    const cerca = muertes.map(m => celdas.find(x(m[0]), y(m[1])));
    const n = cerca.filter(i => i === broad).length;
    titulo(svg, `${n} de ${muertes.length} muertes, más cerca de Broad Street`, "Sombreada, el área donde esa bomba es la más cercana en línea recta");
    const id = "recorte-snow";
    svg.append("clipPath").attr("id", id).append("rect").attr("width", w).attr("height", h);
    const c = g.append("g").attr("clip-path", `url(#${id})`);
    c.append("path").attr("d", celdas.voronoi([0, 0, w, h]).renderCell(broad)).style("fill", "var(--coral)").style("opacity", 0.16);
    c.append("g").selectAll("path").data(calles).join("path").attr("fill", "none").style("stroke", "var(--tinta)").style("stroke-opacity", 0.22).attr("stroke-width", 1)
      .attr("d", d3.line().x(d => x(d[0])).y(d => y(d[1])));
    c.append("g").selectAll("circle").data(muertes).join("circle").attr("cx", d => x(d[0])).attr("cy", d => y(d[1])).attr("r", 2.3)
      .style("fill", (d, i) => cerca[i] === broad ? "var(--coral-osc)" : "var(--tinta-suave)");
    const marcas = c.append("g").selectAll("g").data(bombas).join("g").attr("transform", d => `translate(${x(d.x)},${y(d.y)})`);
    marcas.append("circle").attr("r", (d, i) => i === broad ? 9 : 7).style("fill", "var(--azul)").attr("stroke", "#fff").attr("stroke-width", 2);
    conTip(marcas, d => `Bomba de ${d.bomba}: ${cerca.filter(i => bombas[i] === d).length} muertes en su área`);
    const etq = c.append("text").attr("class", "etq").attr("x", x(bombas[broad].x) + 14).attr("y", y(bombas[broad].y) - 9).text("Broad Street");
    etq.style("paint-order", "stroke").attr("stroke", "#fff").attr("stroke-width", 5);
    const ley = g.append("g").attr("transform", "translate(8,20)");
    ley.append("circle").attr("r", 7).style("fill", "var(--azul)");
    ley.append("text").attr("class", "anot").attr("x", 14).attr("dy", "0.32em").text("Bomba de agua");
    ley.append("circle").attr("cy", 24).attr("r", 4).style("fill", "var(--coral-osc)");
    ley.append("text").attr("class", "anot").attr("x", 14).attr("y", 24).attr("dy", "0.32em").text("Muerte");
    ley.selectAll("text").style("paint-order", "stroke").attr("stroke", "#fff").attr("stroke-width", 5);
  }
  function porDia() {
    const { svg, g, w, h } = lienzo("#g-snow", 465, { t: 74, r: 10, b: 34, l: 44 });
    titulo(svg, "Cuando quitan la palanca, el brote ya cedía", "Ataques mortales por día en que empezaron, agosto y septiembre de 1854");
    const dia = f => +f.fecha.slice(8), x = d3.scaleBand().domain(fechas.map(f => f.fecha)).range([0, w]).padding(0.18);
    const y = d3.scaleLinear().domain([0, 150]).range([h, 0]);
    ejeY(g, y, w, fmt, 4);
    ejeX(g, d => x(d) + x.bandwidth() / 2, h, ["1854-08-19", "1854-09-01", "1854-09-08", "1854-09-15", "1854-09-30"], d => `${+d.slice(8)} ${d.slice(5, 7) === "08" ? "ago" : "sep"}`);
    conTip(g.append("g").selectAll("rect").data(fechas).join("rect").attr("x", f => x(f.fecha)).attr("width", x.bandwidth()).attr("y", f => y(f.ataques)).attr("height", f => h - y(f.ataques))
      .style("fill", f => f.fecha < "1854-09-08" ? "var(--coral)" : "var(--dato-contexto)"),
      f => `${dia(f)} de ${f.fecha.slice(5, 7) === "08" ? "agosto" : "septiembre"}: ${f.ataques} ataques, ${f.muertes} muertes`);
    const xl = x("1854-09-08") - x.step() * 0.09;
    g.append("line").attr("x1", xl).attr("x2", xl).attr("y1", 40).attr("y2", h).style("stroke", "var(--tinta)").attr("stroke-width", 2);
    g.append("text").attr("class", "etq").attr("x", xl + 10).attr("y", 54).text("8 de septiembre:");
    g.append("text").attr("class", "etq").attr("x", xl + 10).attr("y", 74).text("quitan la palanca");
    g.append("text").attr("class", "anot").attr("x", x("1854-09-01") - 8).attr("y", y(143) + 12).attr("text-anchor", "end").text("143 ataques en un día");
  }
  const vistas = { mapa, bombas: porBomba, dias: porDia };
  conmutador("#snow", "vista", v => {
    document.getElementById("n-snow").hidden = v !== "dias";
    document.getElementById("p-snow").hidden = v === "dias";
    vistas[v]();
  });
  mapa();
}

/* ── García Cubas: la lámina completa o sus barras ─────── */
function cubas() {
  const img = document.querySelector("#g-cubas img");
  conmutador("#cubas", "vista", v => {
    const barras = v === "barras";
    img.src = `img/garcia_cubas_etnografica${barras ? "_barras" : ""}.jpg`;
    img.alt = barras ? "Detalle: barras de población total e indígena por estado, de Jalisco a California, dibujadas sobre el océano Pacífico"
      : "Carta etnográfica de México rodeada de escenas costumbristas, con gráficas de barras sobre los océanos";
  });
}

/* ── Vacunas: el mapa de calor del WSJ, un solo tono o línea ── */
function vacunas() {
  const { anios, estados, nacional } = D.sarampion;
  const nombres = Object.keys(estados);
  const VACUNA = 1963;
  // tramos cortos abajo: las tasas bajas necesitan más resolución
  const cortes = [0, 5, 20, 60, 150, 300, 600, 1000, 3000];
  const paletas = {
    wsj: ["#e7f0fa", "#c9e2f6", "#95cbee", "#0099dc", "#4ab04a", "#ffd73e", "#e29421", "#f05336", "#ce472e"],
    tono: ["#fdf3ef", "#fbded5", "#f7bfb0", "#f09a87", "#e57361", "#cf4f44", "#a93431", "#7d1f24", "#4f1117"],
  };
  function lineaVacuna(g, xl, h) {
    g.append("line").attr("x1", xl).attr("x2", xl).attr("y1", -6).attr("y2", h).style("stroke", "var(--tinta)").attr("stroke-width", 2.5);
    g.append("text").attr("class", "etq").attr("x", xl + 6).attr("y", -10).text("1963: llega la vacuna");
  }
  function calor(cual) {
    const { svg, g, w, h } = lienzo("#g-vacunas", 465, { t: 78, r: 6, b: 52, l: 92 });
    titulo(svg, "Sarampión en Estados Unidos, estado por estado", "Casos reportados por cada 100 mil habitantes, 1928–2002");
    const x = d3.scaleBand().domain(anios).range([0, w]), y = d3.scaleBand().domain(nombres).range([0, h]);
    const color = d3.scaleLinear().domain(cortes).range(paletas[cual]).clamp(true);
    const celdas = nombres.flatMap(e => estados[e].map((v, i) => ({ e, a: anios[i], v }))).filter(d => d.v !== null);
    conTip(g.append("g").selectAll("rect").data(celdas).join("rect").attr("x", d => x(d.a)).attr("y", d => y(d.e))
      .attr("width", x.bandwidth() - 0.6).attr("height", y.bandwidth() - 0.6).attr("fill", d => color(d.v)),
      d => `${d.e}, ${d.a}: ${fmt1(d.v)} por 100 mil`);
    g.append("g").attr("class", "eje").selectAll("text").data(nombres.filter((e, i) => i % 5 === 0)).join("text")
      .attr("x", -8).attr("y", e => y(e) + y.bandwidth() / 2).attr("dy", "0.32em").attr("text-anchor", "end").text(d => d);
    ejeX(g, a => x(a) + x.bandwidth() / 2, h - 3, [1930, 1940, 1950, 1960, 1970, 1980, 1990, 2000]);
    lineaVacuna(g, x(VACUNA), h);
    const ley = g.append("g").attr("transform", `translate(${w - 330},${h + 30})`), a = 330 / cortes.length;
    ley.selectAll("rect").data(cortes).join("rect").attr("x", (d, i) => i * a).attr("width", a).attr("height", 8).attr("fill", (d, i) => paletas[cual][i]);
    ley.selectAll("text").data(cortes).join("text").attr("class", "eje").attr("x", (d, i) => (i + 0.5) * a).attr("y", 21).attr("text-anchor", "middle")
      .style("font-size", "11px").style("fill", "var(--tinta-suave)").text(d => fmt(d));
  }
  function linea() {
    const { svg, g, w, h } = lienzo("#g-vacunas", 465, { t: 92, r: 14, b: 34, l: 48 });
    titulo(svg, "El país completo, en una sola línea", "Casos reportados de sarampión por cada 100 mil habitantes, 1928–2002");
    const x = d3.scaleLinear().domain([1928, 2002]).range([0, w]), y = d3.scaleLinear().domain([0, 660]).range([h, 0]);
    ejeY(g, y, w);
    ejeX(g, x, h, [1930, 1940, 1950, 1960, 1970, 1980, 1990, 2000]);
    lineaVacuna(g, x(VACUNA), h);
    const datos = anios.map((a, i) => ({ a, v: nacional[i] }));
    g.append("path").datum(datos).attr("fill", "none").style("stroke", "var(--coral)").attr("stroke-width", 4).attr("d", d3.line().x(d => x(d.a)).y(d => y(d.v)));
    conTip(g.append("g").selectAll("circle").data(datos).join("circle").attr("cx", d => x(d.a)).attr("cy", d => y(d.v)).attr("r", 7).attr("fill", "transparent"),
      d => `${d.a}: ${fmt1(d.v)} por 100 mil`);
    g.append("text").attr("class", "anot").attr("x", x(1990)).attr("y", y(nacional[1990 - 1928]) - 14).attr("text-anchor", "middle").text("Rebrote, 1989–1991");
  }
  conmutador("#vacunas", "vista", v => v === "linea" ? linea() : calor(v));
  calor("wsj");
}

/* ── Bateman: cada miniatura cambia el par de gráficas ──── */
function bateman() {
  const botones = document.querySelectorAll("#bateman [data-par]");
  botones.forEach(b => b.addEventListener("click", () => {
    botones.forEach(o => o.setAttribute("aria-pressed", String(o === b)));
    [["holmes", "jpg", "con adorno"], ["sencilla", "png", "sencilla"]].forEach(([v, ext, nombre]) => {
      const img = document.getElementById("par-" + v);
      img.src = `img/bateman_${b.dataset.par}_${v}.${ext}`;
      img.alt = `Versión ${nombre}. ${b.dataset.desc}`;
    });
  }));
}

arranque(); playfair(); nightingale(); tumbas(); termometros(); galeria("#inventos"); galeria("#comparado"); pines("noruega"); pines("minard"); pemex(); fuentes(); sexenios(); encig(); mapa(); obesidad();
factorMentira(); tinta(); andamiaje(); colorDemo(); codigo(); detective(); votos(); bateman(); oscura(); tufte(); snow(); cubas(); vacunas();
