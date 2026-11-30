// Vagas Jau e Regiao - logica do site (JS puro, sem dependencias)

// Jaú fica sempre em primeiro (é a cidade padrão); as demais estão em ordem alfabética.
var CIDADES = [
  "Jaú",
  "Agudos", "Araraquara", "Areiópolis", "Avaí", "Bariri", "Barra Bonita", "Bauru",
  "Boa Esperança do Sul", "Borborema", "Brotas", "Dois Córregos", "Duartina", "Iacanga",
  "Ibitinga", "Igaraçu do Tietê", "Itaju", "Itapuí", "Lençóis Paulista", "Macatuba",
  "Mineiros do Tietê", "Pederneiras", "Piratininga", "Presidente Alves", "Ribeirão Bonito",
  "São Carlos", "Tabatinga", "Torrinha"
];

var CIDADE_PADRAO = "Jaú";

function porExtenso(dataStr) {
  if (!dataStr) { return "Data não informada"; }
  var partes = dataStr.split("-");
  if (partes.length !== 3) { return dataStr; }
  return partes[2] + "/" + partes[1] + "/" + partes[0];
}

function limitar(texto, n) {
  texto = texto || "";
  if (texto.length <= n) { return texto; }
  return texto.substring(0, n) + "...";
}

function escapeHtml(s) {
  s = (s === null || s === undefined) ? "" : String(s);
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function popularCidades() {
  var sel = document.getElementById("filtroCidade");
  var optTodas = document.createElement("option");
  optTodas.value = "";
  optTodas.text = "Todas as cidades";
  sel.appendChild(optTodas);

  for (var i = 0; i < CIDADES.length; i++) {
    var opt = document.createElement("option");
    opt.value = CIDADES[i];
    opt.text = CIDADES[i];
    if (CIDADES[i] === CIDADE_PADRAO) { opt.selected = true; }
    sel.appendChild(opt);
  }
}

function filtrarVagas() {
  var cidade = document.getElementById("filtroCidade").value;
  var termo = document.getElementById("campoBusca").value.toLowerCase().replace(/^\s+|\s+$/g, "");

  var resultado = [];
  for (var i = 0; i < JOBS_DATA.length; i++) {
    var v = JOBS_DATA[i];
    if (cidade && v.cidade !== cidade) { continue; }
    if (termo) {
      var alvo = (v.titulo + " " + (v.empresa || "") + " " + (v.descricao || "")).toLowerCase();
      if (alvo.indexOf(termo) === -1) { continue; }
    }
    resultado.push(v);
  }
  resultado.sort(function (a, b) {
    return a.titulo.localeCompare(b.titulo, "pt-BR", { sensitivity: "base" });
  });
  return resultado;
}

function renderLista() {
  var lista = filtrarVagas();
  var container = document.getElementById("listaVagas");
  var contagem = document.getElementById("contagem");

  contagem.textContent = lista.length + (lista.length === 1 ? " vaga encontrada" : " vagas encontradas");

  if (lista.length === 0) {
    container.innerHTML = '<div class="vazio">Nenhuma vaga encontrada com esses filtros. Tente escolher "Todas as cidades" ou outra palavra-chave.</div>';
    return;
  }

  var html = "";
  for (var i = 0; i < lista.length; i++) {
    var v = lista[i];
    var snippet = limitar(v.descricao, 100);
    html += '<div class="vaga-card">';
    html += '<span class="cidade-tag">' + escapeHtml(v.cidade) + '</span>';
    html += '<h2>' + escapeHtml(v.titulo) + '</h2>';
    html += '<p class="empresa">' + escapeHtml(v.empresa || "Não informado") + '</p>';
    html += '<p class="meta">Publicado em ' + porExtenso(v.data_publicacao) + '</p>';
    html += '<p class="snippet">' + escapeHtml(snippet) + '</p>';
    var pasta = (v.data_publicacao || "").replace(/-/g, "");
    html += '<a class="btn" href="/vagas/' + pasta + '/' + v.id + '.html">Ver detalhes</a>';
    html += '</div>';
  }
  container.innerHTML = html;
}

function init() {
  popularCidades();
  renderLista();

  document.getElementById("filtroCidade").addEventListener("change", renderLista);
  document.getElementById("campoBusca").addEventListener("input", renderLista);
  document.getElementById("campoBusca").addEventListener("keyup", renderLista);
  document.getElementById("campoBusca").addEventListener("change", renderLista);

  document.getElementById("totalVagas").textContent = JOBS_DATA.length;
  document.getElementById("dataAtualizacao").textContent = DATA_ATUALIZACAO;
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
