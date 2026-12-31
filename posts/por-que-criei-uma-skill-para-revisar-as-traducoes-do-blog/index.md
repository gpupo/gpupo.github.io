# Por que criei uma skill para revisar as traduções do meu blog

Published: 2026-12-31
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tecnologia
Content type: article
Canonical: https://www.gpupo.com/posts/por-que-criei-uma-skill-para-revisar-as-traducoes-do-blog/
Tags: Agentes de IA, Codex, Tradução, Escrita, Automação

---

Em um [artigo sobre segurança no vibe coding](/posts/vibe-coding-seguranca-minima-prototipo-produto/), escrevi sobre o que fazer quando um segredo, como uma chave de API, vai parar por engano no Git.

> Não basta apagá-lo do arquivo.

Na edição em espanhol do meu blog, a frase ficou assim.

> No lo borres del archivo.

Em português, eu dizia que apagar o segredo do arquivo era insuficiente. Em espanhol, eu pedia ao leitor que o deixasse lá. A correção foi pequena. *No basta con borrarla del archivo*, agora em referência à credencial.

No mesmo artigo, “Restaure o banco” virou *Restore the bank*. Essa é fácil de perceber. Já *No lo borres del archivo* é uma frase perfeitamente natural em espanhol. Eu poderia pedir a um agente de IA que melhorasse a redação daquele parágrafo e receber de volta, em ótimo espanhol, a mesma orientação errada.

## Comecei tentando melhorar a escrita

Escolhi [o texto em que conto por que prefiro começar pelo PostgreSQL](/posts/postgresql-primeiro-outro-servico-quando-houver-um-motivo/) e pedi ao Codex que preparasse três rascunhos. Queria ver como ficaria o mesmo artigo revisado com uma skill diferente em cada idioma.

Uma skill, nesse caso, é um conjunto de instruções que o agente consulta ao revisar um texto. Pode incluir exemplos e programas para conferir parte do trabalho.

Em português, experimentei a [Brazilian Humanizer](https://github.com/freitasbtw/brazilian-humanizer/tree/3621c284ec8be0a2f5f894351313af20dfc8fc2d), de Gabriel Freitas. Queria ver se ela pegava aquelas traduções literais do inglês que acabam entrando no português de quem escreve sobre tecnologia.

Para a edição em inglês, usei a [Unslop](https://github.com/badmuriss/unslop/tree/5b952238e282d1b85b0d1c9e492aedb8c1363cb4), de Murilo Moura. Aproveitei dela a ideia de separar a avaliação da reescrita. Posso pedir ao agente que aponte onde perdi o fio da história antes de lhe dar liberdade para mexer nos parágrafos.

Em espanhol, usei a [Humanamente](https://github.com/vicentealvarezasencio/humanamente/tree/1447b618301e4b17dc5f88335128ca2522964ca1), adaptação de Vicente Álvarez Asencio do trabalho de Siqi Chen. Dela aproveitei orientações sobre ritmo, pontuação e a maneira de me dirigir ao leitor em castelhano.

Há uma passagem nos três rascunhos que explica bem o que eu queria preservar. Cada serviço que instalo no meu homelab dá trabalho para alguém. Quem cuida dos backups, das atualizações e dos problemas sou eu.

| Rascunho | Como ficou a frase |
| --- | --- |
| Português | O departamento de operações tem exatamente uma pessoa. |
| Inglês | The operations department has a staff of one. |
| Espanhol | El departamento de operaciones soy yo. |

Na versão em espanhol, até a contagem de funcionários desapareceu. A piada sobreviveu.

## O que decidi colocar na minha skill

Decidi reunir o que aproveitei das três experiências numa skill minha, a `gpupo-editorial`. Criei um repositório para ela, com um guia para cada idioma. As regras sobre o que pode mudar numa revisão ficam num único arquivo, o `SKILL.md`.

Por exemplo, quero que o agente volte ao original em português sempre que revisar uma tradução do blog. Mesmo que eu já tenha revisado a edição em inglês e seja tentador usá-la como ponto de partida para a espanhola.

Isso me permite fazer dois pedidos diferentes. Posso pedir uma avaliação e receber os trechos que merecem atenção, com os motivos. Quando decido editar, o agente já sabe onde estão as fontes do site em Jekyll, como localizar o original pelo campo `translation_of` e o que precisa preservar em cada edição, dos links locais aos exemplos de código.

Pedi então que procurasse no acervo três artigos que precisassem de revisão urgente. Dessa vez, decidi corrigir diretamente os seis arquivos em inglês e espanhol. O artigo sobre segurança era um deles. Os outros dois me deram mais algumas regras.

No [guia bem-humorado dos serviços da AWS](/posts/amazon-web-services-in-plain-english/), a brincadeira é inventar um nome que explique o que cada serviço faz. Na edição em espanhol, o próprio Elastic Beanstalk tinha virado *Tallo de frijoles elástico*. Agora a skill orienta o agente a conferir o nome do produto no título da seção. A liberdade de tradução fica para o apelido que inventei logo abaixo.

No [artigo sobre perguntas para fazer ao recrutador](/artigos/27-perguntas-valiosas-para-fazer-ao-recrutador-durante-a-entrevista/), o título começava com *Preguntas que debe hacer un reclutador*. O candidato tinha perdido a vez de perguntar. E, quando finalmente chegava à pergunta sobre plantão, encontrava *¿Hay un cambio?*.

O título agora começa com *Qué preguntarle al reclutador* e a pergunta é *¿Hay guardias?*. Incluí nas instruções da skill a conferência de quem faz a pergunta e a quem ela se dirige, inclusive no título e na descrição que aparecem nas buscas.

## Tirei uma palavra para ver o que acontecia

Alguns desses erros viraram testes de regressão. A skill ganhou um pequeno programa em Python que compara versões do texto. Com a opção `--original-pt`, ele procura combinações suspeitas, como encontrar “não basta apagar” no original e uma ordem para não apagar na tradução.

Nas seis traduções antigas, o programa emitiu 30 alertas. Nas revisadas, zero. Algumas frases geraram mais de um aviso, e eu tinha acabado de usar esses mesmos artigos para definir o que o programa deveria procurar.

Voltei ao rascunho em espanhol do artigo sobre PostgreSQL. Lá está uma informação importante para entender por que instalei o ClickHouse.

> Yo no tenía millones de trazas en casa.

Em uma cópia em memória, tirei o *no* e rodei a comparação de novo.

> Yo tenía millones de trazas en casa.

Zero alertas.

Os milhões de registros eram parte do problema que os mantenedores do Langfuse precisavam resolver. Eu só queria atualizar o Langfuse. A versão nova exigia o ClickHouse e, para continuar hospedando a aplicação em casa, aceitei o trabalho de manter mais um banco de dados.

Se eu fosse revisar essa tradução com alguém que só lê espanhol, começaria pedindo que lesse o trecho e me dissesse por que instalei o ClickHouse. Se a resposta fosse “porque você tinha milhões de traces em casa”, eu saberia onde voltar no texto.
