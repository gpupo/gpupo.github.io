# Além dos copilotos: como pensar em agentes de IA

Published: 2025-07-16
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tecnologia
Content type: article
Canonical: https://www.gpupo.com/posts/agentes-de-ia-alem-dos-copilotos/
Tags: IA, Agentes, Automação, Arquitetura

---

Se peço a um copiloto que sugira uma resposta a um chamado, cabe a mim decidir o que fazer com ela. E se eu pedir ao sistema que acompanhe o chamado, consulte o histórico e decida se precisa encaminhá-lo a alguém?

Eu usaria o termo *agente* quando o sistema observa o resultado de uma ação e decide o próximo passo em função do objetivo que recebeu. Essa diferença muda o que preciso registrar e quais permissões faz sentido conceder.

<figure class="editorial-photo">
  <a href="https://commons.wikimedia.org/wiki/File:An_agent_in_its_environment._The_agent_takes_sensory_input_from_the_environment,_and_produces_as_output_actions_that_affect_it._The_interaction_is_usually_an_ongoing,_non-terminating_one..PNG">
    <img src="/assets/images/referencias-wikipedia/agente-ambiente.png" alt="Duas caixas, agente e ambiente, conectadas por setas de entrada sensorial e saída de ações." width="312" height="196" loading="lazy" decoding="async">
  </a>
  <figcaption>Esquema conceitual de interação entre agente e ambiente: recebe informação e produz ações. O desenho ajuda a visualizar o ciclo, sem especificar uma arquitetura de LLM. Autoria: Lyesice. <a href="https://commons.wikimedia.org/wiki/File:An_agent_in_its_environment._The_agent_takes_sensory_input_from_the_environment,_and_produces_as_output_actions_that_affect_it._The_interaction_is_usually_an_ongoing,_non-terminating_one..PNG">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0">CC BY-SA 3.0</a>. Cópia otimizada.</figcaption>
</figure>

## Um modelo simples

Para analisar um agente, começo por quatro partes.

Como referência conceitual, [CoALA organiza arquiteturas de agentes](https://www.bpstrat.com.br/post/cognitive-architecture-md/) em componentes de memória, ações e processo de decisão.

### Modelo

É o componente que interpreta a solicitação, organiza uma estratégia e decide qual passo tentar. O modelo não precisa executar tudo sozinho. Ele precisa receber contexto suficiente e operar dentro de limites conhecidos.

### Percepção e estado

O agente precisa saber quando agir e o que já aconteceu. Um evento, uma mensagem, uma mudança em um sistema ou uma tarefa criada pode iniciar o fluxo. O estado registra entradas, decisões, resultados e pendências.

Se o agente não registra que já encaminhou o chamado, pode encaminhá-lo de novo na próxima execução. Se o estado estiver desatualizado, pode tratar como aberto um chamado que alguém já resolveu.

### Ferramentas

São as interfaces que conectam o agente ao mundo real: APIs, banco de dados, sistema de arquivos, terminal, CRM ou agenda. Cada ferramenta deveria declarar claramente o que faz, quais parâmetros aceita e quais efeitos colaterais produz.

Quando essas integrações precisam ser descobertas e reutilizadas por aplicações diferentes, o [Model Context Protocol (MCP)](/artigos/mcp/) oferece uma interface comum. Ele padroniza parte da conexão, mas não substitui autorização, confirmação e auditoria.

### Limites

Autonomia não elimina governança. Eu definiria permissões, limites de custo, tempo máximo, ações que exigem confirmação e uma forma de interromper o fluxo. Também registraria cada chamada para que uma decisão pudesse ser auditada depois.

## Onde os agentes fazem sentido

Agentes podem ajudar em atendimento, triagem, análise de dados, manutenção de sistemas e automações internas. Eles são mais interessantes quando há várias decisões repetitivas e uma pessoa não precisa aprovar cada passo.

Isso não significa que todo processo deva ser entregue a uma cadeia de agentes. Uma regra determinística é mais fácil de testar quando resolve o problema. Eu usaria IA onde a entrada é variável, a interpretação é relevante e existe uma forma segura de verificar a saída.

Sistemas multiagentes podem dividir planejamento, execução e revisão. A divisão ajuda quando cada papel tem contexto, ferramentas e critérios de sucesso diferentes. Ela também aumenta a complexidade de coordenação, observabilidade e diagnóstico.

## Começar pequeno

Eu começaria por uma tarefa reversível e de baixo impacto. No caso dos chamados, deixaria o agente sugerir a equipe de destino e pediria a uma pessoa que confirmasse o encaminhamento. Antes de dispensar essa confirmação, verificaria se o fluxo termina, se consigo reconstruir cada decisão e se há como corrigir um erro.
