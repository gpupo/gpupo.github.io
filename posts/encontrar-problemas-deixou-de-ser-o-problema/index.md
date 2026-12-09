# Encontrar problemas deixou de ser o problema

Published: 2026-12-09
Author: Gilmar Pupo
Editorial: tecnologia
Content type: article
Canonical: https://www.gpupo.com/posts/encontrar-problemas-deixou-de-ser-o-problema/
Tags: Agentes de IA, Consultoria, Engenharia de software, Segurança da informação, Gestão de fluxo

---

**Quando a capacidade de diagnosticar cresce mais rapidamente do que a capacidade de resolver, a inteligência artificial pode se transformar em uma fábrica de pendências.**

Durante boa parte da minha carreira, encontrar problemas em sistemas exigia esforço considerável: investigar comportamentos, compreender arquiteturas, analisar registros, reproduzir falhas e estudar dependências. Parte do valor de uma consultoria estava em identificar aquilo que a organização ainda não conseguia enxergar.

Esse trabalho continua relevante. Mas a possibilidade de ampliar a investigação com agentes me leva a outra pergunta: o que acontece quando descobrir se torna mais rápido do que tratar?

Não estou afirmando que todo diagnóstico ficou fácil ou que agentes substituem uma avaliação especializada. Minha hipótese é mais delimitada: em determinadas situações, o gargalo pode migrar da investigação para a decisão e a execução.

<figure class="editorial-photo">
  <img src="/assets/images/encontrar-problemas-deixou-de-ser-o-problema.webp" alt="Uma lupa amplia fichas de uma pilha alta. À direita, uma folha com marca de conferência está ao lado de uma caixa de ferramentas." width="1600" height="900" loading="eager" decoding="async">
  <figcaption>Ilustração editorial gerada por IA para este artigo.</figcaption>
</figure>

## O problema começa depois do diagnóstico

Em uma conversa recente de consultoria sobre segurança, discutimos incorporar agentes de testes à rotina de desenvolvimento. Avaliávamos o ARTEX como instrumento de investigação automatizada num ambiente separado da operação real.

O ARTEX é uma plataforma de testes de intrusão orientada por IA. A conversa ficou na avaliação da proposta, sem uma execução ou medição que eu possa relatar. [Análise técnica da Microsoft][artex].

Durante a conversa, surgiu uma observação: executar a ferramenta talvez fosse a parte mais simples. Cada descoberta exigiria análise e decisão. Algumas poderiam demandar mudanças de arquitetura; outras, alterações de código, dependências ou infraestrutura.

Uma investigação poderia produzir mais trabalho do que a equipe conseguiria absorver no mesmo intervalo. Essa possibilidade, ainda sem medição no caso, é o ponto de partida da reflexão.

A capacidade de identificar não produz automaticamente capacidade de resolver.

## A economia do diagnóstico está mudando

Podemos usar agentes para explorar mais componentes, repetir avaliações e organizar evidências. O ganho efetivo depende da ferramenta, do ambiente e da verificação dos achados; não disponho aqui de uma comparação de custo ou produtividade.

Mesmo quando a análise se acelera, modificar um sistema pode continuar exigindo:

- compreender regras de negócio;
- revisar decisões arquiteturais;
- preservar compatibilidade e dados históricos;
- coordenar equipes;
- testar consequências;
- preparar implantação e recuperação.

A descoberta produz conhecimento. A resolução altera um sistema que já possui compromissos. Esses compromissos não desaparecem porque a ferramenta de análise melhorou.

## A dívida de diagnóstico

Chamo de dívida operacional o acúmulo de atividades adiadas que dificultam a conclusão de um processo.

Uso aqui **dívida de diagnóstico** para outro recorte: problemas identificados que ainda não receberam decisão ou tratamento compatível com sua relevância. É uma analogia deste texto, não uma métrica padronizada.

Uma vulnerabilidade potencial, uma inconsistência documental e uma sugestão de arquitetura acrescentam conhecimento, mas não têm a mesma natureza ou urgência. Cada descoberta precisa ser examinada: existe de fato? Qual o impacto? Exige intervenção? Quem pode decidir?

Corrigir imediatamente não é o único desfecho legítimo. Podemos descartar um falso positivo, aceitar um risco por autoridade competente, mitigar sua consequência ou postergar o tratamento com condições de revisão.

A dívida aparece quando a decisão não acontece ou quando uma ação necessária permanece pendente sem responsável e sem acompanhamento. Não considero o simples conhecimento de uma limitação uma obrigação automática de eliminá-la.

## O paradoxo da observabilidade

A mesma pergunta pode ser feita à observabilidade. Identificar consultas ineficientes, operações redundantes ou padrões incomuns ajuda a compreender o sistema. Mas um painel não realiza, por si só, as mudanças que sua leitura sugere.

Uma organização pode ampliar a visibilidade sem ampliar a resposta. Terá mais evidências, talvez até interpretações produzidas por agentes, enquanto as decisões continuam aguardando espaço na equipe.

Não vejo nisso um argumento para observar menos. Vejo uma razão para conectar cada achado relevante a um processo de decisão, sem transformar todo desvio num pedido imediato de alteração.

## Uma fábrica de pendências

Considere duas situações hipotéticas, com taxas mensais constantes e contagem de achados únicos, sem duplicatas:

| Indicador mensal | Antes | Depois |
|---|---:|---:|
| Problemas identificados e validados | 20 | 100 |
| Problemas resolvidos | 15 | 30 |
| Acréscimo líquido à fila | 5 | 70 |

Nesse modelo, não há outros encerramentos, como aceitação de risco ou descarte. O saldo mensal é a diferença entre os problemas validados e os resolvidos: **20 − 15 = 5** e **100 − 30 = 70**. Os números não são resultados da consultoria.

A capacidade de resolução dobrou, mas a de descoberta aumentou cinco vezes. A equipe resolve mais e acumula pendências mais rapidamente.

Isso não demonstra que o sistema ficou menos seguro. Parte dos problemas pode ser antiga e só agora ter sido descoberta. O aumento da fila revela uma necessidade de administrar conhecimento, não necessariamente um aumento equivalente da exposição.

Sem priorização, responsáveis e decisões de tratamento, o agente passa a produzir trabalho mais rapidamente do que a organização consegue encaminhá-lo.

## O relatório como produto da consultoria

Um diagnóstico independente pode ser exatamente o que a organização precisa. Não considero que toda consultoria deva assumir a implementação, nem que um relatório sem execução imediata deixe de ter valor.

Mas, quando o objetivo é modificar o sistema, a qualidade da análise não basta para demonstrar resultado. Alguém precisa decidir, organizar capacidade e verificar a intervenção.

Minha hipótese é que a abundância de diagnósticos pode aumentar a relevância relativa desse acompanhamento:

| Dimensão | Ênfase diagnóstica | Ênfase na execução |
|---|---|---|
| Objetivo | Compreender a situação | Produzir uma mudança definida |
| Entrega | Evidências e recomendações | Intervenção acompanhada e verificada |
| Unidade de trabalho | Achado analisado | Problema tratado ou decisão formalizada |
| Priorização | Classificar descobertas | Organizar a capacidade de intervenção |
| Resultado a avaliar | Qualidade e utilidade do diagnóstico | Efeito e consequências da mudança |

Essas ênfases podem coexistir, com responsabilidades contratuais distintas. Aproximar investigação e execução não deveria comprometer a independência de uma avaliação que precise ser independente.

## Aproximar a descoberta da resolução

Na conversa, discutimos um fluxo incremental: investigar o ambiente autorizado e encaminhar descobertas relevantes para validação e tratamento antes de esperar por um relatório final com todos os achados.

Depois de uma alteração revisada, o ambiente de avaliação seria atualizado e o teste repetido. A proposta pode ser representada assim:

1. Investigar o ambiente autorizado e identificar um achado.
2. Validar suas evidências e seu impacto.
3. Definir o tratamento: corrigir, mitigar, aceitar, postergar ou descartar.
4. Quando houver intervenção, preparar, revisar e testar a alteração.
5. Atualizar o ambiente de avaliação e verificar o resultado e possíveis regressões.
6. Se o resultado não for confirmado, retomar o tratamento; se for, registrar evidências e riscos residuais.
7. Continuar a investigação, preservando a referência da versão avaliada.

Aceitação e postergação precisam registrar responsável e condições de revisão. Descartes precisam de justificativa. Esses desfechos também alimentam a continuidade do fluxo, sem passar pela implementação de uma correção.

É um fluxo proposto, não a descrição de um sistema já implementado. A descoberta passa a alimentar um processo de decisão e mudança.

Isso não exige parar toda investigação a cada inconsistência. Cobertura, criticidade, qualidade da evidência e capacidade de intervenção precisam orientar os encaminhamentos. Também é necessário preservar qual versão foi avaliada: mudar continuamente o alvo sem registrar sua configuração pode dificultar a reprodução dos achados.

## O ambiente de investigação também precisa de engenharia

No caso da segurança, o ambiente de avaliação precisa ter escopo autorizado e limites explícitos. A separação da operação real é parte da proposta discutida, não uma garantia automática de ausência de risco.

Eu definiria alvos, credenciais, conectividade, dados de teste e recuperação. Um ambiente isolado que mantém acessos de produção ou pode alcançar sistemas externos continua tendo efeitos além de suas máquinas.

A representação também precisa ser adequada à pergunta. Configurações e dependências diferentes podem tornar um teste pouco representativo; copiar dados e segredos indiscriminadamente cria outra exposição.

A ferramenta é um componente. Construir condições para investigar, interpretar o que o teste representa e registrar suas limitações também exige engenharia.

## Agentes que produzem trabalho para outros agentes

Podemos distribuir funções entre agentes ou etapas de um fluxo:

| Função | Responsabilidade proposta |
|---|---|
| Investigação | Produzir hipóteses e evidências iniciais |
| Validação | Examinar evidências e reduzir falsos positivos |
| Análise de impacto | Identificar consequências e dependências |
| Implementação | Preparar uma proposta de alteração |
| Revisão | Avaliar o código e possíveis efeitos colaterais |
| Verificação | Repetir os testes e examinar o resultado |
| Coordenação | Acompanhar estados, responsáveis e prioridades |

São responsabilidades lógicas, não a exigência de executar sete agentes. Um investigador pode criar centenas de achados; um implementador pode criar dezenas de mudanças; o revisor pode gerar novos problemas para tratar.

Multiplicar agentes não resolve a capacidade de conclusão. Também não garante independência: modelos diferentes podem repetir a mesma interpretação equivocada.

Eu separaria permissões, preservaria evidências e definiria critérios externos ao agente executor para as ações que exigem aprovação. Registros de auditoria e resultados verificáveis precisam sustentar o encerramento, em vez de depender apenas da declaração do agente que realizou a mudança.

## A importância de limitar o trabalho em andamento

O [Kanban Guide][kanban] trata do controle de trabalho iniciado e ainda não concluído, dentro de limites de fluxo definidos. Aplico essa perspectiva às filas entre descoberta, triagem e correção.

Não basta limitar a quantidade de alterações de código se continuam chegando descobertas sem análise. Precisamos enxergar as filas separadamente e decidir quais atividades podem começar com a capacidade disponível.

Se a fila de revisão estiver cheia, eu reservaria capacidade para verificar as correções que já estão em andamento. Se o acúmulo estiver na triagem, ajustaria a frequência das avaliações que podem ser reagendadas.

Isso não deveria suspender monitoramento essencial nem impedir o encaminhamento de um risco urgente. Controles precisam prever exceções e distinguir detecção contínua de avaliações que podem ser agendadas.

O objetivo é preservar capacidade de terminar e evitar que a prioridade mude a cada novo relatório.

## Nem tudo que pode ser melhorado precisa ser melhorado agora

Uma recomendação tecnicamente correta não é necessariamente a melhor intervenção naquele momento. A organização precisa considerar impacto, exploração possível ou observada, dependências, custo de mudança e capacidade de recuperação.

A [metodologia SSVC da CISA][ssvc] oferece uma referência para priorizar respostas a vulnerabilidades segundo critérios explícitos. Não é um modelo para todas as melhorias de software, mas exemplifica a diferença entre encontrar uma falha e decidir sua resposta no contexto.

Eu distinguiria risco inaceitável, impacto sobre objetivos atuais, oportunidade relevante, postergação justificável e mudanças cujo custo ainda não se sustenta.

Aceitação de risco precisa ter responsável autorizado e condições de revisão. “Não cabe agora” não deveria virar uma classificação permanente que ninguém reexamina.

Agentes podem organizar alternativas. Os critérios de relevância devem vir da organização, não apenas da preferência técnica do modelo.

## A resolução também precisa ser comprovada

Produzir uma alteração não demonstra que o problema desapareceu. Uma falha pode continuar por outro caminho, ou a intervenção pode introduzir regressões.

Eu manteria estados distintos:

| Estado | Significado |
|---|---|
| Identificada | Existe uma hipótese ou evidência inicial |
| Validada | A existência foi confirmada dentro do escopo avaliado |
| Priorizada | Há relevância e encaminhamento definidos |
| Em tratamento | Uma intervenção está sendo preparada ou executada |
| Alteração aplicada | Uma mudança foi realizada com intenção de tratar o problema |
| Verificada | Existem evidências do resultado e dos limites da verificação |

Prefiro “alteração aplicada” a “corrigida” antes da verificação, para não antecipar a conclusão. Aceitação, mitigação, postergação e falso positivo precisam de registros próprios.

Uma verificação no laboratório não comprova que a mesma versão foi implantada em produção. O acompanhamento precisa distinguir os ambientes e confirmar a configuração efetivamente utilizada, conforme as autorizações do processo.

## Medir resolução, não apenas descoberta

Contar achados, relatórios ou alterações ajuda a conhecer a atividade. Para avaliar o resultado, eu acrescentaria:

| Indicador | O que permite investigar |
|---|---|
| Taxa de validação | Quais achados únicos se confirmam |
| Tempo até a decisão | Espera entre descoberta e encaminhamento |
| Estoque e idade das pendências | Acúmulo e permanência sem tratamento |
| Tempo de resolução | Duração da intervenção até seu resultado verificado |
| Taxa de verificação | Quais alterações tiveram sua efetividade examinada |
| Reincidência | Reaparecimento de problemas tratados |
| Regressões | Novos problemas associados às intervenções |
| Risco residual | Exposição que permanece, com suas incertezas |

As definições precisam ser consistentes: duplicatas não são problemas novos, uma mudança de status não é resolução e risco residual não se reduz necessariamente a uma contagem.

Também é possível melhorar números encerrando itens sem evidência ou escolhendo apenas os mais fáceis. Eu examinaria impacto e qualidade dos encerramentos, não apenas sua quantidade.

## O dilema da automação

Automatizar a investigação pode deslocar esforço para interpretação, priorização, coordenação e supervisão. Esse é o padrão que procuro compreender: a execução de uma etapa se acelera, enquanto suas consequências continuam exigindo trabalho nas etapas seguintes.

Em [Fazer software ficou fácil. Manter software continua difícil.](/posts/fazer-software-ficou-facil-manter-software-continua-dificil/), discuto a responsabilidade que permanece depois da criação. Em [O teatro da segurança na era dos agentes de IA](/posts/o-teatro-da-seguranca-na-era-dos-agentes-de-ia/), examino o limite de tratar aprovações repetidas como supervisão suficiente.

Aqui, a pergunta é como impedir que uma capacidade maior de diagnosticar apenas mude o lugar do gargalo. Não considero essa consequência inevitável; ela depende de como organizamos o processo completo.

## O futuro da consultoria técnica

Acredito que parte do valor da consultoria pode se deslocar para compreender o contexto, avaliar alternativas e acompanhar mudanças. É uma hipótese sobre o serviço, não uma previsão demonstrada por uma ferramenta ou conversa.

Uma organização pode precisar apenas de uma avaliação independente. Outra pode precisar de ajuda para transformar o diagnóstico em um conjunto pequeno de intervenções viáveis. Reconhecer essa diferença ajuda a definir escopo e responsabilidade.

Para um trabalho orientado à execução, eu procuraria uma entrega que relacione achados a decisões, responsáveis, intervenções e evidências do resultado. Nem toda descoberta precisa virar correção, mas nenhuma descoberta relevante deveria ficar sem encaminhamento apenas porque o relatório foi entregue.

## Da abundância de descobertas à capacidade de transformação

Antes de aumentar a frequência das avaliações, eu examinaria a fila que já existe. Quais achados ainda aguardam decisão? Quem pode encaminhá-los? Que evidência será suficiente para confirmar que o tratamento funcionou?

[artex]: https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/ "Microsoft Security — análise da plataforma ARTEX"
[kanban]: https://kanbanguides.org/the-kanban-guide "The Kanban Guide — definição e controle do trabalho em andamento"
[ssvc]: https://www.cisa.gov/sites/default/files/publications/cisa-ssvc-guide%20508c.pdf "CISA — Stakeholder-Specific Vulnerability Categorization Guide"
