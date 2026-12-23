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
    nivel: 'Trainee',                 // Trainee, Transição, Júnior ou Pleno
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
  },

  /* ------------------------------ CHAMADO 4 ------------------------------ */
  {
    id: 'relatorio-ipe',
    nivel: 'Trainee',
    titulo: 'O relatório não abre',
    cliente: 'Livraria Ipê Azul',
    agora: '2027-01-05 11:10:00',

    explicacao: `Pense no crachá de uma empresa. Ele abre a porta da frente, mas não abre todas as salas.

Com a chave da API é igual. Ser **reconhecido** é uma coisa. Ter **permissão** para ver tudo é outra. Por isso existem dois códigos parecidos, o 401 e o 403, e a documentação explica a diferença.`,

    termos: [
      ['Permissão', 'O que uma chave pode ou não pode consultar.'],
      ['Forbidden', '"Proibido". Nome do código 403.'],
      ['Unauthorized', '"Não autorizado". Nome do código 401.'],
      ['Integração', 'Ligação entre dois sistemas, como o site da loja e a API.']
    ],

    mensagem: `Olá! Hoje começamos a usar o relatório de entregas pela API e ele não abre de jeito nenhum.

A chave está certa, porque o rastreio funciona com ela todos os dias. O relatório está com defeito?`,

    dados: [
      ['Endereço que o cliente usa', 'https://api.rotaclara.example/v1/relatorios/entregas'],
      ['Chave do cliente (fictícia)', 'ipe_ficticia_r1']
    ],

    api: {
      base: 'https://api.rotaclara.example',
      chaves: { 'ipe_ficticia_r1': 'ativa', 'ipe_ficticia_r2': 'ativa' },
      respostas: [
        // chave: esta resposta só vale para quem usar esta chave
        { metodo: 'GET', caminho: '/v1/relatorios/entregas', chave: 'ipe_ficticia_r2', status: 200,
          corpo: { mes: '2026-12', entregas: 48, no_prazo: 45 } },
        { metodo: 'GET', caminho: '/v1/relatorios/entregas', status: 403,
          corpo: { erro: 'sem_permissao', mensagem: 'Esta chave não pode acessar este recurso.' } },
        { metodo: 'GET', caminho: '/v1/rastreios/IPE-0550', status: 200,
          corpo: { codigo: 'IPE-0550', situacao: 'entregue', cidade: 'Serra Alta' } },
        { metodo: 'GET', caminho: '/v1/rastreios/*', status: 404,
          corpo: { erro: 'rastreio_nao_encontrado', mensagem: 'Não existe rastreio com este código.' } }
      ]
    },

    logs: [
      '2026-11-16 10:05:33  PAINEL chave criada  cliente=livraria-ipe-azul  chave=...r1  permissoes=rastreios',
      '2027-01-04 16:44:10  GET /v1/rastreios/IPE-0549  200  cliente=livraria-ipe-azul',
      '2027-01-05 09:02:18  GET /v1/relatorios/entregas  403  cliente=livraria-ipe-azul',
      '2027-01-05 09:03:51  GET /v1/relatorios/entregas  403  cliente=livraria-ipe-azul',
      '2027-01-05 09:20:07  GET /v1/rastreios/IPE-0550  200  cliente=livraria-ipe-azul',
      '2027-01-05 09:58:40  GET /v1/relatorios/entregas  200  cliente=cafe-serrano',
      '2027-01-05 10:31:26  GET /v1/relatorios/entregas  403  cliente=livraria-ipe-azul'
    ],

    documentacao: [
      { titulo: 'Relatório de entregas',
        texto: 'Mostra o resumo do mês anterior. Exige uma chave com a permissão `relatorios`.',
        exemplo: 'GET https://api.rotaclara.example/v1/relatorios/entregas' },
      { titulo: 'Consultar um rastreio',
        texto: 'Exige uma chave com a permissão `rastreios`.',
        exemplo: 'GET https://api.rotaclara.example/v1/rastreios/{codigo}' },
      { titulo: 'Permissões da chave',
        texto: 'O cliente escolhe as permissões ao criar a chave. Depois de criada, elas **não podem ser alteradas**.\n\nPara ter outras permissões, ele cria uma nova chave em **Painel > Integrações > Criar chave** e marca o que precisa.' },
      { titulo: 'Como enviar a chave',
        texto: 'Toda requisição precisa do cabeçalho `Authorization`, com a palavra `Bearer`, um espaço e a chave.',
        exemplo: 'Authorization: Bearer sua_chave_aqui' },
      { titulo: 'Códigos de status',
        tabela: [
          ['200', 'OK: deu certo.'],
          ['401', 'Unauthorized (não autorizado): não sabemos quem é você. A chave falta, está errada ou não vale mais.'],
          ['403', 'Forbidden (proibido): sabemos quem é você, mas sua chave não tem permissão para isto.'],
          ['404', 'Not Found (não encontrado): o endereço ou o item não existe.']
        ] }
    ],

    dicas: [
      'Teste a mesma chave em dois lugares: no relatório e no rastreio IPE-0550. O resultado é igual?',
      'Outro cliente conseguiu abrir o relatório hoje. O que isso diz sobre a hipótese de defeito?',
      'Leia até o fim a linha dos logs em que a chave foi criada. Compare com o que a documentação exige para o relatório.'
    ],

    solucao: {
      aconteceu: 'O relatório não abre porque a chave da Livraria Ipê Azul só tem permissão para rastreios. O relatório não está com defeito.',
      pista: 'A resposta foi 403 com o texto "sem_permissao", e a mesma chave dá 200 no rastreio. Os logs mostram que ela foi criada com permissoes=rastreios. A documentação diz que o relatório exige a permissão relatorios. O Café Serrano abriu o relatório às 09:58, então ele está funcionando.',
      resolver: 'Pedir ao cliente que crie uma nova chave no painel, marcando as permissões rastreios e relatorios, e troque a antiga no sistema dele. Depois, testar o relatório e o rastreio e confirmar o 200 nos dois.'
    },

    depois: {
      texto: 'O cliente criou uma chave com as duas permissões. Troque a chave na aba Requisição e abra o relatório.',
      dados: [['Chave nova (fictícia)', 'ipe_ficticia_r2']]
    }
  },

  /* ------------------------------ CHAMADO 5 ------------------------------ */
  {
    id: 'coletas-pedal',
    nivel: 'Trainee',
    titulo: 'A consulta de coletas dá erro',
    cliente: 'Bicicletaria Pedal Leve',
    agora: '2027-01-19 15:05:00',

    explicacao: `Para um sistema entender uma informação, ela precisa vir no **formato** combinado. Uma pessoa entende "20 de janeiro", "20/01" e "20-01-27". Um sistema geralmente só aceita um jeito.

O formato certo de cada informação fica na documentação. No endereço, as informações vêm depois do sinal \`?\`, como em \`?cep=00000-000\`.`,

    termos: [
      ['Formato', 'O jeito exato de escrever uma informação.'],
      ['Parâmetro', 'Informação colocada no fim do endereço, depois do sinal ?.'],
      ['Bad Request', '"Requisição inválida". Nome do código 400.'],
      ['Coleta', 'Quando a transportadora busca os pacotes na loja.']
    ],

    mensagem: `Boa tarde! Não conseguimos mais ver as coletas marcadas. A tela dá erro para qualquer dia que a gente escolhe.

Ontem trocamos o calendário do nosso site por um mais bonito, mas a data aparece certinha na tela. Precisamos ver a coleta de amanhã, dia 20.`,

    dados: [
      ['Endereço que o cliente usa', 'https://api.rotaclara.example/v1/coletas?data=20/01/2027'],
      ['Chave do cliente (fictícia)', 'ped_ficticia_5v']
    ],

    api: {
      base: 'https://api.rotaclara.example',
      chaves: { 'ped_ficticia_5v': 'ativa' },
      respostas: [
        // quando: esta resposta só vale se o parâmetro tiver este valor
        { metodo: 'GET', caminho: '/v1/coletas', quando: { data: '2027-01-20' }, status: 200,
          corpo: { data: '2027-01-20', total: 1, coletas: [{ horario: '14:00', pacotes: 6 }] } },
        { metodo: 'GET', caminho: '/v1/coletas', quando: { data: /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/ }, status: 200,
          corpo: { total: 0, coletas: [] } },
        { metodo: 'GET', caminho: '/v1/coletas', exige: ['data'], status: 400,
          corpo: { erro: 'valor_invalido', mensagem: 'O valor informado em "data" não é válido.' } }
      ]
    },

    logs: [
      '2027-01-15 10:12:44  GET /v1/coletas?data=2027-01-18  200  cliente=bicicletaria-pedal-leve',
      '2027-01-18 08:33:09  GET /v1/coletas?data=2027-01-19  200  cliente=bicicletaria-pedal-leve',
      '2027-01-18 17:26:31  GET /v1/coletas?data=19/01/2027  400  cliente=bicicletaria-pedal-leve',
      '2027-01-19 09:04:15  GET /v1/coletas?data=20/01/2027  400  cliente=bicicletaria-pedal-leve',
      '2027-01-19 11:47:58  GET /v1/coletas?data=2027-01-20  200  cliente=livraria-ipe-azul',
      '2027-01-19 14:39:20  GET /v1/coletas?data=21/01/2027  400  cliente=bicicletaria-pedal-leve'
    ],

    documentacao: [
      { titulo: 'Consultar coletas',
        texto: 'Mostra as coletas marcadas para um dia. O parâmetro `data` é obrigatório.',
        exemplo: 'GET https://api.rotaclara.example/v1/coletas?data=2027-01-08' },
      { titulo: 'Formato das datas',
        texto: 'Todas as datas da API usam **ano-mês-dia**, com traços: 4 números para o ano, 2 para o mês e 2 para o dia.\n\nO dia 8 de janeiro de 2027 é escrito assim:',
        exemplo: '2027-01-08' },
      { titulo: 'Como enviar a chave',
        texto: 'Toda requisição precisa do cabeçalho `Authorization`, com a palavra `Bearer`, um espaço e a chave.',
        exemplo: 'Authorization: Bearer sua_chave_aqui' },
      { titulo: 'Códigos de status',
        tabela: [
          ['200', 'OK: deu certo.'],
          ['400', 'Bad Request (requisição inválida): falta uma informação ou ela está em um formato que a API não aceita.'],
          ['401', 'Unauthorized (não autorizado): problema com a chave.'],
          ['404', 'Not Found (não encontrado): o endereço ou o item não existe.']
        ] }
    ],

    dicas: [
      'Repita a consulta do cliente e leia a mensagem. De qual informação a API está reclamando?',
      'Nos logs, compare o fim do endereço nas linhas com 200 e nas linhas com 400.',
      'Procure na documentação como a API espera receber as datas. Depois teste o dia 20 escrito desse jeito.'
    ],

    solucao: {
      aconteceu: 'A consulta de coletas dá erro porque o calendário novo do site envia a data no formato dia/mês/ano, e a API só aceita ano-mês-dia.',
      pista: 'A resposta foi 400 com o texto "valor_invalido", apontando para data. Nos logs, até a manhã de 18/01 a data ia como 2027-01-19 e dava 200. Depois da troca do calendário, passou a ir como 19/01/2027 e a dar 400. A documentação confirma o formato ano-mês-dia.',
      resolver: 'Pedir a quem cuida do site que o calendário envie a data como ano-mês-dia, por exemplo 2027-01-20. Na tela, ela pode continuar como dia/mês/ano. Depois, testar e confirmar o 200. Enquanto isso, já informar ao cliente que a coleta do dia 20 está marcada para as 14:00.'
    },

    depois: {
      texto: 'Teste a consulta no formato certo e veja a coleta de amanhã. O cliente tinha pressa: responder isso na hora também faz parte do suporte.',
      dados: [['Endereço certo', 'https://api.rotaclara.example/v1/coletas?data=2027-01-20']]
    }
  },

  /* ------------------------------ CHAMADO 6 ------------------------------ */
  {
    id: 'cancelar-patinhas',
    nivel: 'Trainee',
    titulo: 'O botão de cancelar não funciona',
    cliente: 'Pet Shop Patinhas',
    agora: '2027-01-26 09:50:00',

    explicacao: `Além do endereço, toda requisição tem um **método**: a palavra que diz o que você quer fazer. **GET** só consulta. **POST** envia algo e muda o sistema, como criar ou cancelar.

O mesmo endereço pode aceitar um método e recusar outro. É como uma porta em que está escrito "empurre": puxar não funciona.

**Cuidado:** testar com POST muda dados de verdade. No trabalho, use sempre um item de teste, nunca o pedido real do cliente sem autorização.`,

    termos: [
      ['Método', 'A ação da requisição: consultar, criar, alterar ou apagar.'],
      ['GET', '"Obter". Consulta sem mudar nada.'],
      ['POST', '"Enviar". Cria algo ou dispara uma ação.'],
      ['Method Not Allowed', '"Método não permitido". Nome do código 405.']
    ],

    mensagem: `Bom dia. O botão "cancelar pedido" do nosso aplicativo parou desde a atualização de ontem à noite. O cliente aperta e aparece erro.

O endereço é o mesmo de sempre, já conferimos letra por letra! Tem gente esperando para cancelar.`,

    dados: [
      ['Requisição que o aplicativo faz', 'GET https://api.rotaclara.example/v1/pedidos/7710/cancelamento'],
      ['Endereço com o pedido de teste', 'https://api.rotaclara.example/v1/pedidos/TESTE-01/cancelamento'],
      ['Chave do cliente (fictícia)', 'pat_ficticia_8m']
    ],

    api: {
      base: 'https://api.rotaclara.example',
      chaves: { 'pat_ficticia_8m': 'ativa' },
      respostas: [
        // Usar GET aqui devolve 405 sozinho, porque só existe resposta para POST
        { metodo: 'POST', caminho: '/v1/pedidos/TESTE-01/cancelamento', status: 200,
          corpo: { pedido: 'TESTE-01', situacao: 'cancelado' } },
        { metodo: 'POST', caminho: '/v1/pedidos/7710/cancelamento', status: 200,
          corpo: { pedido: 7710, situacao: 'cancelado' } },
        { metodo: 'POST', caminho: '/v1/pedidos/*/cancelamento', status: 404,
          corpo: { erro: 'pedido_nao_encontrado', mensagem: 'Não existe pedido com este número.' } }
      ]
    },

    logs: [
      '2027-01-24 13:15:02  POST /v1/pedidos/7688/cancelamento  200  cliente=pet-shop-patinhas',
      '2027-01-25 16:50:47  POST /v1/pedidos/7702/cancelamento  200  cliente=pet-shop-patinhas',
      '2027-01-25 21:08:19  GET /v1/pedidos/7705/cancelamento  405  cliente=pet-shop-patinhas',
      '2027-01-26 08:12:36  GET /v1/pedidos/7710/cancelamento  405  cliente=pet-shop-patinhas',
      '2027-01-26 08:40:55  POST /v1/pedidos/9244/cancelamento  200  cliente=cafe-serrano',
      '2027-01-26 09:27:13  GET /v1/pedidos/7710/cancelamento  405  cliente=pet-shop-patinhas'
    ],

    documentacao: [
      { titulo: 'Cancelar um pedido',
        texto: 'Cancela o pedido informado. **Não pode ser desfeito.**',
        exemplo: 'POST https://api.rotaclara.example/v1/pedidos/{numero}/cancelamento' },
      { titulo: 'Pedido de teste',
        texto: 'Para testar sem afetar ninguém, use o pedido `TESTE-01`. Ele volta ao normal sozinho.' },
      { titulo: 'Como enviar a chave',
        texto: 'Toda requisição precisa do cabeçalho `Authorization`, com a palavra `Bearer`, um espaço e a chave.',
        exemplo: 'Authorization: Bearer sua_chave_aqui' },
      { titulo: 'Códigos de status',
        tabela: [
          ['200', 'OK: deu certo.'],
          ['401', 'Unauthorized (não autorizado): problema com a chave.'],
          ['404', 'Not Found (não encontrado): o endereço ou o item não existe.'],
          ['405', 'Method Not Allowed (método não permitido): o endereço existe, mas não aceita esse método.']
        ] }
    ],

    dicas: [
      'Repita a requisição do aplicativo usando o pedido de teste. O que diz a mensagem de erro?',
      'O cliente tem razão: o endereço é o mesmo. Nos logs, compare a palavra que vem antes dele.',
      'Veja na documentação qual método o cancelamento pede. Troque o método na aba Requisição e teste com TESTE-01.'
    ],

    solucao: {
      aconteceu: 'O cancelamento parou porque a atualização do aplicativo trocou o método da requisição. Ele passou a usar GET, e o cancelamento só aceita POST.',
      pista: 'A resposta foi 405, com o texto "Este endereço não aceita GET". Nos logs, até a tarde de 25/01 o aplicativo usava POST e recebia 200. Às 21:08, depois da atualização, passou a usar GET e a receber 405. A documentação pede POST.',
      resolver: 'Pedir a quem cuida do aplicativo que volte a usar POST no cancelamento e depois testar com o pedido TESTE-01, até receber 200. Para quem está esperando, oferecer o cancelamento pelo suporte, com a confirmação do número de cada pedido.'
    },

    depois: {
      texto: 'Na aba Requisição, mude o método para **POST** e envie com o pedido de teste. Depois volte para GET e compare as duas respostas.',
      dados: [['Endereço com o pedido de teste', 'https://api.rotaclara.example/v1/pedidos/TESTE-01/cancelamento']]
    }
  },

  /* ------------------------------ CHAMADO 7 ------------------------------ */
  {
    id: 'painel-mercadinho',
    nivel: 'Trainee',
    titulo: 'O rastreio funciona, para e volta',
    cliente: 'Mercadinho Boa Praça',
    agora: '2027-02-02 10:15:28',

    explicacao: `Uma API atende muitos clientes ao mesmo tempo. Para um só não ocupar o lugar de todos, ela define um **limite**: quantas requisições cada chave pode fazer por minuto.

Quando um problema **vai e volta**, um teste só engana. Envie a mesma requisição várias vezes e olhe o horário de cada resposta nos logs. Aqui, cada teste seu acontece 12 segundos depois do anterior.`,

    termos: [
      ['Limite de requisições', 'Quantidade máxima de pedidos em um período. Em inglês, "rate limit".'],
      ['Too Many Requests', '"Requisições demais". Nome do código 429.'],
      ['Intermitente', 'Que falha às vezes, não sempre.']
    ],

    mensagem: `Oi! O sistema de vocês está instável. O rastreio funciona, para, volta, para de novo... o dia inteiro.

E logo agora! Hoje cedo ligamos uma TV na loja que mostra as 12 encomendas do dia e se atualiza sozinha a cada 5 segundos. Ficou linda, mas vive dando erro.`,

    dados: [
      ['Endereço que o cliente usa', 'https://api.rotaclara.example/v1/rastreios/MBP-0101'],
      ['Chave do cliente (fictícia)', 'mbp_ficticia_2z']
    ],

    api: {
      base: 'https://api.rotaclara.example',
      chaves: { 'mbp_ficticia_2z': 'ativa' },
      respostas: [
        // segundos: esta resposta só vale nesse trecho de cada minuto. Serve para falhas que vão e voltam
        { metodo: 'GET', caminho: '/v1/rastreios/*', segundos: [25, 59], status: 429,
          corpo: { erro: 'limite_atingido', mensagem: 'Limite de requisições por minuto atingido. Aguarde o próximo minuto.' } },
        { metodo: 'GET', caminho: '/v1/rastreios/MBP-0101', status: 200,
          corpo: { codigo: 'MBP-0101', situacao: 'saiu para entrega', cidade: 'Campo Verde' } },
        { metodo: 'GET', caminho: '/v1/rastreios/*', status: 404,
          corpo: { erro: 'rastreio_nao_encontrado', mensagem: 'Não existe rastreio com este código.' } }
      ]
    },

    logs: [
      '2027-02-01 10:14:59  RESUMO do minuto  requisicoes=4  cliente=mercadinho-boa-praca',
      '2027-02-02 08:30:00  RESUMO do minuto  requisicoes=5  cliente=mercadinho-boa-praca',
      '2027-02-02 08:45:59  RESUMO do minuto  requisicoes=144  cliente=mercadinho-boa-praca',
      '2027-02-02 10:14:20  GET /v1/rastreios/MBP-0101  200  cliente=mercadinho-boa-praca',
      '2027-02-02 10:14:25  GET /v1/rastreios/MBP-0101  429  cliente=mercadinho-boa-praca',
      '2027-02-02 10:14:40  GET /v1/rastreios/GIR-3120  200  cliente=loja-girassol',
      '2027-02-02 10:14:55  GET /v1/rastreios/MBP-0101  429  cliente=mercadinho-boa-praca',
      '2027-02-02 10:14:59  RESUMO do minuto  requisicoes=144  cliente=mercadinho-boa-praca',
      '2027-02-02 10:15:00  GET /v1/rastreios/MBP-0101  200  cliente=mercadinho-boa-praca',
      '2027-02-02 10:15:25  GET /v1/rastreios/MBP-0101  429  cliente=mercadinho-boa-praca'
    ],

    documentacao: [
      { titulo: 'Consultar um rastreio',
        texto: 'Mostra onde está uma encomenda. Cada encomenda consultada conta como uma requisição.',
        exemplo: 'GET https://api.rotaclara.example/v1/rastreios/{codigo}' },
      { titulo: 'Limite de requisições',
        texto: 'Cada chave pode fazer até **60 requisições por minuto**. Ao passar disso, a API recusa os pedidos até o próximo minuto começar.\n\nPara telas que se atualizam sozinhas, recomendamos um intervalo de 60 segundos ou mais.' },
      { titulo: 'Como enviar a chave',
        texto: 'Toda requisição precisa do cabeçalho `Authorization`, com a palavra `Bearer`, um espaço e a chave.',
        exemplo: 'Authorization: Bearer sua_chave_aqui' },
      { titulo: 'Códigos de status',
        tabela: [
          ['200', 'OK: deu certo.'],
          ['401', 'Unauthorized (não autorizado): problema com a chave.'],
          ['404', 'Not Found (não encontrado): o endereço ou o item não existe.'],
          ['429', 'Too Many Requests (requisições demais): a chave passou do limite por minuto.'],
          ['500', 'Internal Server Error (erro interno do servidor): falha do nosso lado.']
        ] }
    ],

    dicas: [
      'Envie a mesma requisição umas cinco vezes. Depois veja nos logs em que parte do minuto ela falha.',
      'As linhas RESUMO mostram quantas requisições o cliente fez em um minuto. O que mudou no dia 02/02?',
      'Faça a conta: 12 encomendas, atualizadas a cada 5 segundos, dão quantas requisições por minuto? Compare com o limite da documentação.'
    ],

    solucao: {
      aconteceu: 'O rastreio falha e volta porque a TV da loja faz requisições demais. Ela passa do limite por minuto, e a API recusa os pedidos até o próximo minuto começar. O sistema não está instável.',
      pista: 'A resposta foi 429 com o texto "limite_atingido". São 12 encomendas a cada 5 segundos, ou 12 vezes por minuto: 12 x 12 = 144 requisições. O limite é 60. Os logs confirmam 144 por minuto depois que a TV foi ligada; antes eram 4 ou 5. No mesmo momento, a Loja Girassol recebia 200.',
      resolver: 'Pedir ao cliente que aumente o intervalo da TV de 5 para 60 segundos. Assim, são só 12 requisições por minuto. Depois, acompanhar os logs por alguns minutos e confirmar que não aparece mais 429.'
    },

    depois: {
      texto: 'Envie a mesma requisição cinco vezes seguidas e abra os logs. Veja o 429 aparecer do segundo 25 em diante e o 200 voltar quando o minuto vira.'
    }
  },

  /* ------------------------------ CHAMADO 8 ------------------------------ */
  {
    id: 'entregas-otica',
    nivel: 'Trainee',
    titulo: 'A lista de entregas vem vazia',
    cliente: 'Ótica Boa Vista',
    agora: '2027-02-09 16:20:00',

    explicacao: `Nem todo problema aparece como erro. Às vezes a API responde 200, "deu certo", e mesmo assim o cliente não recebe o que esperava.

O 200 quer dizer que a API **entendeu e respondeu** o pedido. Não quer dizer que o pedido era o certo. Nesses casos, leia o corpo da resposta e confira o que foi pedido.

Um **filtro** é uma informação no fim do endereço que diz quais itens você quer ver.`,

    termos: [
      ['Filtro', 'Informação que limita o resultado, como "só as entregas de hoje".'],
      ['Lista vazia', 'Aparece como [ ] na resposta: a busca funcionou, mas nada combinou.'],
      ['total', 'Neste caso, quantas entregas a API encontrou.']
    ],

    mensagem: `Boa tarde! Montamos uma tela com as entregas já concluídas, mas ela fica vazia. Não aparece nenhum erro, só não vem nada.

A gente sabe que teve entrega concluída esta semana, os clientes até agradeceram. Vocês perderam nossos dados?`,

    dados: [
      ['Endereço que o cliente usa', 'https://api.rotaclara.example/v1/entregas?situacao=entregues'],
      ['Chave do cliente (fictícia)', 'obv_ficticia_4k']
    ],

    api: {
      base: 'https://api.rotaclara.example',
      chaves: { 'obv_ficticia_4k': 'ativa' },
      respostas: [
        { metodo: 'GET', caminho: '/v1/entregas', quando: { situacao: 'entregue' }, status: 200,
          corpo: { total: 2, entregas: [{ codigo: 'OBV-0031', situacao: 'entregue' }, { codigo: 'OBV-0032', situacao: 'entregue' }] } },
        { metodo: 'GET', caminho: '/v1/entregas', quando: { situacao: 'em_transporte' }, status: 200,
          corpo: { total: 1, entregas: [{ codigo: 'OBV-0033', situacao: 'em_transporte' }] } },
        { metodo: 'GET', caminho: '/v1/entregas', quando: { situacao: /./ }, status: 200,
          corpo: { total: 0, entregas: [] } },
        { metodo: 'GET', caminho: '/v1/entregas', status: 200,
          corpo: { total: 3, entregas: [{ codigo: 'OBV-0031', situacao: 'entregue' }, { codigo: 'OBV-0032', situacao: 'entregue' }, { codigo: 'OBV-0033', situacao: 'em_transporte' }] } }
      ]
    },

    logs: [
      '2027-02-08 11:32:40  ENTREGA OBV-0031 concluida  cliente=otica-boa-vista',
      '2027-02-09 10:17:05  ENTREGA OBV-0032 concluida  cliente=otica-boa-vista',
      '2027-02-09 14:01:22  GET /v1/entregas?situacao=entregues  200  total=0  cliente=otica-boa-vista',
      '2027-02-09 14:06:48  GET /v1/entregas?situacao=entregues  200  total=0  cliente=otica-boa-vista',
      '2027-02-09 15:12:30  GET /v1/entregas?situacao=entregue  200  total=17  cliente=loja-girassol',
      '2027-02-09 15:55:11  GET /v1/entregas?situacao=entregues  200  total=0  cliente=otica-boa-vista'
    ],

    documentacao: [
      { titulo: 'Listar entregas',
        texto: 'Mostra as entregas dos últimos 30 dias. Sem filtro, mostra todas.',
        exemplo: 'GET https://api.rotaclara.example/v1/entregas' },
      { titulo: 'Filtro por situação',
        texto: 'Use `?situacao=` com um dos valores abaixo. Um valor fora da lista **não gera erro**: a resposta vem vazia.',
        tabela: [
          ['em_transporte', 'Ainda a caminho.'],
          ['entregue', 'Já chegou ao destino.'],
          ['devolvida', 'Voltou para a loja.']
        ] },
      { titulo: 'Como enviar a chave',
        texto: 'Toda requisição precisa do cabeçalho `Authorization`, com a palavra `Bearer`, um espaço e a chave.',
        exemplo: 'Authorization: Bearer sua_chave_aqui' },
      { titulo: 'Códigos de status',
        tabela: [
          ['200', 'OK: a API entendeu o pedido e respondeu.'],
          ['400', 'Bad Request (requisição inválida): falta alguma informação.'],
          ['401', 'Unauthorized (não autorizado): problema com a chave.'],
          ['404', 'Not Found (não encontrado): o endereço ou o item não existe.']
        ] }
    ],

    dicas: [
      'Repita a consulta do cliente. Depois apague tudo a partir do sinal ? e envie de novo. O que muda?',
      'Se as entregas aparecem sem o filtro, os dados existem. Nos logs, compare a consulta deste cliente com a de outra loja.',
      'Compare o valor do filtro, letra por letra, com a lista de valores da documentação.'
    ],

    solucao: {
      aconteceu: 'A lista vem vazia porque o cliente filtra por "entregues", no plural, e o valor certo é "entregue", no singular. Nenhum dado foi perdido.',
      pista: 'A resposta foi 200, mas com total 0. Sem o filtro, aparecem 3 entregas, duas delas com a situação "entregue". Os logs mostram as entregas OBV-0031 e OBV-0032 concluídas, e outra loja usando situacao=entregue com 17 resultados. A documentação avisa que um valor fora da lista não gera erro.',
      resolver: 'Avisar que os dados estão a salvo e pedir a quem fez a tela que troque o filtro para situacao=entregue. Depois, consultar de novo e confirmar que aparecem as 2 entregas concluídas.'
    },

    depois: {
      texto: 'Teste com o filtro certo e veja as duas entregas. Repare que o código é 200 nos dois casos: só o corpo da resposta mostra a diferença.',
      dados: [['Endereço certo', 'https://api.rotaclara.example/v1/entregas?situacao=entregue']]
    }
  },

  /* ================== TRANSIÇÃO: DE TRAINEE PARA JÚNIOR ==================
   * Aqui entram dois campos opcionais na solução: "descartei" e "cliente".
   * Quando eles existem, a pergunta correspondente aparece no chamado. */

  /* ------------------------------ CHAMADO 9 ------------------------------ */
  {
    id: 'chave-armarinho',
    nivel: 'Transição',
    titulo: 'A chave venceu de novo',
    cliente: 'Armarinho Dois Pontos',
    agora: '2027-02-23 09:30:00',

    explicacao: `Aqui o cliente já chega com um diagnóstico pronto. Pode estar certo ou errado: trate como **hipótese** e teste.

**Campo novo:** além de dizer a causa, escreva o que você **descartou** e o que provou isso.`,

    termos: [
      ['Hipótese', 'Causa possível que ainda precisa de teste.'],
      ['Descartar', 'Provar que uma hipótese não é a causa.'],
      ['Authorization', '"Autorização". Cabeçalho que leva a chave.']
    ],

    mensagem: `Bom dia. A chave venceu de novo, né? O rastreio parou ontem à tarde, igual da outra vez.

Já até criei outra chave e coloquei no site, mas continua o erro. Ontem o nosso programador mexeu no site, mas foi só uma "limpeza no código". Podem liberar a chave aí?`,

    dados: [
      ['Endereço que o cliente usa', 'https://api.rotaclara.example/v1/rastreios/ADP-0420'],
      ['Nome do cabeçalho que o site envia', 'Authorization'],
      ['Valor do cabeçalho que o site envia', 'arm_ficticia_nova'],
      ['Chave anterior (fictícia)', 'arm_ficticia_antiga']
    ],

    api: {
      base: 'https://api.rotaclara.example',
      chaves: { 'arm_ficticia_antiga': 'ativa', 'arm_ficticia_nova': 'ativa' },
      respostas: [
        { metodo: 'GET', caminho: '/v1/rastreios/ADP-0420', status: 200,
          corpo: { codigo: 'ADP-0420', situacao: 'em transporte', cidade: 'Lagoa Mansa' } },
        { metodo: 'GET', caminho: '/v1/rastreios/*', status: 404,
          corpo: { erro: 'rastreio_nao_encontrado', mensagem: 'Não existe rastreio com este código.' } }
      ]
    },

    logs: [
      '2027-01-11 14:20:06  PAINEL chave criada  cliente=armarinho-dois-pontos  chave=...antiga',
      '2027-02-22 11:48:32  GET /v1/rastreios/ADP-0418  200  cliente=armarinho-dois-pontos',
      '2027-02-22 15:02:17  GET /v1/rastreios/ADP-0419  401  cliente=nao-identificado',
      '2027-02-22 15:40:51  GET /v1/rastreios/GIR-3388  200  cliente=loja-girassol',
      '2027-02-22 16:31:09  PAINEL chave criada  cliente=armarinho-dois-pontos  chave=...nova',
      '2027-02-22 16:35:44  GET /v1/rastreios/ADP-0419  401  cliente=nao-identificado',
      '2027-02-23 08:50:27  GET /v1/rastreios/ADP-0420  401  cliente=nao-identificado'
    ],

    documentacao: [
      { titulo: 'Consultar um rastreio',
        texto: 'Mostra onde está uma encomenda.',
        exemplo: 'GET https://api.rotaclara.example/v1/rastreios/{codigo}' },
      { titulo: 'Como enviar a chave',
        texto: 'Toda requisição precisa do cabeçalho `Authorization`, com a palavra `Bearer`, um espaço e a chave.',
        exemplo: 'Authorization: Bearer sua_chave_aqui' },
      { titulo: 'Validade da chave',
        texto: 'Cada chave vale **90 dias**, contados a partir do dia seguinte ao da criação. Criar uma chave nova não cancela a anterior.' },
      { titulo: 'Códigos de status',
        tabela: [
          ['200', 'OK: deu certo.'],
          ['401', 'Unauthorized (não autorizado): a chave não foi enviada, está errada, fora do formato ou não vale mais.'],
          ['404', 'Not Found (não encontrado): o endereço ou o item não existe.']
        ] }
    ],

    dicas: [
      'Teste a hipótese do cliente: quando a chave anterior foi criada e até quando ela vale?',
      'Monte a requisição exatamente como o site envia e leia o texto da resposta, não só o número.',
      'Compare o valor do cabeçalho que o site envia com o exemplo da documentação. Mude só isso e teste de novo.'
    ],

    solucao: {
      aconteceu: 'O rastreio parou porque, depois da mudança no código, o site passou a enviar a chave sem a palavra Bearer antes. As chaves estão válidas.',
      pista: 'A resposta foi 401 com o texto "O cabeçalho Authorization está fora do formato esperado". O site envia só a chave, e a documentação pede Bearer, um espaço e a chave. O erro começou na tarde de 22/02, no dia em que o programador mexeu no site. Com Bearer, a mesma chave dá 200.',
      descartei: 'Chave vencida: a anterior foi criada em 11/01/2027 e vale até 11/04/2027. Além disso, a chave nova deu o mesmo erro. API fora do ar: a Loja Girassol recebeu 200 às 15:40 do mesmo dia. Endereço errado: com o cabeçalho certo, ele responde 200.',
      resolver: 'Pedir ao programador do site que volte a enviar Bearer, um espaço e a chave no cabeçalho Authorization. Depois, testar e confirmar o 200. Não é preciso criar mais chaves.'
    },

    depois: {
      texto: 'Teste as duas chaves com `Bearer` antes: a nova e a anterior. As duas funcionam, e isso prova que nenhuma venceu.',
      dados: [['Valor no formato certo', 'Bearer arm_ficticia_nova']]
    }
  },

  /* ------------------------------ CHAMADO 10 ------------------------------ */
  {
    id: 'paginas-cedro',
    nivel: 'Transição',
    titulo: 'Estão faltando entregas na lista',
    cliente: 'Móveis Cedro',
    agora: '2027-03-02 17:10:00',

    explicacao: `Quando uma lista é grande, a API não manda tudo de uma vez. Ela divide o resultado em **páginas**, como um livro, e avisa na resposta quantas existem.

**Campo novo:** escreva a **resposta ao cliente**, em palavras comuns e com o próximo passo.`,

    termos: [
      ['Paginação', 'Divisão de uma lista grande em páginas.'],
      ['pagina', 'Neste caso, o número da página que veio na resposta.'],
      ['paginas', 'Neste caso, quantas páginas existem ao todo.']
    ],

    mensagem: `Oi, preciso de ajuda! Hoje despachamos 7 móveis e o nosso sistema só mostra 3. Cadê os outros 4? Foram extraviados?

Sempre funcionou direitinho. Na semana passada apareceu tudo certo! Os clientes estão me cobrando.`,

    dados: [
      ['Endereço que o cliente usa', 'https://api.rotaclara.example/v1/entregas?data=2027-03-02'],
      ['Chave do cliente (fictícia)', 'ced_ficticia_9h']
    ],

    api: {
      base: 'https://api.rotaclara.example',
      chaves: { 'ced_ficticia_9h': 'ativa' },
      respostas: [
        { metodo: 'GET', caminho: '/v1/entregas', quando: { data: '2027-03-02', pagina: /^1?$/ }, status: 200,
          corpo: { total: 7, pagina: 1, paginas: 3, entregas: ['CED-0701', 'CED-0702', 'CED-0703'] } },
        { metodo: 'GET', caminho: '/v1/entregas', quando: { data: '2027-03-02', pagina: '2' }, status: 200,
          corpo: { total: 7, pagina: 2, paginas: 3, entregas: ['CED-0704', 'CED-0705', 'CED-0706'] } },
        { metodo: 'GET', caminho: '/v1/entregas', quando: { data: '2027-03-02', pagina: '3' }, status: 200,
          corpo: { total: 7, pagina: 3, paginas: 3, entregas: ['CED-0707'] } },
        { metodo: 'GET', caminho: '/v1/entregas', quando: { data: '2027-02-24' }, status: 200,
          corpo: { total: 2, pagina: 1, paginas: 1, entregas: ['CED-0698', 'CED-0699'] } },
        { metodo: 'GET', caminho: '/v1/entregas', exige: ['data'], status: 200,
          corpo: { total: 0, pagina: 1, paginas: 0, entregas: [] } }
      ]
    },

    logs: [
      '2027-02-24 17:05:20  GET /v1/entregas?data=2027-02-24  200  total=2  enviadas=2  cliente=moveis-cedro',
      '2027-03-02 09:15:38  ENTREGA CED-0701 a CED-0707 registradas  cliente=moveis-cedro',
      '2027-03-02 16:20:11  GET /v1/entregas?data=2027-03-02&pagina=1  200  total=5  enviadas=3  cliente=loja-girassol',
      '2027-03-02 16:20:12  GET /v1/entregas?data=2027-03-02&pagina=2  200  total=5  enviadas=2  cliente=loja-girassol',
      '2027-03-02 16:45:03  GET /v1/entregas?data=2027-03-02  200  total=7  enviadas=3  cliente=moveis-cedro',
      '2027-03-02 16:58:47  GET /v1/entregas?data=2027-03-02  200  total=7  enviadas=3  cliente=moveis-cedro'
    ],

    documentacao: [
      { titulo: 'Listar entregas do dia',
        texto: 'Mostra as entregas de uma data. O parâmetro `data` é obrigatório.',
        exemplo: 'GET https://api.rotaclara.example/v1/entregas?data=2027-01-08' },
      { titulo: 'Páginas',
        texto: 'Cada resposta traz até **3 entregas**. Para ver as próximas, acrescente `&pagina=` e o número. Sem isso, a API manda a página 1.\n\nO campo `total` diz quantas entregas existem, e `paginas` diz quantas páginas é preciso ler.',
        exemplo: 'GET https://api.rotaclara.example/v1/entregas?data=2027-01-08&pagina=2' },
      { titulo: 'Como enviar a chave',
        texto: 'Toda requisição precisa do cabeçalho `Authorization`, com a palavra `Bearer`, um espaço e a chave.',
        exemplo: 'Authorization: Bearer sua_chave_aqui' }
    ],

    dicas: [
      'Leia todos os campos da resposta, não só a lista. Algum número combina com os 7 móveis?',
      'Por que funcionava na semana passada? Compare o total daquele dia com o de hoje nos logs.',
      'A Loja Girassol também tem mais de 3 entregas e vê todas. O que ela faz de diferente nos logs?'
    ],

    solucao: {
      aconteceu: 'Nenhuma entrega sumiu. A API manda até 3 entregas por página, e o sistema do cliente só lê a primeira. Como hoje foram 7, as outras 4 ficaram nas páginas 2 e 3.',
      pista: 'A resposta traz total 7, pagina 1 e paginas 3. Os logs mostram as 7 entregas registradas às 09:15. Na semana passada eram só 2, que cabiam em uma página, e por isso o problema não aparecia. A Loja Girassol pede pagina=1 e pagina=2 e recebe tudo.',
      resolver: 'Pedir a quem cuida do sistema do cliente que leia todas as páginas, da 1 até o número que vem em paginas. Depois, conferir se aparecem as 7. Como contorno, passar agora ao cliente a lista completa: CED-0701 a CED-0707.',
      cliente: `Olá! Pode ficar tranquilo: nada foi extraviado. As 7 entregas de hoje estão registradas, de CED-0701 a CED-0707.

Nosso sistema envia listas grandes em partes, com até 3 entregas em cada uma, e o de vocês está lendo só a primeira parte. Na semana passada não deu para perceber porque eram só 2 entregas.

Quem cuida do sistema de vocês precisa ajustá-lo para ler todas as partes. Posso enviar a instrução para essa pessoa. Enquanto isso, se precisar da situação de alguma entrega, me mande o código que eu consulto.`
    },

    depois: {
      texto: 'Acrescente `&pagina=2` e depois `&pagina=3` ao endereço e encontre as 4 entregas que faltavam.',
      dados: [['Endereço da página 2', 'https://api.rotaclara.example/v1/entregas?data=2027-03-02&pagina=2']]
    }
  },

  /* ------------------------------ CHAMADO 11 ------------------------------ */
  {
    id: 'frete-violao',
    nivel: 'Transição',
    titulo: 'O frete falha só em alguns pedidos',
    cliente: 'Casa do Violão',
    agora: '2027-03-09 11:25:00',

    explicacao: `Quando algo falha **só às vezes**, existe um padrão escondido. Compare os casos que funcionam com os que falham e procure o que eles têm de diferente.

Lembre: **mude uma coisa por vez**. Este chamado junta tudo, então aparecem os dois campos novos.`,

    termos: [
      ['Padrão', 'O que os casos com falha têm em comum.'],
      ['Reproduzir', 'Conseguir repetir a falha quando você quiser. É o que a equipe técnica mais precisa.'],
      ['Contorno', 'Saída temporária até a correção ficar pronta.'],
      ['Escalar', 'Passar o caso para a equipe técnica.']
    ],

    mensagem: `Olá! O cálculo de frete está maluco desde a semana passada: em alguns pedidos funciona, em outros dá erro. Não conseguimos entender.

Achamos que é o CEP de alguns clientes. Já perdemos duas vendas de caixa de som grande por causa disso.`,

    dados: [
      ['Um pedido que funcionou', 'https://api.rotaclara.example/v1/fretes?cep=00000-000&peso=8'],
      ['Um pedido que falhou', 'https://api.rotaclara.example/v1/fretes?cep=00000-111&peso=34'],
      ['Chave do cliente (fictícia)', 'vio_ficticia_3t']
    ],

    api: {
      base: 'https://api.rotaclara.example',
      chaves: { 'vio_ficticia_3t': 'ativa' },
      respostas: [
        { metodo: 'GET', caminho: '/v1/fretes', exige: ['cep'], quando: { peso: /^(3[1-9]|4\d|50)$/ }, status: 500,
          corpo: { erro: 'erro_interno', mensagem: 'Não foi possível concluir a operação.' },
          log: 'ERRO fretes: faixa de peso nao encontrada na tabela de preços' },
        { metodo: 'GET', caminho: '/v1/fretes', exige: ['cep'], quando: { peso: /^([1-9]|10)$/ }, status: 200,
          corpo: { faixa: 'de 1 a 10 kg', preco: 24.9, prazo_em_dias: 4 } },
        { metodo: 'GET', caminho: '/v1/fretes', exige: ['cep'], quando: { peso: /^(1[1-9]|2\d|30)$/ }, status: 200,
          corpo: { faixa: 'de 11 a 30 kg', preco: 46.5, prazo_em_dias: 4 } },
        { metodo: 'GET', caminho: '/v1/fretes', exige: ['cep', 'peso'], status: 400,
          corpo: { erro: 'valor_invalido', mensagem: 'O peso precisa ser um número inteiro de 1 a 50.' } }
      ]
    },

    logs: [
      '2027-03-01 15:33:20  GET /v1/fretes?cep=00000-111&peso=35  200  cliente=casa-do-violao  req-71a0',
      '2027-03-02 22:00:00  SISTEMA nova tabela de preços publicada',
      '2027-03-03 10:12:41  GET /v1/fretes?cep=00000-111&peso=12  200  cliente=casa-do-violao  req-7244',
      '2027-03-04 14:50:06  GET /v1/fretes?cep=00000-000&peso=42  500  cliente=casa-do-violao  req-72f1',
      '2027-03-04 14:50:06  ERRO fretes: faixa de peso nao encontrada na tabela de preços  req-72f1',
      '2027-03-08 16:21:15  GET /v1/fretes?cep=00000-000&peso=40  500  cliente=moveis-cedro  req-7480',
      '2027-03-08 16:21:15  ERRO fretes: faixa de peso nao encontrada na tabela de preços  req-7480',
      '2027-03-09 10:40:02  GET /v1/fretes?cep=00000-000&peso=8  200  cliente=casa-do-violao  req-74c5',
      '2027-03-09 10:58:37  GET /v1/fretes?cep=00000-111&peso=34  500  cliente=casa-do-violao  req-74d2',
      '2027-03-09 10:58:37  ERRO fretes: faixa de peso nao encontrada na tabela de preços  req-74d2'
    ],

    documentacao: [
      { titulo: 'Calcular um frete',
        texto: 'Devolve o preço e o prazo. `cep` e `peso` são obrigatórios. O peso é um número inteiro, **de 1 a 50 quilos**.',
        exemplo: 'GET https://api.rotaclara.example/v1/fretes?cep=00000-000&peso=8' },
      { titulo: 'Faixas de peso',
        tabela: [
          ['Leve', 'De 1 a 10 kg.'],
          ['Média', 'De 11 a 30 kg.'],
          ['Pesada', 'De 31 a 50 kg.']
        ] },
      { titulo: 'Frete calculado pelo suporte',
        texto: 'Se o cálculo automático falhar, o suporte pode calcular o frete à mão no painel interno. O cliente recebe o valor em até 1 hora.' },
      { titulo: 'Como enviar a chave',
        texto: 'Toda requisição precisa do cabeçalho `Authorization`, com a palavra `Bearer`, um espaço e a chave.',
        exemplo: 'Authorization: Bearer sua_chave_aqui' },
      { titulo: 'Códigos de status',
        tabela: [
          ['200', 'OK: deu certo.'],
          ['400', 'Bad Request (requisição inválida): falta uma informação ou ela não é aceita.'],
          ['500', 'Internal Server Error (erro interno do servidor): falha do nosso lado. Acione a equipe técnica e informe o identificador da requisição (`req-...`).']
        ] }
    ],

    dicas: [
      'Os dois exemplos do cliente têm CEP e peso diferentes. Repita o que falhou, trocando só o CEP. Depois, só o peso.',
      'Teste pesos cada vez mais próximos até achar onde a falha começa. Compare esse número com as faixas da documentação.',
      'Nos logs, em 01/03 um frete de 35 kg funcionava. O que aconteceu entre esse dia e a primeira falha?'
    ],

    solucao: {
      aconteceu: 'O cálculo falha para qualquer peso de 31 a 50 kg. A faixa pesada não é encontrada na tabela de preços do nosso sistema, provavelmente desde a nova versão publicada em 02/03. A requisição do cliente está certa.',
      pista: 'Com 30 kg a resposta é 200, e com 31 kg é 500. O erro nos logs diz "faixa de peso nao encontrada na tabela de preços". Em 01/03, um frete de 35 kg dava 200. A nova tabela foi publicada em 02/03, às 22:00, e as falhas vêm depois.',
      descartei: 'CEP: os dois CEPs funcionam com 8 kg e falham com 34 kg. Pedido inválido: a documentação aceita até 50 kg. Problema só deste cliente: a Móveis Cedro teve o mesmo erro com 40 kg.',
      resolver: `Escalar para a equipe técnica. Registro modelo:

**Problema:** o frete devolve erro 500 para pesos de 31 a 50 kg.
**Início:** depois de 02/03/2027, 22:00, quando a nova tabela foi publicada. Primeira falha nos logs: 04/03, 14:50.
**Como reproduzir:** GET /v1/fretes?cep=00000-000&peso=31 dá 500; com peso=30 dá 200.
**Erro nos logs:** faixa de peso nao encontrada na tabela de preços.
**Identificadores:** req-72f1, req-7480 e req-74d2.
**Impacto:** Casa do Violão e Móveis Cedro, com vendas perdidas. Até 30 kg funciona.
**Suspeita:** a faixa pesada ficou fora da nova tabela.

Como contorno, calcular à mão os fretes acima de 30 kg.`,
      cliente: `Olá! Encontrei o motivo, e a falha é nossa, não do CEP dos seus clientes. Desculpe pelas vendas perdidas.

O cálculo está falhando para produtos de 31 a 50 kg, como as caixas de som grandes. Até 30 kg, ele funciona normalmente. Já estou passando o caso para a nossa equipe técnica, com todos os detalhes.

Enquanto a correção não sai, me envie o CEP e o peso dos pedidos acima de 30 kg. Eu calculo o frete e respondo em até 1 hora. Aviso você assim que houver novidade.`
    },

    depois: {
      texto: 'Confirme o limite exato: envie com 30 kg e depois com 31 kg, sem mudar o CEP. Esse par de testes é o que a equipe técnica precisa para repetir a falha.',
      dados: [['Endereço que falha', 'https://api.rotaclara.example/v1/fretes?cep=00000-000&peso=31']]
    }
  }

];
