# A enchente de software

Published: 2026-12-31
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tecnologia
Content type: article
Canonical: https://www.gpupo.com/posts/a-enchente-de-software/
Tags: Engenharia de software, Arquitetura de software, Inteligência Artificial, Governança, Música

---

*O que acontece quando a capacidade de produzir supera a capacidade de absorver?*

Em uma [conversa com Mateus Starling](/biblioteca/silas-fernandes-starling-cast-248/), o guitarrista Silas Fernandes chamou a atenção para a quantidade de marcas de guitarra que estão aparecendo.

A fabricação terceirizada permite que alguém lance uma marca de guitarra sem necessariamente ter uma fábrica. É possível encomendar instrumentos com o próprio nome, desenvolver novos modelos ou trabalhar a partir de projetos existentes. Numerosas marcas podem, inclusive, compartilhar o mesmo fabricante.

Silas, que também tem uma marca de pedais, não apresentou esse movimento como algo necessariamente ruim. O que o intrigava era o futuro daquele mercado diante de uma enxurrada de novos produtos.

> [Será que o mercado dá conta disso tudo?](https://youtu.be/HQaBs1zeYTs?t=2222)

Fiquei pensando em como essa pergunta se aplica à indústria de software.

<figure class="editorial-photo">
  <a href="/assets/images/a-enchente-de-software/guitarras.webp">
    <img src="/assets/images/a-enchente-de-software/guitarras.webp" alt="Fileiras de guitarras e violões com etiquetas de preço cobrem duas paredes de uma loja de instrumentos." width="800" height="600" loading="eager" decoding="async">
  </a>
  <figcaption>Guitarras e violões em uma loja da Guitar Center em 2004. Foto de <a href="https://commons.wikimedia.org/wiki/File:Wall_of_hollow-body_guitars,_Guitar_Center.jpg">Bryan, via Wikimedia Commons</a>, sob <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>. Convertida para WebP.</figcaption>
</figure>

## O mercado vai dar conta?

O relatório [State of Subscription Apps 2026](https://www.revenuecat.com/state-of-subscription-apps), da RevenueCat, usa dados da Appfigures para acompanhar os lançamentos. Segundo o relatório, o número de novos aplicativos por assinatura lançados mensalmente passou de aproximadamente 2 mil, em janeiro de 2022, para mais de 14.700, em janeiro de 2026.

Em quatro anos, o volume mensal de lançamentos cresceu mais de sete vezes.

O mesmo levantamento mostra que, em janeiro de 2026, aplicativos lançados antes de 2020 respondiam por 69% da receita de assinaturas observada nesse recorte. Os lançados a partir de 2025 respondiam por apenas 3%.

É natural que os aplicativos mais antigos tenham acumulado clientes, reputação e receita ao longo dos anos. Essa distribuição não prova que os novos produtos estejam fracassando. Para investigar isso, precisaríamos comparar o desempenho de diferentes gerações de aplicativos na mesma idade.

A demanda também não está parada. Segundo o [State of Mobile 2026, da Sensor Tower](https://sensortower.com/blog/state-of-mobile-2026), as vendas de aplicativos e jogos pagos e as compras feitas dentro dos aplicativos somaram US$ 167 bilhões no mundo em 2025, considerando o iOS e o Google Play. Foi um crescimento de 10,6% em relação a 2024.

São levantamentos com recortes e períodos diferentes, portanto não podemos calcular uma relação direta entre o crescimento da oferta e o da demanda a partir desses números. Também não podemos atribuir todo o aumento dos lançamentos à inteligência artificial.

O que acontecerá se o número de produtos continuar crescendo mais rapidamente que a capacidade de usuários e empresas de conhecê-los, avaliá-los e contratá-los?

## Quem paga pela enchente?

Em janeiro de 2026, Daniel Stenberg anunciou o [fim do programa de recompensas por vulnerabilidades do curl](https://daniel.haxx.se/blog/2026/01/26/the-end-of-the-curl-bug-bounty/).

O programa existia desde 2019. Durante sua existência, havia contribuído para identificar 87 vulnerabilidades confirmadas e distribuído mais de US$ 100 mil em recompensas.

Entre as razões para seu encerramento estava o aumento de relatórios de baixa qualidade, muitos produzidos com inteligência artificial. Para os mantenedores, investigar uma denúncia que parece legítima continua exigindo trabalho, mesmo quando a vulnerabilidade descrita não existe.

Um relatório pode ser gerado rapidamente. Determinar se ele corresponde a um problema real é outra atividade.

Nesse caso, a redução do custo de produzir uma contribuição permitiu que parte do custo fosse transferida para quem recebe a contribuição. A equipe acabou encerrando o incentivo financeiro que havia sido criado para beneficiar o projeto.

Stenberg comparou os números do curl com os de outros programas de recompensa na mesma plataforma. No mesmo período, o volume de relatos recebidos por Ruby, Node.js e Rails ficou estável ou caiu um pouco.

Em outubro daquele mesmo ano, o próprio Stenberg [publicou o resultado de uma auditoria do curl realizada pela Aisle](https://daniel.haxx.se/blog/2026/10/14/a-curl-audit-by-aisle/). Segundo Stenberg, o trabalho dos engenheiros da Aisle com ferramentas de IA resultou na publicação de 35 vulnerabilidades do curl, cada uma com seu identificador CVE.

Os dois acontecimentos pertencem à mesma história. A tecnologia que aumentou a carga sobre os mantenedores também aumentou a capacidade de encontrar problemas reais no software.

A diferença está no trabalho realizado entre a geração de uma contribuição e sua entrega.

## Muitas marcas, poucas fábricas

Silas conta que a fábrica que produz os pedais dele também atende outras marcas. Uma loja pode encher a vitrine de novidades sem que uma única fábrica tenha sido aberta.

No software, existem situações semelhantes. Produtos concorrentes podem utilizar o mesmo provedor de infraestrutura, os mesmos modelos de linguagem, os mesmos serviços gerenciados e até depender dos mesmos canais de distribuição.

Segundo a [Synergy Research Group](https://www.srgresearch.com/articles/q2-cloud-market-passes-143-billion-highest-growth-rate-in-eight-years), Amazon, Microsoft e Google respondiam, juntas, por 63% do mercado mundial de serviços de infraestrutura em nuvem no segundo trimestre de 2026.

Essa concentração não demonstra que os novos aplicativos sejam responsáveis por ela. Tampouco significa que a infraestrutura esteja se tornando cada vez mais concentrada. O dado apenas ajuda a dimensionar uma camada industrial sobre a qual muitos produtos são construídos.

Imagine uma categoria com cinquenta aplicativos concorrentes construídos sobre um mesmo serviço de IA. Cada empresa é responsável por encontrar clientes, prestar suporte e manter seu produto. O fornecedor do serviço, por sua vez, pode receber receita pela utilização de todos os cinquenta, independentemente de qual deles prevalecer.

A competição na ponta e a concentração em uma camada inferior podem coexistir. Um mercado com muitas marcas não é necessariamente um mercado com muitas alternativas em todas as etapas da cadeia de produção.

## A escassez muda de lugar

Em 1971, Herbert Simon publicou *[Designing Organizations for an Information-Rich World](https://gwern.net/doc/design/1971-simon.pdf)*, em que discutia a relação entre informação e atenção. Quanto mais informação recebemos, mais precisamos decidir a que dedicar nossa atenção.

Podemos estender esse raciocínio ao software.

Uma empresa que precisa selecionar uma solução para determinado problema não se beneficia automaticamente de encontrar cinquenta alternativas onde antes havia cinco. Alguém terá de verificar o que cada fornecedor oferece, como trata os dados, quais dependências possui, como integra seus serviços e quais garantias de continuidade apresenta.

As opções adicionais podem trazer soluções melhores e preços menores. Também podem aumentar o custo de tomar uma decisão.

E essa decisão não termina com a contratação. É necessário acompanhar atualizações, incidentes, mudanças de preço, integrações, eventual descontinuação e a possibilidade de migrar para outra solução.

Como alguém que trabalha com arquitetura e governança técnica, vejo uma distinção importante entre a capacidade de entregar um aplicativo e a capacidade de assumir responsabilidade por ele ao longo do tempo.

Se a capacidade de produção aumenta, mas a de avaliação, operação e manutenção permanece relativamente estável, teremos apenas deslocado parte do problema para outras etapas do ciclo de vida do software.

## Nem todo software precisa encontrar um mercado

Há, no entanto, uma diferença fundamental entre a fabricação de guitarras e a produção de software.

Quando eu quero uma guitarra com determinadas características, provavelmente vou precisar comprar um instrumento ou encomendar sua fabricação. Quando quero um aplicativo que organize [meu histórico de músicas](/musica/o-que-eu-ouvia-10-anos-atras/) ou resolva uma necessidade específica da minha rotina, tenho cada vez mais condições de construir algo para meu próprio uso.

Uma empresa também pode desenvolver um programa para resolver um problema interno sem precisar encontrar um único cliente para ele.

Isso significa que a redução dos custos de desenvolvimento também pode tornar economicamente viáveis aplicações que nunca justificariam a criação de um produto comercial. Um problema pode ser pequeno demais para sustentar uma empresa de software e ainda assim justificar algumas horas de trabalho de quem convive com ele.

Portanto, nem toda a produção adicional representa novos concorrentes disputando a mesma receita. Parte dela pode representar necessidades anteriormente não atendidas. Outra parte pode substituir produtos que antes comprávamos.

É por isso que não considero suficiente contar aplicativos para diagnosticar uma superprodução de software. Precisamos saber o que são esses aplicativos, para quem existem e quais recursos consomem depois de criados.

## O limite da comparação

A inquietação de Silas não me parece uma defesa de barreiras para impedir que novas pessoas fabriquem instrumentos. Da mesma forma, não vejo como negativo que mais pessoas tenham acesso à produção de software.

Para avaliar o que acontece com os novos produtos, gostaria de acompanhar quanto custa conquistar um cliente, por quanto tempo ele fica e quantos fornecedores continuam em atividade. Para o software de uso interno, me interessa saber quanto trabalho dá manter os sistemas que antes sequer existiriam.

Os dados que temos ainda não permitem afirmar que a indústria de software esteja entrando em uma crise de superprodução. Já permitem observar, entretanto, que determinados mecanismos de um ecossistema podem ser sobrecarregados quando a produção cresce mais depressa que a capacidade de processá-la.

O caso do curl é instrutivo justamente porque não exigiu uma crise da indústria inteira para que um mecanismo útil deixasse de funcionar.

Volto à pergunta de Silas, agora pensando nos programas que somos capazes de criar. De quantos deles conseguimos dar conta?
