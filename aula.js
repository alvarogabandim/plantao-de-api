/* Plantão de API · aula.js
 * Aulas guiadas: um chamado inteiro, passo a passo.
 * Aula 0: primeiro contato. Aula 1: passagem de Trainee para Júnior.
 *
 * Cada passo tem "titulo" e "texto". O resto é opcional:
 *   faca     o que a pessoa precisa fazer
 *   dados    valores para copiar: [nome, valor]
 *   destaque parte da tela que fica contornada
 *   espera   o que libera o próximo passo:
 *              { endereco }  { cabecalho: [nome, valor] }  { status }  { aba }
 *              { resposta: /texto aceito/ }                pergunta curta
 *              { modelo: 'texto' }                         a pessoa escreve e depois compara
 *   ajuda    aparece quando a tentativa ainda não deu certo
 *   depois   explicação que aparece quando o passo termina */

const AULAS = [{
  id: 'aula-0',
  nome: 'Aula 0',
  resumo: 'Faça uma requisição, leia os logs e escreva um diagnóstico com ajuda.',
  titulo: 'Seu primeiro chamado, passo a passo',
  cliente: 'Floricultura Jasmim',
  agora: '2026-12-08 10:00:00',

  api: {
    base: 'https://api.rotaclara.example',
    chaves: { 'jas_ficticia_1a': 'ativa' },
    respostas: [
      { metodo: 'GET', caminho: '/v1/prazos', exige: ['cep'], status: 200,
        corpo: { cep: '00000-000', prazo_em_dias: 3 } }
    ]
  },

  logs: [
    '2026-12-07 15:20:11  GET /v1/prazos?cep=00000-000  200  cliente=floricultura-jasmim',
    '2026-12-07 17:48:39  GET /v1/prazos?cep=00000-000  200  cliente=floricultura-jasmim',
    '2026-12-08 09:14:02  GET /v1/prazos  400  cliente=floricultura-jasmim',
    '2026-12-08 09:31:27  GET /v1/prazos?cep=00000-000  200  cliente=cafe-serrano',
    '2026-12-08 09:40:55  GET /v1/prazos  400  cliente=floricultura-jasmim'
  ],

  documentacao: [
    { titulo: 'Consultar o prazo de entrega',
      texto: 'Mostra em quantos dias a entrega chega. O parâmetro `cep` é **obrigatório**.',
      exemplo: 'GET https://api.rotaclara.example/v1/prazos?cep=00000-000' },
    { titulo: 'Como enviar a chave',
      texto: 'Toda requisição precisa do cabeçalho `Authorization`, com a palavra `Bearer`, um espaço e a chave.',
      exemplo: 'Authorization: Bearer sua_chave_aqui' },
    { titulo: 'Códigos de status',
      tabela: [
        ['200', 'OK: deu certo.'],
        ['400', 'Bad Request (requisição inválida): falta alguma informação no pedido.']
      ] }
  ],

  passos: [
    /* ---- Parte 1: uma requisição que dá certo ---- */
    { titulo: 'O que é uma API',
      texto: `Pense num balcão de atendimento. Você faz um pedido, o atendente busca e volta com a resposta.

A **API** é esse balcão, só que entre sistemas. O site de uma loja pergunta "em quantos dias chega a entrega?" e a API da transportadora responde.

O pedido se chama **requisição**. Vamos fazer um.` },

    { titulo: 'Escreva o endereço',
      texto: `O **endereço** diz o que você quer saber. Neste:

\`/v1/prazos\` é o assunto: prazo de entrega.
\`?cep=00000-000\` é uma informação extra, chamada **parâmetro**. Aqui, para onde vai a entrega.`,
      faca: 'Copie o endereço e cole no campo **Endereço (URL)**.',
      dados: [['Endereço', 'https://api.rotaclara.example/v1/prazos?cep=00000-000']],
      destaque: '[name=endereco]',
      espera: { endereco: 'https://api.rotaclara.example/v1/prazos?cep=00000-000' },
      ajuda: 'O endereço ainda está diferente. Apague o campo, copie de novo e cole.',
      depois: 'Certo. A API já sabe **o que** você quer. Falta dizer **quem** está pedindo.' },

    { titulo: 'Mostre a chave',
      texto: `A **chave** funciona como um crachá. Ela vai num **cabeçalho** (header), que é uma informação enviada junto com o pedido.

O cabeçalho tem um nome e um valor. \`Authorization\` quer dizer "autorização". \`Bearer\` quer dizer "portador" e vem sempre antes da chave, com um espaço.`,
      faca: 'Em **Cabeçalhos**, cole o nome no primeiro campo e o valor no segundo.',
      dados: [['Nome', 'Authorization'], ['Valor', 'Bearer jas_ficticia_1a']],
      destaque: '#cabecalhos',
      espera: { cabecalho: ['Authorization', 'Bearer jas_ficticia_1a'] },
      ajuda: 'Confira: `Authorization` no primeiro campo e `Bearer jas_ficticia_1a` no segundo.',
      depois: 'Pedido completo: endereço e chave.' },

    { titulo: 'Envie e leia a resposta',
      texto: 'O método **GET** significa "consultar". Ele já vem escolhido.',
      faca: 'Clique em **Enviar** e olhe a resposta que aparece embaixo do botão.',
      destaque: '#req .principal',
      espera: { status: 200 },
      ajuda: 'A resposta não foi 200. Confira se o endereço e o cabeçalho estão iguais aos dos passos anteriores.',
      depois: `Leia sempre nesta ordem:

**1. O número.** 200 quer dizer "deu certo".
**2. O corpo (body).** É a resposta em si: a entrega leva 3 dias.` },

    /* ---- Parte 2: investigar o problema do cliente ---- */
    { titulo: 'Chegou um chamado',
      texto: `A Floricultura Jasmim escreveu:

"Oi! Mudamos a página do nosso site hoje cedo e agora o prazo de entrega não aparece mais. O que houve?"

A primeira coisa é **repetir o que o cliente faz**, para ver o mesmo erro que ele vê.`,
      faca: 'Troque o endereço por este, que é o que o site dela usa, e clique em **Enviar**.',
      dados: [['Endereço que o cliente usa', 'https://api.rotaclara.example/v1/prazos']],
      destaque: '.linha-url',
      espera: { status: 400 },
      ajuda: 'Ainda não é o mesmo erro do cliente. Apague o endereço, cole o novo e mantenha o cabeçalho com a chave.',
      depois: 'Você viu o mesmo erro do cliente: **400**. O problema existe e agora dá para investigar.' },

    { titulo: 'Leia o texto do erro',
      texto: 'O número diz o tipo do problema. O texto, no corpo da resposta, dá o detalhe.',
      faca: 'Leia a linha "mensagem" da resposta. Qual informação faltou?',
      espera: { resposta: /\bcep\b/i },
      ajuda: 'Olhe o corpo da resposta, na linha "mensagem", depois de "Faltou informar".',
      depois: 'Isso: faltou o **CEP**. Anote, porque já é uma pista.' },

    { titulo: 'Veja quando começou',
      texto: 'Os **logs** são o diário do sistema. Cada linha tem data, hora, o pedido, o código e quem pediu.',
      faca: 'Abra a aba **Logs**.',
      destaque: '#aba-logs',
      espera: { aba: 'logs' },
      depois: 'Agora procure onde o número muda de 200 para 400.' },

    { titulo: 'Compare o antes e o depois',
      texto: 'Compare a última linha da floricultura que deu certo com a primeira que deu errado. Repare no endereço de cada uma.',
      faca: 'Em que horário aparece o primeiro 400? Escreva só hora e minuto.',
      espera: { resposta: /\b0?9\s*[:hH.]\s*14\b/ },
      ajuda: 'Procure a primeira linha com 400. A hora vem logo depois da data, como em 15:20.',
      depois: `Foi às **09:14 de 08/12**. Veja a diferença:

Antes: \`/v1/prazos?cep=00000-000\` com 200
Depois: \`/v1/prazos\` com 400

O CEP sumiu do pedido. Outra loja, o Café Serrano, enviou o CEP às 09:31 e recebeu 200. Então a API está funcionando.` },

    { titulo: 'Confirme na documentação',
      texto: 'A **documentação** é o manual da API. Ela confirma se a sua suspeita está certa.',
      faca: 'Abra a aba **Documentação** e leia o primeiro bloco.',
      destaque: '#aba-docs',
      espera: { aba: 'docs' },
      depois: 'Ela diz que o `cep` é **obrigatório**. Pronto: você tem o erro, o momento em que começou e a regra que explica tudo.' },

    /* ---- Parte 3: escrever o diagnóstico ---- */
    { titulo: 'Como escrever o que você descobriu',
      texto: `Não precisa de palavra difícil. São três frases, e cada uma responde a uma pergunta. Um exemplo de casa:

**O que aconteceu?** A luz da sala não acende **porque** a lâmpada queimou.
**Qual pista mostrou isso?** **Vi que** a luz da cozinha acende, e a lâmpada da sala está escura por dentro.
**Como resolver?** Trocar a lâmpada **e depois** acender a luz para confirmar.

Agora faça o mesmo com o chamado da floricultura, uma frase por vez.` },

    { titulo: 'Frase 1: o que aconteceu?',
      texto: `Junte **o que parou** com **a causa**.

Modelo: "___ parou de funcionar porque ___."`,
      faca: 'O que parou no site da floricultura? E o que faltou no pedido?',
      espera: { modelo: 'O prazo de entrega parou de aparecer no site porque o pedido está sendo enviado sem o CEP.' },
      depois: 'Confira se a sua frase tem as duas partes: o que parou e a causa. As palavras podem ser outras.' },

    { titulo: 'Frase 2: qual pista mostrou isso?',
      texto: `Diga **onde você viu** e **o que viu**. É a sua prova.

Modelo: "Vi em ___ que ___."`,
      faca: 'Você olhou três lugares: a resposta, os logs e a documentação. O que cada um mostrou?',
      espera: { modelo: 'Vi na resposta o erro 400 com o texto "Faltou informar: cep". Nos logs, até 07/12 o pedido tinha o CEP e dava 200. Em 08/12, às 09:14, ele passou a ir sem o CEP e a dar 400. A documentação diz que o CEP é obrigatório.' },
      depois: 'Uma pista boa já serve. Com duas ou três, ninguém fica em dúvida. Data, hora e código deixam a frase mais forte.' },

    { titulo: 'Frase 3: como resolver?',
      texto: `Diga **quem** faz, **o que** faz e **como confirmar** que funcionou.

Modelo: "Pedir a ___ que ___ e depois testar ___."`,
      faca: 'Quem mudou a página do site? O que essa pessoa precisa corrigir? Que código mostra que deu certo?',
      espera: { modelo: 'Pedir a quem cuida do site da floricultura que volte a enviar o CEP no pedido e depois testar de novo, até a resposta ser 200.' },
      depois: 'Repare que o suporte nem sempre conserta. Muitas vezes, ele descobre a causa e diz a quem corrige exatamente o que fazer.' },

    { titulo: 'Você resolveu um chamado inteiro',
      texto: `Use este caminho nos próximos:

**1.** Repita o pedido do cliente.
**2.** Leia o número e o texto do erro.
**3.** Nos logs, compare o antes e o depois.
**4.** Confirme na documentação.
**5.** Escreva as três frases: o que aconteceu, a pista e como resolver.

Nos chamados, os modelos de frase aparecem embaixo de cada pergunta.` }
  ]
},

/* ------------------------------ AULA 1 ------------------------------ */
{
  id: 'aula-1',
  nome: 'Aula 1',
  nivel: 'Transição',
  titulo: 'O que muda de Trainee para Júnior',
  resumo: 'Levante hipóteses, descarte causas, meça o impacto e responda ao cliente.',
  cliente: 'Doceria Lua Cheia',
  agora: '2027-02-16 10:30:00',

  api: {
    base: 'https://api.rotaclara.example',
    chaves: { 'lua_ficticia_site': 'ativa', 'lua_ficticia_app': 'apagada' },
    respostas: [
      { metodo: 'GET', caminho: '/v1/pedidos/3305', status: 200,
        corpo: { pedido: 3305, situacao: 'em transporte', itens: 2 } },
      { metodo: 'GET', caminho: '/v1/pedidos/*', status: 404,
        corpo: { erro: 'pedido_nao_encontrado', mensagem: 'Não existe pedido com este número.' } }
    ]
  },

  logs: [
    '2027-02-15 17:40:12  GET /v1/pedidos/3298  200  cliente=doceria-lua-cheia  origem=aplicativo',
    '2027-02-15 18:05:33  PAINEL chave apagada  cliente=doceria-lua-cheia  chave=..._app  por=usuario-da-loja',
    '2027-02-15 18:22:08  GET /v1/pedidos/3298  401  cliente=doceria-lua-cheia  origem=aplicativo',
    '2027-02-16 09:10:45  GET /v1/pedidos/3305  200  cliente=doceria-lua-cheia  origem=site',
    '2027-02-16 09:12:19  GET /v1/pedidos/3305  401  cliente=doceria-lua-cheia  origem=aplicativo',
    '2027-02-16 09:15:02  GET /v1/pedidos/9310  200  cliente=cafe-serrano  origem=site',
    '2027-02-16 10:02:51  GET /v1/pedidos/3305  401  cliente=doceria-lua-cheia  origem=aplicativo'
  ],

  documentacao: [
    { titulo: 'Consultar um pedido',
      texto: 'Mostra a situação de um pedido pelo número.',
      exemplo: 'GET https://api.rotaclara.example/v1/pedidos/{numero}' },
    { titulo: 'Chaves',
      texto: 'O cliente pode ter várias chaves, uma para cada sistema. Uma chave apagada deixa de funcionar na hora e não pode ser recuperada.\n\nPara criar outra: **Painel > Integrações > Criar chave**.' },
    { titulo: 'Códigos de status',
      tabela: [
        ['200', 'OK: deu certo.'],
        ['401', 'Unauthorized (não autorizado): a chave não foi enviada, está errada ou não vale mais.'],
        ['404', 'Not Found (não encontrado): o endereço ou o item não existe.']
      ] }
  ],

  passos: [
    { titulo: 'O que muda daqui para a frente',
      texto: `Como Trainee, você aprendeu a **achar a pista**. O Júnior também precisa **mostrar que não é outra coisa** e cuidar do cliente até o fim.

**Antes:** repetir o pedido, ler o erro e achar a causa.
**Agora, também:**
1. Duvidar com educação do que o cliente afirma.
2. Pensar em mais de uma causa possível.
3. Testar mudando uma coisa por vez.
4. Medir quem foi afetado.
5. Escrever a resposta ao cliente.

Vamos usar os cinco em um chamado.` },

    { titulo: 'Separe fato de suposição',
      texto: `A Doceria Lua Cheia escreveu:

"URGENTE! A API de vocês caiu! Nosso aplicativo não mostra nenhum pedido desde ontem à noite. Está tudo parado!"

**Fato** é o que a pessoa viu. **Suposição** é o que ela concluiu. As duas ajudam, mas só o fato serve de ponto de partida.`,
      faca: 'Escreva qual é o fato e qual é a suposição nessa mensagem.',
      espera: { modelo: 'Fato: o aplicativo não mostra pedidos desde ontem à noite. Suposição: a API caiu e tudo está parado. Ainda preciso conferir.' },
      depois: 'Não diga ao cliente que ele está errado. Só não comece a investigar pela conclusão dele.' },

    { titulo: 'Levante hipóteses',
      texto: `**Hipótese** é uma causa possível que você ainda vai testar. Pensar em duas ou três evita grudar na primeira ideia.

Modelo: "Pode ser ___. Se for, vou ver ___."`,
      faca: 'Escreva pelo menos duas causas possíveis e o que você veria em cada uma.',
      espera: { modelo: '1. A API caiu: outros clientes também teriam erro. 2. O endereço está errado: daria 404, com qualquer chave. 3. A chave do aplicativo tem problema: daria 401, só com ela.' },
      depois: 'Cada hipótese tem um sinal próprio. Agora é só procurar os sinais e riscar o que não combina.' },

    { titulo: 'Hipótese 1: a API caiu?',
      texto: 'Comece pela que afetaria mais gente. Se a API tivesse caído, ninguém receberia 200.',
      faca: 'Abra a aba **Logs** e veja se alguém recebeu 200 hoje, dia 16/02.',
      destaque: '#aba-logs',
      espera: { aba: 'logs' },
      depois: 'O Café Serrano recebeu 200 às 09:15, e até o site da própria doceria funcionou às 09:10. **A API não caiu.** Hipótese riscada, com prova.' },

    { titulo: 'Descubra o tamanho do problema',
      texto: 'O fim de cada linha mostra a **origem**: o sistema da doceria que fez o pedido. O cliente disse que está "tudo parado". Confira.',
      faca: 'Qual das origens da doceria recebe 401?',
      espera: { resposta: /\bapp\b|aplicativo/i },
      ajuda: 'Olhe só as linhas da doceria com 401 e leia o que vem depois de "origem=".',
      depois: 'Só o **aplicativo**. O site funciona. Isso muda a urgência e já dá ao cliente uma saída enquanto o problema não é corrigido.' },

    { titulo: 'Hipótese 2: é o endereço?',
      texto: 'O site e o aplicativo usam o mesmo endereço. Primeiro, teste com a chave do **site**, que funciona.',
      faca: 'Monte a requisição na aba **Requisição** e clique em **Enviar**.',
      dados: [['Endereço', 'https://api.rotaclara.example/v1/pedidos/3305'], ['Nome do cabeçalho', 'Authorization'], ['Valor com a chave do site', 'Bearer lua_ficticia_site']],
      destaque: '#aba-req',
      espera: { status: 200 },
      ajuda: 'A resposta não foi 200. Confira o endereço, o nome do cabeçalho e o valor com `Bearer` e um espaço.',
      depois: 'Deu 200, então o endereço está certo. **Hipótese 2 riscada.**' },

    { titulo: 'Hipótese 3: é a chave?',
      texto: `Agora troque **só a chave** e deixe todo o resto igual.

Esta é a regra mais útil da investigação: **mude uma coisa por vez**. Se mudar duas e o resultado mudar, você não sabe qual foi a causa.`,
      faca: 'Troque o valor do cabeçalho pela chave do aplicativo e clique em **Enviar**.',
      dados: [['Valor com a chave do aplicativo', 'Bearer lua_ficticia_app']],
      destaque: '#cabecalhos',
      espera: { status: 401 },
      ajuda: 'Ainda não deu 401. Mantenha o endereço e troque só o valor do cabeçalho.',
      depois: 'Mesmo endereço, chave diferente, resultado diferente: 401. **O problema está na chave do aplicativo.**' },

    { titulo: 'Pergunte mais um "por quê?"',
      texto: '"A chave não funciona" ainda não é a causa. **Por que** ela parou? Sem isso, o problema pode voltar.',
      faca: 'Nos logs, veja o que aconteceu com a chave do aplicativo em 15/02, às 18:05.',
      destaque: '#aba-logs',
      espera: { resposta: /apag|exclu|remov|delet/i },
      ajuda: 'Procure a linha que começa com PAINEL e leia as palavras seguintes.',
      depois: 'Ela foi **apagada** no painel por alguém da loja. Agora sim, essa é a causa. O primeiro 401 veio 17 minutos depois.' },

    { titulo: 'Meça o impacto',
      texto: `**Impacto** é o tamanho do estrago. Ele ajuda a decidir o que atender primeiro. Responda a quatro perguntas:

Quem foi afetado? Desde quando? O que ainda funciona? Existe um **contorno**, ou seja, uma saída temporária?`,
      faca: 'Escreva o impacto deste chamado.',
      espera: { modelo: 'Só o aplicativo da Doceria Lua Cheia foi afetado, desde 15/02, depois das 18:05. O site da loja e os outros clientes funcionam. Contorno: consultar os pedidos pelo site até a chave ser trocada.' },
      depois: 'É sério para este cliente, mas não é uma queda geral. Dizer isso com clareza evita acionar a equipe técnica à toa.' },

    { titulo: 'Responda ao cliente',
      texto: `O cliente não quer saber de 401. Ele quer saber **o que houve, o que fazer e quando volta**.

**1.** Mostre que entendeu o problema.
**2.** Explique a causa em palavras comuns, sem culpar ninguém.
**3.** Diga o próximo passo e a saída temporária.`,
      faca: 'Escreva a mensagem que você mandaria para a doceria.',
      espera: { modelo: 'Olá! Entendo a urgência. Verifiquei que nosso sistema está no ar e que o site de vocês consulta os pedidos normalmente. O problema está só no aplicativo: a chave que ele usa foi apagada no painel ontem, às 18:05. Para voltar, crie uma chave nova em Painel > Integrações > Criar chave e peça a quem cuida do aplicativo que faça a troca. Enquanto isso, os pedidos podem ser vistos pelo site. Me avise quando trocar, para testarmos juntos.' },
      depois: 'Repare no "foi apagada": diz o que houve sem apontar culpado. E a mensagem termina com um próximo passo claro.' },

    { titulo: 'Seu novo jeito de pensar',
      texto: `Antes de fechar um chamado, pergunte:

**1.** Separei o que o cliente viu do que ele acha?
**2.** Pensei em mais de uma causa?
**3.** Consigo provar que as outras não são?
**4.** Sei quem foi afetado e se há um contorno?
**5.** O cliente vai entender a minha resposta?

Nos próximos 3 chamados, os modelos de frase saem e entram perguntas. Também aparecem dois campos novos, um de cada vez: **o que você descartou** e **a resposta ao cliente**.` }
  ]
}];
