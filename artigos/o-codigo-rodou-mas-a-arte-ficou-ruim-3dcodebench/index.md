# O código rodou, mas a arte ficou ruim: o que o 3DCodeBench revela sobre IA e modelagem 3D

Published: 2026-08-06
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tecnologia
Content type: article
Canonical: https://www.gpupo.com/artigos/o-codigo-rodou-mas-a-arte-ficou-ruim-3dcodebench/
Tags: Inteligência Artificial, Modelos de linguagem, Agentes de IA, Blender, 3D, Benchmarks

---

Meu filho e eu estávamos olhando os objetos 3D que alguns modelos de linguagem conseguiram construir. Como criador de conteúdo, eu já via ali um assunto interessante. Meu filho fez cara feia à ideia de usar IA para fazer arte em 3D.

<figure class="editorial-photo">
  <img src="/assets/images/o-codigo-rodou-mas-a-arte-ficou-ruim-3dcodebench/utah-teapot.webp" alt="Bule cinza modelado em três dimensões sobre uma superfície refletora." width="1280" height="847" loading="lazy" decoding="async">
  <figcaption>Bule de Utah, modelo de referência em computação gráfica. Dhatfield / <a href="https://commons.wikimedia.org/wiki/File:Utah_teapot_simple_2.png">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Cópia em WebP, sem recorte.</figcaption>
</figure>

Abrimos o [3DCodeBench](https://www.3dcodebench.com/), um benchmark de pesquisadores do Google DeepMind, do Google Research e da University of Southern California. Alguns objetos lembravam a referência, mas havia peças soltas, como se cada uma tivesse sido desenhada sem levar em conta onde as outras ficavam.

Comecei a entender a cara feia do meu filho. Quis saber como o teste avaliava um objeto desses.

## O que o 3DCodeBench mede

Na modelagem procedural, posso definir em código a altura do assento de uma cadeira e usar essa medida para calcular o comprimento das pernas. Se eu mudar a altura e executar o programa de novo, as pernas acompanham a mudança.

No [estudo do 3DCodeBench](https://arxiv.org/abs/2606.01057), o modelo recebe uma descrição ou imagens de referência e escreve um script Python para construir o objeto no Blender 5.0. São 212 categorias, de utensílios a animais. Os scripts de referência têm mediana de 387 linhas e média de 531.

O projeto também oferece o 3DCodeData, com 12.720 instâncias, código para Blender, arquivos GLB e quatro renderizações por instância. O [repositório no GitHub](https://github.com/gaoypeng/3dcodebench) reúne o código do benchmark e as instruções para reproduzir os testes.

Um peixe com as nadadeiras soltas ainda pode passar no primeiro dos quatro critérios.

- **Executabilidade:** o código roda no Blender e produz uma malha não vazia?
- **Similaridade visual:** as renderizações se parecem com as imagens de referência segundo SigLIP-2 e DINOv3?
- **Similaridade geométrica:** a malha se aproxima da referência segundo Chamfer Distance e Uni3D?
- **Preferência humana:** qual resultado as pessoas preferem quando comparam duas alternativas na 3DCodeArena?

## O que muda quando as pessoas escolhem

Consultei a tabela de geração de objetos 3D a partir de texto em uma única tentativa em 6 de agosto de 2026. A pontuação Elo muda conforme chegam novos votos.

| Modelo | Execução no Blender | Elo de preferência humana |
| --- | ---: | ---: |
| GPT-5.5 | 87,3% | 1167 |
| Gemini 3.1 Pro | 69,3% | 1149 |
| Gemini 3.5 Flash | 41,0% | 1112 |
| Claude Opus 4.7 | 88,1% | 1008 |

O Claude Opus 4.7 teve uma taxa de execução um pouco maior que a do GPT-5.5 e uma pontuação Elo menor. Já o Gemini 3.5 Flash ficou à frente do Claude na preferência humana, embora menos da metade dos scripts tenha rodado. Para interpretar esses votos, preciso lembrar que só dá para comparar os objetos que os programas conseguiram produzir.

## O que melhorou com uma nova tentativa

Em um experimento, quando o script falhava, o modelo recebia o código anterior e o traceback do Blender. Com até duas novas tentativas, a taxa de execução agregada passou de 70,2% para 97,4%, um ganho de 27,2 pontos percentuais. Boa parte das correções envolvia chamadas incompatíveis com a API do Blender 5.0.

Em outro experimento, os pesquisadores usaram Codex CLI, Claude Code, Gemini CLI e Antigravity para escrever, executar e editar os scripts. O que aconteceu nos casos em que o código já rodava e também rodou com o agente? As variações médias foram pequenas. A similaridade visual medida pelo SigLIP-2 variou −0,010, a distância de Chamfer, +0,001, e a similaridade medida pelo Uni3D, −0,003.

## Onde eu olharia depois de executar o script

Eu giraria a cadeira. De frente, uma perna pode parecer presa ao assento. De lado, pode aparecer um vão entre as duas peças. Os autores mostram exemplos de partes desconectadas e relatam que aumentar o número de vistas de referência até quatro trouxe ganhos inconsistentes depois das primeiras vistas.

Eu usaria o código gerado para experimentar proporções e automatizar peças repetidas. Antes de aproveitar o resultado em uma cena, conferiria as junções por vários ângulos.

As referências vêm de geradores procedurais do Infinigen. Reconstruir esses objetos é uma tarefa bem delimitada. A votação entre duas formas diz pouco sobre intenção artística, estilo ou o papel de uma peça na composição de uma cena.

Voltei à cara feia do meu filho. Eu estava acompanhando o que o programa conseguia fazer. Ele já estava olhando para o que tinha ficado na tela. E a arte ainda podia estar ruim.

### Referências

- [3DCodeBench — página do projeto](https://www.3dcodebench.com/)
- [Paper no arXiv: 3DCodeBench: Benchmarking Agentic Procedural 3D Modeling Via Code](https://arxiv.org/abs/2606.01057)
- [Código-fonte e instruções de reprodução](https://github.com/gaoypeng/3dcodebench)
- [3DCodeArena e leaderboard](https://www.3dcodebench.com/leaderboard)
