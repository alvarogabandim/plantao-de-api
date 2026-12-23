/* Plantão de API · chamados.js
 * Só os chamados ficam aqui. Para criar outro, copie um bloco { ... }, cole no fim da lista e troque os textos.
 *
 * Nos textos você pode usar:
 *   **negrito**     `código`     e pular linha normalmente (textos entre crases ` ` aceitam várias linhas;
 *                                dentro deles, escreva \` para marcar código)
 *
 * Use só empresas, pessoas, chaves e endereços inventados. */

const CHAMADOS = [

  /* ------------------------------ CHAMADO 1 ------------------------------ */
  {
    id: 'rastreio-girassol',          // nome único, sem espaço nem acento. Não mude depois: o progresso usa ele
    nivel: 'Trainee',                 // Trainee, Júnior ou Pleno
    titulo: 'O rastreio parou de funcionar',
    cliente: 'Loja Girassol',
    agora: '2026-12-10 09:20:00',     // data e hora de mentira em que o chamado acontece

    // 1. Explicação breve
    explicacao: `**API** é um jeito de um sistema pedir algo a outro sistema. A loja pergunta "onde está este pacote?" e a API responde.

A pergunta se chama **requisição**. A resposta sempre traz um número, o **código de status**, que diz se deu certo. **200** quer dizer "deu certo".

Para saber quem está perguntando, a API pede uma **chave**: uma espécie de crachá do cliente, enviada junto com cada requisição.`,

    // Palavras novas: [palavra, explicação]
    termos: [
      ['API', 'Sigla de "Application Programming Interface": a porta de entrada que um sistema oferece para outros sistemas.'],
      ['GET', '"Obter". É o tipo de requisição usado para consultar algo sem mudar nada.'],
      ['Header', '"Cabeçalho". Informação extra que vai junto com a requisição, como a chave.'],
      ['Authorization', '"Autorização". Nome do cabeçalho que leva a chave.'],
      ['Bearer', '"Portador". Palavra escrita antes da chave. Significa "quem traz esta chave pode entrar".'],
      ['Log', 'Registro. Cada linha conta algo que aconteceu no sistema, com data e hora.']
    ],

    // 2. Mensagem do cliente
    mensagem: `Bom dia! O rastreio do nosso site parou. Desde hoje cedo, nenhum cliente consegue ver onde está a encomenda. Ontem à noite ainda funcionava.

Não mexemos em nada. Será que o sistema de vocês caiu?`,

    // Dados que ajudam a montar a requisição: [nome, valor]
    dados: [
      ['Endereço que o cliente usa', 'https://api.rotaclara.example/v1/rastreios/GIR-2087'],
      ['Chave do cliente (fictícia)', 'gir_ficticia_2026a']
    ],

    // 3. Investigação: como a API de mentira se comporta
    api: {
      base: 'https://api.rotaclara.example',
      chaves: { 'gir_ficticia_2026a': 'vencida', 'gir_ficticia_2026b': 'ativa' },
      respostas: [                    // vale a primeira que combinar; * aceita qualquer texto
        { metodo: 'GET', caminho: '/v1/rastreios/GIR-2087', status: 200,
          corpo: { codigo: 'GIR-2087', situacao: 'em transporte', cidade: 'Campo Verde', previsao: '2026-12-12' } },
        { metodo: 'GET', caminho: '/v1/rastreios/*', status: 404,
          corpo: { erro: 'rastreio_nao_encontrado', mensagem: 'Não existe rastreio com este código.' } }
      ]
    },

    logs: [
      '2026-09-10 09:02:11  PAINEL chave criada  cliente=loja-girassol  chave=...2026a',
      '2026-09-10 09:15:40  GET /v1/rastreios/GIR-1001  200  cliente=loja-girassol',
      '2026-10-22 14:31:05  GET /v1/rastreios/GIR-1460  200  cliente=loja-girassol',
      '2026-11-27 19:08:52  GET /v1/rastreios/GIR-1933  200  cliente=loja-girassol',
      '2026-12-09 18:20:33  GET /v1/rastreios/GIR-2079  200  cliente=loja-girassol',
      '2026-12-09 23:47:18  GET /v1/rastreios/GIR-2087  200  cliente=loja-girassol',
      '2026-12-10 00:03:07  GET /v1/rastreios/GIR-2087  401  cliente=loja-girassol',
      '2026-12-10 07:55:21  GET /v1/rastreios/GIR-2085  401  cliente=loja-girassol',
      '2026-12-10 08:30:46  GET /v1/rastreios/PNV-0312  200  cliente=papelaria-nuvem',
      '2026-12-10 08:41:12  GET /v1/rastreios/GIR-2087  401  cliente=loja-girassol'
    ],

    documentacao: [
      { titulo: 'Consultar um rastreio',
        texto: 'Mostra onde está uma encomenda.',
        exemplo: 'GET https://api.rotaclara.example/v1/rastreios/{codigo}' },
      { titulo: 'Como enviar a chave',
        texto: 'Toda requisição precisa do cabeçalho `Authorization`, com a palavra `Bearer`, um espaço e a chave.',
        exemplo: 'Authorization: Bearer sua_chave_aqui' },
      { titulo: 'Validade da chave',
        texto: 'Cada chave vale **90 dias**, contados a partir do dia seguinte ao da criação. Depois disso, ela deixa de ser aceita e não pode ser renovada.\n\nO próprio cliente cria outra em **Painel > Integrações > Criar chave** e troca a antiga no sistema dele.' },
      { titulo: 'Códigos de status',
        tabela: [
          ['200', 'OK: deu certo.'],
          ['401', 'Unauthorized (não autorizado): a chave não foi enviada, está errada ou não vale mais.'],
          ['404', 'Not Found (não encontrado): o endereço ou o item não existe.'],
          ['500', 'Internal Server Error (erro interno do servidor): falha do nosso lado.']
        ] }
    ],

    // Dicas: aparecem uma por vez. Vá do geral para o específico, sem entregar a resposta
    dicas: [
      'Monte a mesma requisição do cliente e veja o código de status. Depois procure esse número na documentação.',
      'Nos logs, compare a última linha que deu certo com a primeira que deu errado. Outros clientes também tiveram problema?',
      'A primeira linha dos logs é de setembro. O que aconteceu nesse dia? Procure na documentação algo que tenha prazo.'
    ],

    // 5. Solução modelo: só aparece depois que a resposta foi escrita
    solucao: {
      aconteceu: 'A chave da Loja Girassol venceu. Por isso a API passou a recusar as consultas com o código 401. A API não caiu.',
      pista: 'A chave foi criada em 10/09/2026 e vale 90 dias, ou seja, até 09/12/2026. Os logs mostram 200 até 09/12 e 401 a partir de 10/12. Outra cliente, a Papelaria Nuvem, recebeu 200 no dia 10/12, então o sistema estava no ar.',
      resolver: 'Pedir ao cliente que crie outra chave em Painel > Integrações > Criar chave e troque a antiga no site. Depois, testar uma consulta e confirmar o 200. Para não repetir, sugerir um lembrete antes dos próximos 90 dias.'
    },

    // Opcional: algo para testar depois da solução
    depois: {
      texto: 'O cliente criou outra chave. Troque a antiga pela nova na aba Requisição, envie de novo e veja o código mudar.',
      dados: [['Chave nova (fictícia)', 'gir_ficticia_2026b']]
    }
  },

  /* ------------------------------ CHAMADO 2 ------------------------------ */
  {
    id: 'pedidos-papelaria',
    nivel: 'Trainee',
    titulo: 'Os pedidos sumiram do sistema',
    cliente: 'Papelaria Nuvem',
    agora: '2026-12-15 10:40:00',

    explicacao: `Toda requisição vai para um **endereço**, parecido com o de um site. Ele tem partes:

\`https://api.rotaclara.example\` é o servidor (o computador que responde).
\`/v1/rastreios\` é o caminho: o assunto da consulta.
\`/GIR-2087\` é o item que você quer ver.

A API compara o endereço letra por letra. A resposta, além do código de status, traz um texto curto que explica o que houve. **Leia sempre esse texto.**`,

    termos: [
      ['Endpoint', '"Ponto de acesso". É cada endereço que a API oferece, como o de rastreios.'],
      ['URL', 'O endereço completo, que começa com https://.'],
      ['v1', '"Versão 1" da API. Faz parte do endereço.'],
      ['Body', '"Corpo". O conteúdo da resposta, que vem abaixo do código de status.'],
      ['JSON', 'Formato de texto que as APIs usam para organizar dados em pares: "nome": "valor".']
    ],

    mensagem: `Olá, tudo bem? Trocamos o sistema da loja ontem à noite e agora nenhum pedido aparece na tela. Dá "não encontrado" em todos.

Vocês apagaram nossos pedidos? O 4587, por exemplo, eu vejo normalmente no painel de vocês.`,

    dados: [
      ['Endereço que o sistema novo usa', 'https://api.rotaclara.example/v1/pedido/4587'],
      ['Chave do cliente (fictícia)', 'pnv_ficticia_7c']
    ],

    api: {
      base: 'https://api.rotaclara.example',
      chaves: { 'pnv_ficticia_7c': 'ativa' },
      respostas: [
        { metodo: 'GET', caminho: '/v1/pedidos/4587', status: 200,
          corpo: { pedido: 4587, situacao: 'separado para envio', itens: 3, criado_em: '2026-12-14' } },
        { metodo: 'GET', caminho: '/v1/pedidos/4586', status: 200,
          corpo: { pedido: 4586, situacao: 'entregue', itens: 1, criado_em: '2026-12-11' } },
        { metodo: 'GET', caminho: '/v1/pedidos/*', status: 404,
          corpo: { erro: 'pedido_nao_encontrado', mensagem: 'Não existe pedido com este número.' } }
      ]
    },

    logs: [
      '2026-12-14 16:12:09  GET /v1/pedidos/4585  200  cliente=papelaria-nuvem',
      '2026-12-14 17:35:28  GET /v1/pedidos/4586  200  cliente=papelaria-nuvem',
      '2026-12-14 18:02:50  GET /v1/pedidos/4587  200  cliente=papelaria-nuvem',
      '2026-12-15 08:05:14  GET /v1/pedido/4587  404  cliente=papelaria-nuvem',
      '2026-12-15 08:05:31  GET /v1/pedido/4586  404  cliente=papelaria-nuvem',
      '2026-12-15 08:47:02  GET /v1/pedidos/9120  200  cliente=cafe-serrano',
      '2026-12-15 09:10:44  GET /v1/pedido/4587  404  cliente=papelaria-nuvem'
    ],

    documentacao: [
      { titulo: 'Consultar um pedido',
        texto: 'Mostra a situação de um pedido pelo número.',
        exemplo: 'GET https://api.rotaclara.example/v1/pedidos/{numero}' },
      { titulo: 'Como enviar a chave',
        texto: 'Toda requisição precisa do cabeçalho `Authorization`, com a palavra `Bearer`, um espaço e a chave.',
        exemplo: 'Authorization: Bearer sua_chave_aqui' },
      { titulo: 'Textos de erro do código 404',
        tabela: [
          ['rota_nao_encontrada', 'O endereço não existe na API. Confira letra por letra.'],
          ['pedido_nao_encontrado', 'O endereço está certo, mas não há pedido com esse número.']
        ] },
      { titulo: 'Códigos de status',
        tabela: [
          ['200', 'OK: deu certo.'],
          ['401', 'Unauthorized (não autorizado): problema com a chave.'],
          ['404', 'Not Found (não encontrado): o endereço ou o item não existe.'],
          ['500', 'Internal Server Error (erro interno do servidor): falha do nosso lado.']
        ] }
    ],

    dicas: [
      'Envie a requisição igual à do sistema novo e leia o texto da resposta, não só o número.',
      'O cliente trocou de sistema ontem à noite. Nos logs, compare uma linha de antes com uma de depois.',
      'Coloque o endereço do cliente e o da documentação um embaixo do outro e compare letra por letra.'
    ],

    solucao: {
      aconteceu: 'O sistema novo consulta o endereço errado: usa /v1/pedido/, no singular, e o certo é /v1/pedidos/, no plural. Nenhum pedido foi apagado.',
      pista: 'A resposta 404 trouxe o texto "rota_nao_encontrada", que indica endereço inexistente. Nos logs, até 14/12 a loja usava /v1/pedidos/ e recebia 200. Depois da troca de sistema, passou a usar /v1/pedido/ e a receber 404. A documentação confirma o plural.',
      resolver: 'Avisar que os pedidos estão a salvo e pedir a quem cuida do sistema novo que corrija o endereço para https://api.rotaclara.example/v1/pedidos/{numero}. Depois, consultar o pedido 4587 e confirmar o 200.'
    },

    depois: {
      texto: 'Existem dois tipos de 404. Na aba Requisição, use o endereço certo com o pedido 4587 e depois com um pedido que não existe, como o 9999. Compare o texto de erro do 9999 com o que o cliente recebia.',
      dados: [['Endereço certo', 'https://api.rotaclara.example/v1/pedidos/4587']]
    }
  },

  /* ------------------------------ CHAMADO 3 ------------------------------ */
  {
    id: 'frete-serrano',
    nivel: 'Trainee',
    titulo: 'O frete não calcula',
    cliente: 'Café Serrano',
    agora: '2026-12-18 14:40:00',

    explicacao: `O primeiro número do código de status já aponta onde procurar:

**Começa com 4:** há algo errado na requisição, do lado de quem pediu.
**Começa com 5:** a falha aconteceu no servidor, do lado de quem responde.

Quando a falha é do servidor, o suporte não conserta sozinho: ele **escala**, ou seja, passa o caso para a equipe técnica. Um bom registro faz a equipe achar o problema sem precisar perguntar tudo de novo.`,

    termos: [
      ['Escalar', 'Passar o chamado para a equipe que pode resolver, com as informações que ela precisa.'],
      ['Request ID', '"Identificador da requisição". Um código único que permite achar aquela requisição nos logs. Aqui ele aparece como req-...'],
      ['Timeout', '"Tempo esgotado". O sistema esperou uma resposta que não chegou.'],
      ['Parâmetro', 'Informação colocada no fim do endereço, depois do sinal ?. O sinal & separa uma da outra.'],
      ['Status', '"Situação". Nas APIs, é o número que resume o resultado.']
    ],

    mensagem: `Boa tarde. Nosso site não calcula mais o frete e estamos perdendo vendas! Fica dando erro para todo mundo desde o começo da tarde.

Nosso programador disse que não mudou nada. Podem ver com urgência?`,

    dados: [
      ['Endereço que o cliente usa', 'https://api.rotaclara.example/v1/fretes?cep=00000-000&peso=2'],
      ['Chave do cliente (fictícia)', 'srr_ficticia_3k']
    ],

    api: {
      base: 'https://api.rotaclara.example',
      chaves: { 'srr_ficticia_3k': 'ativa' },
      respostas: [
        // exige: parâmetros obrigatórios. log: linha extra que aparece nos logs junto com a requisição
        { metodo: 'GET', caminho: '/v1/fretes', exige: ['cep', 'peso'], status: 500,
          corpo: { erro: 'erro_interno', mensagem: 'Não foi possível concluir a operação.' },
          log: 'ERRO fretes: timeout ao ler a tabela de preços no banco de dados' },
        { metodo: 'GET', caminho: '/v1/pedidos/9120', status: 200,
          corpo: { pedido: 9120, situacao: 'em transporte', itens: 2, criado_em: '2026-12-15' } },
        { metodo: 'GET', caminho: '/v1/pedidos/*', status: 404,
          corpo: { erro: 'pedido_nao_encontrado', mensagem: 'Não existe pedido com este número.' } }
      ]
    },

    logs: [
      '2026-12-18 11:20:16  GET /v1/fretes?cep=00000-000&peso=1  200  cliente=cafe-serrano  req-5a01',
      '2026-12-18 13:41:09  GET /v1/fretes?cep=00000-000&peso=3  200  cliente=loja-girassol  req-5b17',
      '2026-12-18 13:58:37  GET /v1/fretes?cep=00000-000&peso=2  200  cliente=cafe-serrano  req-5b42',
      '2026-12-18 14:02:05  GET /v1/fretes?cep=00000-000&peso=2  500  cliente=cafe-serrano  req-5c03',
      '2026-12-18 14:02:05  ERRO fretes: timeout ao ler a tabela de preços no banco de dados  req-5c03',
      '2026-12-18 14:09:48  GET /v1/fretes?cep=00000-000&peso=5  500  cliente=loja-girassol  req-5c19',
      '2026-12-18 14:09:48  ERRO fretes: timeout ao ler a tabela de preços no banco de dados  req-5c19',
      '2026-12-18 14:15:22  GET /v1/pedidos/9120  200  cliente=cafe-serrano  req-5c2e',
      '2026-12-18 14:31:50  GET /v1/fretes?cep=00000-000&peso=2  500  cliente=cafe-serrano  req-5c60',
      '2026-12-18 14:31:50  ERRO fretes: timeout ao ler a tabela de preços no banco de dados  req-5c60'
    ],

    documentacao: [
      { titulo: 'Calcular um frete',
        texto: 'Devolve o preço e o prazo de uma entrega. Os parâmetros `cep` e `peso` (em quilos) são obrigatórios.',
        exemplo: 'GET https://api.rotaclara.example/v1/fretes?cep=00000-000&peso=2' },
      { titulo: 'Consultar um pedido',
        texto: 'Mostra a situação de um pedido pelo número.',
        exemplo: 'GET https://api.rotaclara.example/v1/pedidos/{numero}' },
      { titulo: 'Como enviar a chave',
        texto: 'Toda requisição precisa do cabeçalho `Authorization`, com a palavra `Bearer`, um espaço e a chave.',
        exemplo: 'Authorization: Bearer sua_chave_aqui' },
      { titulo: 'Códigos de status',
        tabela: [
          ['200', 'OK: deu certo.'],
          ['400', 'Bad Request (requisição inválida): falta alguma informação.'],
          ['401', 'Unauthorized (não autorizado): problema com a chave.'],
          ['404', 'Not Found (não encontrado): o endereço ou o item não existe.'],
          ['500', 'Internal Server Error (erro interno do servidor): falha do nosso lado. Acione a equipe técnica e informe o identificador da requisição (`req-...`).']
        ] }
    ],

    dicas: [
      'Compare a requisição do cliente com a documentação. Há algo errado no que ele envia? E o que diz o primeiro número do código?',
      'Nos logs, veja quando a falha começou, quem mais foi afetado e se outras consultas continuam funcionando.',
      'Imagine que você é da equipe técnica e só vai ler o seu registro. Que informações você precisaria para achar esta falha nos logs?'
    ],

    solucao: {
      aconteceu: 'O cálculo de frete falha no nosso servidor, com o código 500. A requisição do cliente está correta. O problema afeta mais de um cliente, mas a consulta de pedidos continua funcionando.',
      pista: 'O código começa com 5, então a falha é do servidor. Os logs mostram 200 até 13:58 e 500 a partir de 14:02, para o Café Serrano e a Loja Girassol. A linha de erro diz "timeout ao ler a tabela de preços no banco de dados".',
      resolver: `Escalar para a equipe técnica como urgente, porque as lojas estão perdendo vendas. Registro modelo:

**Problema:** o cálculo de frete devolve erro 500.
**Início:** 18/12/2026, entre 13:58 (último 200) e 14:02 (primeiro 500).
**Requisição:** GET /v1/fretes?cep=00000-000&peso=2
**Identificadores:** req-5c03, req-5c19 e req-5c60.
**Erro nos logs:** timeout ao ler a tabela de preços no banco de dados.
**Quem foi afetado:** Café Serrano e Loja Girassol.
**O que funciona:** consulta de pedidos.
**Teste do suporte:** repeti a requisição e também recebi 500.

Avisar o cliente que a falha é nossa, que a equipe técnica foi acionada e quando ele terá notícias. Não enviar a chave do cliente no registro.`
    }
  }

];
