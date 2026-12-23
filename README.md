# Plantão de API

Simulador de chamados de suporte, em português, para aprender API do zero e na prática.

Você recebe a mensagem de um cliente, investiga, escreve o que descobriu e só então vê a solução modelo. Não há múltipla escolha.

API é o jeito de um sistema pedir algo a outro. Um site de loja, por exemplo, usa a API da transportadora para mostrar onde está uma encomenda.

**Tudo é simulado.** As empresas, as chaves e os endereços são inventados, e nenhuma requisição sai do navegador.

## Como usar

1. Abra https://alvarogabandim.github.io/plantao-de-api/ no computador ou no celular. Se preferir, baixe a pasta e abra o arquivo `index.html`. Não precisa instalar nada.
2. Comece pela **Aula 0**. Ela resolve um chamado inteiro com você, passo a passo, e ensina a escrever o diagnóstico.
3. Escolha um chamado e leia a explicação e a mensagem do cliente.
4. Investigue com as três ferramentas:
   - **Requisição:** monte o pedido e veja a resposta, como no Postman (programa usado para testar APIs).
   - **Logs:** registros do que aconteceu no sistema.
   - **Documentação:** o manual da API.
5. Se travar, peça uma dica por vez.
6. Escreva o que aconteceu, qual pista mostrou isso e como resolver. No nível Trainee, cada pergunta traz um modelo de frase.
7. Compare com a solução modelo e marque: acertei, acertei em parte ou errei.

O que você errou ou acertou em parte volta depois de 2 dias, com os campos vazios. O progresso fica salvo só no navegador que você usou.

## Chamados (nível Trainee)

| Chamado | Cliente fictício |
|---|---|
| O rastreio parou de funcionar | Loja Girassol |
| Os pedidos sumiram do sistema | Papelaria Nuvem |
| O frete não calcula | Café Serrano |
| O relatório não abre | Livraria Ipê Azul |
| A consulta de coletas dá erro | Bicicletaria Pedal Leve |
| O botão de cancelar não funciona | Pet Shop Patinhas |
| O rastreio funciona, para e volta | Mercadinho Boa Praça |
| A lista de entregas vem vazia | Ótica Boa Vista |

## De Trainee para Júnior

Esta etapa começa pela **Aula 1**, um tutorial curto sobre o que muda no jeito de pensar: separar fato de suposição, levantar hipóteses, mudar uma coisa por vez, medir o impacto e responder ao cliente.

Depois vêm 3 chamados com menos ajuda. Os modelos de frase dão lugar a perguntas, e aparecem dois campos novos: o que você descartou e a resposta ao cliente.

| Chamado | Cliente fictício |
|---|---|
| A chave venceu de novo | Armarinho Dois Pontos |
| Estão faltando entregas na lista | Móveis Cedro |
| O frete falha só em alguns pedidos | Casa do Violão |

Os níveis Júnior e Pleno virão depois.

## Como adicionar um chamado

Os chamados ficam em [`chamados.js`](chamados.js), separados do código.

1. Abra `chamados.js` em um editor de texto.
2. Copie um chamado inteiro, do `{` ao `}`, e cole depois do último. Coloque uma vírgula entre os dois.
3. Troque o `id` por um nome único, sem espaço nem acento.
4. Troque os textos e as respostas da API.
5. Salve e recarregue a página. Se faltar algo, ela mostra o que corrigir.

| Campo | O que colocar |
|---|---|
| `id` | Nome único. Não mude depois, porque o progresso depende dele |
| `nivel` | `Trainee`, `Transição`, `Júnior` ou `Pleno` |
| `titulo`, `cliente`, `mensagem` | O que aparece no chamado |
| `agora` | Data e hora fictícias, como `2026-12-10 09:20:00` |
| `explicacao` | Só o necessário para este chamado |
| `termos` | Opcional. Palavras novas e o que significam |
| `dados` | Opcional. Endereço e chave que o cliente informou |
| `api` | Como a API simulada responde (veja abaixo) |
| `logs` | Uma linha de texto por acontecimento |
| `documentacao` | Blocos com `titulo` e, se quiser, `texto`, `exemplo` e `tabela` |
| `dicas` | Da mais geral para a mais específica |
| `solucao` | `aconteceu`, `pista` e `resolver`. Opcionais: `descartei` e `cliente`, que criam mais uma pergunta cada |
| `depois` | Opcional. Algo para testar depois da solução |

Exemplo do campo `api`:

```js
api: {
  base: 'https://api.exemplo.example',          // começo do endereço
  chaves: { 'chave_ficticia': 'ativa' },        // 'ativa' é aceita; qualquer outra palavra é recusada com 401
  respostas: [                                  // vale a primeira que combinar
    { metodo: 'GET', caminho: '/v1/itens/10', status: 200, corpo: { item: 10 } },
    { metodo: 'GET', caminho: '/v1/itens/*', status: 404, corpo: { erro: 'item_nao_encontrado' } }
  ]
}
```

O `*` aceita qualquer texto naquele pedaço do endereço. Endereço fora da lista recebe 404 automaticamente, e método fora da lista recebe 405.

Uma resposta também pode ter estes campos opcionais:

| Campo | Para que serve |
|---|---|
| `exige: ['cep']` | Parâmetros obrigatórios. Se faltar algum, a resposta é 400 |
| `quando: { situacao: 'entregue' }` | Só vale se o parâmetro tiver esse valor |
| `chave: 'chave_ficticia'` | Só vale para quem usar essa chave |
| `segundos: [25, 59]` | Só vale nesse trecho de cada minuto, para falhas que vão e voltam |
| `log: 'texto'` | Cria uma linha extra nos logs |

Use sempre nomes, chaves e endereços inventados. Endereços terminados em `.example` são reservados para exemplos e não pertencem a ninguém.

## Como o projeto está organizado

| Arquivo | O que faz |
|---|---|
| `index.html` | Base da página |
| `estilo.css` | Visual, celular e modo escuro |
| `chamados.js` | Textos e dados dos chamados |
| `aula.js` | Passos das aulas guiadas |
| `simulador.js` | Faz o papel da API e decide a resposta |
| `app.js` | Telas, dicas, respostas e progresso |
| `fontes/` | Fontes Archivo e IBM Plex, com as licenças |

Feito com HTML, CSS e JavaScript puros.

## Feito com apoio de IA

O código e os textos foram feitos com apoio de inteligência artificial (Claude Code). A ideia, as regras, os casos e as decisões do projeto são meus, e uso o simulador para estudar.
