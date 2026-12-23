/* Plantão de API · app.js
 * Desenha as telas, guarda o progresso e controla dicas, resposta, solução e retorno dos chamados. */

const NIVEIS = ['Trainee', 'Transição', 'Júnior', 'Pleno'];
const TITULOS = { 'Transição': 'De Trainee para Júnior' }; // nome maior na tela de início
const DIAS_PARA_VOLTAR = 2;
const MINIMO_LETRAS = 15; // tamanho mínimo de cada resposta
const PERGUNTAS = [
  ['aconteceu', 'O que aconteceu?'],
  ['pista', 'Qual pista mostrou isso?'],
  ['resolver', 'Como resolver?']
];
// Perguntas extras: só aparecem se a solução do chamado tiver esses campos
const EXTRAS = [
  ['descartei', 'O que você descartou e por quê?'],
  ['cliente', 'O que você responderia ao cliente?']
];
const perguntasDe = c => [...PERGUNTAS, ...EXTRAS.filter(([campo]) => c.solucao[campo])];
// Ajuda embaixo de cada pergunta: frase pronta no Trainee, pergunta para pensar na Transição
const MODELOS = { Trainee: {
  aconteceu: 'O que parou + a causa. "___ parou de funcionar porque ___."',
  pista: 'Onde você viu + o que viu. "Vi em ___ que ___."',
  resolver: 'Quem faz + o que faz + como confirmar. "Pedir a ___ que ___ e depois testar ___."'
}, 'Transição': {
  aconteceu: 'Diga a causa que você confirmou, não a que o cliente supôs.',
  pista: 'Quais provas mostram isso? Cite horário, código e texto do erro.',
  resolver: 'Quem corrige? Como confirmar? Existe uma saída enquanto isso?',
  descartei: 'Que outras causas pareciam possíveis? O que provou que não eram?',
  cliente: 'Escreva a mensagem inteira, sem palavras técnicas: o que houve e o próximo passo.'
} };
const RESULTADOS = { acertei: 'Acertei', parte: 'Acertei em parte', errei: 'Errei' };

const $ = (seletor, base = document) => base.querySelector(seletor);
const $$ = (seletor, base = document) => [...base.querySelectorAll(seletor)];

/* ---------- Textos ---------- */

// Impede que um texto digitado vire código da página
const limpar = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Aceita **negrito**, `código`, linha nova e parágrafo
const formatar = t => limpar(t).split(/\n\s*\n/).map(p => '<p>' + p.trim()
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
  .replace(/\n/g, '<br>') + '</p>').join('');

/* ---------- Progresso salvo no navegador ---------- */

const CHAVE_SALVA = 'plantao-de-api';
let progresso = {};
try { progresso = JSON.parse(localStorage.getItem(CHAVE_SALVA)) || {}; } catch { progresso = {}; }

function salvar() {
  try { localStorage.setItem(CHAVE_SALVA, JSON.stringify(progresso)); }
  catch { avisar('O navegador não deixou salvar o progresso.'); }
}

const novoProgresso = () => ({ respostas: {}, dicas: 0, revelado: false, resultado: null, voltaEm: null });
const doChamado = id => progresso[id] || (progresso[id] = novoProgresso());

// Data no formato 2026-12-25, contando os dias a partir de hoje
function dataDaqui(dias) {
  const d = new Date();
  d.setDate(d.getDate() + dias);
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-');
}
const dataBR = iso => iso.split('-').reverse().join('/');

function situacao(id) {
  const p = progresso[id];
  if (!p) return { tipo: 'novo', texto: 'Novo' };
  if (p.resultado === 'acertei') return { tipo: 'certo', texto: 'Resolvido' };
  if (p.voltaEm && p.voltaEm <= dataDaqui(0)) return { tipo: 'voltou', texto: 'Voltou: refazer' };
  if (p.voltaEm) return { tipo: 'espera', texto: 'Volta em ' + dataBR(p.voltaEm) };
  if (p.revelado) return { tipo: 'aberto', texto: 'Falta marcar o resultado' };
  if (p.voltou) return { tipo: 'voltou', texto: 'Refazendo' };
  return { tipo: 'aberto', texto: 'Em andamento' };
}

/* ---------- Tela de início ---------- */

function telaInicio() {
  document.title = 'Plantão de API';
  const cartao = c => {
    const s = situacao(c.id);
    return `<li><a class="cartao" href="#/chamado/${encodeURIComponent(c.id)}">
      <span class="cartao-texto"><strong>${limpar(c.titulo)}</strong><span>${limpar(c.cliente)}</span></span>
      <span class="selo ${s.tipo}">${s.texto}</span></a></li>`;
  };
  const nivel = n => {
    const lista = CHAMADOS.filter(c => c.nivel === n);
    // Os que voltaram para refazer aparecem primeiro
    lista.sort((a, b) => (situacao(b.id).tipo === 'voltou') - (situacao(a.id).tipo === 'voltou'));
    return `<section class="nivel"><h2>${TITULOS[n] || n}</h2>${AULAS.filter(a => a.nivel === n).map(cartaoAula).join('')}${lista.length
      ? `<ul>${lista.map(cartao).join('')}</ul>`
      : '<p class="fraco">Em breve.</p>'}</section>`;
  };
  const cartaoAula = aula => {
    const p = progresso[aula.id];
    const estado = !p ? 'Começar' : p.fim ? 'Concluída: rever' : `Passo ${p.passo + 1} de ${aula.passos.length}`;
    return `<a class="cartao aula" href="#/aula/${aula.id}">
      <span class="cartao-texto"><strong>${limpar(aula.nome)} · ${limpar(aula.titulo)}</strong><span>${limpar(aula.resumo)}</span></span>
      <span class="selo">${estado}</span></a>`;
  };
  $('#tela').className = 'inicio';
  $('#tela').innerHTML = `
    <h1 tabindex="-1">Aprenda API resolvendo chamados</h1>
    <p class="intro">Você é o suporte da Rota Clara, uma empresa fictícia de entregas. Leia a mensagem do cliente, investigue e escreva o que descobriu. Tudo aqui é simulado.</p>
    ${AULAS.filter(a => !a.nivel).map(cartaoAula).join('')}
    ${NIVEIS.map(nivel).join('')}
    <p class="rodape">O progresso fica salvo só neste navegador. <button class="link" id="zerar">Zerar progresso</button></p>`;
  $('#zerar').onclick = () => {
    if (!confirm('Apagar todo o progresso e as respostas deste navegador?')) return;
    progresso = {};
    salvar();
    mostrarTela();
  };
}

/* ---------- Tela do chamado ---------- */

// Área das três ferramentas, usada nos chamados e nas aulas
const CONSOLE = `<div class="console">
  <div class="abas" role="tablist" aria-label="Ferramentas">
    <button role="tab" id="aba-req" aria-controls="painel-req">Requisição</button>
    <button role="tab" id="aba-logs" aria-controls="painel-logs">Logs</button>
    <button role="tab" id="aba-docs" aria-controls="painel-docs">Documentação</button>
  </div>
  <div role="tabpanel" id="painel-req" aria-labelledby="aba-req"></div>
  <div role="tabpanel" id="painel-logs" aria-labelledby="aba-logs" tabindex="0"></div>
  <div role="tabpanel" id="painel-docs" aria-labelledby="aba-docs" tabindex="0"></div>
</div>`;

// As ferramentas avisam aqui o que a pessoa fez. Só as aulas usam esse aviso
let aoAgir = () => {};

// Lista de dados com botão de copiar
const listaDados = dados => `<dl class="dados">${dados.map(([nome, valor]) => `
  <div><dt>${limpar(nome)}</dt><dd><code>${limpar(valor)}</code>
  <button class="mini" data-copiar="${limpar(valor)}" aria-label="Copiar: ${limpar(nome)}">Copiar</button></dd></div>`).join('')}</dl>`;

function telaChamado(c) {
  aoAgir = () => {};
  let p = doChamado(c.id);
  // Chegou o dia de refazer: começa do zero, sem as respostas antigas
  if (p.resultado !== 'acertei' && p.voltaEm && p.voltaEm <= dataDaqui(0)) {
    p = progresso[c.id] = { ...novoProgresso(), voltou: true };
  }
  salvar();

  document.title = c.titulo + ' · Plantão de API';
  $('#tela').className = 'mesa';
  $('#tela').innerHTML = `
    <nav class="abas-celular" aria-label="Partes do chamado">
      <button data-parte="chamado">Chamado</button><button data-parte="investigar">Investigar</button><button data-parte="responder">Responder</button>
    </nav>
    <section class="parte chamado" id="parte-chamado">
      <article class="card">
        <a class="voltar" href="#/">← Todos os chamados</a>
        <h1 tabindex="-1">${limpar(c.titulo)}</h1>
        <p class="fraco">${limpar(c.cliente)} · ${limpar(c.nivel)} · ${dataBR(c.agora.slice(0, 10))}, ${c.agora.slice(11, 16)}</p>
        <h2>Antes de começar</h2>
        ${formatar(c.explicacao)}
        ${c.termos ? `<details><summary>Palavras deste chamado</summary><dl class="termos">${c.termos.map(([t, d]) =>
          `<dt>${limpar(t)}</dt><dd>${limpar(d)}</dd>`).join('')}</dl></details>` : ''}
      </article>
      <article class="card">
        <h2>Mensagem do cliente</h2>
        <blockquote>${formatar(c.mensagem)}</blockquote>
        ${c.dados ? listaDados(c.dados) : ''}
      </article>
      <article class="card" id="dicas"></article>
    </section>
    <section class="parte investigar" id="parte-investigar" aria-label="Investigação">
      ${CONSOLE}
    </section>
    <section class="parte responder" id="parte-responder"></section>`;

  $$('.abas-celular button').forEach(b => { b.onclick = () => { mostrarParte(b.dataset.parte); scrollTo(0, 0); }; });
  mostrarParte(p.revelado ? 'responder' : 'chamado');
  montarAbas();
  montarFerramentas(c);
  desenharDicas(c);
  desenharResposta(c);
}

// No celular aparece uma parte por vez. No computador, o CSS mostra todas
function mostrarParte(nome) {
  $('#tela').dataset.parte = nome;
  $$('.abas-celular button').forEach(b => {
    if (b.dataset.parte === nome) b.setAttribute('aria-current', 'true');
    else b.removeAttribute('aria-current');
  });
}

function montarAbas() {
  const abas = $$('[role=tab]');
  const abrir = aba => abas.forEach(a => {
    a.setAttribute('aria-selected', a === aba);
    a.tabIndex = a === aba ? 0 : -1;
    $('#' + a.getAttribute('aria-controls')).hidden = a !== aba;
    if (a === aba) aoAgir({ aba: a.id.replace('aba-', '') });
  });
  abas.forEach((aba, i) => {
    aba.onclick = () => abrir(aba);
    aba.onkeydown = e => { // setas do teclado trocam de aba
      const passo = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!passo) return;
      const proxima = abas[(i + passo + abas.length) % abas.length];
      abrir(proxima);
      proxima.focus();
    };
  });
  abrir(abas[0]);
}

/* ---------- Ferramentas: requisição, logs e documentação ---------- */

function montarFerramentas(c) {
  const logs = [...c.logs];
  let enviadas = 0;

  // Logs: separa as partes por dois espaços e pinta o código de status
  const desenharLogs = () => {
    $('#painel-logs').innerHTML = `<p class="nota">Cada linha é um acontecimento, do mais antigo para o mais novo. Seus testes entram no fim.</p>
      <ol class="logs"><li class="comando" aria-hidden="true">C:\\suporte&gt; type sistema.log</li>${logs.map(l => `<li>${limpar(l).split('  ').map(parte =>
        /^[1-5]\d\d$/.test(parte) ? `<b class="s${parte[0]}">${parte}</b>`
          : `<span>${parte.replace('ERRO', '<b class="s5">ERRO</b>')}</span>`).join('  ')}</li>`).join('')}</ol>`;
  };
  desenharLogs();

  $('#painel-docs').innerHTML = c.documentacao.map(d => `<section><h3>${limpar(d.titulo)}</h3>
    ${d.texto ? formatar(d.texto) : ''}
    ${d.exemplo ? `<pre>${limpar(d.exemplo)}</pre>` : ''}
    ${d.tabela ? `<table>${d.tabela.map(([a, b]) => `<tr><th scope="row">${limpar(a)}</th><td>${formatar(b)}</td></tr>`).join('')}</table>` : ''}
  </section>`).join('');

  $('#painel-req').innerHTML = `
    <form id="req" autocomplete="off">
      <div class="linha-url">
        <label><span>Método</span><select name="metodo"><option value="GET">GET (consultar)</option><option value="POST">POST (criar)</option><option value="PUT">PUT (alterar)</option><option value="DELETE">DELETE (apagar)</option></select></label>
        <label class="cresce"><span>Endereço (URL)</span><input name="endereco" inputmode="url" spellcheck="false" autocapitalize="off" placeholder="https://"></label>
      </div>
      <fieldset><legend>Cabeçalhos (headers)</legend><div id="cabecalhos"></div>
        <button type="button" class="mini" id="mais">Adicionar cabeçalho</button></fieldset>
      <button class="principal">Enviar</button>
    </form>
    <div id="saida" aria-live="polite"><p class="nota">A resposta da API aparece aqui.</p></div>`;

  const novaLinha = () => {
    const div = document.createElement('div');
    div.className = 'cabecalho';
    div.innerHTML = `<input aria-label="Nome do cabeçalho" placeholder="Nome" spellcheck="false" autocapitalize="off">
      <input aria-label="Valor do cabeçalho" placeholder="Valor" spellcheck="false" autocapitalize="off">
      <button type="button" class="mini" aria-label="Remover cabeçalho">Remover</button>`;
    $('button', div).onclick = () => { div.remove(); $('#mais').focus(); };
    $('#cabecalhos').append(div);
    return div;
  };
  novaLinha();
  $('#mais').onclick = () => $('input', novaLinha()).focus();

  const lerPedido = () => ({
    metodo: $('#req').elements.metodo.value,
    endereco: $('#req').elements.endereco.value,
    cabecalhos: $$('.cabecalho').map(l => $$('input', l).map(i => i.value))
  });
  $('#req').oninput = () => aoAgir({ pedido: lerPedido() });
  $('#req').onchange = () => aoAgir({ pedido: lerPedido(), saiuDoCampo: true });

  $('#req').onsubmit = e => {
    e.preventDefault();
    const pedido = lerPedido();
    const r = enviarRequisicao(c, pedido, enviadas + 1);
    if (r.aviso) {
      $('#saida').innerHTML = `<p class="falha">${limpar(r.aviso)}</p>`;
      aoAgir({ pedido, status: 0 });
      return;
    }
    enviadas++;
    logs.push(...r.logs);
    desenharLogs();
    const [nome, traducao] = NOMES_STATUS[r.status] || ['', ''];
    $('#saida').innerHTML = `
      <p class="status s${String(r.status)[0]}"><strong>${r.status}</strong> ${nome} <span>(${traducao})</span></p>
      <h3>Corpo da resposta (body)</h3>
      <pre>${limpar(JSON.stringify(r.corpo, null, 2))}</pre>
      <h3>Cabeçalhos da resposta (headers)</h3>
      <pre>${r.cabecalhos.map(([a, b]) => limpar(`${a}: ${b}`)).join('\n')}</pre>`;
    aoAgir({ pedido, status: r.status });
  };
}

/* ---------- Dicas ---------- */

function desenharDicas(c) {
  const p = doChamado(c.id), total = c.dicas.length;
  $('#dicas').innerHTML = `<h2>Dicas</h2>
    ${p.dicas ? `<ol>${c.dicas.slice(0, p.dicas).map(d => `<li>${formatar(d)}</li>`).join('')}</ol>`
      : '<p class="fraco">Tente investigar primeiro. Se travar, peça uma dica.</p>'}
    ${p.dicas < total ? `<button id="pedir">Pedir dica (${p.dicas} de ${total})</button>` : '<p class="fraco">Você já viu todas as dicas.</p>'}`;
  const botao = $('#pedir');
  if (botao) botao.onclick = () => {
    p.dicas++;
    salvar();
    desenharDicas(c);
    const ultima = $('#dicas li:last-child');
    ultima.tabIndex = -1;
    ultima.focus();
  };
}

/* ---------- Resposta, solução modelo e resultado ---------- */

function desenharResposta(c) {
  const p = doChamado(c.id);
  $('#tela').classList.toggle('revelado', p.revelado);
  if (p.revelado) return desenharComparacao(c, p);

  $('#parte-responder').innerHTML = `<form class="card" id="resposta" novalidate>
    <h2>Seu diagnóstico</h2>
    <p class="fraco">Escreva com suas palavras. A solução modelo aparece depois.</p>
    ${perguntasDe(c).map(([campo, rotulo]) => `<label for="r-${campo}">${rotulo}</label>
      ${MODELOS[c.nivel] ? `<p class="modelo-frase" id="m-${campo}">${MODELOS[c.nivel][campo] || ''}</p>` : ''}
      <textarea id="r-${campo}" name="${campo}" rows="3" aria-describedby="m-${campo} e-${campo}">${limpar(p.respostas[campo] || '')}</textarea>
      <p class="erro" id="e-${campo}"></p>`).join('')}
    <button class="principal">Comparar com a solução</button>
  </form>`;

  const form = $('#resposta');
  form.oninput = e => { // salva enquanto você digita
    p.respostas[e.target.name] = e.target.value;
    $('#e-' + e.target.name).textContent = '';
    e.target.removeAttribute('aria-invalid');
    salvar();
  };
  form.onsubmit = e => {
    e.preventDefault();
    const curtos = perguntasDe(c).filter(([campo]) => (p.respostas[campo] || '').trim().length < MINIMO_LETRAS);
    curtos.forEach(([campo]) => {
      $('#e-' + campo).textContent = 'Escreva pelo menos uma frase curta.';
      $('#r-' + campo).setAttribute('aria-invalid', 'true');
    });
    if (curtos.length) return $('#r-' + curtos[0][0]).focus();
    p.revelado = true;
    salvar();
    desenharResposta(c);
    mostrarParte('responder');
    const titulo = $('#parte-responder h2');
    titulo.focus({ preventScroll: true });
    scrollTo(0, 0);
  };
}

function desenharComparacao(c, p) {
  $('#parte-responder').innerHTML = `<div class="card">
    <h2 tabindex="-1">Compare as respostas</h2>
    <div class="comparar">${perguntasDe(c).map(([campo, rotulo]) => `<section><h3>${rotulo}</h3>
      <div class="par"><div><h4>Sua resposta</h4><p class="sua">${limpar(p.respostas[campo] || '')}</p></div>
      <div class="modelo"><h4>Solução modelo</h4>${formatar(c.solucao[campo])}</div></div></section>`).join('')}</div>
    <h3>Como você foi?</h3>
    <div class="resultado">${Object.entries(RESULTADOS).map(([valor, nome]) =>
      `<button data-resultado="${valor}" aria-pressed="${p.resultado === valor}">${nome}</button>`).join('')}</div>
    <p id="retorno" role="status">${textoRetorno(p)}</p>
    ${p.resultado === 'acertei' ? '<button class="link" id="refazer">Refazer este chamado</button>' : ''}
    ${c.depois ? `<div class="depois"><h3>Agora teste</h3>${formatar(c.depois.texto)}${c.depois.dados ? listaDados(c.depois.dados) : ''}</div>` : ''}
  </div>`;

  $$('[data-resultado]').forEach(b => {
    b.onclick = () => {
      p.resultado = b.dataset.resultado;
      p.voltaEm = p.resultado === 'acertei' ? null : dataDaqui(DIAS_PARA_VOLTAR);
      salvar();
      desenharPlacar();
      desenharComparacao(c, p);
      $(`[data-resultado=${p.resultado}]`).focus();
    };
  });
  if ($('#refazer')) $('#refazer').onclick = () => {
    progresso[c.id] = novoProgresso();
    salvar();
    mostrarTela();
  };
}

function textoRetorno(p) {
  if (!p.resultado) return 'Seja sincero: só você vê o resultado.';
  if (p.resultado === 'acertei') return 'Chamado resolvido.';
  return `Este chamado volta em ${dataBR(p.voltaEm)}, com os campos vazios.`;
}

/* ---------- Aulas guiadas ---------- */

function telaAula(aula) {
  // Quem já terminou recomeça do primeiro passo
  if (!progresso[aula.id] || progresso[aula.id].fim) progresso[aula.id] = { passo: 0, escritas: {}, pedido: null };
  const p = progresso[aula.id];
  p.passo = Math.min(p.passo, aula.passos.length - 1);
  salvar();

  document.title = aula.nome + ' · Plantão de API';
  $('#tela').className = 'mesa tela-aula';
  $('#tela').innerHTML = `<section class="chamado"><article class="card" id="passo"></article></section>
    <section class="investigar" aria-label="Ferramentas">${CONSOLE}</section>`;

  const feito = { aba: '', status: null, pedido: { endereco: '', cabecalhos: [] } }; // o que a pessoa já fez
  let concluido = false;

  // Confere se o que o passo espera já aconteceu
  const cumpriu = espera => {
    if (!espera) return true;
    if (espera.endereco) return feito.pedido.endereco.trim() === espera.endereco;
    if (espera.cabecalho) return feito.pedido.cabecalhos.some(([nome, valor]) =>
      nome.trim().toLowerCase() === espera.cabecalho[0].toLowerCase() && valor.trim().replace(/\s+/g, ' ') === espera.cabecalho[1]);
    if (espera.status) return feito.status === espera.status;
    if (espera.aba) return feito.aba === espera.aba;
    return false; // perguntas e textos são conferidos no botão
  };

  const concluir = () => {
    const passo = aula.passos[p.passo];
    concluido = true;
    $('#retorno-passo').innerHTML = passo.depois ? `<div class="feito"><strong>Feito.</strong>${formatar(passo.depois)}</div>` : '';
    $('#continuar').hidden = false;
    if ($('#pular')) $('#pular').hidden = true;
    $$('.destaque').forEach(e => e.classList.remove('destaque'));
    // No celular, a explicação pode ter ficado acima da tela
    if ($('#passo').getBoundingClientRect().bottom < 80) avisar('Feito. Suba a página para continuar.');
  };
  const ajudar = () => {
    const passo = aula.passos[p.passo];
    if (passo.ajuda) $('#retorno-passo').innerHTML = `<div class="ajuda">${formatar(passo.ajuda)}</div>`;
  };

  aoAgir = acao => {
    Object.assign(feito, acao);
    if (acao.pedido) { p.pedido = acao.pedido; salvar(); }
    if (concluido || !$('#retorno-passo')) return;
    const espera = aula.passos[p.passo].espera || {};
    if (cumpriu(espera)) concluir();
    else if ((espera.status && 'status' in acao) || ((espera.endereco || espera.cabecalho) && acao.saiuDoCampo && campoPreenchido(espera))) ajudar();
  };
  // Só corrige depois que o campo do passo foi preenchido
  const campoPreenchido = espera => (espera.endereco ? !!feito.pedido.endereco.trim()
    : feito.pedido.cabecalhos.some(linha => linha.every(v => v.trim())));

  const irPara = numero => {
    p.passo = numero;
    salvar();
    desenharPasso();
    scrollTo(0, 0);
    $('#passo h1').focus({ preventScroll: true });
  };

  function desenharPasso() {
    const passo = aula.passos[p.passo], espera = passo.espera, ultimo = p.passo === aula.passos.length - 1;
    const pergunta = espera && espera.resposta, escrever = espera && espera.modelo;
    concluido = false;
    feito.status = null; // cada passo de envio pede um envio novo
    $('#passo').innerHTML = `
      <a class="voltar" href="#/">← Sair da aula</a>
      <p class="fraco">${limpar(aula.nome)} · passo ${p.passo + 1} de ${aula.passos.length}</p>
      <progress max="${aula.passos.length}" value="${p.passo + 1}" aria-label="Andamento da aula"></progress>
      <h1 tabindex="-1">${limpar(passo.titulo)}</h1>
      <div>${formatar(passo.texto)}</div>
      ${passo.faca ? `<div class="faca"><strong>Sua vez</strong>${formatar(passo.faca)}</div>` : ''}
      ${passo.dados ? listaDados(passo.dados) : ''}
      ${pergunta ? '<form id="form-passo"><input id="campo-passo" aria-label="Sua resposta" autocomplete="off"><button class="principal">Conferir</button></form>' : ''}
      ${escrever ? `<form id="form-passo" class="escrever"><textarea id="campo-passo" rows="4" aria-label="Sua frase">${limpar(p.escritas[p.passo] || '')}</textarea><button class="principal">Comparar com o modelo</button></form>` : ''}
      <div id="retorno-passo" role="status"></div>
      <div class="navegar">
        ${ultimo ? '<button class="principal" id="fim">Ir para os chamados</button>' : '<button class="principal" id="continuar" hidden>Continuar</button>'}
        ${p.passo ? '<button id="anterior">Voltar</button>' : ''}
        ${espera ? '<button class="link" id="pular">Pular este passo</button>' : ''}
      </div>`;

    $$('.destaque').forEach(e => e.classList.remove('destaque'));
    if (passo.destaque) $(passo.destaque).classList.add('destaque');
    if ($('#anterior')) $('#anterior').onclick = () => irPara(p.passo - 1);
    if ($('#pular')) $('#pular').onclick = () => irPara(p.passo + 1);
    if (ultimo) {
      $('#fim').onclick = () => { p.fim = true; salvar(); location.hash = '#/'; };
      return;
    }
    $('#continuar').onclick = () => irPara(p.passo + 1);

    if (pergunta) $('#form-passo').onsubmit = e => {
      e.preventDefault();
      if (espera.resposta.test($('#campo-passo').value)) concluir(); else ajudar();
    };
    if (escrever) {
      $('#campo-passo').oninput = e => { p.escritas[p.passo] = e.target.value; salvar(); };
      $('#form-passo').onsubmit = e => {
        e.preventDefault();
        if ($('#campo-passo').value.trim().length < MINIMO_LETRAS) {
          $('#retorno-passo').innerHTML = '<div class="ajuda"><p>Escreva pelo menos uma frase curta. Pode errar: é treino.</p></div>';
          return $('#campo-passo').focus();
        }
        concluir();
        $('#retorno-passo').insertAdjacentHTML('afterbegin', `<div class="exemplo"><strong>Um jeito de escrever</strong>${formatar(espera.modelo)}</div>`);
      };
    }
    if (cumpriu(espera)) concluir();
  }

  montarAbas();
  montarFerramentas(aula);
  // Ao voltar para a aula, devolve o que já estava preenchido
  if (p.pedido) {
    feito.pedido = p.pedido;
    $('#req').elements.metodo.value = p.pedido.metodo;
    $('#req').elements.endereco.value = p.pedido.endereco;
    const campos = $$('.cabecalho input');
    (p.pedido.cabecalhos.find(l => l[0].trim()) || []).forEach((valor, i) => { campos[i].value = valor; });
  }
  desenharPasso();
}

/* ---------- Geral ---------- */

function desenharPlacar() {
  const certos = CHAMADOS.filter(c => situacao(c.id).tipo === 'certo').length;
  $('#placar').textContent = `${certos} de ${CHAMADOS.length} resolvidos`;
}

let relogioAviso;
function avisar(texto) {
  $('#aviso').textContent = texto;
  clearTimeout(relogioAviso);
  relogioAviso = setTimeout(() => { $('#aviso').textContent = ''; }, 2500);
}

// Um só ouvinte para todos os botões de copiar
document.addEventListener('click', async e => {
  const botao = e.target.closest('[data-copiar]');
  if (!botao) return;
  try { await navigator.clipboard.writeText(botao.dataset.copiar); avisar('Copiado.'); }
  catch { avisar('Não deu para copiar. Selecione o texto e copie.'); }
});

// Confere se cada chamado tem tudo o que a página precisa
function errosNosChamados() {
  const obrigatorios = ['id', 'nivel', 'titulo', 'cliente', 'agora', 'explicacao', 'mensagem', 'api', 'logs', 'documentacao', 'dicas', 'solucao'];
  const erros = [], ids = new Set();
  CHAMADOS.forEach((c, i) => {
    const nome = `Chamado ${i + 1} (${c.id || 'sem id'})`;
    obrigatorios.filter(campo => !c[campo]).forEach(campo => erros.push(`${nome}: falta "${campo}".`));
    if (c.nivel && !NIVEIS.includes(c.nivel)) erros.push(`${nome}: o nível precisa ser ${NIVEIS.join(', ')}.`);
    if (c.agora && !/^\d{4}-\d\d-\d\d \d\d:\d\d/.test(c.agora)) erros.push(`${nome}: "agora" precisa ser como 2026-12-10 09:20:00.`);
    if (c.api && (!c.api.base || !Array.isArray(c.api.respostas))) erros.push(`${nome}: "api" precisa de "base" e "respostas".`);
    if (c.solucao) PERGUNTAS.filter(([campo]) => !c.solucao[campo]).forEach(([campo]) => erros.push(`${nome}: falta "${campo}" na solução.`));
    if (ids.has(c.id)) erros.push(`${nome}: outro chamado já usa este id.`);
    ids.add(c.id);
  });
  return erros;
}

// O endereço da página diz qual tela abrir: #/, #/aula/aula-0 ou #/chamado/nome-do-chamado
function mostrarTela() {
  const id = decodeURIComponent(location.hash.replace('#/chamado/', ''));
  const chamado = CHAMADOS.find(c => c.id === id);
  const aula = AULAS.find(a => location.hash === '#/aula/' + a.id);
  if (aula) telaAula(aula);
  else if (chamado) telaChamado(chamado);
  else telaInicio();
  desenharPlacar();
  scrollTo(0, 0);
}

function iniciar() {
  const erros = typeof CHAMADOS === 'undefined'
    ? ['Há um erro de escrita, como vírgula ou aspas faltando. Aperte F12 e abra "Console" para ver a linha.']
    : errosNosChamados();
  if (erros.length) {
    $('#tela').className = 'inicio';
    $('#tela').innerHTML = `<h1>Corrija o arquivo chamados.js</h1><ul>${erros.map(e => `<li>${limpar(e)}</li>`).join('')}</ul>`;
    return;
  }
  addEventListener('hashchange', () => { mostrarTela(); $('#tela h1').focus({ preventScroll: true }); });
  mostrarTela();
}
iniciar();
