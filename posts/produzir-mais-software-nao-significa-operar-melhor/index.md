# Produzir mais software não significa operar melhor

Published: 2027-01-01
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tecnologia
Content type: article
Canonical: https://www.gpupo.com/posts/produzir-mais-software-nao-significa-operar-melhor/
Tags: Arquitetura de software, Automação, Inteligência Artificial, Teoria das Restrições, Gestão de operações

---

Um pedido de compra levou três dias para sair. Quanto desses três dias foi trabalho e quanto foi espera?

É a primeira pergunta que eu faria se me pedissem para automatizar a emissão de pedidos.

Em [*A enchente de software*](/posts/a-enchente-de-software/), escrevi sobre a possibilidade de produzirmos aplicativos mais depressa do que conseguimos absorvê-los. Dentro de uma empresa, dá para examinar essa questão acompanhando o caminho de um único pedido.

## De 20 horas para quatro

Imagine um departamento de compras que recebe 80 solicitações por semana. A equipe confere os documentos, organiza os dados e encaminha cada solicitação para aprovação. Depois de autorizada a compra, emite o pedido ao fornecedor.

Nesse exemplo hipotético, um agente de IA passa a extrair os dados dos documentos. Com a conferência do resultado, o trabalho da equipe nessa etapa cai de 15 para três minutos por solicitação.

São 12 minutos a menos em cada uma das 80 solicitações. A equipe gastava 20 horas por semana na preparação e agora gasta quatro.

Quantos pedidos a mais a empresa emite por semana?

Vamos supor que todas as solicitações sejam aprovadas, sem devoluções, e que cada uma gere um pedido. Na última coluna está o volume semanal de trabalho que a equipe realiza tanto antes quanto depois da automação.

| Etapa | Capacidade antes | Capacidade depois | Volume semanal |
|---|---:|---:|---:|
| Solicitações preparadas | 100 | 400 | 80 |
| Solicitações aprovadas | 50 | 50 | 50 |
| Pedidos emitidos | 100 | 100 | 50 |

As capacidades semanais da tabela são hipóteses. O tempo de trabalho humano é só uma parte do que determina quantas solicitações a equipe consegue preparar.

Antes de instalar o agente, a equipe já preparava todas as solicitações que recebia. Toda semana, 80 chegavam à mesa do responsável pela aprovação e 50 saíam de lá. Depois da automação, a fila continua crescendo em 30 por semana.

Se a intenção era liberar tempo da equipe de compras, a equipe ganhou 16 horas por semana. Se era emitir mais pedidos, a empresa continua emitindo 50 por semana.

## O que aconteceu durante os três dias?

O sistema de compras pode registrar a hora em que a solicitação foi criada e a hora em que foi aprovada. Entre esses dois registros cabem situações bem diferentes. O responsável pode ter passado a manhã procurando um dado que faltava. Pode também ter resolvido tudo em cinco minutos, depois de dois dias sem abrir a solicitação.

O [mapeamento do fluxo de valor](https://www.lean.org/lexicon-terms/value-stream-mapping/) ajuda a separar o tempo de execução de cada atividade do tempo que a solicitação leva para atravessar a empresa.

Como arquiteto de software, procuro nesse percurso o trabalho que os próprios sistemas criaram.

Imagine que o fornecedor tenha um cadastro no sistema de compras e outro no financeiro. Toda vez que os dados divergem, alguém interrompe a emissão do pedido, abre os dois sistemas e tenta descobrir qual registro está atualizado.

Posso desenvolver um agente para comparar os cadastros. Antes, eu iria atrás de quem atualiza o endereço do fornecedor. Quando essa pessoa corrige o endereço em um sistema, o que acontece no outro?

## Por que só 50 aprovações por semana?

A [Teoria das Restrições](https://www.leanproduction.com/theory-of-constraints/), de Eliyahu Goldratt, orienta a procurar o que limita o desempenho da operação e a reavaliar essa restrição depois de cada mudança. No exemplo, a fila mostra onde começar a investigação. A causa da espera ainda está em aberto.

Se o aprovador precisa completar os dados das solicitações, o mesmo agente que liberou as 16 horas pode ajudar a reduzir o tempo de análise. Se o trabalho está em consultar saldos em outro sistema, eu investigaria uma integração com o orçamento.

E se a reposição de material de escritório depender da mesma autorização exigida para a compra de um equipamento caro? Nesse caso, eu examinaria com os responsáveis pelas compras quais decisões poderiam ser delegadas e como manter o registro de quem autorizou cada uma.

Para ver o efeito de uma mudança na aprovação, vamos começar com a fila vazia. Ao fim de quatro semanas, há 120 solicitações pendentes. Suponha que, a partir da quinta semana, a capacidade de aprovação passe de 50 para 90. Continuam chegando 80 solicitações por semana.

<figure class="editorial-photo">
  <a href="/assets/images/produzir-mais-software-nao-significa-operar-melhor/fila-de-aprovacao.webp">
    <img src="/assets/images/produzir-mais-software-nao-significa-operar-melhor/fila-de-aprovacao.webp" alt="Com 80 solicitações novas e 50 aprovações por semana, a fila chega a 120 no fim da quarta semana. Com 90 aprovações semanais a partir da quinta, zera no fim da 16ª." width="1536" height="864" loading="lazy" decoding="async">
  </a>
  <figcaption>Simulação com os dados do exemplo. Das 90 aprovações semanais, 80 cobrem o volume que entra. Sobram dez por semana para reduzir a fila. <a href="/assets/images/produzir-mais-software-nao-significa-operar-melhor/fila-de-aprovacao.webp">Ampliar o gráfico</a>.</figcaption>
</figure>

A fila que se formou em quatro semanas leva outras 12 para acabar.

Na 16ª semana, a empresa emite 90 pedidos. Na 17ª, emite 80. Se eu recebesse um relatório só com esses dois números, poderia achar que alguma coisa piorou.

Foi justamente na 17ª semana que a equipe começou a trabalhar sem pendências da semana anterior. Continuava capaz de aprovar 90 solicitações. Só havia 80 para aprovar.

## Quem revisa o código que ficou pronto mais cedo?

Na equipe de desenvolvimento, eu acompanharia uma alteração desde o momento em que alguém começa a escrever o código até a entrada em produção. Se o código ficou pronto de manhã e passou a tarde na fila de revisão, quanto do tempo economizado chegou a quem estava esperando pela mudança?

O relatório [*State of AI-assisted Software Development 2025*, da DORA](https://dora.dev/research/2025/dora-report/), descreve como a IA pode ampliar tanto os pontos fortes quanto as dificuldades de uma organização. Em uma [análise de março de 2026](https://dora.dev/insights/balancing-ai-tensions/), os pesquisadores relatam que os engenheiros frequentemente dedicam parte do tempo economizado na geração de código à verificação do que foi produzido.

A DORA também encontrou uma associação entre maior adoção de IA, maior fluxo de entregas e maior instabilidade. Entre as [medidas que a DORA acompanha](https://dora.dev/guides/dora-metrics-four-keys/) estão a frequência com que a equipe publica mudanças e a proporção dessas publicações que exigem intervenção imediata.

A pesquisa não estabelece que a IA tenha causado esses resultados. O que aproveito dessa comparação para o departamento de compras é a escolha do que medir. Junto com o número de pedidos emitidos, quero saber quantas solicitações voltaram para correção.

## O que eu mediria

Antes de colocar o agente em uso, eu levantaria os dados de algumas semanas de trabalho. Repetiria a medição depois, separando o período em que a equipe ainda estava reduzindo a fila daquele em que passou a atender só a demanda da semana.

| Indicador | O que quero descobrir |
|---|---|
| Tempo entre a solicitação e a emissão do pedido | Quanto tempo o solicitante espera pelo pedido |
| Solicitações recebidas e pedidos emitidos por semana | Se a equipe consegue acompanhar o volume que chega |
| Quantidade e idade das solicitações pendentes | Se a fila cresce e há quanto tempo os pedidos mais antigos esperam |
| Horas de trabalho humano por pedido concluído | Quanto esforço o processo inteiro exige |
| Percentual de solicitações devolvidas para correção | Com que frequência a equipe precisa refazer o trabalho |
| Custo operacional por pedido concluído | Se a redução do esforço se converteu em economia |

Tomaria um cuidado com as horas por pedido. Na primeira semana da simulação, a equipe preparou 80 solicitações e emitiu 50 pedidos. Se eu dividir as quatro horas de preparação pelos 50 pedidos emitidos, chego a 4,8 minutos por pedido. Como cheguei a 4,8 minutos se cada solicitação levou três?

Naquelas quatro horas entrou o trabalho feito nas 30 solicitações que ficaram na fila. Para medir o esforço por pedido concluído, eu acompanharia o mesmo grupo de solicitações até a emissão, somando o tempo de preparação, análise, correção e emissão de cada uma.

No custo por pedido, incluiria os sistemas, os serviços de IA, a supervisão e a manutenção. Também procuraria saber o que a equipe fez com as 16 horas liberadas. Se passou a realizar atividades que antes ficavam de fora, pode haver um ganho mesmo que a despesa continue igual.

Ao comparar os períodos, levaria em conta o volume e a complexidade das compras. Verificaria também se aumentaram as compras incorretas ou se algum controle deixou de funcionar.

## Quanto tempo o solicitante ganhou?

Para experimentar uma ideia, posso começar pelo software. Antes de incorporar uma ferramenta à rotina de compras, eu começaria por acompanhar um pedido real desde a chegada dos documentos até o envio ao fornecedor.

Se a espera estiver na conferência dos cadastros, talvez o projeto acabe sendo uma integração. Se estiver na alçada de aprovação, a mudança pode caber na política de compras. Se a equipe decidir adotar o agente, ainda precisa definir quem vai mantê-lo e como vai trabalhar quando ele estiver indisponível.

Depois da mudança, eu voltaria a acompanhar pedidos semelhantes. As 16 horas me dizem quanto tempo a equipe de compras ganhou na semana. Quem fez a solicitação tem outra pergunta.

O pedido que levava três dias para sair agora leva quanto tempo?
