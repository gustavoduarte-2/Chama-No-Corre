// Mapa de Vila Aurora (cidade fictícia), desenhado em SVG. 10 metros = 1 unidade.
const MOTO = `<g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="5.5" cy="17" r="3.2"/><circle cx="18.5" cy="17" r="3.2"/>
  <path d="M5.5 17l3.5-4.5h7l2.5 4.5M10 12.5l1.5 4h3l1.5-4M18.5 17L15.5 8h3"/>
  <rect x="3" y="5.5" width="6" height="5" rx="1" fill="currentColor"/></g>`;

const px = (p) => ({ x: p.x / 10, y: p.y / 10 });
const caminho = (a, b) => `M${a.x} ${a.y}H${b.x}V${b.y}`;

function ruas() {
  let s = "";
  for (let x = 0; x <= 1000; x += 50) s += `<path class="${x % 200 === 100 ? "avenida" : "rua"}" d="M${x} 0V700"/>`;
  for (let y = 0; y <= 700; y += 50) s += `<path class="${y % 200 === 100 ? "avenida" : "rua"}" d="M0 ${y}H1000"/>`;
  for (let x = 100; x <= 1000; x += 200) s += `<path class="faixa" d="M${x} 0V700"/>`;
  return s;
}

function marcador(p, tipo) {
  const desenho = tipo === "loja"
    ? `<rect x="-19" y="-19" width="38" height="38" rx="9" class="pino-loja"/>
       <path d="M-10 -3h20l-2.5-7h-15zM-8 -3v12h16V-3M-3 9V2h6v7" class="pino-traco"/>`
    : `<path d="M0 0C-9 -12 -16 -17 -16 -26a16 16 0 0 1 32 0c0 9-7 14-16 26z" class="pino-destino"/>
       <circle cy="-26" r="6" class="pino-furo"/>`;
  return `<g transform="translate(${p.x} ${p.y})">${desenho}</g>`;
}

function moto(percurso, parado) {
  const icone = `<circle r="23" class="moto-base"/><g transform="translate(-15.6 -15.6) scale(1.3)" class="moto-icone">${MOTO}</g>`;
  if (parado) return `<g transform="translate(${parado.x} ${parado.y})">${icone}</g>`;
  return `<g>${icone}<animateMotion dur="7s" repeatCount="indefinite" path="${percurso}"/></g>`;
}

// status: aberta | aceita | coletada | entregue. Posições chegam em metros.
function mapa({ bairros, origem, destino, motoboy, status, rotulo = "Mapa de Vila Aurora" }) {
  const o = origem && px(origem), d = destino && px(destino), m = motoboy && px(motoboy);
  let cena = "";
  if (o && d) {
    if (status === "aceita" && m) cena += `<path class="rota-ate-loja" d="${caminho(m, o)}"/>`;
    cena += `<path class="rota-borda" d="${caminho(o, d)}"/><path class="rota" d="${caminho(o, d)}"/>`;
  }
  if (status === "aberta" && o) cena += `<circle class="onda" cx="${o.x}" cy="${o.y}" r="22">
      <animate attributeName="r" values="22;75" dur="1.8s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.9;0" dur="1.8s" repeatCount="indefinite"/></circle>`;
  const nomes = bairros.map((b) => {
    const p = px({ x: b.x_m, y: b.y_m });
    return `<circle class="ponto" cx="${p.x}" cy="${p.y}" r="5"/>
            <text class="bairro" x="${p.x}" y="${p.y + 38}">${esc(b.nome)}</text>`;
  }).join("");
  if (o) cena += marcador(o, "loja");
  if (d) cena += marcador(d, "destino");
  if (status === "aceita" && m && o) cena += moto(caminho(m, o));
  if (status === "coletada" && o && d) cena += moto(caminho(o, d));
  if (status === "entregue" && d) cena += moto("", { x: d.x + 34, y: d.y });
  return `<svg class="mapa" viewBox="0 0 1000 700" role="img" aria-label="${esc(rotulo)}">
    <rect width="1000" height="700" class="chao"/>
    <rect x="225" y="225" width="150" height="50" class="parque"/>
    <rect x="575" y="425" width="200" height="150" class="parque"/>
    <rect x="50" y="375" width="100" height="100" class="parque"/>
    <rect x="725" y="125" width="100" height="100" class="parque"/>
    <path class="rio" d="M-20 610C180 590 230 420 420 430S620 250 760 260 900 130 1020 90"/>
    ${ruas()}${nomes}${cena}</svg>`;
}
