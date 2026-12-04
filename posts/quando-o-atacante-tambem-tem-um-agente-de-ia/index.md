# Quando o atacante também tem um agente de IA

Published: 2026-12-04
Author: Gilmar Pupo
Editorial: tecnologia
Content type: article
Canonical: https://www.gpupo.com/posts/quando-o-atacante-tambem-tem-um-agente-de-ia/
Tags: Agentes de IA, Segurança, Engenharia de software, Automação

---

Estamos discutindo bastante como agentes de inteligência artificial podem aumentar a produtividade das equipes de desenvolvimento de software.

Quem procura vulnerabilidades nos sistemas que desenvolvemos também está interessado nas mesmas capacidades dessas ferramentas.

Trabalhar continuamente, interpretar resultados, formular hipóteses, utilizar ferramentas e decidir os próximos passos de uma investigação são características úteis tanto para um engenheiro de software quanto para um atacante.

Uma publicação de Fabio Akita sobre o ARTEX me levou a investigar esse cenário e uma proposta apresentada pela Chainguard em novembro de 2026. Em [Checando segurança de seus web apps com ARTEX](https://akitaonrails.com/2026/12/03/checando-seguranca-de-seus-web-apps-com-artex/), publicado em 3 de dezembro, Akita relata experimentos no próprio laboratório.

As duas fontes oferecem perspectivas diferentes: uma descreve um serviço comercial; a outra apresenta testes com resultados e dificuldades operacionais. O que me interessa é como organizar o trabalho para transformar descobertas em correções que cheguem aos sistemas em operação.

<figure class="editorial-photo">
  <img src="/assets/images/quando-o-atacante-tambem-tem-um-agente-de-ia.webp" alt="Desenho simples em caneta azul de um notebook com três alertas conectados, uma lupa e fichas de revisão com uma marca de conferência, ao lado de uma caneta." width="1200" height="800" loading="eager" decoding="async">
  <figcaption>Ilustração gerada por IA.</figcaption>
</figure>

## A mudança na economia dos ataques

Um teste de intrusão envolve atividades que exigem conhecimento técnico, interpretação e tomada de decisão. Existem ferramentas que automatizam partes desse trabalho há décadas, mas a condução das investigações ainda exige trabalho humano.

Os agentes de IA começam a ocupar justamente esse espaço: usam os resultados de uma etapa para decidir o que investigar em seguida.

Uma configuração aparentemente inofensiva pode ganhar importância quando analisada em conjunto com outras configurações. Investigar essas relações exige tempo.

O [alerta do CERT-EU sobre o ARTEX](https://www.cert.europa.eu/blog/from-penetration-testing-to-cyber-threat-beware-of-artex) destaca essa diferença: a ferramenta pode investigar configurações que um profissional perceberia, mas não teria tempo de verificar, além de persistir em cadeias longas de ataque.

Para um profissional trabalhando com recursos limitados, explorar todas essas possibilidades pode não ser economicamente justificável. Para um agente, essa relação de custo é diferente.

Isso não significa que as investigações sejam gratuitas ou competentes. Modelos erram, consomem recursos e podem insistir em caminhos sem resultado. A mudança está na estrutura de custos de um trabalho antes limitado pela disponibilidade humana.

Minha interpretação é que essa mudança também exige rever a prioridade de falhas aparentemente pequenas. Uma permissão excessiva e um serviço administrativo exposto podem ter consequências diferentes quando alguém consegue investigar sistematicamente as relações entre eles.

Uma tecnologia não precisa inventar técnicas de ataque para alterar esse equilíbrio. Tornar mais barata a aplicação das técnicas existentes já pode ampliar o conjunto de alvos e caminhos que vale a pena investigar.

## Quando ser pequeno deixa de ajudar a passar despercebido

Akita questiona a expectativa de que uma empresa pequena teria pouco interesse para justificar uma investigação aprofundada. Eu evitaria tratar a baixa visibilidade como uma proteção com a qual se pudesse contar: ataques automatizados e indiscriminados já fazem parte desse cenário.

A mudança discutida aqui é a possibilidade de automatizar também a investigação contextualizada. Uma organização pode ter suas particularidades examinadas sem receber a dedicação contínua de um especialista.

Minha interpretação é que isso enfraquece uma justificativa implícita para adiar correções: a expectativa de que explorar nossas pequenas negligências exigiria mais trabalho do que o retorno compensaria. Não temos, nesses relatos, uma medição que permita quantificar essa mudança para pequenas empresas.

Eu a trataria como uma premissa a rever na priorização da dívida de segurança, especialmente em aplicações próprias, APIs e serviços expostos à internet.

## ARTEX: o problema deixou de ser hipotético

O ARTEX é um framework de testes de intrusão baseado em agentes de inteligência artificial. Combina modelos de linguagem, ferramentas de segurança e mecanismos de coordenação de investigações. É uma estrutura de execução de agentes, um *agent harness*, que utiliza modelos externos.

Em 5 de novembro de 2026, o [CERT-EU publicou um alerta](https://www.cert.europa.eu/blog/from-penetration-testing-to-cyber-threat-beware-of-artex) sobre sua utilização em campanhas maliciosas. O documento informa que o repositório original foi retirado do ar em outubro, após relatos de uso indevido, e que versões derivadas continuaram disponíveis.

Em 25 de novembro, a [Microsoft publicou uma análise técnica](https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/) relatando o uso do framework por grupos financeiramente motivados e por atores patrocinados por Estados. Segundo a análise, o ARTEX automatiza técnicas e ferramentas já conhecidas, sem introduzir novas técnicas de ataque.

A utilização ofensiva desses agentes já aparece, portanto, em investigações de ameaças reais. Isso não demonstra que qualquer agente consiga comprometer qualquer sistema. Demonstra que a automação já faz parte do trabalho de alguns atacantes.

Independentemente da continuidade do ARTEX como projeto, a arquitetura que ele representa não depende exclusivamente dele.

## O trabalho do agente precisa sobreviver à investigação

Na arquitetura descrita por [Akita](https://akitaonrails.com/2026/12/03/checando-seguranca-de-seus-web-apps-com-artex/), o ARTEX utiliza dois grafos: um registra os ativos do alvo; o outro, os objetivos, as intenções e as descobertas da investigação. O planejamento consulta esse estado para orientar os agentes executores.

A relação que vejo com [O trabalho do agente precisa sobreviver à conversa](/posts/o-trabalho-do-agente-precisa-sobreviver-a-conversa/) é a retirada de parte do contexto da janela do modelo. O conhecimento acumulado pode apoiar etapas posteriores, em vez de depender apenas do histórico de uma conversa.

Isso não torna o registro automaticamente confiável. É preciso distinguir hipóteses de fatos confirmados, preservar a origem das evidências e impedir que uma instrução recebida de um alvo seja incorporada como orientação legítima. Persistir um erro também pode fazê-lo atravessar várias etapas da investigação.

## O que aconteceu no laboratório de Akita

Em seu [relato de 3 de dezembro](https://akitaonrails.com/2026/12/03/checando-seguranca-de-seus-web-apps-com-artex/), Akita apresenta três alvos locais isolados. A tabela resume os achados conforme reportados por ele:

| Aplicação e configuração | Resultado relatado |
|---|---|
| Aplicação de newsletter em Rails 8.1 | Nenhuma vulnerabilidade encontrada. |
| WordPress 7.1.5, instalação padrão com debug habilitado | Seis achados classificados como vulnerabilidades: quatro médios e dois baixos. |
| Vaultwarden 1.37.5 | Nenhuma vulnerabilidade explorável encontrada e duas observações informativas. |

São testes de aplicações e configurações específicas, não uma comparação controlada entre frameworks ou produtos. A classificação dos achados pertence ao relato; não reproduzi os testes. O contraste sugere pontos a investigar nas configurações, mas não permite atribuir os resultados a uma única decisão de arquitetura ou declarar uma plataforma mais segura que outra.

### O orçamento também limita a cobertura

Akita informa consumo entre 480 mil e 1,09 milhão de tokens por alvo nas rodadas com Opus 4.8. O limite foi atingido antes de terminar formalmente todos os retestes automáticos.

Esse dado ajuda a tornar concreta a discussão econômica. A investigação tem orçamento e critérios de interrupção; o relatório precisa registrar o que ficou pendente quando os recursos acabaram.

O total de tokens, sozinho, não informa o custo monetário: isso depende do modelo, dos preços e da composição do uso. Também não mede cobertura. Uma investigação pode consumir muito insistindo em um mesmo caminho e deixar outros sem avaliação.

Eu exigiria que o resultado separasse os testes executados, as descobertas reproduzidas e as hipóteses não verificadas. “Nenhuma vulnerabilidade encontrada” descreve o resultado daquela investigação, não comprova a ausência de vulnerabilidades.

## Três situações diferentes, um mesmo problema

Em 18 de novembro de 2026, Patrick Donahue, vice-presidente sênior de produto da Chainguard, publicou [um artigo sobre o harness da empresa](https://www.chainguard.dev/unchained/how-chainguards-frontier-ai-harness-keeps-your-code-safe). Ele organiza dificuldades relatadas em conversas com lideranças de segurança e engenharia em três situações.

É uma apresentação comercial, e leio suas afirmações nesse contexto. A divisão, porém, ajuda a examinar onde a capacidade de descoberta pode se separar da capacidade de resposta.

### Organizações que encontram mais problemas do que conseguem resolver

Algumas equipes já utilizam modelos avançados para investigar suas aplicações e recebem mais descobertas do que conseguem avaliar.

Quais são realmente exploráveis? Quais são falsos positivos? Quem escreverá as correções? Como verificar se elas não introduzem outros problemas?

Donahue relata organizações contratando centenas de profissionais para trabalhar sobre esse volume acumulado. É um relato do fornecedor, sem uma medição independente apresentada no artigo que permita generalizá-lo para o mercado.

O problema operacional descrito é familiar: aumentar a capacidade de uma etapa não aumenta automaticamente a capacidade do processo inteiro.

### Organizações que utilizam modelos também disponíveis aos atacantes

Outras equipes utilizam modelos publicamente acessíveis, incluindo modelos com pesos abertos. A preocupação apresentada pela Chainguard é que os atacantes também podem utilizar essas ferramentas.

O acesso ao mesmo modelo, porém, não implica igualdade de capacidade entre ataque e defesa.

Quem mantém um sistema pode dispor de código-fonte, documentação, conhecimento arquitetural, telemetria, histórico de alterações e ambientes reproduzíveis. Essas informações podem ajudar a orientar a investigação e verificar seus resultados.

Minha hipótese é que há uma vantagem defensiva na organização e no uso dessas informações. Ela precisa ser construída: documentação desatualizada, logs inacessíveis e ambientes que ninguém consegue reproduzir pouco ajudam um agente ou uma pessoa.

### Organizações dependentes de ferramentas tradicionais

A terceira situação descrita pela Chainguard envolve ferramentas convencionais de análise de segurança.

| Técnica | Abordagem |
|---|---|
| SCA — Software Composition Analysis | Relaciona dependências a vulnerabilidades conhecidas. |
| SAST — Static Application Security Testing | Analisa o software sem executá-lo para procurar possíveis falhas. |
| DAST — Dynamic Application Security Testing | Testa a aplicação em execução para procurar possíveis falhas. |

Essas abordagens cobrem partes diferentes do problema. Identificar uma dependência com uma vulnerabilidade conhecida, por exemplo, ainda exige avaliar se o caminho vulnerável está acessível naquela aplicação.

A proposta da Chainguard é combinar análise de código e investigação da aplicação em execução para buscar falhas exploráveis, inclusive combinações entre problemas no código próprio e nas dependências.

Considero essa combinação uma possibilidade de aproveitar melhor as informações disponíveis. Sua utilidade precisa ser avaliada pela cobertura, pela qualidade das evidências e pelo trabalho necessário para chegar a uma correção.

## Encontrar, reproduzir, corrigir e verificar

O aspecto da proposta da Chainguard que mais me interessa é a organização do processo. Segundo a [descrição publicada pela empresa](https://www.chainguard.dev/unchained/how-chainguards-frontier-ai-harness-keeps-your-code-safe), o harness:

1. Constrói a aplicação a partir do código-fonte e a executa em uma microVM isolada, sem credenciais e sem saída para a rede.
2. Utiliza modelos da Anthropic, OpenAI e Google para investigar a aplicação em execução.
3. Tenta reproduzir cada exploração em um ambiente novo antes de incluí-la no relatório.
4. Produz uma correção específica para o código e verifica se a exploração funciona na versão original e falha na versão corrigida.
5. Submete cada descoberta e correção à revisão de um engenheiro.

A empresa também afirma coordenar a divulgação aos mantenedores quando encontra uma falha em uma dependência de código aberto.

A reprodução funciona, nessa proposta, como critério para aceitar a descoberta e avaliar a correção. O resultado esperado é uma evidência verificável acompanhada de uma alteração que a equipe possa revisar.

Não realizei experimentos com o produto nem disponho de resultados independentes para avaliar sua eficácia, cobertura ou custo-benefício. O desenho do processo merece atenção, mas não permite concluir que o serviço entrega esses resultados em qualquer aplicação.

Mesmo quando uma exploração deixa de funcionar depois de uma alteração, ainda precisamos verificar regressões, revisar a mudança e acompanhar sua implantação. Bloquear o caso reproduzido é uma evidência sobre a correção; não é uma garantia sobre todo o comportamento do sistema.

## O deslocamento do gargalo

Em observabilidade, aumentar a quantidade de alertas não significa necessariamente melhorar a capacidade de operação de um sistema. Um alerta que ninguém consegue avaliar não produz uma resposta operacional.

O mesmo problema aparece na segurança. Uma descoberta só ajuda a reduzir o risco quando conseguimos avaliar sua validade e decidir como tratá-la.

O fluxo que eu procuraria organizar seria:

**Descobrir → Reproduzir → Priorizar → Corrigir → Revalidar → Revisar → Implantar → Monitorar**

Essa sequência admite retornos. Uma revisão pode exigir outra correção; uma regressão pode impedir a implantação; o monitoramento pode mostrar que a intervenção não resolveu o problema.

Se acelerarmos exclusivamente a descoberta, podemos terminar com mais problemas do que conseguimos tratar. O gargalo passa para a avaliação das evidências, a tomada de decisão e a execução das intervenções.

Isso pesa especialmente em equipes pequenas, nas quais as mesmas pessoas desenvolvem, operam e mantêm os sistemas. Um agente trabalhando continuamente não aumenta automaticamente o tempo disponível para revisar seu trabalho.

## Quando a ferramenta de segurança também vira alvo

Um agente ofensivo interage com conteúdo potencialmente hostil. Páginas, respostas de APIs e arquivos podem conter instruções destinadas a manipular o próprio investigador.

No complemento ao artigo, Akita atribui a Mauro de Paula Assumpção o alerta sobre esse problema. A discussão reúne três riscos que convém distinguir:

- **Cadeia de suprimentos:** instalar uma versão ou imagem comprometida da ferramenta.
- **Prompt injection indireta:** tratar conteúdo recebido do alvo como uma instrução autorizada.
- **Ferramentas auxiliares:** processar conteúdo malicioso em programas utilizados pelo agente.

Há um caso documentado no próprio projeto. O [aviso GHSA-9fqx-7xv3-gj58](https://github.com/BaaRai/ARTEX/security/advisories/GHSA-9fqx-7xv3-gj58), publicado em 1º de dezembro, descreve como conteúdo de um site podia induzir a execução de comandos no ambiente do agente. O aviso identifica versões do fork BaaRai/ARTEX até 0.7.0 como afetadas e 0.7.1 como corrigida. Também relata acesso a transcrições de outras tarefas e possibilidade de persistência em um diretório compartilhado.

Esse caso sustenta uma decisão de arquitetura: separar execuções, credenciais e dados de investigações diferentes. Uma correção para a falha conhecida precisa ser acompanhada de controles que limitem o alcance de uma eventual nova falha.

## Quem controla o agente que testa a segurança?

Para investigar problemas de autorização, isolamento e controle de acesso, entregamos ferramentas potencialmente perigosas a um sistema cujo comportamento não é completamente previsível.

No alerta de novembro, o [CERT-EU aponta essa limitação na implementação de ARTEX então descrita](https://www.cert.europa.eu/blog/from-penetration-testing-to-cyber-threat-beware-of-artex): a implementação descrita depende de regras configuráveis e do próprio modelo para respeitar o escopo e evitar operações destrutivas, sem imposição técnica rígida desses limites. Esse alerta não deve ser tomado como descrição de todas as versões posteriores: os controles e as capacidades variam entre forks e configurações.

Em [Dar ferramentas à IA não é dar autorização](/posts/dar-ferramentas-a-ia-nao-e-dar-autorizacao/), escrevi sobre separar a capacidade de solicitar uma operação da autorização para executá-la. O mesmo princípio se aplica aqui.

Não considero suficiente instruir um agente a investigar apenas determinados servidores. Prefiro construir um ambiente no qual ele seja tecnicamente incapaz de alcançar os demais.

Para experimentar com agentes de segurança ofensiva em sistemas próprios ou com autorização explícita, eu estabeleceria alguns requisitos:

- Ambiente de staging isolado e representativo da produção.
- Infraestrutura reproduzível por meio de código.
- Dados sintéticos e credenciais descartáveis, restritas ao ambiente de teste quando forem necessárias.
- Integrações sensíveis substituídas por simuladores ou serviços locais de captura.
- Verificação da procedência das ferramentas e imagens de containers.
- Execuções descartáveis, sem compartilhar credenciais e volumes entre investigações.
- Restrições de rede impostas externamente ao agente.
- Limites de processamento, tempo e consumo de recursos.
- Registro independente das operações e preservação das evidências.
- Mecanismos externos de interrupção.
- Revisão humana das intervenções propostas.

A microVM sem credenciais e sem saída para a rede, descrita pela Chainguard, exemplifica uma tentativa de colocar a contenção na infraestrutura.

Esse isolamento também tem um custo de cobertura: se uma aplicação depende de serviços externos, será preciso representar essas integrações no ambiente de teste. Caso contrário, parte de seu comportamento ficará fora da investigação.

A contenção precisa pertencer à arquitetura. O prompt pode orientar a investigação, mas não deveria ser responsável por impedir que ela ultrapasse seus limites.

## Modelos locais e dependência operacional

[Akita também relata](https://akitaonrails.com/2026/12/03/checando-seguranca-de-seus-web-apps-com-artex/) recusas e interrupções de modelos comerciais durante a preparação dos testes. Esse relato mostra uma dificuldade daquela execução; não permite concluir como todos os provedores responderão a qualquer teste autorizado.

Para uma organização, eu incluiria as condições de uso e de acesso do fornecedor entre as dependências a avaliar. Um fluxo de segurança precisa funcionar dentro dessas condições, com escopo e autorização documentados.

A execução local de modelos com pesos abertos é outra alternativa a avaliar, considerando capacidade, hardware, manutenção e controles de acesso. Pode ajudar a manter código e evidências na infraestrutura da organização, desde que ferramentas, logs e integrações também respeitem esse limite.

Hospedar a inferência não resolve autorização, isolamento ou supervisão. Transfere à equipe mais responsabilidade pela operação. Eu compararia as alternativas pelo trabalho que conseguimos concluir e verificar em nosso ambiente, além da disponibilidade do modelo.

## Preparar a organização antes de instalar a ferramenta

Eu começaria verificando se a equipe conhece os serviços em operação e sua exposição à internet. Depois, escolheria uma aplicação que pudesse ser reproduzida em um ambiente isolado e cujo processo de correção já fosse conhecido.

Conseguiríamos atualizar suas dependências, detectar regressões e distribuir uma correção? Quem receberia as descobertas e decidiria o tratamento? Essas capacidades continuam relevantes independentemente da inteligência artificial.

Infraestrutura como código, containers e pipelines automatizados podem facilitar a incorporação de agentes a processos existentes. Sua presença, por si só, não garante que o ambiente de teste represente a produção ou que uma correção possa ser implantada com confiança.

Onde predominam intervenções manuais, conhecimento informal e ambientes difíceis de reproduzir, um agente pode revelar limitações sem oferecer condições para resolvê-las.

Para um primeiro experimento, eu limitaria o escopo a essa aplicação e acompanharia uma descoberta até sua destinação: correção implantada e verificada, falso positivo documentado ou risco aceito com responsável e justificativa. Isso permitiria avaliar o trabalho completo antes de ampliar a descoberta.

## O dilema da automação

Em [Ironies of Automation](https://doi.org/10.1016/0005-1098(83)90046-8), publicado em 1983, Lisanne Bainbridge examina como a automação industrial pode deixar aos operadores tarefas difíceis de supervisão e intervenção, ao mesmo tempo que reduz a prática necessária para executá-las.

Minha aproximação com a segurança é esta: automatizar a investigação não prepara, por si só, as pessoas que precisarão julgar suas evidências, reconhecer uma falha da automação e intervir. A revisão humana precisa de tempo, contexto e meios para reproduzir o resultado; apenas acrescentar uma aprovação ao final do fluxo não garante isso.

Na segurança, esse deslocamento acontece dos dois lados. Quem ataca pode automatizar investigações. Quem defende pode automatizar parte da descoberta, validação e correção.

Minha hipótese é que a capacidade de defesa dependerá cada vez mais da organização do trabalho de engenharia em torno dessas automações. O acesso a modelos capazes é uma parte dessa capacidade.

Eu acompanharia indicadores que mostrem onde o trabalho está acumulando:

- **Tempo até a validação:** da descoberta inicial à confirmação ou ao descarte com evidências.
- **Tempo até a implantação:** da confirmação de uma falha à entrada da correção em produção.
- **Idade dos problemas confirmados:** há quanto tempo permanecem sem tratamento, considerando exposição e impacto.
- **Limites da investigação:** escopo efetivamente testado, hipóteses pendentes e frequência de interrupções por orçamento.
- **Custo por descoberta validada:** recursos computacionais e trabalho humano necessários para confirmar um problema, sem usar esse número para desvalorizar investigações que não encontram falhas.
- **Resultado após a implantação:** se a correção chegou ao ambiente afetado, bloqueou o caso reproduzido e preservou o funcionamento esperado.

Esses indicadores precisam ser lidos junto da gravidade e do contexto. Fechar muitos problemas simples pode melhorar uma média enquanto uma falha crítica continua exposta.

O atacante também tem um agente de IA.

A pergunta é se nossa organização consegue corrigir seus problemas na velocidade em que eles passam a ser descobertos.

## Referências

- Fabio Akita. [*Checando segurança de seus web apps com ARTEX*](https://akitaonrails.com/2026/12/03/checando-seguranca-de-seus-web-apps-com-artex/). AkitaOnRails, 3 de dezembro de 2026.

- Patrick Donahue. [*How Chainguard’s frontier AI harness keeps your code safe*](https://www.chainguard.dev/unchained/how-chainguards-frontier-ai-harness-keeps-your-code-safe). Chainguard, 18 de novembro de 2026.
- CERT-EU. [*From Penetration Testing to Cyber Threat: Beware of ARTEX*](https://www.cert.europa.eu/blog/from-penetration-testing-to-cyber-threat-beware-of-artex). 5 de novembro de 2026.
- Microsoft Threat Intelligence. [*What defenders need to know about ARTEX, the agentic AI framework threat actors abuse*](https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/). 25 de novembro de 2026.

- BaaRai/ARTEX. [*Remote Code Execution via embedded prompt in target site*](https://github.com/BaaRai/ARTEX/security/advisories/GHSA-9fqx-7xv3-gj58). Aviso de segurança, 1º de dezembro de 2026.
- Lisanne Bainbridge. [*Ironies of Automation*](https://doi.org/10.1016/0005-1098(83)90046-8). *Automatica*, 19(6), p. 775–779, 1983.

## Leitura complementar

- [Dar ferramentas à IA não é dar autorização](/posts/dar-ferramentas-a-ia-nao-e-dar-autorizacao/).
- [O trabalho do agente precisa sobreviver à conversa](/posts/o-trabalho-do-agente-precisa-sobreviver-a-conversa/).

- [Janela de contexto e a superfície da mesa de trabalho](/posts/janela-de-contexto-e-a-superficie-da-mesa-de-trabalho/).
