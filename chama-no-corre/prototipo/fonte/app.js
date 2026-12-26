/* Protótipo navegável do Chama no Corre. Dados de exemplo, sem servidor e sem pagamento real. */
"use strict";

/* ---------- ícones próprios: mesma grade 32, mesmo traço fino, pontas redondas ---------- */
const ICONES = {
  loja: '<path d="M6 17v10h20V17M4 12l3-7h18l3 7M4 12a4 4 0 008 0 4 4 0 008 0 4 4 0 008 0M13 27v-6h6v6"/>',
  painel: '<rect x="5" y="5" width="9" height="13" rx="2"/><rect x="18" y="5" width="9" height="7" rx="2"/><rect x="18" y="16" width="9" height="11" rx="2"/><rect x="5" y="22" width="9" height="5" rx="2"/>',
  nova: '<path d="M15 27L5 22V10l10-5 10 5v5M5 10l10 5 10-5M15 15v12M10 7.500l10 5M24 19v9M19.500 23.500h9"/>',
  entregas: '<circle cx="8" cy="24" r="3"/><circle cx="24" cy="8" r="3"/><path d="M11 24h10a4 4 0 000-8H11a4 4 0 010-8h10"/>',
  extrato: '<path d="M7 4h18v24l-3-2-3 2-3-2-3 2-3-2-3 2zM11 11h10M11 16h10M11 21h5"/>',
  carteira: '<path d="M23 11V6H8a3 3 0 000 6h19v15H8a3 3 0 01-3-3V9"/><circle cx="22" cy="19.500" r="1.500"/>',
  moto: '<circle cx="8" cy="23" r="4"/><circle cx="25" cy="23" r="4"/><path d="M12 23h8c0-4 2-6 4-7l-3-9h-3M25 23l-2-7M4 10h9v8H4zM13 18h5"/>',
  ganhos: '<ellipse cx="16" cy="8" rx="9" ry="4"/><path d="M7 8v8c0 2.200 4 4 9 4s9-1.800 9-4V8M7 16v8c0 2.200 4 4 9 4s9-1.800 9-4v-8"/>',
  rota: '<path d="M10 26s-6-6-6-11a6 6 0 0112 0c0 5-6 11-6 11zM16 27h7a4 4 0 000-8h-2a4 4 0 010-8h4"/><circle cx="10" cy="15" r="2"/><circle cx="27" cy="9" r="2"/>',
  sair: '<path d="M14 6H7v20h7M21 10l6 6-6 6M27 16H13"/>',
  busca: '<circle cx="14" cy="14" r="9"/><path d="M21 21l6 6"/>',
  pin: '<path d="M16 28s-9-7.500-9-15a9 9 0 0118 0c0 7.500-9 15-9 15z"/><circle cx="16" cy="13" r="3"/>',
  fone: '<path d="M9 5h4l2 6-3 2c2 4 3.500 5.500 7 7l2-3 6 2v4c0 2-2 4-4 4C13 26.500 5.500 19 5 9c0-2 2-4 4-4z"/>',
  check: '<path d="M6 17l6 6 14-14"/>',
  x: '<path d="M8 8l16 16M24 8L8 24"/>',
  seta: '<path d="M5 16h21M18 8l8 8-8 8"/>',
  voltar: '<path d="M27 16H6M14 8l-8 8 8 8"/>',
  chevron: '<path d="M9 13l7 7 7-7"/>',
  direita: '<path d="M13 9l7 7-7 7"/>',
  relogio: '<circle cx="16" cy="16" r="11"/><path d="M16 9v7l5 3"/>',
  alerta: '<path d="M16 5l12 22H4zM16 13v7M16 23.500v.100"/>',
  copiar: '<rect x="11" y="11" width="16" height="16" rx="3"/><path d="M21 11V7a2 2 0 00-2-2H7a2 2 0 00-2 2v12a2 2 0 002 2h4"/>',
  pessoa: '<circle cx="16" cy="11" r="6"/><path d="M5 28c1-6 6-9 11-9s10 3 11 9"/>',
  mais: '<path d="M16 7v18M7 16h18"/>',
  ordenar: '<path d="M10 6v20M5 21l5 5 5-5M22 26V6M17 11l5-5 5 5"/>',
  teclado: '<rect x="4" y="9" width="24" height="14" rx="3"/><path d="M10 16v.100M16 16v.100M22 16v.100"/>',
  apagar: '<path d="M11 7h17v18H11l-8-9zM15 12l8 8M23 12l-8 8"/>',
  comida: '<path d="M4 17h24l-2 10H6zM7 17c0-6 4-10 9-10s9 4 9 10M16 4v3"/>',
  mercado: '<path d="M6 11h20l-2 17H8zM11 11V9a5 5 0 0110 0v2M12 17v5M20 17v5"/>',
  farmacia: '<path d="M5 9h22v19H5zM11 9V4h10v5M16 13v11M10.500 18.500h11"/>',
  flor: '<path d="M5 14h22v5H5zM7 19h18v9H7zM16 14v14M16 14c-2-6-9-6-7-1.500 1 1.500 4 1.500 7 1.500zm0 0c2-6 9-6 7-1.500-1 1.500-4 1.500-7 1.500z"/>',
  adega: '<path d="M13 4h6v6c0 2 3 3 3 7v10a1 1 0 01-1 1H11a1 1 0 01-1-1V17c0-4 3-5 3-7zM10 19h12M10 24h12"/>',
  lista: '<path d="M11 8h16M11 16h16M11 24h16M5 8v.100M5 16v.100M5 24v.100"/>',
};
const ic = (n, extra = "") => `<svg class="i" viewBox="0 0 32 32" aria-hidden="true" ${extra}>${ICONES[n]}</svg>`;
const CAPACETE = '<svg viewBox="6 9 90 80" aria-hidden="true"><path fill-rule="evenodd" d="M8 58C8 30 29 11 54 11C78 11 94 29 94 54V60C94 63 92 65 89 65H66C61 65 59 68 60 73L61 79C62 84 59 87 54 87H34C18 87 8 74 8 58ZM52 36C49 36 47 39 48 43C49 48 53 51 59 51H86C84 42 75 36 64 36ZM25 41C28 31 36 24 46 22C49 21 50 26 47 27C39 29 33 35 30 43C28 47 23 45 25 41Z"/></svg>';
const marca = (href = "#/") => `<a class="marca" href="${href}">${CAPACETE}<span>chama no corre</span></a>`;

/* ---------- dados de exemplo (bairros reais de São Paulo, lojas e pessoas fictícias) ---------- */
const BAIRROS = {
  "Santa Cecília": [-23.5375, -46.6508], "Vila Buarque": [-23.5452, -46.6482], "Higienópolis": [-23.5446, -46.6577],
  "Consolação": [-23.5525, -46.6576], "República": [-23.5436, -46.6424], "Campos Elíseos": [-23.5329, -46.6444],
  "Barra Funda": [-23.5262, -46.6619], "Bom Retiro": [-23.5256, -46.6396], "Bela Vista": [-23.5607, -46.6466],
  "Liberdade": [-23.5592, -46.6340], "Perdizes": [-23.5362, -46.6775],
};
const LOJAS = [
  { nome: "Cantina da Praça", tipo: "Comida pronta", sub: "Massas e marmitas", bairro: "Santa Cecília", pos: [-23.5383, -46.6522], ate: "23:00" },
  { nome: "Forno da Esquina", tipo: "Comida pronta", sub: "Pizzaria", bairro: "Higienópolis", pos: [-23.5452, -46.6561], ate: "00:00" },
  { nome: "Marmitas da Cida", tipo: "Comida pronta", sub: "Almoço caseiro", bairro: "Campos Elíseos", pos: [-23.5335, -46.6459], ate: "15:00" },
  { nome: "Mercadinho Buarque", tipo: "Mercado", sub: "Hortifruti e mercearia", bairro: "Vila Buarque", pos: [-23.5446, -46.6495], ate: "22:00" },
  { nome: "Farmácia Boa Hora", tipo: "Farmácia", sub: "Medicamentos e higiene", bairro: "República", pos: [-23.5428, -46.6438], ate: "24 horas" },
  { nome: "Doce Flor", tipo: "Flores e presentes", sub: "Flores e bolos", bairro: "Consolação", pos: [-23.5515, -46.6562], ate: "19:00" },
  { nome: "Adega do Largo", tipo: "Adega", sub: "Vinhos, cervejas e gelo", bairro: "Santa Cecília", pos: [-23.5366, -46.6530], ate: "23:00" },
  { nome: "Lanches do Zé", tipo: "Comida pronta", sub: "Lanches e açaí", bairro: "Bela Vista", pos: [-23.5590, -46.6480], ate: "02:00" },
];
const metros = (a, b) => {
  const lat = Math.abs(a[0] - b[0]) * 111000, lon = Math.abs(a[1] - b[1]) * 102000;
  return Math.max(Math.round((lat + lon) / 100) * 100, 1000);
};
const preco = (de, para) => { const m = metros(de, para), v = Math.max(800, 600 + Math.floor(180 * m / 1000)); return { m, v, r: Math.floor(v * 85 / 100) }; };
const R$ = (c) => (c / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const km = (m) => (m / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 1 }) + " km";
const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const MINHA = LOJAS[0];
const NOMES = { aberta: "Procurando motoboy", aceita: "A caminho da loja", coletada: "Em rota", entregue: "Entregue", cancelada: "Cancelada" };
const selo = (s) => `<span class="selo s-${s}">${NOMES[s]}</span>`;

const historico = [
  [1041, "Hoje", "18:20", "Paulo", "Vila Buarque", "Rua General Jardim, 100", "2 marmitas e 1 suco", "entregue", "Rafa"],
  [1040, "Hoje", "12:47", "Joana", "Higienópolis", "Rua Sergipe, 200", "1 pizza média", "entregue", "Bia"],
  [1039, "Ontem", "20:11", "Carlos", "Perdizes", "Rua Cardoso de Almeida, 90", "1 lasanha", "cancelada", ""],
  [1038, "Ontem", "19:30", "Lia", "República", "Rua Aurora, 300", "2 massas", "entregue", "Bia"],
  [1037, "Ontem", "13:05", "Davi", "Bom Retiro", "Rua Três Rios, 50", "3 marmitas", "entregue", "Rafa"],
  [1036, "Ontem", "12:10", "Nina", "Consolação", "Rua da Consolação, 900", "1 marmita", "entregue", "Rafa"],
  [1035, "Seg", "21:02", "Theo", "Liberdade", "Rua Galvão Bueno, 40", "2 pizzas", "entregue", "Bia"],
  [1034, "Seg", "19:48", "Ana", "Barra Funda", "Rua Brigadeiro Galvão, 70", "1 nhoque", "entregue", "Rafa"],
  [1033, "Seg", "12:22", "Iris", "Bela Vista", "Rua Treze de Maio, 500", "2 marmitas", "entregue", "Bia"],
].map(([id, dia, hora, cliente, bairro, rua, itens, status, motoboy]) => ({ id, dia, hora, cliente, bairro, rua, itens, status, motoboy, ...preco(MINHA.pos, BAIRROS[bairro]) }));

const estado = {
  saldo: 5000, pedidos: historico, proximo: 1042, codigo: "0781", feitas: [], tentativas: 0,
  rascunho: { cliente: "", bairro: "", rua: "", itens: "" },
  publico: "cliente", busca: { bairro: "Santa Cecília", texto: "", tipo: "Tudo" },
  calc: { de: "Santa Cecília", para: "Higienópolis" }, passo: 0, faq: 0,
  tabela: { q: "", filtro: "Todas", ordem: "id", desc: true, pagina: 0 }, corridaId: null, ordemCorridas: "perto",
};
const ativo = () => estado.pedidos.find((p) => ["aberta", "aceita", "coletada"].includes(p.status));

/* ---------- peças ---------- */
const bt = (rotulo, attrs = "", cls = "", icone = "seta") => `<button type="button" class="bt ${cls}" ${attrs}><span class="l">${rotulo}</span><span class="s">${ic(icone)}</span></button>`;
const campo = (nome, rotulo, valor, dica, extra = "", ajuda = "") => `<div><label class="campo ${valor ? "cheio" : ""}"><span>${rotulo}</span><input name="${nome}" value="${esc(valor)}" placeholder="${dica}" autocomplete="off" ${extra}></label>${ajuda ? `<p class="ajuda">${ajuda}</p>` : ""}</div>`;
const parada = (nome, rotulo, valor, origem, dica = "Escolha o bairro") => `<div class="parada" data-parada="${nome}" data-origem="${origem || ""}">
  <button type="button" class="campo ${valor ? "cheio" : ""}" aria-haspopup="listbox" aria-expanded="false"><span>${rotulo}</span>
  <span class="val">${ic("pin")}<b style="flex:1;font-weight:400;${valor ? "" : "color:var(--fraco)"}">${valor || dica}</b>${ic("chevron")}</span></button></div>`;

let aoEscolher = {};
function abrirParada(el) {
  const jaAberta = el.querySelector(".lista");
  document.querySelectorAll(".lista").forEach((l) => { l.parentElement.querySelector(".campo").classList.remove("aberto"); l.remove(); });
  if (jaAberta) return;
  const nome = el.dataset.parada, origem = el.dataset.origem ? BAIRROS[el.dataset.origem] || MINHA.pos : null;
  const atual = el.querySelector("b").textContent;
  const itens = Object.keys(BAIRROS).map((b) => ({ b, p: origem ? preco(origem, BAIRROS[b]) : null }));
  if (origem) itens.sort((a, z) => a.p.m - z.p.m);
  const lista = document.createElement("div");
  lista.className = "lista"; lista.setAttribute("role", "listbox");
  lista.innerHTML = itens.map(({ b, p }) => `<button type="button" role="option" aria-selected="${b === atual}" data-valor="${b}"><i></i><span>${b}</span><small>${p ? km(p.m) : ""}</small><strong class="num">${p ? R$(p.v) : ""}</strong></button>`).join("");
  el.appendChild(lista);
  el.querySelector(".campo").classList.add("aberto");
  lista.addEventListener("click", (ev) => {
    const o = ev.target.closest("[data-valor]"); if (!o) return;
    ev.stopPropagation(); lista.remove(); el.querySelector(".campo").classList.remove("aberto");
    aoEscolher[nome]?.(o.dataset.valor);
  });
}

let relogioAviso;
function avisar(texto, icone = "check") {
  const a = document.getElementById("aviso");
  (document.querySelector(".cel") || document.body).appendChild(a);
  a.innerHTML = ic(icone) + `<span>${esc(texto)}</span>`;
  clearTimeout(relogioAviso);
  relogioAviso = setTimeout(() => (a.innerHTML = ""), 3500);
}

/* Toda ação importante passa por aqui antes de acontecer. */
function confirmar({ icone = "check", titulo, texto, linhas = [], ok, voltar = "Voltar", perigo = false }) {
  return new Promise((resolve) => {
    const v = document.createElement("div");
    v.className = "veu";
    v.innerHTML = `<div class="pop" role="dialog" aria-modal="true" aria-label="${esc(titulo)}">
      <header><span class="ic">${ic(icone)}</span><h3>${titulo}</h3><button class="redondo" data-r="0" aria-label="Fechar">${ic("x")}</button></header>
      <div class="c"><p>${texto}</p>${linhas.map(([a, b, forte]) => `<div class="lin ${forte ? "forte" : ""}"><span class="fraco">${a}</span><strong class="num">${b}</strong></div>`).join("")}</div>
      <div class="picote" style="margin:16px 0"></div>
      <footer>${bt(voltar, 'data-r="0"', "sec p", "voltar")}${bt(ok, 'data-r="1"', perigo ? "perigo p" : "p", perigo ? "x" : "check")}</footer></div>`;
    (document.querySelector(".cel") || document.body).appendChild(v);
    const fim = (r) => { v.remove(); document.removeEventListener("keydown", tecla); resolve(r); };
    const tecla = (e) => { if (e.key === "Escape") fim(false); };
    document.addEventListener("keydown", tecla);
    v.addEventListener("click", (e) => { const b = e.target.closest("[data-r]"); if (b) fim(b.dataset.r === "1"); else if (e.target === v) fim(false); });
    v.querySelector('footer [data-r="1"]').focus();
  });
}

/* Mapa real: Leaflet com as ruas do serviço World Street Map da Esri. Cada pedaço do mapa é uma imagem,
   então funciona em qualquer navegador, abrindo o arquivo direto do computador, sem chave. Precisa de internet. */
const BLOCOS_MAPA = "https://services.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}";
let mapas = [];
function mapa(el, { pinos = [], linha = null, zoom = 14 } = {}) {
  if (!el || !window.L) return;
  const m = L.map(el, { scrollWheelZoom: false, zoomControl: false, attributionControl: true });
  m.attributionControl.setPrefix(false);
  const t = L.tileLayer(BLOCOS_MAPA, { maxZoom: 19, attribution: "© Esri · © OpenStreetMap" });
  let carregou = false;
  const nota = () => { if (!carregou && el.isConnected && !el.querySelector(".semrede")) el.insertAdjacentHTML("beforeend", '<p class="semrede">O mapa de ruas aparece com internet</p>'); };
  t.on("tileload", () => { carregou = true; el.querySelector(".semrede")?.remove(); });
  t.addTo(m);
  setTimeout(nota, 4000);
  L.control.zoom({ position: "topright", zoomInTitle: "Aproximar", zoomOutTitle: "Afastar" }).addTo(m);
  const pts = pinos.map((p) => p.pos);
  pinos.forEach((p) => L.marker(p.pos, { icon: L.divIcon({ className: "", iconSize: [36, 36], iconAnchor: [18, 18], html: `<div class="pino ${p.cls || ""}" title="${esc(p.titulo || "")}">${ic(p.icone)}</div>` }), keyboard: false, title: p.titulo || "" }).addTo(m));
  if (linha) L.polyline(linha, { color: "#a8122a", weight: 3, dashArray: "6 8" }).addTo(m);
  if (pts.length > 1) m.fitBounds(pts, { padding: [Math.min(56, el.clientHeight / 4), Math.min(56, el.clientHeight / 4)], maxZoom: 16 }); else m.setView(pts[0] || MINHA.pos, zoom);
  mapas.push(m);
  return m;
}

/* ---------- landing ---------- */
const lojasFiltradas = () => {
  const { bairro, texto, tipo } = estado.busca, q = texto.trim().toLowerCase();
  return LOJAS.filter((l) => (tipo === "Tudo" || l.tipo === tipo) && (!q || (l.nome + " " + l.sub + " " + l.tipo).toLowerCase().includes(q)))
    .map((l) => ({ ...l, ...preco(l.pos, BAIRROS[bairro]) })).sort((a, b) => a.m - b.m);
};
const ICONE_TIPO = { "Comida pronta": "comida", "Mercado": "mercado", "Farmácia": "farmacia", "Flores e presentes": "flor", "Adega": "adega" };
const listaLojas = () => {
  const l = lojasFiltradas();
  return l.length ? `<ul class="lojas">${l.slice(0, 4).map((x) => `<li><button data-loja="${x.nome}"><span class="av">${ic(ICONE_TIPO[x.tipo])}</span>
    <span>${x.nome}<small>${x.sub} · ${x.bairro} · ${x.ate === "24 horas" ? "24 horas" : "até " + x.ate}</small></span>
    <span class="preco"><strong class="num">${R$(x.v)}</strong><small>${km(x.m)} até você</small></span>${ic("direita")}</button></li>`).join("")}</ul>
    <p class="ajuda">Lojas de exemplo. O pedido é feito com a loja, e o Chama no Corre leva até você.</p>`
    : `<div class="vazio">${ic("busca")}<strong>Nenhuma loja com esse nome</strong><p class="fraco">Tente “pizza”, “farmácia” ou tire o filtro.</p>${bt("Limpar busca", 'data-limpar-busca', "sec p", "x")}</div>`;
};

function hero() {
  const b = estado.busca;
  if (estado.publico === "cliente") return `<div>
    <h1>Ache uma loja perto e veja quanto custa a entrega</h1>
    <p class="sub">Restaurantes, mercados, farmácias, floriculturas e adegas do centro de São Paulo que mandam o pedido por motoboy. A entrega custa R$ 6,00 mais R$ 1,80 por km, com mínimo de R$ 8,00.</p>
    <form class="buscar" data-form="busca">${parada("meubairro", "Entregar em", b.bairro)}
      <div>${campo("q", "Buscar loja ou comida", b.texto, "Pizza, marmita, farmácia…")}</div>
      <button class="bt"><span class="l">Buscar</span><span class="s">${ic("busca")}</span></button></form>
    <div class="chips">${["Tudo", "Comida pronta", "Mercado", "Farmácia", "Flores e presentes", "Adega"].map((t) => `<button aria-pressed="${t === b.tipo}" data-tipo="${t}">${t}</button>`).join("")}</div>
    <div id="lojas">${listaLojas()}</div></div>`;
  if (estado.publico === "loja") return `<div>
    <h1>Pedido no balcão? Chame um motoboy sabendo o preço</h1>
    <p class="sub">Cadastre sua loja com o endereço de retirada, coloque saldo e escolha o bairro do cliente. O valor aparece antes de você confirmar.</p>
    <form class="form" data-form="pre-loja" style="max-width:520px">${campo("nome", "Nome da loja", "", "Como o motoboy vai procurar")}
      ${parada("meubairro", "Bairro da loja", b.bairro)}
      <div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap"><button class="bt"><span class="l">Continuar cadastro</span><span class="s">${ic("seta")}</span></button><a class="lk" href="#/entrar">Já tenho cadastro</a></div></form>
    <p class="ajuda" style="margin-top:18px">Para cadastrar: nome, telefone, endereço, bairro e um e-mail. Sem mensalidade neste projeto, você só usa o saldo das entregas.</p></div>`;
  return `<div>
    <h1>Veja quanto a corrida paga antes de aceitar</h1>
    <p class="sub">Você fica com 85% do valor de cada entrega e faz uma corrida por vez. O endereço do cliente aparece depois do aceite.</p>
    <form class="form" data-form="pre-moto" style="max-width:520px">${campo("nome", "Seu nome", "", "Como a loja vai te chamar")}${campo("placa", "Placa da moto", "", "ABC1D23", 'maxlength="7"')}
      <div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap"><button class="bt"><span class="l">Quero fazer corridas</span><span class="s">${ic("moto")}</span></button><a class="lk" href="#/moto">Ver corridas de exemplo</a></div></form></div>`;
}

const BAU = [
  ["Comida pronta", "Marmita, pizza, lanche e açaí. O baú leva o pedido fechado, da sua cozinha até a porta do cliente.", '<path d="M8 34h48l-4 20H12zM14 34c0-12 8-20 18-20s18 8 18 20M32 8v6M22 26l4 4M40 24l-3 5"/>'],
  ["Mercado", "Compras pequenas de mercearia e hortifruti, do caixa direto para o bairro do cliente.", '<path d="M12 22h40l-4 34H16zM22 22v-4a10 10 0 0120 0v4M24 34v10M32 34v10M40 34v10"/>'],
  ["Farmácia", "Sacola lacrada no balcão e entregue a quem informar o código de 4 dígitos.", '<path d="M10 18h44v38H10zM22 18v-8h20v8M32 27v20M22 37h20"/>'],
  ["Flores e presentes", "Buquê, bolo e presente. Combine o horário com o cliente antes de chamar.", '<path d="M10 28h44v10H10zM14 38h36v18H14zM32 28v28M32 28c-4-12-18-12-14-3 2 3 8 3 14 3zm0 0c4-12 18-12 14-3-2 3-8 3-14 3z"/>'],
  ["Adega", "Vinho, cerveja e gelo, com as garrafas em pé e presas no baú. Venda só para maiores de 18 anos.", '<path d="M16 8h10v10c0 4 5 6 5 12v24a2 2 0 01-2 2H13a2 2 0 01-2-2V30c0-6 5-8 5-12zM11 36h20M11 46h20M38 26h16c0 9-3 14-8 14s-8-5-8-14zM46 40v16M39 56h14"/>'],
];
let bauAberto = 0;
/* Fotos do Unsplash (licença Unsplash, uso livre), carregadas pela internet: [código, autor, recorte] */
const FOTOS = {
  "Comida pronta": ["1652862729869-2f4e80c1849d", "Ambitious Studio | Rick Barrett", ""],
  "Mercado": ["1746135870176-0abe804cd691", "Pille R. Priske", "&crop=focalpoint&fp-x=0.5&fp-y=0.47&fp-z=1.9"],
  "Farmácia": ["1696861308115-54a5e5a134b0", "David Trinks", ""],
  "Flores e presentes": ["1565695951564-007d8f297e48", "Cindy Chan", ""],
  "Adega": ["1516154767575-2146adebdf32", "brandy turner", "&crop=focalpoint&fp-x=0.5&fp-y=0.55&fp-z=2.2"],
};
const urlFoto = (nome) => `https://images.unsplash.com/photo-${FOTOS[nome][0]}?auto=format&fit=crop&w=600&h=600&q=75${FOTOS[nome][2]}`;
/* a foto ocupa o lugar do ícone; sem internet, o ícone fino continua ali */
const bau = () => BAU.map(([n, t, d], i) => `<button aria-expanded="${i === bauAberto}" data-bau="${i}">
  <span class="mini"><svg class="arte" viewBox="0 0 64 64" aria-hidden="true">${d}</svg><img src="${urlFoto(n)}" alt="" onerror="this.remove()"></span>
  <span class="txt"><span class="t">${n}${ic(i === bauAberto ? "x" : "mais")}</span>${i === bauAberto ? `<p>${t}</p>` : ""}</span></button>`).join("");

const PASSOS = [
  ["A loja escolhe o bairro e o preço aparece", "Antes de confirmar, a loja vê distância, valor e quanto vai sobrar de saldo.", "moto",
    () => { const p = preco(MINHA.pos, BAIRROS["Higienópolis"]); return `<div class="peca"><p class="fraco">Cantina da Praça → Higienópolis</p><div class="total" style="border:0;padding-top:0"><strong class="num">${R$(p.v)}</strong><span class="fraco">${km(p.m)}</span></div><div class="lin"><span class="fraco">Taxa de saída</span><span>R$ 6,00</span></div><div class="lin"><span class="fraco">${km(p.m)} × R$ 1,80</span><span class="num">${R$(p.v - 600)}</span></div></div>`; }],
  ["Um motoboy aceita e a loja vê nome e placa", "O pedido sai do balcão para a pessoa certa. Se ninguém coletou ainda, a loja pode cancelar e o valor volta.", "rota",
    () => `<div class="peca">${selo("aceita")}<h3 style="margin:14px 0 2px">Rafa está indo buscar</h3><p class="fraco">Moto placa ABC1D23</p><div class="rota"><i></i><span>Cantina da Praça, Santa Cecília</span><i class="l"></i><span></span><i class="d"></i><span>Marina, Higienópolis</span></div></div>`],
  ["Na porta, o cliente fala 4 números", "A loja passa o código ao cliente. O motoboy só conclui a entrega digitando o mesmo número.", "teclado",
    () => `<div class="peca"><p class="fraco">Código para Marina</p><div class="codigo"><i>0</i><i>7</i><i>8</i><i>1</i></div><p class="fraco">Com 5 tentativas erradas, a loja gera um código novo.</p></div>`],
];
const fluxo = () => `<ol role="tablist">${PASSOS.map(([t, d, i], n) => `<li><button role="tab" aria-selected="${n === estado.passo}" data-passo="${n}"><span class="n">${ic(i)}</span><span><h3>${t}</h3><p>${d}</p></span></button></li>`).join("")}</ol><div class="palco">${PASSOS[estado.passo][3]()}</div>`;

const MOMENTOS = [["Pedido feito", "extrato"], ["Motoboy aceitou", "moto"], ["Pedido coletado", "nova"], ["Entregue", "check"]];
const VISOES = [
  ["Loja", "loja", ["O preço descontado do saldo e o pedido procurando motoboy", "Nome e placa de quem vai buscar", "O código de 4 dígitos para passar ao cliente", "A entrega no histórico e o gasto no extrato"]],
  ["Motoboy", "moto", ["Valor que vai receber, bairro de retirada e de entrega", "Endereço completo e nome do cliente", "O teclado para digitar o código na porta", "O valor somado aos ganhos do dia"]],
  ["Cliente", "pessoa", ["Pede direto com a loja, do jeito que já faz", "", "Recebe da loja o código de 4 dígitos", "Fala o código ao motoboy e recebe o pedido"]],
];

const FAQ = [
  ["Preço e saldo", "carteira", [
    ["Quanto custa uma entrega?", "R$ 6,00 de saída mais R$ 1,80 por quilômetro, com mínimo de R$ 8,00.", "EXEMPLO_PRECO"],
    ["Como coloco saldo?", "No painel, em “+ Saldo”. Os valores vão de R$ 10,00 a R$ 1.000,00, por um Pix simulado.", "Nenhum dinheiro de verdade é cobrado."],
    ["O que acontece se o saldo não der?", "Nada é gravado e o pedido continua preenchido. Coloque saldo e confirme de novo.", ""],
  ]],
  ["Cancelamento", "x", [
    ["Posso cancelar depois de chamar?", "Sim, até o motoboy coletar o pedido. O valor volta inteiro para o saldo.", "Depois da coleta, a corrida segue até a entrega."],
    ["E se nenhum motoboy aceitar?", "O pedido fica procurando. Cancele quando quiser e o valor volta.", ""],
    ["O motoboy pode desistir?", "Pode, antes de coletar. A corrida volta para a fila para outro aceitar.", ""],
  ]],
  ["Código e entrega", "teclado", [
    ["Para que serve o código?", "Ele confirma que o pedido chegou à pessoa certa. A corrida só é concluída com ele.", "Exemplo: 0781"],
    ["O cliente perdeu o código, e agora?", "A loja vê o código no painel e passa de novo, ou gera outro.", ""],
    ["O motoboy errou o código várias vezes.", "Com 5 tentativas erradas, a loja precisa gerar um novo.", ""],
  ]],
  ["Para motoboys", "moto", [
    ["Quanto eu recebo?", "85% do valor da entrega. O número aparece antes de aceitar.", "Entrega de R$ 15,90: você recebe R$ 13,51."],
    ["Posso pegar duas corridas?", "Não. É uma corrida em andamento por vez.", ""],
    ["Quando vejo o endereço do cliente?", "Depois de aceitar. Antes disso aparece só o bairro.", ""],
  ]],
];
const exemplo = () => { const p = preco(BAIRROS["Santa Cecília"], BAIRROS["Higienópolis"]); return `Santa Cecília → Higienópolis, ${km(p.m)}: ${R$(p.v)}`; };
const faq = () => `<nav role="tablist">${FAQ.map(([n, i, q], k) => `<button role="tab" aria-selected="${k === estado.faq}" data-faq="${k}">${ic(i)}${n}<small>${q.length}</small></button>`).join("")}</nav>
  <div>${FAQ[estado.faq][2].map(([q, a, e], k) => `<details ${k === 0 ? "open" : ""}><summary>${q}<span class="mais">${ic("mais")}</span></summary><p>${a}</p>${e ? `<div class="ex">${ic(FAQ[estado.faq][1])}${e === "EXEMPLO_PRECO" ? exemplo() : e}</div>` : ""}</details>`).join("")}</div>`;

function calc() {
  const c = estado.calc, p = preco(BAIRROS[c.de], BAIRROS[c.para]);
  return `<div class="dois">${parada("de", "A loja fica em", c.de)}${parada("para", "O cliente mora em", c.para, c.de)}</div>
    <div class="lin"><span class="fraco">Distância</span><span class="num">${km(p.m)}</span></div>
    <div class="lin"><span class="fraco">Motoboy recebe (85%)</span><span class="num">${R$(p.r)}</span></div>
    <div class="total"><span>A loja paga</span><strong class="num">${R$(p.v)}</strong></div>`;
}

function telaLanding() {
  const pub = [["cliente", "Pedir entrega", "pin"], ["loja", "Sou loja", "loja"], ["moto", "Sou motoboy", "moto"]];
  return `<div class="topo"><div class="barra">${marca()}
    <div class="publico" role="group" aria-label="Quem é você">${pub.map(([k, n, i]) => `<button aria-pressed="${estado.publico === k}" data-publico="${k}">${ic(i)}${n}</button>`).join("")}</div>
    <div class="dir"><button class="local" data-rolar="preco">${ic("pin")}<span>${estado.busca.bairro}</span></button><a class="lk" href="#/entrar">Entrar</a>${bt("Cadastrar loja", 'data-ir="cadastro"', "p escuro", "loja")}</div></div></div>
  <main>
    <div class="cx hero">${hero()}<div class="mapa" id="mapa-hero"></div></div>
    <section class="bloco cx"><h2>O que vai no baú</h2><p class="sub">Toque em um tipo de pedido para ver como ele viaja.</p><div class="bau" id="bau">${bau()}</div></section>
    <section class="bloco cx" id="como" style="padding-top:0"><h2>Do balcão até a porta em três momentos</h2><p class="sub">O que a loja faz, o que o motoboy recebe e como a entrega é confirmada.</p><div class="fluxo" id="fluxo">${fluxo()}</div></section>
    <section class="bloco cx" style="padding-top:0"><h2>O que cada um vê enquanto o pedido anda</h2><p class="sub">Loja, motoboy e cliente recebem só o que precisam em cada momento.</p>
      <div class="quem-rolagem" style="overflow:auto"><table class="quem" style="min-width:820px"><thead><tr><th style="width:170px"></th>${MOMENTOS.map(([m, i]) => `<th><span>${ic(i)}${m}</span></th>`).join("")}</tr></thead>
      <tbody>${VISOES.map(([n, i, t]) => `<tr><th><span>${ic(i)}${n}</span></th>${t.map((x) => x ? `<td>${x}</td>` : `<td class="nada">Sem novidade para quem pediu</td>`).join("")}</tr>`).join("")}</tbody></table></div></section>
    <section class="bloco preco-sec" id="preco"><div class="cx duas"><div><h2>R$\u00a06,00 de saída e R$\u00a01,80 por quilômetro</h2><p class="sub">Escolha os dois bairros e veja o que a loja paga e o que o motoboy recebe. O mínimo por entrega é R$ 8,00.</p></div><div class="calc" id="calc">${calc()}</div></div></section>
    <section class="bloco cx" id="cadastro"><h2>O que precisa para se cadastrar</h2><p class="sub">Lojas e motoboys criam a conta com poucos dados. Veja cada um antes de começar.</p>
      <div class="cad">
        <article><h3>Sua loja</h3><ul>${[["loja", "Nome da loja", "aparece na corrida"], ["pin", "Endereço e bairro", "ponto de retirada"], ["fone", "Telefone com DDD", "o motoboy liga se precisar"], ["pessoa", "E-mail e senha", "6 caracteres ou mais"], ["carteira", "Saldo para chamar", "de R$ 10 a R$ 1.000"]].map(([i, a, b]) => `<li>${ic(i)}${a}<span>${b}</span></li>`).join("")}</ul>${bt("Cadastrar minha loja", 'data-ir="cadastro"')}</article>
        <article class="escura"><h3>Você e sua moto</h3><ul>${[["pessoa", "Nome", "como a loja te vê"], ["moto", "Placa da moto", "a loja confere na retirada"], ["fone", "Telefone com DDD", "para avisos da corrida"], ["pin", "Bairro onde começa", "mostra o que está perto"], ["ganhos", "Repasse de 85%", "visível antes do aceite"]].map(([i, a, b]) => `<li>${ic(i)}${a}<span>${b}</span></li>`).join("")}</ul>${bt("Ser motoboy parceiro", 'data-ir="cadastro-moto"', "claro", "moto")}</article>
      </div></section>
    <section class="bloco cx" id="duvidas" style="padding-top:0"><h2>Perguntas sobre preço, cancelamento e código</h2><p class="sub">As regras que valem em toda entrega.</p><div class="faq" id="faq">${faq()}</div>
      <div class="regras">${[["R$ 8,00", "entrega mínima"], ["85%", "do valor fica com o motoboy"], ["5", "tentativas para digitar o código"], ["R$ 0", "cobrado ao cancelar antes da coleta"]].map(([a, b]) => `<div><strong class="num">${a}</strong><span>${b}</span></div>`).join("")}</div></section>
  </main>
  <footer><div class="cx">
    <div class="f-caminhos"><a href="#/cadastro"><div><h3>Tenho uma loja</h3><p>Cadastre o endereço de retirada e chame o primeiro motoboy.</p></div><span class="go">${ic("seta")}</span></a>
      <a href="#/cadastro-moto"><div><h3>Tenho uma moto</h3><p>Veja o valor de cada corrida antes de aceitar.</p></div><span class="go">${ic("seta")}</span></a></div>
    <div class="f-col"><div>${marca().replace('class="marca"', 'class="marca" style="color:#fff"')}<p style="color:#a1a1aa;max-width:300px;margin-top:12px;font-size:14px">Liga a loja que tem pedido pronto ao motoboy que está perto.</p></div>
      <div><h4>Entrega</h4><a href="#/" data-rolar="como">Como funciona</a><a href="#/" data-rolar="preco">Preço por bairro</a><a href="#/" data-rolar="duvidas">Perguntas</a></div>
      <div><h4>Sua conta</h4><a href="#/entrar">Entrar</a><a href="#/cadastro">Cadastrar loja</a><a href="#/cadastro-moto">Ser parceiro</a></div>
      <div><h4>Bairros do exemplo</h4><ul>${["Santa Cecília", "Higienópolis", "Vila Buarque", "República", "Consolação"].map((b) => `<li>${b}</li>`).join("")}</ul></div></div>
    <div class="gigante" aria-hidden="true">chama no corre</div>
    <div class="f-base"><span>Projeto de estudo: lojas, pessoas e pagamentos são fictícios.</span><span>Mapa: © Esri, HERE, Garmin, © OpenStreetMap · Fotos: Unsplash · <a href="#/estilo">Guia de estilo</a></span></div>
  </div></footer>`;
}
function montarHero() {
  const b = BAIRROS[estado.busca.bairro];
  const pinos = estado.publico === "moto"
    ? [{ pos: MINHA.pos, icone: "loja", titulo: MINHA.nome }, { pos: BAIRROS["Higienópolis"], icone: "pin", cls: "c", titulo: "Entrega" }]
    : [{ pos: b, icone: "pessoa", cls: "c", titulo: "Você" }, ...lojasFiltradas().slice(0, 4).map((l) => ({ pos: l.pos, icone: ICONE_TIPO[l.tipo], titulo: l.nome }))];
  mapa(document.getElementById("mapa-hero"), { pinos, linha: estado.publico === "moto" ? [MINHA.pos, BAIRROS["Higienópolis"]] : null });
}

/* ---------- entrar e cadastro ---------- */
const lateral = (frase) => `<aside>${marca().replace('class="marca"', 'class="marca" style="color:#fff"')}<h2>${frase}</h2><p style="color:#a1a1aa">Projeto de estudo. Nada é enviado para fora do seu navegador.</p></aside>`;
const telaEntrar = () => `<div class="entrar">${lateral("Chame o motoboy e acompanhe o pedido até a porta")}<main>
  <form data-form="entrar"><h1 style="margin-bottom:8px">Entrar</h1>${campo("email", "E-mail", "loja@exemplo.com.br", "voce@sualoja.com")}${campo("senha", "Senha", "exemplo", "Sua senha", 'type="password"')}
  <div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap;margin-top:8px"><button class="bt"><span class="l">Entrar como loja</span><span class="s">${ic("seta")}</span></button><a class="lk" href="#/moto">Entrar como motoboy</a></div>
  <p class="fraco" style="margin-top:12px">Sem conta? <a class="lk" href="#/cadastro">Cadastrar loja</a></p></form></main></div>`;
let pre = {};
const telaCadastro = (moto) => `<div class="entrar">${lateral(moto ? "Veja quanto cada corrida paga antes de aceitar" : "Seu pedido pronto não precisa esperar entregador")}<main>
  <form data-form="${moto ? "cad-moto" : "cad-loja"}" novalidate><h1 style="margin-bottom:8px">${moto ? "Cadastro do motoboy" : "Cadastro da loja"}</h1>
  ${campo("nome", moto ? "Seu nome" : "Nome da loja", pre.nome || "", moto ? "Como a loja vai te chamar" : "Como o motoboy vai procurar")}
  ${campo("telefone", "Telefone com DDD", "", "(11) 90000-0000", 'inputmode="tel"')}
  ${moto ? campo("placa", "Placa da moto", pre.placa || "", "ABC1D23", 'maxlength="7"') : campo("endereco", "Endereço de retirada", "", "Rua e número")}
  ${parada("cadbairro", moto ? "Bairro onde começa" : "Bairro da loja", pre.bairro || "")}
  ${campo("email", "E-mail", "", "voce@exemplo.com", 'type="email"')}${campo("senha", "Senha", "", "6 caracteres ou mais", 'type="password"')}
  <div style="display:flex;gap:16px;align-items:center;margin-top:8px;flex-wrap:wrap"><button class="bt"><span class="l">Criar conta</span><span class="s">${ic("check")}</span></button><a class="lk" href="#/">Voltar ao site</a></div></form></main></div>`;

/* ---------- painel da loja ---------- */
function casca(aba, titulo, corpo) {
  const itens = [["loja", "Painel", "painel"], ["loja/nova", "Nova entrega", "nova"], ["loja/entregas", "Entregas", "entregas"], ["loja/extrato", "Extrato", "extrato"]];
  return `<div class="app"><aside class="lado">${marca()}${itens.map(([r, n, i]) => `<a href="#/${r}" ${r === aba ? 'aria-current="page"' : ""}>${ic(i)}${n}</a>`).join("")}
    <a href="#/moto">${ic("moto")}Ver como motoboy</a><button class="fim" data-sair>${ic("sair")}Sair</button></aside>
  <main class="main"><header class="cab"><div><h1>${titulo}</h1><p class="fraco">${MINHA.nome} · ${MINHA.bairro}</p></div>
    <div class="saldo"><div><small>Saldo</small><strong class="num">${R$(estado.saldo)}</strong></div>${bt("Adicionar saldo", "data-recarga", "p sec", "carteira")}</div></header>${corpo}</main></div>`;
}
const passos = (s) => { const n = { aberta: 0, aceita: 1, coletada: 2, entregue: 3 }[s]; return `<div class="passos">${["Pedido", "Aceito", "Coletado", "Entregue"].map((t, i) => `<span class="${i <= n ? "f" : ""}">${t}</span>`).join("")}</div>`; };
const trajeto = (a, b) => `<div class="rota"><i></i><span>${a}</span><i class="l"></i><span></span><i class="d"></i><span>${b}</span></div>`;

function telaPainel() {
  const p = ativo(), hoje = estado.pedidos.filter((x) => x.dia === "Hoje" && x.status === "entregue").length;
  const cartao = p ? `<article class="cartao"><div style="display:flex;justify-content:space-between;align-items:center">${selo(p.status)}<span class="mono fraco">#${p.id}</span></div>
      ${trajeto(MINHA.bairro, `${esc(p.cliente)}, ${p.bairro}`)}${passos(p.status)}<div class="picote"></div>
      <div class="fim-cartao"><span class="fraco">${km(p.m)}${p.motoboy ? ` · ${p.motoboy}, placa ${p.motoboy === "Rafa" ? "ABC1D23" : "XYZ4E56"}` : ""}</span><strong class="num">${R$(p.v)}</strong></div></article>
    <article class="cartao"><p class="fraco">Código para ${esc(p.cliente)}</p><div class="codigo">${[...estado.codigo].map((d) => `<i>${d}</i>`).join("")}</div>
      <div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">${bt("Copiar código", "data-copiar", "p sec", "copiar")}<button class="lk" data-novo-codigo>Gerar outro</button></div></article>
    ${p.status === "coletada" ? `<p class="fraco">Para concluir o exemplo, <a class="lk" href="#/moto/entrega">digite o código como motoboy</a>.</p>` : bt("Cancelar entrega", "data-cancelar", "perigo p", "x")}`
    : `<div class="vazio">${ic("nova")}<strong>Nenhuma entrega em andamento</strong><p class="fraco">Chame um motoboy e acompanhe aqui.</p>${bt("Nova entrega", 'data-ir="loja/nova"', "p")}</div>`;
  return casca("loja", "Painel", `<div class="metricas"><div class="cartao"><small>Em andamento</small><strong>${p ? 1 : 0}</strong></div><div class="cartao"><small>Entregues hoje</small><strong>${hoje}</strong></div><div class="cartao"><small>Gasto hoje</small><strong class="num">${R$(estado.pedidos.filter((x) => x.dia === "Hoje" && x.status !== "cancelada").reduce((t, x) => t + x.v, 0))}</strong></div></div>
    <div class="grade"><div class="coluna">${cartao}</div><div class="mapa" id="mapa-loja"></div></div>`);
}
function montarPainel() {
  const p = ativo(), el = document.getElementById("mapa-loja");
  if (!p) return mapa(el, { pinos: [{ pos: MINHA.pos, icone: "loja", cls: "t", titulo: MINHA.nome }], zoom: 15 });
  const d = BAIRROS[p.bairro];
  const pinos = [{ pos: MINHA.pos, icone: "loja", cls: "t", titulo: MINHA.nome }, { pos: d, icone: "pin", cls: "c", titulo: p.bairro }];
  if (p.status === "coletada") pinos.push({ pos: [(MINHA.pos[0] + d[0]) / 2, (MINHA.pos[1] + d[1]) / 2], icone: "moto", titulo: "Motoboy" });
  mapa(el, { pinos, linha: [MINHA.pos, d] });
}

function previa() {
  const r = estado.rascunho;
  if (!r.bairro) return `<div class="vazio">${ic("pin")}<strong>O preço aparece aqui</strong><p class="fraco">Escolha o bairro do cliente.</p></div>`;
  const p = preco(MINHA.pos, BAIRROS[r.bairro]), sobra = estado.saldo - p.v;
  return `<div class="cartao">${trajeto(MINHA.bairro, r.bairro)}<div class="lin"><span class="fraco">Distância</span><span class="num">${km(p.m)}</span></div>
    <div class="lin"><span class="fraco">Taxa de saída</span><span>R$ 6,00</span></div><div class="lin"><span class="fraco">Por km</span><span class="num">${R$(p.v - 600)}</span></div>
    <div class="total"><span>Total</span><strong class="num">${R$(p.v)}</strong></div>
    <p class="ajuda ${sobra < 0 ? "erro" : ""}">${sobra < 0 ? "Faltam " + R$(-sobra) + " de saldo." : "Saldo depois: " + R$(sobra)}</p></div>`;
}
function telaNova() {
  const r = estado.rascunho;
  return casca("loja/nova", "Nova entrega", `<div class="nova"><form class="cartao form" data-form="nova" novalidate>
      ${campo("cliente", "Cliente", r.cliente, "Quem vai receber")}${parada("destino", "Bairro do cliente", r.bairro, MINHA.bairro)}
      ${campo("rua", "Rua e número", r.rua, "Ex.: Rua Sergipe, 200")}${campo("itens", "O que vai no baú", r.itens, "Ex.: 2 marmitas e 1 suco")}
      <div style="display:flex;gap:16px;align-items:center;margin-top:8px;flex-wrap:wrap"><button class="bt"><span class="l">Chamar motoboy</span><span class="s">${ic("moto")}</span></button><button type="button" class="lk" data-limpar>Limpar</button></div></form>
    <div id="previa">${previa()}</div><div class="mapa" id="mapa-nova"></div></div>`);
}
function montarNova() {
  const b = estado.rascunho.bairro, el = document.getElementById("mapa-nova");
  const pinos = [{ pos: MINHA.pos, icone: "loja", cls: "t", titulo: MINHA.nome }];
  if (b) pinos.push({ pos: BAIRROS[b], icone: "pin", cls: "c", titulo: b });
  mapa(el, { pinos, linha: b ? [MINHA.pos, BAIRROS[b]] : null, zoom: 15 });
}

function linhasTabela() {
  const t = estado.tabela, q = t.q.trim().toLowerCase().replace("#", "");
  const filtro = { Todas: () => true, "Em andamento": (p) => ["aberta", "aceita", "coletada"].includes(p.status), Entregues: (p) => p.status === "entregue", Canceladas: (p) => p.status === "cancelada" };
  const l = estado.pedidos.filter((p) => filtro[t.filtro](p) && (!q || `${p.id} ${p.cliente} ${p.bairro}`.toLowerCase().includes(q)));
  l.sort((a, b) => (a[t.ordem] > b[t.ordem] ? 1 : -1) * (t.desc ? -1 : 1));
  return { l, filtro };
}
function tabelaEntregas() {
  const t = estado.tabela, { l } = linhasTabela(), porPagina = 7;
  const paginas = Math.max(1, Math.ceil(l.length / porPagina)); t.pagina = Math.min(t.pagina, paginas - 1);
  const ini = t.pagina * porPagina, vis = l.slice(ini, ini + porPagina);
  const th = (k, n, cls = "") => `<th class="${cls}" aria-sort="${t.ordem === k ? (t.desc ? "descending" : "ascending") : "none"}"><button data-ordem="${k}">${n}${ic("ordenar")}</button></th>`;
  if (!l.length) return `<div class="vazio">${ic("busca")}<strong>Nada encontrado</strong><p class="fraco">Confira o nome ou o número do pedido.</p>${bt("Limpar busca", "data-limpar-tabela", "sec p", "x")}</div>`;
  return `<div class="tabela"><table><thead><tr>${th("id", "Pedido")}${th("cliente", "Cliente")}${th("bairro", "Destino")}<th>Status</th><th>Motoboy</th>${th("m", "Distância", "dir")}${th("v", "Valor", "dir")}<th></th></tr></thead>
    <tbody>${vis.map((p) => `<tr data-abrir="${p.id}" tabindex="0"><td><span class="mono">#${p.id}</span><small>${p.dia}, ${p.hora}</small></td><td>${esc(p.cliente)}<small>${esc(p.itens)}</small></td><td>${p.bairro}<small>${esc(p.rua)}</small></td><td>${selo(p.status)}</td><td>${p.motoboy || '<span class="fraco">Sem motoboy</span>'}</td><td class="dir num">${km(p.m)}</td><td class="dir num">${R$(p.v)}</td><td class="dir">${ic("direita")}</td></tr>`).join("")}</tbody></table>
    <div class="rodape"><span>${ini + 1}–${ini + vis.length} de ${l.length} entregas</span><div><button data-pagina="-1" ${t.pagina ? "" : "disabled"}>Anterior</button><button data-pagina="1" ${t.pagina < paginas - 1 ? "" : "disabled"}>Próxima</button></div></div></div>`;
}
function telaEntregas() {
  const t = estado.tabela, { filtro } = linhasTabela();
  return casca("loja/entregas", "Entregas", `<div class="ferramentas"><label class="pesquisa">${ic("busca")}<input id="q" value="${esc(t.q)}" placeholder="Buscar por cliente, pedido ou bairro" aria-label="Buscar entregas"><kbd>/</kbd></label>
    <div class="seg" role="tablist">${Object.keys(filtro).map((n) => `<button role="tab" aria-selected="${n === t.filtro}" data-filtro="${n}">${n}<small>${estado.pedidos.filter(filtro[n]).length}</small></button>`).join("")}</div></div><div id="tabela">${tabelaEntregas()}</div>`);
}
function abrirGaveta(id) {
  const p = estado.pedidos.find((x) => x.id === id); if (!p) return;
  const f = document.createElement("div");
  f.innerHTML = `<div class="fundo" data-fechar></div><aside class="gaveta" role="dialog" aria-label="Pedido ${p.id}">
    <div style="display:flex;justify-content:space-between;align-items:center"><h2>Pedido #${p.id}</h2><button class="redondo" data-fechar aria-label="Fechar">${ic("x")}</button></div>
    <div>${selo(p.status)}</div><div class="cartao">${trajeto(`${MINHA.nome}, ${MINHA.bairro}`, `${esc(p.cliente)}, ${p.bairro}`)}<p class="fraco">${esc(p.rua)}</p></div>
    <div class="cartao">${[["Itens", esc(p.itens)], ["Quando", `${p.dia}, ${p.hora}`], ["Distância", km(p.m)], ["Motoboy", p.motoboy || "Sem motoboy"], ["Valor", R$(p.v)]].map(([a, b]) => `<div class="lin"><span class="fraco">${a}</span><span class="num">${b}</span></div>`).join("")}</div>
    ${["aberta", "aceita", "coletada"].includes(p.status) ? bt("Acompanhar no painel", 'data-ir="loja"') : bt("Pedir de novo", `data-repetir="${p.id}"`)}</aside>`;
  f.id = "gaveta"; document.body.appendChild(f);
}
function telaExtrato() {
  const mov = estado.pedidos.flatMap((p) => p.status === "cancelada"
    ? [[`${p.dia}, ${p.hora}`, `Estorno da entrega #${p.id}`, "Estorno", p.v], [`${p.dia}, ${p.hora}`, `Entrega #${p.id}`, "Entrega", -p.v]]
    : [[`${p.dia}, ${p.hora}`, `Entrega #${p.id}`, "Entrega", -p.v]]);
  (estado.recargas || []).forEach((v) => mov.unshift(["Hoje, agora", "Saldo adicionado (Pix simulado)", "Recarga", v]));
  return casca("loja/extrato", "Extrato", `<div class="tabela"><table><thead><tr><th>Quando</th><th>Movimento</th><th>Tipo</th><th class="dir">Valor</th></tr></thead><tbody>${mov.slice(0, 10).map(([q, m, t, v]) => `<tr><td class="fraco">${q}</td><td>${m}</td><td>${t}</td><td class="dir num" style="color:${v > 0 ? "var(--ok)" : "inherit"}">${v > 0 ? "+ " : "− "}${R$(Math.abs(v))}</td></tr>`).join("")}</tbody></table></div>`);
}

/* ---------- motoboy (celular) ---------- */
const EXEMPLOS = [
  { id: 2001, loja: "Doce Flor", de: "Consolação", bairro: "Bela Vista", itens: "1 bolo", cliente: "Lia", rua: "Rua Treze de Maio, 500" },
  { id: 2002, loja: "Forno da Esquina", de: "Higienópolis", bairro: "Perdizes", itens: "2 pizzas", cliente: "Theo", rua: "Rua Cardoso de Almeida, 90" },
  { id: 2003, loja: "Farmácia Boa Hora", de: "República", bairro: "Bom Retiro", itens: "1 sacola", cliente: "Nina", rua: "Rua Três Rios, 50" },
].map((e) => ({ ...e, status: "aberta", ...preco(BAIRROS[e.de], BAIRROS[e.bairro]) }));
let minha = null; /* corrida do motoboy */
const doPedido = (p) => ({ ...p, loja: MINHA.nome, de: MINHA.bairro, pedido: p });
const abertas = () => {
  const p = ativo(), l = EXEMPLOS.filter((e) => e.status === "aberta");
  if (p && p.status === "aberta") l.unshift(doPedido(p));
  return l.map((e) => ({ ...e, perto: metros(MINHA.pos, BAIRROS[e.de]) }))
    .sort((a, b) => estado.ordemCorridas === "perto" ? a.perto - b.perto : b.r - a.r);
};
const ganhos = () => 1860 + estado.feitas.reduce((t, f) => t + f.r, 0);
function celular(aba, corpo, semAbas) {
  const itens = [["moto", "Corridas", "rota"], ["moto/andamento", "Agora", "moto"], ["moto/ganhos", "Ganhos", "ganhos"], ["moto/conta", "Conta", "pessoa"]];
  return `<div class="palco-cel"><div class="cel"><div class="status"><span>19:15</span><span>5G</span></div><div class="tela">${corpo}</div>
    ${semAbas ? "" : `<nav class="abas">${itens.map(([r, n, i]) => `<a href="#/${r}" ${r === aba ? 'aria-current="page"' : ""}><span class="p">${ic(i)}</span>${n}${r === "moto/andamento" && minha ? "<b></b>" : ""}</a>`).join("")}</nav>`}</div></div>`;
}
function telaCorridas() {
  const l = abertas();
  return celular("moto", `<div class="ganho-topo"><h1>Corridas</h1><a class="pil num" href="#/moto/ganhos">${ic("ganhos")}${R$(ganhos())} hoje</a></div>
    <div class="mapa" id="mapa-moto" style="height:190px"></div>
    <div class="seg">${[["perto", "Retirada mais perto"], ["paga", "Paga mais"]].map(([k, n]) => `<button style="flex:1;justify-content:center" aria-selected="${estado.ordemCorridas === k}" data-ordem-corridas="${k}">${n}</button>`).join("")}</div>
    ${minha ? `<div class="vazio" style="padding:20px">${ic("moto")}<strong>Você já está em uma corrida</strong><p class="fraco">Termine para aceitar outra.</p>${bt("Voltar para ela", 'data-ir="moto/andamento"', "p")}</div>`
      : l.length ? l.map((e) => `<button class="corrida" data-corrida="${e.id}"><div class="v"><strong class="num">${R$(e.r)}</strong><span>${km(e.m)} de entrega</span></div>
        ${trajeto(`${e.loja}, ${e.de}`, e.bairro)}<div class="meta"><span>Retirada a ${km(e.perto)} · ${esc(e.itens)}</span><b>Ver ${ic("direita")}</b></div></button>`).join("")
      : `<div class="vazio">${ic("rota")}<strong>Sem corridas agora</strong><p class="fraco">As novas aparecem aqui sozinhas.</p></div>`}`);
}
function telaDetalhe() {
  const e = abertas().find((x) => x.id === estado.corridaId) || abertas()[0];
  if (!e) return telaCorridas();
  estado.corridaId = e.id;
  return celular("moto", `<a class="lk" href="#/moto">${ic("voltar")}Corridas</a><div><p class="fraco">Você recebe</p><h1 class="num" style="font-size:40px">${R$(e.r)}</h1></div>
    <div class="mapa" id="mapa-moto" style="height:250px"></div>
    <div class="cartao">${trajeto(`<b>${e.loja}</b><br><span class="fraco">Retirada em ${e.de}, a ${km(e.perto)}</span>`, `<b>${e.bairro}</b><br><span class="fraco">Endereço completo depois do aceite</span>`)}
      <div class="lin"><span class="fraco">Distância da entrega</span><span class="num">${km(e.m)}</span></div><div class="lin"><span class="fraco">No baú</span><span>${esc(e.itens)}</span></div></div>
    <div class="rodape-acao">${bt("Aceitar corrida", "data-aceitar", "cheio", "moto")}</div>`, true);
}
const semCorrida = () => celular("moto/andamento", `<h1>Agora</h1><div class="vazio">${ic("moto")}<strong>Nenhuma corrida em andamento</strong><p class="fraco">Aceite uma na lista.</p>${bt("Ver corridas", 'data-ir="moto"', "p")}</div>`);
function telaAndamento() {
  if (!minha) return semCorrida();
  if (minha.status === "coletada") return telaDigitar();
  return celular("moto/andamento", `<div><p class="fraco">Passo 1 de 2</p><h1>Busque em ${minha.loja}</h1></div><div class="mapa" id="mapa-moto" style="height:300px"></div>
    <div class="cartao">${selo("aceita")}<h3 style="margin:10px 0 2px">${minha.loja}</h3><p class="fraco">${minha.de} · pedido #${minha.id} · ${esc(minha.itens)}</p><button class="lk" style="margin-top:12px" data-ligar>${ic("fone")}Ligar para a loja</button></div>
    <div class="rodape-acao">${bt("Peguei o pedido", "data-coletar", "cheio", "check")}<button class="lk" style="color:var(--perigo)" data-desistir>Desistir desta corrida</button></div>`);
}
let digitado = "", erroCodigo = false;
function telaDigitar() {
  if (!minha || minha.status !== "coletada") {
    const p = ativo();
    if (!minha && p && p.status === "coletada") minha = { ...doPedido(p), status: "coletada" };
    else if (!minha) return semCorrida();
    else return telaAndamento();
  }
  return celular("moto/andamento", `<div><p class="fraco">Passo 2 de 2</p><h1>Entregue a ${esc(minha.cliente)}</h1><p class="fraco">${esc(minha.rua)} · ${minha.bairro}</p></div>
    <p class="centro">Peça o código de 4 dígitos</p><div class="codigo ${erroCodigo ? "erro" : ""}" style="justify-content:center;margin:0">${[0, 1, 2, 3].map((i) => `<i>${digitado[i] || ""}</i>`).join("")}</div>
    <p class="ajuda centro ${erroCodigo ? "erro" : ""}">${erroCodigo ? `Código errado. Restam ${5 - estado.tentativas} tentativas.` : `Neste exemplo o código é ${estado.codigo}.`}</p>
    <div class="teclado">${[1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "a"].map((k) => k === "" ? "<span></span>" : `<button data-tecla="${k}" aria-label="${k === "a" ? "Apagar" : k}">${k === "a" ? ic("apagar") : k}</button>`).join("")}</div>
    <div class="rodape-acao">${bt("Confirmar entrega", `data-concluir ${digitado.length === 4 ? "" : "disabled"}`, "cheio", "check")}</div>`);
}
const telaGanhos = () => celular("moto/ganhos", `<h1>Ganhos</h1><div class="cartao"><p class="fraco">Hoje</p><h1 class="num" style="font-size:40px">${R$(ganhos())}</h1><p class="fraco">${2 + estado.feitas.length} entregas concluídas</p></div>
  <div class="cartao">${[...estado.feitas.map((f) => [`#${f.id} · ${f.bairro}`, "agora", f.r]), ["#1041 · Vila Buarque", "18:44", 969], ["#1037 · Bom Retiro", "13:30", 891]].map(([a, b, v]) => `<div class="lin"><span>${a}<br><span class="fraco">Hoje, ${b}</span></span><strong class="num">${R$(v)}</strong></div>`).join("")}</div>`);
const telaConta = () => celular("moto/conta", `<h1>Conta</h1><div class="cartao">${[["Nome", "Rafa (exemplo)"], ["Placa", "ABC1D23"], ["Telefone", "(11) 90000-0000"], ["Bairro", "Santa Cecília"]].map(([a, b]) => `<div class="lin"><span class="fraco">${a}</span><span>${b}</span></div>`).join("")}</div>
  <div class="rodape-acao">${bt("Sair da conta", "data-sair", "perigo cheio", "sair")}<a class="lk" href="#/loja">Ver como loja</a></div>`);
const telaSucesso = () => { const f = estado.feitas[0]; if (!f) return telaCorridas(); return celular("moto/andamento", `<div class="vazio" style="border:0;margin-top:80px">${ic("check")}<h1>Entrega concluída</h1><p class="fraco">${R$(f.r)} entrou nos seus ganhos.</p></div>
  <div class="cartao">${[["Pedido", "#" + f.id], ["Destino", f.bairro], ["Ganhos de hoje", R$(ganhos())]].map(([a, b]) => `<div class="lin"><span class="fraco">${a}</span><span class="num">${b}</span></div>`).join("")}</div>
  <div class="rodape-acao">${bt("Ver outras corridas", 'data-ir="moto"', "cheio")}</div>`); };
function montarMoto(r) {
  const el = document.getElementById("mapa-moto"); if (!el) return;
  if (r === "moto") return mapa(el, { pinos: [{ pos: MINHA.pos, icone: "moto", cls: "c", titulo: "Você" }, ...abertas().map((e) => ({ pos: BAIRROS[e.de], icone: "loja", titulo: e.loja }))] });
  const e = minha || abertas().find((x) => x.id === estado.corridaId); if (!e) return;
  mapa(el, { pinos: [{ pos: BAIRROS[e.de], icone: "loja", cls: "t", titulo: e.loja }, { pos: BAIRROS[e.bairro], icone: "pin", cls: "c", titulo: e.bairro }], linha: [BAIRROS[e.de], BAIRROS[e.bairro]] });
}

/* ---------- guia de estilo ---------- */
const telaEstilo = () => `<div class="cx" style="padding-top:40px;padding-bottom:80px">${marca()}<h1 style="margin:32px 0 8px">Guia de estilo, versão 5</h1><p class="fraco">Fonte Geist, pesos 400 e 500. Ícones próprios em grade de 32 com traço fino.</p>
  <h3 style="margin-top:32px">Cores</h3><div class="amostras">${[["Cereja", "#a8122a"], ["Cereja escuro", "#8a0d21"], ["Cereja claro", "#f8ecee"], ["Tinta", "#111113"], ["Cinza", "#6e6e77"], ["Fundo suave", "#f7f6f6"]].map(([n, c]) => `<span><div style="background:${c}"></div><p>${n}</p><p class="mono fraco">${c}</p></span>`).join("")}</div>
  <h3>Botões</h3><div class="linha-comp">${bt("Chamar motoboy")}${bt("Secundário", "", "sec")}${bt("Escuro", "", "escuro")}${bt("Cancelar", "", "perigo", "x")}${bt("Desativado", "disabled")}</div>
  <h3>Campos e seletor</h3><div class="linha-comp" style="min-height:120px"><div style="width:280px">${campo("a", "Vazio", "", "Faixa tracejada")}</div><div style="width:280px">${campo("b", "Preenchido", "Rua Sergipe, 200", "")}</div><div style="width:280px">${parada("estilo", "Seletor de parada", "Higienópolis", MINHA.bairro)}</div></div>
  <h3>Status</h3><div class="linha-comp">${Object.keys(NOMES).map(selo).join("")}</div>
  <h3>Ícones</h3><div class="icones">${Object.keys(ICONES).map((n) => `<span>${ic(n)}${n}</span>`).join("")}</div></div>`;

/* ---------- navegação e eventos ---------- */
const ROTAS = {
  "": [telaLanding, montarHero], entrar: [telaEntrar], cadastro: [() => telaCadastro(false)], "cadastro-moto": [() => telaCadastro(true)],
  loja: [telaPainel, montarPainel], "loja/nova": [telaNova, montarNova], "loja/entregas": [telaEntregas], "loja/extrato": [telaExtrato],
  moto: [telaCorridas, () => montarMoto("moto")], "moto/corrida": [telaDetalhe, () => montarMoto("c")], "moto/andamento": [telaAndamento, () => montarMoto("c")],
  "moto/entrega": [telaDigitar], "moto/ok": [telaSucesso], "moto/ganhos": [telaGanhos], "moto/conta": [telaConta], estilo: [telaEstilo],
};
let rotaAtual = null;
function desenhar() {
  const r = location.hash.slice(2), [tela, montar] = ROTAS[r] || ROTAS[""];
  const mesma = r === rotaAtual, y = window.scrollY;
  mapas.forEach((m) => m.remove()); mapas = [];
  document.getElementById("gaveta")?.remove();
  document.body.appendChild(document.getElementById("aviso"));
  document.getElementById("app").innerHTML = tela();
  montar?.();
  window.scrollTo(0, mesma ? y : 0);
  rotaAtual = r;
  ligarSeletores();
}
const ir = (r) => { if (location.hash.slice(2) === r) desenhar(); else location.hash = "#/" + r; };

function ligarSeletores() {
  aoEscolher = {
    meubairro: (b) => { estado.busca.bairro = b; desenhar(); },
    de: (b) => { estado.calc.de = b; refazer("calc", calc); }, para: (b) => { estado.calc.para = b; refazer("calc", calc); },
    destino: (b) => { guardarRascunho(); estado.rascunho.bairro = b; desenhar(); },
    cadbairro: (b) => trocarValor("cadbairro", b), estilo: (b) => trocarValor("estilo", b),
  };
}
const trocarValor = (nome, b) => { const el = document.querySelector(`[data-parada="${nome}"]`); el.querySelector("b").textContent = b; el.querySelector("b").style.color = ""; el.querySelector(".campo").classList.add("cheio"); el.querySelector(".campo").classList.remove("erro"); };
const refazer = (id, fn) => { document.getElementById(id).innerHTML = fn(); };
const guardarRascunho = () => { const f = document.querySelector('[data-form="nova"]'); if (f) for (const k of ["cliente", "rua", "itens"]) estado.rascunho[k] = f.elements[k].value; };

async function recarga() {
  const v = document.createElement("div");
  v.className = "veu";
  v.innerHTML = `<div class="pop" role="dialog" aria-label="Adicionar saldo"><header><span class="ic">${ic("carteira")}</span><h3>Adicionar saldo</h3><button class="redondo" data-fechar-rec aria-label="Fechar">${ic("x")}</button></header>
    <form data-rec><div class="c"><p>Pix simulado: nenhum dinheiro é cobrado.</p><div class="seg" style="margin:14px 0 10px">${[20, 50, 100].map((n) => `<button type="button" style="flex:1;justify-content:center" aria-selected="${n === 50}" data-val="${n}">R$ ${n}</button>`).join("")}</div>
    ${campo("valor", "Valor em reais", "50", "De 10 a 1000", 'inputmode="decimal"')}<p class="ajuda" data-erro></p></div><div class="picote" style="margin:14px 0"></div>
    <footer>${bt("Voltar", "data-fechar-rec", "sec p", "voltar")}<button class="bt p"><span class="l">Continuar</span><span class="s">${ic("seta")}</span></button></footer></form></div>`;
  document.body.appendChild(v);
  v.addEventListener("click", (e) => {
    if (e.target === v || e.target.closest("[data-fechar-rec]")) v.remove();
    const o = e.target.closest("[data-val]");
    if (o) { v.querySelector("[name=valor]").value = o.dataset.val; v.querySelectorAll("[data-val]").forEach((b) => b.setAttribute("aria-selected", b === o)); }
  });
  v.querySelector("form").addEventListener("submit", async (e) => {
    e.preventDefault(); e.stopPropagation();
    const c = Math.round(Number(e.target.elements.valor.value.replace(",", ".")) * 100);
    if (!(c >= 1000 && c <= 100000)) { const a = v.querySelector("[data-erro]"); a.textContent = "Digite um valor de R$ 10 a R$ 1.000."; a.className = "ajuda erro"; return; }
    v.remove();
    if (await confirmar({ icone: "carteira", titulo: "Confirmar recarga?", texto: "Confira o valor antes de adicionar.", linhas: [["Saldo atual", R$(estado.saldo)], ["Recarga", R$(c)], ["Saldo depois", R$(estado.saldo + c), true]], ok: "Adicionar " + R$(c) })) {
      estado.saldo += c; (estado.recargas ||= []).unshift(c); desenhar(); avisar("Saldo adicionado.");
    }
  });
}

/* Avanço simulado do pedido enquanto a loja acompanha. */
setInterval(() => {
  const p = ativo(); if (!p || p.demoMoto || !location.hash.startsWith("#/loja") || document.querySelector(".veu")) return;
  p.tique = (p.tique || 0) + 1;
  if (p.status === "aberta" && p.tique >= 6) { p.status = "aceita"; p.motoboy = "Rafa"; p.tique = 0; if (location.hash === "#/loja") desenhar(); avisar("Rafa aceitou a corrida.", "moto"); }
  else if (p.status === "aceita" && p.tique >= 8) { p.status = "coletada"; if (location.hash === "#/loja") desenhar(); avisar("Pedido coletado. Rafa está a caminho.", "moto"); }
}, 1000);

document.addEventListener("submit", async (ev) => {
  const f = ev.target.closest("[data-form]"); if (!f) return;
  ev.preventDefault();
  const d = Object.fromEntries(new FormData(f)), tipo = f.dataset.form;
  const marcar = (nomes) => { nomes.forEach((n) => { const c = f.elements[n]?.closest(".campo") || f.querySelector(`[data-parada="${n}"] .campo`); c?.classList.add("erro"); }); };
  if (tipo === "busca") { estado.busca.texto = d.q; refazer("lojas", listaLojas); mapas.forEach((m) => m.remove()); mapas = []; montarHero(); }
  if (tipo === "pre-loja") { pre = { nome: d.nome, bairro: estado.busca.bairro }; ir("cadastro"); }
  if (tipo === "pre-moto") { pre = { nome: d.nome, placa: d.placa }; ir("cadastro-moto"); }
  if (tipo === "entrar") ir("loja");
  if (tipo === "cad-loja" || tipo === "cad-moto") {
    const moto = tipo === "cad-moto", bairro = f.querySelector("[data-parada] b").textContent;
    const falta = ["nome", "telefone", moto ? "placa" : "endereco", "email", "senha"].filter((n) => !d[n]?.trim() || (n === "senha" && d[n].length < 6));
    if (!BAIRROS[bairro]) falta.push("cadbairro");
    if (falta.length) { marcar(falta); avisar("Preencha os campos marcados. A senha tem 6 caracteres ou mais.", "alerta"); return; }
    if (await confirmar({ icone: moto ? "moto" : "loja", titulo: "Criar a conta com esses dados?", texto: "Confira antes de continuar.", linhas: [["Nome", esc(d.nome)], ["Telefone", esc(d.telefone)], [moto ? "Placa" : "Endereço", esc(moto ? d.placa : d.endereco)], ["Bairro", bairro], ["E-mail", esc(d.email)]], ok: "Criar conta" })) { ir(moto ? "moto" : "loja"); setTimeout(() => avisar("Conta criada neste exemplo."), 50); }
  }
  if (tipo === "nova") {
    guardarRascunho();
    const r = estado.rascunho;
    if (ativo()) return avisar("Neste exemplo, termine ou cancele a entrega em andamento primeiro.", "alerta");
    const falta = ["cliente", "rua", "itens"].filter((k) => !r[k].trim()); if (!r.bairro) falta.push("destino");
    if (falta.length) { marcar(falta); return avisar("Preencha os campos marcados.", "alerta"); }
    const p = preco(MINHA.pos, BAIRROS[r.bairro]);
    if (p.v > estado.saldo) { if (await confirmar({ icone: "alerta", titulo: "Saldo insuficiente", texto: "O pedido continua preenchido.", linhas: [["Seu saldo", R$(estado.saldo)], ["Esta entrega", R$(p.v), true]], ok: "Adicionar saldo" })) recarga(); return; }
    if (await confirmar({ icone: "moto", titulo: "Chamar o motoboy?", texto: "O valor sai do saldo agora.", linhas: [["Para", `${esc(r.cliente)}, ${r.bairro}`], ["Endereço", esc(r.rua)], ["Saldo depois", R$(estado.saldo - p.v)], ["Total", R$(p.v), true]], ok: "Chamar motoboy" })) {
      estado.saldo -= p.v;
      estado.codigo = String(Math.floor(Math.random() * 10000)).padStart(4, "0");
      estado.pedidos.unshift({ id: estado.proximo++, dia: "Hoje", hora: "19:15", cliente: r.cliente, bairro: r.bairro, rua: r.rua, itens: r.itens, status: "aberta", motoboy: "", ...p });
      estado.rascunho = { cliente: "", bairro: "", rua: "", itens: "" }; estado.tentativas = 0;
      ir("loja"); setTimeout(() => avisar("Pedido enviado. Procurando motoboy.", "moto"), 50);
    }
  }
});

document.addEventListener("input", (ev) => {
  const c = ev.target.closest(".campo"); if (c) { c.classList.toggle("cheio", !!ev.target.value); c.classList.remove("erro"); }
  if (ev.target.id === "q") { estado.tabela.q = ev.target.value; estado.tabela.pagina = 0; refazer("tabela", tabelaEntregas); }
});
document.addEventListener("keydown", (ev) => {
  if (ev.key === "/" && document.getElementById("q") && document.activeElement.tagName !== "INPUT") { ev.preventDefault(); document.getElementById("q").focus(); }
  if (ev.key === "Enter" && ev.target.matches("tr[data-abrir]")) abrirGaveta(Number(ev.target.dataset.abrir));
  if (ev.key === "Escape") { document.getElementById("gaveta")?.remove(); document.querySelectorAll(".lista").forEach((l) => l.remove()); }
});

document.addEventListener("click", async (ev) => {
  const paradaEl = ev.target.closest(".parada > .campo");
  if (paradaEl) return abrirParada(paradaEl.parentElement);
  if (!ev.target.closest(".lista")) document.querySelectorAll(".lista").forEach((l) => { l.parentElement.querySelector(".campo").classList.remove("aberto"); l.remove(); });
  const el = ev.target.closest("button,a,tr[data-abrir],[data-fechar]"); if (!el) return;
  const d = el.dataset;
  if (d.rolar) { ev.preventDefault(); return document.getElementById(d.rolar)?.scrollIntoView(); }
  if (d.ir !== undefined) return ir(d.ir);
  if (d.publico) { estado.publico = d.publico; return desenhar(); }
  if (d.tipo) { estado.busca.tipo = d.tipo; const i = BAU.findIndex((x) => x[0] === d.tipo); if (i >= 0) bauAberto = i; return desenhar(); }
  if ("limparBusca" in d) { estado.busca.texto = ""; estado.busca.tipo = "Tudo"; return desenhar(); }
  if (d.loja) {
    const l = lojasFiltradas().find((x) => x.nome === d.loja);
    if (await confirmar({ icone: ICONE_TIPO[l.tipo], titulo: l.nome, texto: `${l.sub} em ${l.bairro}. O pedido é feito direto com a loja.`, linhas: [["Entrega até " + estado.busca.bairro, km(l.m)], ["Horário", l.ate === "24 horas" ? "24 horas" : "Até " + l.ate], ["Taxa estimada", R$(l.v), true]], ok: "Ver no mapa" })) { mapas.forEach((m) => m.setView(l.pos, 16)); document.getElementById("mapa-hero").scrollIntoView({ block: "center" }); }
    return;
  }
  if (d.bau) {
    bauAberto = Number(d.bau) === bauAberto ? -1 : Number(d.bau); refazer("bau", bau);
    return document.querySelector(`[data-bau="${d.bau}"]`).focus({ preventScroll: true });
  }
  if (d.passo) { estado.passo = Number(d.passo); return refazer("fluxo", fluxo); }
  if (d.faq) { estado.faq = Number(d.faq); return refazer("faq", faq); }
  if ("recarga" in d) return recarga();
  if ("sair" in d) { if (await confirmar({ icone: "sair", titulo: "Sair da conta?", texto: "Você volta para a página inicial.", ok: "Sair", perigo: true })) ir(""); return; }
  if ("copiar" in d) { navigator.clipboard?.writeText(estado.codigo).catch(() => {}); return avisar("Código copiado.", "copiar"); }
  if ("novoCodigo" in d) { if (await confirmar({ icone: "teclado", titulo: "Gerar outro código?", texto: "O código atual deixa de valer. Passe o novo ao cliente.", ok: "Gerar código" })) { estado.codigo = String(Math.floor(Math.random() * 10000)).padStart(4, "0"); estado.tentativas = 0; desenhar(); avisar("Novo código gerado."); } return; }
  if ("cancelar" in d) {
    const p = ativo(); if (!p) return;
    if (await confirmar({ icone: "alerta", titulo: "Cancelar a entrega?", texto: "O valor volta inteiro para o saldo.", linhas: [["Pedido", "#" + p.id], ["Volta para o saldo", R$(p.v), true]], ok: "Cancelar entrega", voltar: "Manter", perigo: true })) {
      if (!["aberta", "aceita"].includes(p.status)) return avisar("O pedido já foi coletado e não pode mais ser cancelado.", "alerta");
      p.status = "cancelada"; estado.saldo += p.v; if (minha?.id === p.id) minha = null; desenhar(); avisar("Entrega cancelada. Valor devolvido.");
    }
    return;
  }
  if ("limpar" in d) { estado.rascunho = { cliente: "", bairro: "", rua: "", itens: "" }; return desenhar(); }
  if (d.filtro) { estado.tabela.filtro = d.filtro; estado.tabela.pagina = 0; return desenhar(); }
  if (d.ordem) { const t = estado.tabela; t.desc = t.ordem === d.ordem ? !t.desc : false; t.ordem = d.ordem; return refazer("tabela", tabelaEntregas); }
  if (d.pagina) { estado.tabela.pagina += Number(d.pagina); return refazer("tabela", tabelaEntregas); }
  if ("limparTabela" in d) { estado.tabela.q = ""; estado.tabela.filtro = "Todas"; return desenhar(); }
  if (d.abrir) return abrirGaveta(Number(d.abrir));
  if ("fechar" in d) return document.getElementById("gaveta")?.remove();
  if (d.repetir) { const p = estado.pedidos.find((x) => x.id === Number(d.repetir)); estado.rascunho = { cliente: p.cliente, bairro: p.bairro, rua: p.rua, itens: p.itens }; return ir("loja/nova"); }
  if (d.ordemCorridas) { estado.ordemCorridas = d.ordemCorridas; return desenhar(); }
  if (d.corrida) { estado.corridaId = Number(d.corrida); return ir("moto/corrida"); }
  if ("aceitar" in d) {
    const e = abertas().find((x) => x.id === estado.corridaId); if (!e) return ir("moto");
    if (await confirmar({ icone: "moto", titulo: "Aceitar esta corrida?", texto: "Ela fica reservada para você.", linhas: [["Retirada", e.loja], ["Entrega", e.bairro], ["Você recebe", R$(e.r), true]], ok: "Aceitar" })) {
      minha = { ...e, status: "aceita" };
      if (e.pedido) { e.pedido.status = "aceita"; e.pedido.motoboy = "Rafa"; e.pedido.demoMoto = true; }
      EXEMPLOS.forEach((x) => { if (x.id === e.id) x.status = "aceita"; });
      ir("moto/andamento");
    }
    return;
  }
  if ("ligar" in d) return avisar("Ligação simulada neste exemplo.", "fone");
  if ("coletar" in d) {
    if (await confirmar({ icone: "nova", titulo: "Pegou o pedido?", texto: "Depois disso a loja não pode mais cancelar.", linhas: [["Pedido", "#" + minha.id], ["No baú", esc(minha.itens)]], ok: "Sim, peguei" })) {
      minha.status = "coletada"; if (minha.pedido) minha.pedido.status = "coletada"; digitado = ""; erroCodigo = false; ir("moto/entrega");
    }
    return;
  }
  if ("desistir" in d) {
    if (await confirmar({ icone: "alerta", titulo: "Desistir da corrida?", texto: "Ela volta para a fila e outro motoboy pode aceitar.", ok: "Desistir", voltar: "Continuar", perigo: true })) {
      if (minha.pedido) { minha.pedido.status = "aberta"; minha.pedido.motoboy = ""; minha.pedido.demoMoto = false; }
      EXEMPLOS.forEach((x) => { if (x.id === minha.id) x.status = "aberta"; });
      minha = null; ir("moto");
    }
    return;
  }
  if (d.tecla) { if (d.tecla === "a") digitado = digitado.slice(0, -1); else if (digitado.length < 4) digitado += d.tecla; erroCodigo = false; return desenhar(); }
  if ("concluir" in d) {
    if (!(await confirmar({ icone: "check", titulo: "Concluir a entrega?", texto: "Confirme que o pedido está com o cliente.", linhas: [["Cliente", esc(minha.cliente)], ["Código", digitado]], ok: "Concluir" }))) return;
    if (estado.tentativas >= 5) return avisar("Muitas tentativas. Peça para a loja gerar outro código.", "alerta");
    if (digitado !== estado.codigo) { estado.tentativas++; erroCodigo = true; digitado = ""; return desenhar(); }
    if (minha.pedido) minha.pedido.status = "entregue";
    estado.feitas.unshift(minha); minha = null; digitado = ""; return ir("moto/ok");
  }
});

window.addEventListener("hashchange", desenhar);
desenhar();
