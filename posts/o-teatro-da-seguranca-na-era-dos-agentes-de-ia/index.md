# O teatro da segurança na era dos agentes de IA

Published: 2026-12-09
Author: Gilmar Pupo
Editorial: tecnologia
Content type: article
Canonical: https://www.gpupo.com/posts/o-teatro-da-seguranca-na-era-dos-agentes-de-ia/
Tags: Agentes de IA, Segurança da informação, Governança, Engenharia de software, Automação

---

**Quando tudo exige autorização, autorizar pode deixar de ser uma decisão e passar a ser um hábito.**

Em uma conversa recente de consultoria sobre segurança da informação, discutíamos mecanismos para controlar as conexões estabelecidas pelos servidores de uma empresa.

Uma possibilidade seria adotar uma política restritiva: inventariar as conexões necessárias, estabelecer permissões explícitas e bloquear comportamentos não autorizados. Do ponto de vista técnico, a proposta fazia sentido.

Mas imagine o administrador responsável por avaliar cada exceção. Um servidor precisa atualizar uma dependência. Uma aplicação precisa consultar um serviço externo. Uma integração precisa acessar outro endereço.

A primeira solicitação recebe atenção. Depois de muitas interrupções, existe o risco de o administrador passar a aprovar apenas para voltar ao trabalho anterior. Esse é um cenário que a proposta precisa considerar, não um comportamento que observei ou medi naquela empresa.

O mecanismo pode continuar produzindo registros de aprovação enquanto perde justamente aquilo de que depende: a qualidade da decisão humana.

<figure class="editorial-photo">
  <img src="/assets/images/o-teatro-da-seguranca-na-era-dos-agentes-de-ia.webp" alt="Operadora com fone diante do computador, com notificações apagadas ao fundo e um cartão triangular de alerta em destaque sobre a mesa." width="1600" height="900" loading="eager" decoding="async">
  <figcaption>Ilustração editorial gerada por IA para este artigo.</figcaption>
</figure>

## O teatro da segurança

Bruce Schneier utiliza a expressão *security theater* para descrever medidas que parecem oferecer segurança sem produzir a proteção que sugerem. Em uma [conversa sobre o conceito][schneier], ele distingue a aparência do resultado efetivo.

Isso não significa que toda medida visível seja inútil, nem que um controle inconveniente seja necessariamente teatro. Um bloqueio pode reduzir riscos mesmo sendo trabalhoso. O problema aparece quando tratamos a presença do controle como evidência suficiente de sua efetividade.

Na tecnologia, considero sinais para investigação:

- alertas ignorados de maneira recorrente;
- autorizações aprovadas sem análise;
- relatórios que não orientam decisões;
- políticas que estimulam atalhos;
- auditorias que verificam formalidades sem examinar seus efeitos;
- indicadores que contabilizam atividades sem avaliar resultados.

Existem registros, confirmações e responsáveis. Mas como as pessoas se comportam diante do mecanismo? E que proteção ele continua oferecendo quando elas deixam de analisar cada solicitação?

## A portaria que pergunta demais

Imagine uma portaria que solicita autorização ao morador para cada entrada. Inicialmente, ele verifica as solicitações.

Agora inclua as movimentações habituais de funcionários, entregas previamente autorizadas e manutenções recorrentes. O telefone toca várias vezes ao dia. Para reduzir as interrupções, o morador pode começar a autorizar sem conferir ou pedir que parem de telefonar.

Nesse exemplo, a portaria pede ao morador o mesmo esforço para conferir uma entrega já agendada e uma visita inesperada.

Não basta atribuir o resultado à falta de cuidado do morador. É preciso avaliar o volume, a relevância e o contexto de cada pedido.

## O comportamento humano faz parte da arquitetura

Podemos projetar um mecanismo supondo que todos os alertas serão analisados e todas as autorizações serão compreendidas. Na operação, essas tarefas competem com outras responsabilidades.

A habituação a avisos de segurança tem evidência experimental. O estudo [*The Fog of Warnings*, apresentado no SOUPS 2019][fog-warnings], investigou como notificações não essenciais podem interferir na atenção dada a avisos de segurança. Ele ajuda a compreender o risco de repetição, mas não mede diretamente a aprovação de comandos de agentes.

Também seria inadequado explicar toda decisão ruim por fadiga. Um [estudo de reações a avisos em navegadores][browser-warnings] encontrou razões variadas para seguir ou ignorar alertas, sem uma única causa dominante.

Minha interpretação para os agentes é que devemos considerar tanto a repetição quanto a compreensão do pedido. Reduzir a quantidade de confirmações não resolve uma autorização que continua impossível de avaliar.

## Meu próprio comportamento diante dos agentes

Encontro essa contradição no trabalho cotidiano com agentes de IA. Dependendo da ferramenta e de sua configuração, uma sessão pode incluir pedidos para acessar recursos, executar comandos, instalar dependências ou usar a rede.

Individualmente, um pedido pode parecer razoável. Em sequência, as confirmações podem transformar o operador numa espécie de aprovador profissional.

Já me vi utilizando agentes em modos de execução irrestrita, informalmente chamados de *YOLO mode*, para evitar essa sequência. O nome não descreve uma configuração universal: as permissões efetivas dependem da ferramenta e do ambiente.

Não interpreto minha experiência como prova de que os controles são desnecessários. Ela mostra um incentivo que considero preocupante: remover as interrupções pode vir acompanhado de conceder capacidades muito superiores às necessárias.

Essa troca precisa ser explícita. Quero preservar a fluidez sem entregar ao agente acesso a recursos que não pertencem à atividade.

## Aprovação não é necessariamente supervisão

Um comando pode ser apresentado corretamente e ainda oferecer pouco contexto sobre suas consequências. Para avaliá-lo, talvez seja necessário conhecer as credenciais disponíveis, o estado da aplicação, os arquivos alcançados e os efeitos indiretos dos programas executados.

Se o pedido apenas mostra uma linha de comando, o operador possui informação suficiente para decidir?

O agente solicitou, o humano autorizou e o registro foi produzido. Isso demonstra que houve uma confirmação, mas não necessariamente uma decisão informada.

A presença humana precisa vir acompanhada de contexto, conhecimento, autoridade e tempo para exercer julgamento. Uma aprovação útil mostra o alvo, o alcance, as consequências relevantes e as possibilidades de recuperação. Há também ocasiões em que a pessoa entra no fluxo para fornecer informação ou conhecimento especializado.

## A segurança precisa estar na arquitetura

Parte das decisões pode acontecer antes da execução, pela definição do ambiente e das capacidades autorizadas.

Um agente de desenvolvimento pode modificar um repositório, executar testes e instalar dependências dentro de limites conhecidos, sem receber credenciais de produção ou acesso aos documentos pessoais do operador.

A [OWASP trata o excesso de funcionalidade, permissões e autonomia como componentes do risco de agência excessiva][excessive-agency]. Sua orientação inclui limitar capacidades e aplicar autorizações nos sistemas que executam as ações, em vez de confiar apenas no julgamento do modelo.

Eu usaria mecanismos como estes conforme a exposição do projeto:

| Mecanismo | Finalidade e limite relevante |
|---|---|
| Isolamento | Limitar o alcance da execução; arquivos montados e credenciais ainda precisam ser controlados |
| Privilégio mínimo | Conceder apenas as capacidades exigidas pela tarefa |
| Segmentação de rede | Restringir o acesso a outros sistemas |
| Políticas de saída | Delimitar destinos externos e exceções |
| Credenciais temporárias e restritas | Limitar a duração e o alcance de acessos |
| Ambientes descartáveis | Recriar o ambiente após alterações indesejadas; isso não desfaz dados já transmitidos |
| Registros protegidos de execução | Apoiar investigação e revisão posterior |
| Aprovações seletivas | Reservar a intervenção humana para decisões relevantes |

Nenhum mecanismo isolado oferece proteção absoluta. Até um teste ou uma instalação pode executar código arbitrário; o nome da operação não define seu risco. O conjunto precisa limitar arquivos, segredos, rede e serviços acessíveis.

A liberdade de execução pode existir dentro de uma fronteira de acesso restrita.

## Não basta controlar quem entra

Na conversa sobre os servidores, o interesse estava nas conexões iniciadas por eles. Esse lado do tráfego importa porque um sistema pode transmitir dados ou acessar serviços externos mesmo quando as conexões de entrada estão bem delimitadas.

Em um ambiente de agentes, consultar APIs, baixar dependências e buscar documentos pode fazer parte da tarefa. Não seria útil tratar toda saída como incidente, nem autorizar qualquer destino por padrão.

Eu começaria identificando as comunicações esperadas e definindo como avaliar as exceções. Uma atualização recorrente não deveria exigir a mesma investigação de um envio de dados para um destino desconhecido.

Autorizar um domínio também não basta para validar toda operação realizada nele. Serviços legítimos podem receber informações que o agente não tinha autorização para transmitir. Destino, finalidade, identidade utilizada e dados envolvidos precisam entrar na decisão.

O objetivo é ter visibilidade e restrições sobre o comportamento, não apenas uma fila maior de pedidos.

## Quando um agente supervisiona outro agente

Vejo uma possibilidade de usar agentes para organizar evidências, correlacionar eventos e explicar por que uma situação merece atenção. Em vez de centenas de notificações isoladas, o administrador poderia receber um conjunto contextualizado para investigar.

Ainda assim, o supervisor pode interpretar um evento incorretamente ou ser influenciado pelo material analisado. A [OWASP descreve a injeção indireta de instruções por conteúdo externo][prompt-injection]. Minha aplicação desse risco aqui é tratar mensagens, documentos e registros de execução como dados potencialmente hostis, inclusive para o agente que os revisa.

Eu separaria a interpretação das evidências da aplicação das restrições. Políticas obrigatórias devem ser impostas fora do modelo, em componentes que ele não possa modificar. O supervisor tampouco deveria conseguir conceder a si mesmo novos privilégios.

Seria necessário avaliar o que ele detecta, o que deixa passar e a qualidade das justificativas. Substituir uma pessoa que aprova tudo por um modelo que faz o mesmo não resolve o problema.

## Projetar diferentes níveis de autonomia

Não considero suficiente escolher entre execução bloqueada e acesso irrestrito. Prefiro classificar as operações por impacto, reversibilidade, alcance e recursos envolvidos.

| Operação | Política possível, dentro de um ambiente previamente delimitado |
|---|---|
| Ler arquivos autorizados | Execução automática, respeitando a classificação dos dados |
| Executar testes isolados | Execução automática, sem segredos ou acessos desnecessários |
| Alterar código numa área de trabalho | Execução com registro e possibilidade de revisão |
| Instalar dependências | Conforme política de origens e execução do ambiente |
| Abrir conexões externas | Conforme destino, finalidade e dados transmitidos |
| Acessar informações sensíveis | Autorização específica para a finalidade |
| Alterar produção | Revisão e aprovação explícitas |
| Executar operações irreversíveis | Controle reforçado e confirmação informada |
| Mudar políticas de segurança | Autorização independente do agente executor |

São exemplos, não uma política pronta para toda organização. Uma leitura pode expor um segredo; uma alteração aparentemente reversível pode acionar uma integração com efeitos externos.

O princípio é evitar submeter consequências diferentes ao mesmo ritual. A intervenção precisa corresponder àquilo que o operador consegue avaliar e ao que está em jogo.

## Como avaliar se um controle funciona?

Eu observaria o que acontece depois de um alerta ou pedido de autorização.

- Quais alertas levaram a intervenções relevantes?
- Quais pedidos poderiam ser resolvidos por uma política prévia?
- Quanto contexto e tempo são necessários para compreender uma solicitação?
- Com que frequência os usuários contornam ou desativam o controle, e por quê?
- Qual o alcance de uma execução indevida dentro do ambiente autorizado?
- Quanto tempo leva para detectar, conter e recuperar um incidente?

Também avaliaria falhas que não geraram alerta. A ausência de notificações não demonstra segurança, e reduzir seu volume pode ocultar eventos relevantes.

Uma avaliação também precisa acompanhar o que foi feito com os achados confirmados. Discuto como medir esse trabalho, da decisão à correção verificada, em [Encontrar problemas deixou de ser o problema](/posts/encontrar-problemas-deixou-de-ser-o-problema/).

## O dilema da automação

À medida que automatizamos a execução, podemos deslocar trabalho para a supervisão. No cenário que estou discutindo, ela exige compreender exceções e consequências de ações que o operador não acompanha passo a passo.

Se um agente consegue executar muitas operações em sequência, não faz sentido presumir que uma pessoa conseguirá analisar individualmente todas elas com a mesma velocidade. É uma hipótese de gargalo que eu verificaria ao avaliar o fluxo real de trabalho.

A alternativa não é simplesmente retirar o humano. É delimitar o que pode acontecer automaticamente, oferecer informação útil nas exceções e testar se o processo de revisão continua viável.

## A atenção humana como recurso de segurança

Na engenharia, administramos processamento, memória, armazenamento, largura de banda e disponibilidade. Considero necessário tratar a atenção humana como outro recurso limitado.

Uma solicitação possui custo. Um alerta irrelevante compete com uma situação importante. Por isso, eu automatizaria operações delimitadas por políticas e reservaria a intervenção humana para decisões em que seu julgamento possa alterar o resultado.

Algumas interrupções são necessárias. Algumas operações precisam ser bloqueadas, independentemente de uma aprovação rápida.

O objetivo é fazer cada interrupção carregar uma decisão compreensível. Antes de acrescentar outra confirmação ao fluxo, eu perguntaria: o que a pessoa consegue verificar aqui que o sistema ainda não conseguiu limitar por arquitetura?

[schneier]: https://www.schneier.com/news/archives/2021/07/going-meta-a-conversation-and-ama-with-bruce-schneier.html "Bruce Schneier — conversa sobre segurança e security theater"
[fog-warnings]: https://www.usenix.org/conference/soups2019/presentation/vance "The Fog of Warnings — SOUPS 2019"
[browser-warnings]: https://blues.cs.berkeley.edu/publications/an-experience-sampling-study-of-user-reactions-to-browser-warnings-in-the-field-chi-18/ "An Experience Sampling Study of User Reactions to Browser Warnings in the Field — CHI 2018"
[excessive-agency]: https://genai.owasp.org/llm2026/llm032026-excessive-agency/ "OWASP Gen AI Security Project — Excessive Agency"
[prompt-injection]: https://genai.owasp.org/llm2026/llm012026-prompt-injection/ "OWASP Gen AI Security Project — Prompt Injection"
