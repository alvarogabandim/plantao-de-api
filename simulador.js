/* Plantão de API · simulador.js
 * Faz o papel da API. Nada sai do navegador: ele só lê o chamado e decide o que responder. */

// Nome de cada código de status e a tradução
const NOMES_STATUS = {
  200: ['OK', 'deu certo'],
  201: ['Created', 'criado'],
  204: ['No Content', 'deu certo, sem conteúdo'],
  400: ['Bad Request', 'requisição inválida'],
  401: ['Unauthorized', 'não autorizado'],
  403: ['Forbidden', 'proibido'],
  404: ['Not Found', 'não encontrado'],
  405: ['Method Not Allowed', 'método não permitido'],
  409: ['Conflict', 'conflito'],
  422: ['Unprocessable Content', 'dados inválidos'],
  429: ['Too Many Requests', 'requisições demais'],
  500: ['Internal Server Error', 'erro interno do servidor'],
  502: ['Bad Gateway', 'resposta inválida de outro servidor'],
  503: ['Service Unavailable', 'serviço indisponível'],
  504: ['Gateway Timeout', 'outro servidor demorou demais']
};

// Compara o caminho pedido com o do chamado. O * aceita qualquer texto naquele pedaço
function caminhoCombina(modelo, caminho) {
  const a = modelo.split('/'), b = caminho.split('/');
  return a.length === b.length && a.every((parte, i) => (parte === '*' ? b[i] !== '' : parte === b[i]));
}

// Confere o cabeçalho Authorization. Devolve o texto do problema, ou null se a chave for aceita
function problemaNaChave(chaves, cabecalhos) {
  if (!chaves) return null; // este chamado não usa chave
  const achado = cabecalhos.find(([nome]) => nome.trim().toLowerCase() === 'authorization');
  if (!achado || !achado[1].trim()) return 'A chave de acesso não foi enviada.';
  const partes = achado[1].trim().match(/^Bearer\s+(\S+)$/i);
  if (!partes) return 'O cabeçalho Authorization está fora do formato esperado.';
  const existe = Object.prototype.hasOwnProperty.call(chaves, partes[1]);
  return existe && chaves[partes[1]] === 'ativa' ? null : 'A chave de acesso não foi aceita.';
}

// Condições opcionais de uma resposta: chave usada, valor de um parâmetro e trecho do minuto
function respostaVale(r, chave, url, segundo) {
  if (r.chave && r.chave !== chave) return false;
  if (r.segundos && (segundo < r.segundos[0] || segundo > r.segundos[1])) return false;
  return Object.entries(r.quando || {}).every(([nome, esperado]) => {
    const valor = url.searchParams.get(nome) || '';
    return esperado instanceof RegExp ? esperado.test(valor) : valor === esperado;
  });
}

// Segue a mesma ordem de uma API comum: chave, endereço, método, parâmetros e resposta
function decidirResposta(api, pedido, url, hora) {
  const erro = (status, codigo, mensagem) => ({ status, corpo: { erro: codigo, mensagem } });

  const problema = problemaNaChave(api.chaves, pedido.cabecalhos);
  if (problema) return erro(401, 'nao_autorizado', problema);

  const caminho = url.pathname.replace(/(.)\/$/, '$1'); // ignora a barra no final
  const doCaminho = api.respostas.filter(r => caminhoCombina(r.caminho, caminho));
  if (!doCaminho.length) return erro(404, 'rota_nao_encontrada', 'Este endereço não existe na API.');

  const doMetodo = doCaminho.filter(r => r.metodo === pedido.metodo);
  if (!doMetodo.length) return erro(405, 'metodo_nao_permitido', `Este endereço não aceita ${pedido.metodo}.`);

  const autorizacao = pedido.cabecalhos.find(([nome]) => nome.trim().toLowerCase() === 'authorization');
  const chave = autorizacao ? autorizacao[1].trim().split(/\s+/).pop() : '';
  const regra = doMetodo.find(r => respostaVale(r, chave, url, Number(hora.slice(-2))));
  if (!regra) return erro(404, 'nao_encontrado', 'Nada foi encontrado para este pedido.');

  const faltam = (regra.exige || []).filter(nome => !url.searchParams.get(nome));
  if (faltam.length) return erro(400, 'parametro_faltando', `Faltou informar: ${faltam.join(', ')}.`);

  return regra;
}

// Soma alguns segundos à hora de mentira do chamado, para cada teste ter seu horário
function horaDoTeste(agora, numero) {
  const [a, m, d, h, min, s] = agora.match(/\d+/g).map(Number);
  const data = new Date(Date.UTC(a, m - 1, d, h, min, (s || 0) + numero * 12));
  return data.toISOString().slice(0, 19).replace('T', ' ');
}

/* Função principal. Recebe { metodo, endereco, cabecalhos: [[nome, valor]] } e devolve:
 *   { aviso }                                      se o endereço nem chega à API
 *   { status, corpo, cabecalhos, logs }            se a API respondeu */
function enviarRequisicao(chamado, pedido, numero) {
  const api = chamado.api;
  if (/^\s*(GET|POST|PUT|DELETE)\s/i.test(pedido.endereco)) {
    return { aviso: 'Deixe só o endereço neste campo. A palavra antes dele é o método, que você escolhe na lista ao lado.' };
  }
  let url;
  try { url = new URL(pedido.endereco.trim()); }
  catch { return { aviso: 'Endereço incompleto. Ele precisa começar com https:// e não pode ter espaços.' }; }

  if (url.origin !== new URL(api.base).origin) {
    return { aviso: `Nenhum servidor respondeu em ${url.origin}. Compare o começo do endereço com o da documentação.` };
  }

  const id = 'req-' + (0x9a00 + numero * 7).toString(16);
  const hora = horaDoTeste(chamado.agora, numero);
  const resposta = decidirResposta(api, pedido, url, hora);
  const logs = [`${hora}  ${pedido.metodo} ${url.pathname}${url.search}  ${resposta.status}  origem=seu-teste  ${id}`];
  if (resposta.log) logs.push(`${hora}  ${resposta.log}  ${id}`);

  return {
    status: resposta.status,
    corpo: resposta.corpo,
    cabecalhos: [['Content-Type', 'application/json'], ['X-Request-Id', id]],
    logs
  };
}
