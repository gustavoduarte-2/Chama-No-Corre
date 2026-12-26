const app = document.getElementById("app");
const PASSOS = ["aberta", "aceita", "coletada", "entregue"];
const NOMES = { aberta: "Procurando motoboy", aceita: "Motoboy a caminho da loja",
  coletada: "Em rota para o cliente", entregue: "Entregue", cancelada: "Cancelada" };
let bairros = [], relogio = null, visita = 0;

const esc = (t) => String(t ?? "").replace(/[&<>"']/g,
  (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const dinheiro = (c) => (c / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const km = (m) => (m / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 1 }) + " km";
const $ = (s) => app.querySelector(s);
const ponto = (e, p) => (e[p + "_x"] == null ? null : { x: e[p + "_x"], y: e[p + "_y"] });
const sessao = () => ({ token: sessionStorage.getItem("token"), tipo: sessionStorage.getItem("tipo") });

async function api(caminho, corpo) {
  const resposta = await fetch("/api/" + caminho, {
    method: corpo === undefined ? "GET" : "POST",
    headers: { "Content-Type": "application/json", Authorization: "Bearer " + (sessao().token || "") },
    body: corpo === undefined ? undefined : JSON.stringify(corpo),
  });
  const dados = await resposta.json();
  if (!resposta.ok) {
    if (resposta.status === 401 && caminho !== "entrar") { sessionStorage.clear(); location.hash = "#/entrar"; }
    throw new Error(dados.erro);
  }
  return dados;
}

let fimDoAviso;
function avisar(texto, ruim = false) {
  const a = document.getElementById("aviso");
  a.textContent = texto;
  a.className = ruim ? "visivel ruim" : "visivel";
  clearTimeout(fimDoAviso);
  fimDoAviso = setTimeout(() => (a.className = ""), 4000);
}

function guardarSessao({ token, tipo }) {
  sessionStorage.setItem("token", token);
  sessionStorage.setItem("tipo", tipo);
  location.hash = "#/" + tipo;
}

// ---------- peças comuns ----------
const marca = `<a class="marca" href="#/"><svg viewBox="0 0 100 100" aria-hidden="true">
  <path fill-rule="evenodd" d="M8 58C8 30 29 11 54 11C78 11 94 29 94 54V60C94 63 92 65 89 65H66C61 65 59 68 60 73L61 79C62 84 59 87 54 87H34C18 87 8 74 8 58ZM52 36C49 36 47 39 48 43C49 48 53 51 59 51H86C84 42 75 36 64 36ZM25 41C28 31 36 24 46 22C49 21 50 26 47 27C39 29 33 35 30 43C28 47 23 45 25 41Z"/></svg><span>chama no corre</span></a>`;
const topo = (direita) => `<header class="topo">${marca}<nav>${direita}</nav></header>`;
const opcoes = () => `<option value="">Escolha o bairro</option>` +
  bairros.map((b) => `<option value="${b.id}">${esc(b.nome)}</option>`).join("");
const campo = (nome, rotulo, extra = "", tipo = "text") =>
  `<label>${rotulo}<input name="${nome}" type="${tipo}" required ${extra}></label>`;

function passos(status) {
  const atual = PASSOS.indexOf(status);
  return `<ol class="passos ${status}">` + ["Pedido", "Aceito", "Coletado", "Entregue"]
    .map((n, i) => `<li class="${i <= atual ? "feito" : ""}">${n}</li>`).join("") + "</ol>";
}

// Faixa de números separados por linhas finas.
const numeros = (itens) => `<dl class="numeros">${itens.map(([r, v]) => `<div><dt>${r}</dt><dd>${v}</dd></div>`).join("")}</dl>`;

// Barra dividida por situação das entregas, com a tabela embaixo. SVG, porque a CSP não permite style="".
function situacao(entregas) {
  const grupos = [["aberta", "Procurando motoboy"], ["aceita", "A caminho da loja"],
                  ["coletada", "Em rota"], ["entregue", "Entregue"]]
    .map(([chave, nome]) => ({ chave, nome, n: entregas.filter((e) => e.status === chave).length }));
  const total = grupos.reduce((t, g) => t + g.n, 0);
  if (!total) return `<p class="vazio">Os números aparecem depois do primeiro pedido.</p>`;
  let x = 0;
  const barra = grupos.filter((g) => g.n).map((g) => {
    const w = (g.n / total) * 1000;
    const parte = `<rect x="${x}" width="${Math.max(w - 4, 2)}" height="40" rx="4" class="seg-${g.chave}"/>`;
    x += w;
    return parte;
  }).join("");
  return `<svg class="barra" viewBox="0 0 1000 40" preserveAspectRatio="none" role="img" aria-label="Entregas por situação">${barra}</svg>
    <table>${grupos.map((g) => `<tr><td><i class="bolinha seg-${g.chave}"></i>${g.nome}</td>
      <td class="data">${g.n}</td><td class="valor">${Math.round((g.n / total) * 100)}%</td></tr>`).join("")}</table>`;
}

// Colunas das últimas entregas: valor cobrado da loja e parte do motoboy.
function grafico(feitas) {
  if (!feitas.length) return `<p class="vazio">O gráfico aparece depois da primeira entrega.</p>`;
  const ultimas = feitas.slice(0, 8).reverse();
  const maior = Math.max(...ultimas.map((e) => e.valor_centavos));
  const colunas = ultimas.map((e, i) => {
    const x = 20 + i * 75, h1 = (e.valor_centavos / maior) * 140, h2 = (e.repasse_centavos / maior) * 140;
    return `<rect x="${x}" y="${150 - h1}" width="22" height="${h1}" class="col-valor"/>
      <rect x="${x + 27}" y="${150 - h2}" width="22" height="${h2}" class="col-parte"/>
      <text x="${x + 25}" y="174">#${e.id}</text>`;
  }).join("");
  return `<svg class="grafico" viewBox="0 0 620 180" role="img" aria-label="Valor e sua parte por entrega">
      <path d="M0 150H620"/>${colunas}</svg>
    <p class="legenda"><span><i class="bolinha col-valor"></i>Valor da entrega</span><span><i class="bolinha col-parte"></i>Sua parte</span></p>`;
}

// ---------- telas públicas ----------
function telaInicial() {
  const b = (nome) => { const x = bairros.find((i) => i.nome === nome); return { x: x.x_m, y: x.y_m }; };
  app.innerHTML = topo(`<a href="#/entrar">Entrar</a><a class="botao" href="#/cadastro-loja">Cadastrar loja</a>`) + `
  <main>
    <section class="abertura">
      <div>
        <p class="rotulo">Entregas para delivery</p>
        <h1>Pedido pronto?<br>Chama no <em>corre.</em></h1>
        <p class="chamada">Cadastre sua loja, coloque saldo e chame um motoboy parceiro para levar o delivery até o cliente.</p>
        <p class="acoes">
          <button class="botao grande" data-demo="loja">Testar como loja</button>
          <button class="botao grande contorno" data-demo="motoboy">Testar como motoboy</button>
        </p>
        <p class="nota">Projeto de estudo: cidade, contas e pagamentos são fictícios.</p>
      </div>
      <figure class="moldura">
        ${mapa({ bairros, origem: b("Centro"), destino: b("Vila do Porto"), status: "coletada" })}
        <figcaption><strong>Centro → Vila do Porto</strong><span>exemplo de corrida</span></figcaption>
        ${numeros([["Distância", km(5500)], ["A loja paga", dinheiro(1590)], ["O motoboy recebe", dinheiro(1351)]])}
      </figure>
    </section>
    <section class="estrada">
      <ol>
        <li><span>1</span><h2>Cadastre a loja</h2><p>Nome, telefone, endereço e bairro. É dali que o motoboy sai com o pedido.</p></li>
        <li><span>2</span><h2>Coloque saldo</h2><p>O valor de cada entrega sai da carteira da loja. Cancelou antes da coleta, ele volta.</p></li>
        <li><span>3</span><h2>Chame o motoboy</h2><p>Um parceiro aceita a corrida e só conclui com o código que o seu cliente informa.</p></li>
      </ol>
    </section>
    <section class="noite">
      <h2>Tem moto e baú?</h2>
      <p>Veja as corridas abertas, o valor de cada uma antes de aceitar e quanto você já ganhou.</p>
      <a class="botao grande" href="#/cadastro-motoboy">Quero ser parceiro</a>
    </section>
  </main>`;
}

function formulario(titulo, texto, campos, botao, rodape) {
  app.innerHTML = topo(`<a href="#/">Início</a>`) + `<main class="estreito">
    <h1>${titulo}</h1><p>${texto}</p>
    <form class="cartao">${campos}<button class="botao grande">${botao}</button></form>
    <p class="nota">${rodape}</p></main>`;
}

async function enviar(form, caminho, depois) {
  const dados = Object.fromEntries(new FormData(form));
  if (dados.bairro_id) dados.bairro_id = Number(dados.bairro_id);
  const botao = form.querySelector("button");
  botao.disabled = true;   // evita dois pedidos com clique duplo
  try { await depois(await api(caminho, dados)); } catch (e) { avisar(e.message, true); }
  finally { botao.disabled = false; }
}

function telaEntrar() {
  formulario("Entrar", "Use o e-mail e a senha do cadastro.",
    campo("email", "E-mail", 'autocomplete="username"', "email") +
    campo("senha", "Senha", 'autocomplete="current-password"', "password"), "Entrar",
    `Sem conta? <a href="#/cadastro-loja">Cadastrar loja</a> ou <a href="#/cadastro-motoboy">ser motoboy parceiro</a>.`);
  $("form").onsubmit = (ev) => { ev.preventDefault(); enviar(ev.target, "entrar", guardarSessao); };
}

function telaCadastro(tipo) {
  const loja = tipo === "loja";
  formulario(loja ? "Cadastre sua loja" : "Seja um motoboy parceiro",
    loja ? "Leva um minuto. Os dados ficam só neste computador." : "Cadastre-se para ver as corridas abertas.",
    campo("nome", loja ? "Nome da loja" : "Seu nome", 'maxlength="80"') +
    campo("telefone", "Telefone", 'maxlength="20" minlength="8"', "tel") +
    (loja ? campo("endereco", "Endereço da loja", 'maxlength="120" minlength="5"')
          : campo("placa", "Placa da moto", 'maxlength="8" placeholder="ABC1D23"')) +
    `<label>Bairro<select name="bairro_id" required>${opcoes()}</select></label>` +
    campo("email", "E-mail", 'autocomplete="username"', "email") +
    campo("senha", "Senha (6 caracteres ou mais)", 'minlength="6" autocomplete="new-password"', "password"),
    "Criar conta", `Já tem conta? <a href="#/entrar">Entrar</a>`);
  $("form").onsubmit = (ev) => { ev.preventDefault(); enviar(ev.target, loja ? "lojas" : "motoboys", guardarSessao); };
}

// ---------- painel da loja ----------
async function telaLoja() {
  app.innerHTML = topo(`<span class="quem" id="quem"></span>
      <span class="saldo">Saldo <strong id="saldo">…</strong></span>
      <button class="botao" data-abrir="recarga">+ Saldo</button>
      <button class="link" data-sair>Sair</button>`) + `
  <main class="painel">
    <section>
      <form class="cartao" id="nova">
        <h2>Nova entrega</h2>
        ${campo("cliente", "Cliente", 'maxlength="80"')}
        <label>Bairro de entrega<select name="bairro_id" required>${opcoes()}</select></label>
        ${campo("endereco", "Rua e número", 'maxlength="120" minlength="5"')}
        ${campo("itens", "O que vai no baú", 'maxlength="160"')}
        <div id="recibo" class="recibo vazio">Escolha o bairro para ver o preço.</div>
        <button class="botao grande">Chamar motoboy</button>
      </form>
    </section>
    <section>
      <div class="cartao mapa-cartao">
        <figure class="moldura" id="mapa"></figure>
        <div id="resumo"></div>
      </div>
      <div class="cartao">
        <h2>Entregas por situação</h2>
        <p class="rotulo">Seus últimos pedidos</p>
        <div id="situacao"></div>
      </div>
      <div class="abas" role="tablist">
        <button role="tab" aria-selected="true" data-aba="entregas">Entregas</button>
        <button role="tab" aria-selected="false" data-aba="extrato">Extrato</button>
      </div>
      <div id="entregas" class="comandas"></div>
      <div id="extrato" class="cartao" hidden></div>
    </section>
  </main>
  <dialog id="recarga">
    <h2>Adicionar saldo</h2>
    <p class="alerta">Pix simulado: nenhum dinheiro de verdade é cobrado.</p>
    <p class="acoes">${[20, 50, 100].map((v) => `<button class="botao contorno" data-recarga="${v * 100}">R$ ${v}</button>`).join("")}</p>
    <form id="outro"><label>Outro valor (R$)<input name="valor" type="number" min="10" max="1000" step="0.01" required></label>
      <button class="botao">Adicionar</button></form>
    <button class="link" data-fechar>Fechar</button>
  </dialog>`;
  const eu = visita;
  let visto = "", saldo = 0, preco = null;

  const recibo = () => {
    const r = $("#recibo");
    if (!preco) { r.className = "recibo vazio"; r.textContent = "Escolha o bairro para ver o preço."; return; }
    const sobra = saldo - preco.valor_centavos;
    r.className = "recibo";
    r.innerHTML = `<dl><dt>Distância</dt><dd>${km(preco.distancia_m)}</dd>
      <dt>Taxa base</dt><dd>${dinheiro(preco.taxa_base_centavos)}</dd>
      <dt class="total">Entrega</dt><dd class="total">${dinheiro(preco.valor_centavos)}</dd>
      <dt>${sobra < 0 ? "Falta" : "Saldo depois"}</dt><dd class="${sobra < 0 ? "negativo" : ""}">${dinheiro(Math.abs(sobra))}</dd></dl>`;
  };

  const atualizar = async () => {
    const p = await api("loja");
    if (eu !== visita || JSON.stringify(p) === visto) return;
    visto = JSON.stringify(p);
    saldo = p.saldo_centavos;
    $("#quem").textContent = p.loja.nome;
    $("#saldo").textContent = dinheiro(saldo);
    recibo();
    const foco = p.entregas.find((e) => !["entregue", "cancelada"].includes(e.status)) || p.entregas[0];
    const origem = { x: p.loja.x_m, y: p.loja.y_m };
    $("#mapa").innerHTML = (foco && foco.status !== "cancelada"
      ? mapa({ bairros, origem, destino: ponto(foco, "destino"), motoboy: ponto(foco, "motoboy"), status: foco.status }) +
        `<figcaption><strong>#${foco.id} · ${NOMES[foco.status]}</strong><span>${esc(foco.origem_nome)} → ${esc(foco.destino_nome)}</span></figcaption>`
      : mapa({ bairros, origem }) + `<figcaption><strong>${esc(p.loja.nome)}</strong><span>${esc(p.loja.bairro)}</span></figcaption>`);
    const quantas = (lista) => p.entregas.filter((e) => lista.includes(e.status)).length;
    $("#resumo").innerHTML = numeros([["Saldo", dinheiro(saldo)], ["Em andamento", quantas(["aberta", "aceita", "coletada"])], ["Entregues", quantas(["entregue"])]]);
    $("#situacao").innerHTML = situacao(p.entregas);
    $("#entregas").innerHTML = p.entregas.map(comanda).join("") ||
      `<p class="vazio">Nenhuma entrega ainda. Preencha o formulário para chamar o primeiro motoboy.</p>`;
    $("#extrato").innerHTML = p.extrato.length ? `<table>${p.extrato.map((m) => `<tr>
      <td>${{ recarga: "Saldo adicionado", entrega: "Entrega #" + m.entrega_id, estorno: "Estorno da entrega #" + m.entrega_id }[m.tipo]}</td>
      <td class="data">${esc(m.criado_em.slice(8, 10) + "/" + m.criado_em.slice(5, 7) + " " + m.criado_em.slice(11, 16))}</td>
      <td class="valor ${m.valor_centavos < 0 ? "negativo" : "positivo"}">${dinheiro(m.valor_centavos)}</td></tr>`).join("")}</table>`
      : `<p class="vazio">Adicione saldo para começar.</p>`;
  };

  $("#nova [name=bairro_id]").onchange = async (ev) => {
    preco = ev.target.value ? await api("loja/orcamento", { bairro_id: Number(ev.target.value) }) : null;
    recibo();
  };
  $("#nova").onsubmit = (ev) => {
    ev.preventDefault();
    enviar(ev.target, "loja/entregas", async () => {
      ev.target.reset(); preco = null; recibo();
      avisar("Pedido enviado. Procurando motoboy.");
      await atualizar();
    });
  };
  const recarregar = async (centavos) => {
    try {
      await api("loja/recargas", { valor_centavos: centavos });
      $("#recarga").close(); avisar("Saldo adicionado."); await atualizar();
    } catch (e) { avisar(e.message, true); }
  };
  $("#outro").onsubmit = (ev) => { ev.preventDefault(); recarregar(Math.round(Number(ev.target.elements.valor.value) * 100)); ev.target.reset(); };
  app.onclick = async (ev) => {
    const alvo = ev.target.closest("button");
    if (!alvo) return;
    if (alvo.dataset.aba) {
      app.querySelectorAll("[data-aba]").forEach((b) => b.setAttribute("aria-selected", b === alvo));
      $("#entregas").hidden = alvo.dataset.aba !== "entregas";
      $("#extrato").hidden = alvo.dataset.aba !== "extrato";
    }
    if (alvo.dataset.abrir) $("#recarga").showModal();
    if ("fechar" in alvo.dataset) $("#recarga").close();
    if (alvo.dataset.recarga) recarregar(Number(alvo.dataset.recarga));
    if (alvo.dataset.acao) {
      try { await api(`loja/entregas/${alvo.dataset.id}/${alvo.dataset.acao}`, {}); await atualizar(); }
      catch (e) { avisar(e.message, true); }
    }
  };
  repetir(atualizar);
}

function comanda(e) {
  const ativa = !["entregue", "cancelada"].includes(e.status);
  return `<article class="comanda ${e.status}">
    <header><strong>#${e.id} ${esc(e.cliente)}</strong><span class="selo">${NOMES[e.status]}</span></header>
    <p>${esc(e.itens)}</p>
    <p class="fraco">${esc(e.endereco)} · ${esc(e.destino_nome)} · ${km(e.distancia_m)} · ${dinheiro(e.valor_centavos)}</p>
    ${e.status === "cancelada" ? "" : passos(e.status)}
    ${e.motoboy_nome ? `<p class="parceiro">${esc(e.motoboy_nome)} · placa ${esc(e.motoboy_placa)}</p>` : ""}
    ${ativa ? `<p class="codigo">Código para o cliente <b>${esc(e.codigo)}</b></p>` : ""}
    ${e.status === "aberta" ? `<p class="dica">Para aceitar, abra outra aba e entre como motoboy.</p>` : ""}
    ${["aberta", "aceita"].includes(e.status) ? `<button class="link" data-acao="cancelar" data-id="${e.id}">Cancelar e receber o valor de volta</button>` : ""}
    ${e.status === "coletada" ? `<button class="link" data-acao="novo-codigo" data-id="${e.id}">Gerar outro código</button>` : ""}
  </article>`;
}

// ---------- painel do motoboy ----------
async function telaMotoboy() {
  app.innerHTML = topo(`<span class="quem" id="quem"></span><button class="link" data-sair>Sair</button>`) + `
  <main class="painel piloto">
    <section>
      <div class="ganhos"><span>Seus ganhos</span><strong id="ganhos">…</strong><small id="corridas"></small></div>
      <div id="corrida"></div>
    </section>
    <section>
      <div class="cartao mapa-cartao"><figure class="moldura" id="mapa"></figure></div>
      <div class="cartao">
        <h2>Ganhos por entrega</h2>
        <p class="rotulo">Valor da corrida e o que ficou com você</p>
        <div id="grafico"></div>
      </div>
      <h2>Entregas feitas</h2>
      <div id="feitas" class="cartao"></div>
    </section>
  </main>`;
  const eu = visita;
  let visto = "";

  const atualizar = async () => {
    const p = await api("motoboy");
    if (eu !== visita || JSON.stringify(p) === visto) return;   // evita apagar o código digitado
    visto = JSON.stringify(p);
    $("#quem").textContent = `${p.eu.nome} · ${p.eu.placa}`;
    $("#ganhos").textContent = dinheiro(p.ganhos_centavos);
    $("#corridas").textContent = p.total_corridas === 1 ? "1 entrega concluída" : `${p.total_corridas} entregas concluídas`;
    const foco = p.atual || p.abertas[0];
    $("#mapa").innerHTML = foco
      ? mapa({ bairros, origem: ponto(foco, "origem"), destino: ponto(foco, "destino"), motoboy: ponto(foco, "motoboy"), status: foco.status }) +
        `<figcaption><strong>${esc(foco.origem_nome)} → ${esc(foco.destino_nome)}</strong><span>${km(foco.distancia_m)}</span></figcaption>`
      : mapa({ bairros }) + `<figcaption><strong>Vila Aurora</strong><span>sem corridas agora</span></figcaption>`;
    $("#corrida").innerHTML = p.atual ? corridaAtual(p.atual) :
      `<h2>Corridas abertas</h2>` + (p.abertas.map((e) => `<article class="corrida">
        <p class="valor-corrida">${dinheiro(e.repasse_centavos)}</p>
        <p><strong>${esc(e.loja_nome)}</strong><br>${esc(e.origem_nome)} → ${esc(e.destino_nome)} · ${km(e.distancia_m)}</p>
        <p class="fraco">${esc(e.itens)}</p>
        <button class="botao grande" data-acao="aceitar" data-id="${e.id}">Aceitar corrida</button></article>`).join("")
        || `<p class="vazio">Nada por enquanto. Esta tela atualiza sozinha.</p>`);
    $("#grafico").innerHTML = grafico(p.feitas);
    $("#feitas").innerHTML = p.feitas.length
      ? `<table>${p.feitas.map((e) => `<tr><td>#${e.id} ${esc(e.destino_nome)}</td><td class="data">${km(e.distancia_m)}</td>
          <td class="valor positivo">${dinheiro(e.repasse_centavos)}</td></tr>`).join("")}</table>`
      : `<p class="vazio">Sua primeira entrega aparece aqui.</p>`;
  };

  const agir = async (id, acao, corpo = {}) => {
    try {
      await api(`motoboy/entregas/${id}/${acao}`, corpo);
      if (acao === "concluir") avisar("Entrega concluída. Valor somado aos seus ganhos.");
      await atualizar();
    } catch (e) { avisar(e.message, true); }
  };
  app.onclick = (ev) => { const a = ev.target.closest("button[data-acao]"); if (a) agir(a.dataset.id, a.dataset.acao); };
  app.onsubmit = (ev) => { ev.preventDefault(); agir(ev.target.dataset.id, "concluir", { codigo: ev.target.elements.codigo.value }); };
  repetir(atualizar);
}

function corridaAtual(e) {
  const naLoja = e.status === "aceita";
  return `<article class="corrida atual">
    <p class="valor-corrida">${dinheiro(e.repasse_centavos)}</p>
    ${passos(e.status)}
    <h2>${naLoja ? "Busque na loja" : "Leve ao cliente"}</h2>
    <p><strong>${esc(naLoja ? e.loja_nome : e.cliente)}</strong><br>
      ${esc(naLoja ? e.loja_endereco : e.endereco)} · ${esc(naLoja ? e.origem_nome : e.destino_nome)}</p>
    <p class="fraco">${esc(e.itens)}${naLoja ? " · " + esc(e.loja_telefone) : ""}</p>
    ${naLoja
      ? `<button class="botao grande" data-acao="coletar" data-id="${e.id}">Peguei o pedido</button>
         <button class="link" data-acao="devolver" data-id="${e.id}">Desistir desta corrida</button>`
      : `<form data-id="${e.id}"><label>Código que o cliente informar
           <input name="codigo" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" autocomplete="off" required></label>
           <button class="botao grande">Confirmar entrega</button></form>`}
  </article>`;
}

// ---------- navegação ----------
function repetir(atualizar) {
  const tentar = () => atualizar().catch((e) => avisar(e.message, true));
  tentar();
  relogio = setInterval(tentar, 2500);
}

async function navegar() {
  clearInterval(relogio);
  visita++;
  app.onclick = app.onsubmit = null;
  if (!bairros.length) bairros = await api("bairros");
  const rota = location.hash.slice(2);
  const { token, tipo } = sessao();
  if ((rota === "loja" || rota === "motoboy") && (!token || tipo !== rota)) { location.hash = "#/entrar"; return; }
  document.body.className = "tela-" + (rota || "inicial");
  ({ "": telaInicial, entrar: telaEntrar, "cadastro-loja": () => telaCadastro("loja"),
     "cadastro-motoboy": () => telaCadastro("motoboy"), loja: telaLoja, motoboy: telaMotoboy }[rota] || telaInicial)();
  window.scrollTo(0, 0);
}

document.addEventListener("click", async (ev) => {
  const demo = ev.target.closest("[data-demo]");
  if (demo) api("demo", { tipo: demo.dataset.demo }).then(guardarSessao).catch((e) => avisar(e.message, true));
  if (ev.target.closest("[data-sair]")) {
    await api("sair", {}).catch(() => {});
    sessionStorage.clear();
    location.hash = "#/";
  }
});
window.addEventListener("hashchange", navegar);
navegar();
