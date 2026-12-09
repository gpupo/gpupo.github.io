# Fazer software ficou fácil. Manter software continua difícil.

Published: 2026-12-09
Author: Gilmar Pupo
Editorial: tecnologia
Content type: article
Canonical: https://www.gpupo.com/posts/fazer-software-ficou-facil-manter-software-continua-dificil/
Tags: Inteligência Artificial, Engenharia de software, Manutenção de software, Governança, Arquitetura de software

---

Existe uma diferença importante entre um software que funciona e um software do qual uma empresa depende para funcionar. Uma conversa recente de consultoria me fez pensar no que acontece quando essa passagem começa com um aplicativo desenvolvido com inteligência artificial por alguém de fora da engenharia de software.

Um profissional de campo, conhecedor dos problemas operacionais de uma empresa, começou a desenvolver um aplicativo com auxílio de IA. Sua intenção inicial era pragmática: resolver uma dificuldade do próprio cotidiano.

A iniciativa cresceu. O aplicativo incorporou funcionalidades e passou a apresentar potencial para atender às necessidades de diferentes departamentos. Quem convivia diariamente com o problema encontrou uma maneira de experimentar uma solução.

Considero isso uma excelente notícia. Mas é justamente nesse momento que começa outro trabalho: estabelecer condições para que o software possa ser mantido.

O relato não demonstra que o aplicativo já fosse crítico ou que tivesse falhas técnicas. Ele me levou a pensar na transição que pode acontecer quando uma iniciativa assim ganha usuários e responsabilidades.

<figure class="editorial-photo">
  <img src="/assets/images/fazer-software-ficou-facil-manter-software-continua-dificil.webp" alt="Uma mão encaixa o conector de um módulo ligado a três outros numa bancada com ferramentas e um caderno aberto." width="1600" height="900" loading="eager" decoding="async">
  <figcaption>Ilustração editorial gerada por IA para este artigo.</figcaption>
</figure>

## A aproximação entre o problema e a solução

Construir software envolve traduzir o conhecimento de quem vive um problema em comportamentos que uma aplicação consiga executar. Analistas de negócios, profissionais de produto e desenvolvedores participam dessa tradução, cada um a partir de uma perspectiva.

Na situação que conheci, o profissional de campo começou a experimentar com ajuda da IA. Ele trouxe para o desenvolvimento o conhecimento de quem convivia com o problema e pôde incorporar funcionalidades à medida que a iniciativa crescia.

O conhecimento do domínio ganhou outra forma de expressão: o software.

Minha interpretação é que esse tipo de iniciativa pode modificar o momento e a natureza da participação dos especialistas. Em vez de começar pela implementação de uma demanda, podemos ser chamados a cuidar de uma solução que já existe e já tem valor para alguém.

## O momento em que um aplicativo se torna infraestrutura

Enquanto uma aplicação resolve um problema individual, o impacto de sua indisponibilidade pode ser limitado. Isso depende dos dados e da tarefa envolvida: mesmo uma ferramenta de uma pessoa pode produzir consequências relevantes.

Quando outros departamentos passam a depender dela, surgem novos compromissos. Informações são armazenadas, processos são modificados e decisões passam a utilizar os dados produzidos pelo sistema. Pessoas podem abandonar ferramentas anteriores porque o aplicativo assumiu aquela função.

A dependência se constrói pela utilização cotidiana. Não precisa haver uma reunião na qual alguém declare que o protótipo virou um sistema crítico.

Para avaliar essa passagem, eu começaria por algumas perguntas:

- Quem controla o código-fonte, a infraestrutura, as credenciais e os dados?
- Onde estão registradas as decisões arquiteturais e as regras de negócio?
- Quem responde pela segurança e pela atualização das dependências?
- Como recuperar o sistema e os dados após uma falha?
- Como verificar se uma alteração comprometeu funcionalidades existentes?
- Outra pessoa conseguiria assumir a manutenção e realizar uma implantação?
- Quais permissões e acordos regem a utilização, a modificação e a eventual exploração comercial?

O funcionamento atual do aplicativo não responde a essas perguntas. Elas ajudam a distinguir uma demonstração bem-sucedida de uma operação que a organização consegue sustentar.

## A inteligência artificial reduziu a barreira para começar

Na situação relatada, a IA tornou possível iniciar um projeto que o profissional queria construir. Isso não permite concluir quanto tempo ou dinheiro foi economizado, nem que o custo de todo o ciclo de vida tenha diminuído na mesma proporção.

A primeira versão pode ser construída com poucos usuários, poucas integrações e pouca história para preservar. À medida que é utilizada, passa a acumular compromissos.

Uma funcionalidade precisa continuar funcionando porque alguém depende dela. Uma estrutura de dados não pode ser substituída sem considerar as informações históricas. Uma integração precisa ser preservada porque outro sistema a utiliza.

Cada decisão anterior passa a influenciar as seguintes. A IA pode ajudar a investigar dependências, propor alterações e produzir testes, mas alguém ainda precisa definir critérios de aceitação e conferir os resultados. Exploro o que acontece quando essas propostas chegam mais rápido do que a equipe consegue tratá-las em [Encontrar problemas deixou de ser o problema](/posts/encontrar-problemas-deixou-de-ser-o-problema/).

É nesse sentido que considero mais fácil começar. Depois da primeira versão, entram na conta os compromissos com quem já usa o software.

## A engenharia depois da criação

Acredito que uma parcela crescente do trabalho de tecnologia poderá envolver aplicações construídas por pessoas que conhecem profundamente um problema, mas não necessariamente todas as consequências das decisões técnicas tomadas.

Em alguns casos, o ponto de partida dos engenheiros poderá ser um aplicativo em uso, com usuários, expectativas e decisões acumuladas. A primeira conversa então passa a incluir o que as pessoas já fazem com ele e quanto dependem dele.

Nesses casos, eu começaria por compreender o valor que já foi produzido e as dependências que se formaram. Depois, avaliaria arquitetura, dados, acessos, implantação e recuperação.

Em alguns projetos, pode ser necessário reorganizar o código. Em outros, preservar o que funciona e substituir componentes gradualmente. Reescrever tudo também tem custo: exige reconstruir comportamentos e regras que talvez só estejam visíveis no uso diário.

O desafio é criar condições para a evolução sem destruir o valor da iniciativa. Não considero razoável responder à ampliação do acesso ao desenvolvimento tentando restabelecer as antigas barreiras de entrada.

## Governança proporcional à dependência

Nem todo aplicativo precisa nascer com arquitetura sofisticada, documentação extensa ou infraestrutura preparada para milhares de usuários. Exigir isso de um experimento pode consumir recursos antes de sabermos se ele resolve um problema útil.

Entretanto, quanto maior a dependência da organização, maior deveria ser o rigor com que o software é tratado. Um experimento e um sistema responsável pelo faturamento não podem assumir as mesmas condições de operação.

Meu critério seria o impacto da utilização e as consequências de uma falha. Eu procuraria saber quais dados estão envolvidos, quanto tempo o processo tolera ficar parado e se existe uma alternativa de trabalho. A origem do código, com ou sem IA, não substitui essa avaliação.

O [Secure Software Development Framework, versão 1.1, do NIST][ssdf] oferece uma referência para a parte de segurança: definir responsabilidades, proteger o código, verificar o software e responder a vulnerabilidades ao longo do ciclo de vida. Minha proposta é usar essas práticas conforme o contexto e o risco, sem transformar cada experimento numa implantação de grande porte.

Quando uma aplicação começa a sustentar o trabalho de outras pessoas, eu priorizaria tornar seus acessos recuperáveis pela organização, identificar um responsável pela operação e verificar como restaurar dados e publicar uma versão conhecida. Uma cópia de segurança cuja restauração nunca foi verificada deixa uma pergunta importante em aberto.

## O software precisa sobreviver ao seu criador

Uma preocupação que tenho ao desenvolver sistemas é a possibilidade de outra pessoa precisar assumir o trabalho. Isso influencia como organizo repositórios, documento decisões, estruturo configurações e estabeleço mecanismos de implantação.

A continuidade de uma organização não deveria depender exclusivamente da disponibilidade, da memória ou da disposição de uma pessoa.

Com o desenvolvimento auxiliado por IA, o conhecimento pode ficar distribuído entre conversas com diferentes modelos, instruções fornecidas durante a construção, código gerado e decisões nunca registradas fora dessas sessões.

O código-fonte pode estar disponível sem que o conhecimento necessário para operá-lo esteja igualmente disponível. Por isso, considero útil verificar se alguém que não participou da criação consegue preparar o ambiente, compreender uma regra de negócio e publicar uma alteração com segurança.

Uso a mesma pergunta para avaliar a passagem de trabalho entre equipes. O critério é o que a próxima pessoa consegue fazer com a entrega que recebeu.

## Software exige longanimidade

Costumo dizer que fazer a primeira versão de um software é a parte fácil. O difícil é continuar cuidando dele.

Manter software exige uma disposição que ultrapassa o entusiasmo da criação: revisitar decisões antigas, compreender mudanças no negócio, corrigir erros, atualizar dependências, lidar com limitações e preparar outras pessoas para continuar o trabalho.

Exige longanimidade. Uso a palavra para descrever essa disposição de cuidar por muito tempo, inclusive quando a novidade passou e o trabalho consiste em preservar algo que continua útil.

Talvez essa seja uma competência que precisaremos valorizar ainda mais à medida que a IA amplia o acesso à criação de aplicações.

## O futuro da engenharia de software

Não acredito que a ampliação do acesso ao desenvolvimento torne a engenharia de software menos necessária. Minha hipótese é que ela possa modificar aquilo que esperamos dos engenheiros.

Se mais pessoas conseguem construir aplicações que passam a ser utilizadas, teremos mais aplicações para avaliar, integrar, proteger, sustentar e evoluir. A escassez pode migrar da capacidade de produzir código para a capacidade de assumir responsabilidade por ele.

Para uma empresa diante dessa situação, eu começaria com uma pergunta concreta: se o criador desse aplicativo não estivesse disponível amanhã, quem conseguiria mantê-lo funcionando?

[ssdf]: https://doi.org/10.6028/NIST.SP.800-218 "NIST SP 800-218 — Secure Software Development Framework, versão 1.1"
