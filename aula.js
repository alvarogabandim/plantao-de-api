/* Plantão de API · aula.js
 * Aula 0: um chamado inteiro, passo a passo.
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

const AULA = {
  id: 'aula-0',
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
};
