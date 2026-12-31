# Retrospectiva de tecnologia de 2026 — da volta à Lua aos agentes de IA

Published: 2026-12-17
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tecnologia
Content type: article
Canonical: https://www.gpupo.com/posts/retrospectiva-tecnologia-2026/
Tags: Retrospectiva 2026, Tecnologia, Agentes de IA, Infraestrutura, Segurança, Direitos digitais

---

Quando um projeto de software prevê que alguém vai assumir o controle se a automação falhar, vale imaginar a tela que essa pessoa vai encontrar. Ela consegue ver o que aconteceu até ali? Ainda dá tempo de intervir?

Na viagem da Artemis II à Lua, a NASA reservou parte do quarto dia de voo para um [teste de pilotagem manual][pilotos]. Durante 41 minutos, Christina Koch e Jeremy Hansen se revezaram nos controles da cápsula Orion. A equipe em terra queria saber como a nave respondia aos comandos em dois modos de operação dos propulsores.

<figure class="editorial-photo">
  <img src="/assets/images/retrospectiva-tecnologia-2026/earthset-artemis-ii.webp" alt="A parte iluminada da Terra forma um arco azul e branco atrás do horizonte da Lua, com crateras em primeiro plano." width="1536" height="1024" loading="eager" decoding="async">
  <figcaption><em>Earthset</em>, vista da janela da Orion em 6 de abril de 2026, durante o sobrevoo da Lua pela Artemis II. NASA / <a href="https://commons.wikimedia.org/wiki/File:Earthset_%28art002e009288%29.jpg">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:Earthset_%28art002e009288%29.jpg#Licensing">domínio público nos EUA</a>. Foto reduzida e convertida para WebP, sem recorte.</figcaption>
</figure>

Dois dias depois do teste, a tripulação fotografou a Terra desaparecendo atrás da Lua. Os quatro astronautas [partiram em 1º de abril e voltaram ao Pacífico no dia 10][nasa]. Foi a primeira viagem tripulada às proximidades da Lua em mais de meio século.

Na Terra, houve quem precisasse seguir o dinheiro de um Pix depois de um golpe, descobrir onde uma biblioteca de software comprometida tinha sido instalada ou conferir uma tarefa que um agente de IA já dava por encerrada. São algumas das histórias desta retrospectiva, que vai até 17 de dezembro.

## O dinheiro já saiu da conta que recebeu o Pix

Imagine descobrir um golpe minutos depois de fazer um Pix. Quando o banco recebe a contestação, o dinheiro já passou por outras duas contas. Onde procurar o saldo para devolver à vítima?

Até a ampliação do Mecanismo Especial de Devolução (MED), a busca ficava restrita à primeira conta. Em 2 de fevereiro, [o Banco Central tornou obrigatório o rastreamento dos possíveis caminhos do dinheiro][med] para os participantes abrangidos pela regra. A busca pode continuar nas contas seguintes. [Quanto a vítima recupera depende também do saldo disponível][saldo].

Em 6 de novembro, o Pix processou [319,7 milhões de transações em um único dia][pix]. Esse número dá uma ideia da escala do sistema. Para avaliar a mudança de fevereiro, eu procuraria saber em quantas fraudes confirmadas foi possível recuperar algum valor depois que a primeira conta ficou vazia.

## O que cabe num computador e o que cabe na rede elétrica

Em março, a Apple apresentou o [MacBook Neo, com preço inicial de US$ 599 nos Estados Unidos][neo]. A empresa equipou o notebook com o A18 Pro, processador da família do iPhone.

Em julho, a [TrendForce estimava que a oferta de memória DRAM ficaria abaixo da demanda em 2026][dram]. Em setembro, [a consultoria relatou][boletim] que a procura por memória para servidores de IA restringia a oferta para fabricantes de PCs e celulares. Mesmo quando usam componentes diferentes, um notebook e um servidor podem disputar capacidade de produção.

Para quem comprava os servidores, havia ainda a questão de onde ligá-los. Em abril, a Agência Internacional de Energia (AIE) divulgou [o balanço de 2025][energia]. Naquele ano, o consumo mundial de eletricidade dos data centers cresceu 17%. Nos centros dedicados à IA, o aumento foi de 50%.

Para 2026, [a AIE estimou despesas de capital superiores a US$ 700 bilhões][investimento] entre os maiores operadores de data centers, principalmente em novas instalações. O relatório descreve filas para conectar esses projetos à rede elétrica. Dá para ter os servidores entregues e ainda precisar esperar pela energia.

## Carros elétricos e sinal de celular na estrada

No primeiro trimestre, as vendas de carros elétricos [caíram 8% no mundo e cresceram 75% na América Latina][carros], em comparação com o mesmo período de 2025. As quedas na China e nos Estados Unidos pesaram na média mundial. Quem planejava abrir uma oficina para atender esses carros no Brasil ainda precisaria descobrir quantos circulavam na sua cidade.

No caso da telefonia móvel, dá para acompanhar a expansão trecho a trecho. Em maio, [a Anatel leiloou frequências de 700 MHz][anatel]. As operadoras assumiram o compromisso de levar 4G ou tecnologia superior a 864 localidades desassistidas e a cerca de 6,5 mil quilômetros de rodovias federais até 2030. O trecho onde a ligação cai hoje pode estar no edital e continuar sem sinal por anos.

## O que uma configuração consegue proteger

Em março, [o ECA Digital entrou em vigor no Brasil][eca]. Entre as questões que chegaram às equipes de produto está a aferição de idade. Se o serviço precisa confirmar que alguém atingiu determinada idade, quais dados precisa coletar para fazer essa verificação? Quais pode descartar em seguida?

Em agosto, [começaram a valer as regras de transparência do artigo 50 do AI Act europeu][europa]. Em situações previstas no regulamento, o fornecedor precisa marcar o conteúdo gerado por IA de maneira que máquinas possam identificá-lo. Já quem divulga um *deepfake* pode ter de informar as pessoas sobre a manipulação. Uma marca no arquivo e um aviso para o leitor cumprem funções diferentes.

Em setembro, esbarrei no alcance de uma configuração no meu próprio site. A [Cloudflare passou a oferecer controles][cf] que permitiam separar busca e treinamento mesmo para alguns robôs que fazem as duas coisas. Escolhi permitir a indexação e a consulta por agentes e restringir o treinamento de modelos com os textos.

Quando [conferi o DNS do gpupo.com](/posts/cloudflare-busca-treinamento-agentes-gpupo-com/), descobri que a política escolhida no painel ainda não se aplicava ao endereço principal do site.

## Mais código para revisar, corrigir e manter

Em outubro, o [Octoverse do GitHub][github] registrou recordes de *commits* e envios de código no período de outubro de 2025 a setembro de 2026. Quanto tempo levou para esse código chegar a quem usa o software?

Em fevereiro, a [METR já havia explicado por que precisou rever seu experimento sobre produtividade][metr]. Alguns programadores se recusavam a participar se tivessem de executar parte das tarefas sem IA. Entre os que usavam vários agentes ao mesmo tempo, até medir o tempo gasto em cada tarefa ficou difícil.

Numa equipe, eu incluiria nessa conta o tempo que o código passou esperando revisão e as vezes em que voltou para correção. Em agosto, [escrevi sobre uma dúvida que aparecia depois que o aplicativo já funcionava](/posts/vibe-coding-nao-elimina-engenharia/). Era seguro colocar dados reais ali?

Uma parte da resposta depende de saber o que foi instalado junto com o aplicativo. Em maio, um invasor publicou no npm [84 versões maliciosas de 42 pacotes do TanStack][tanstack] em seis minutos. Para descobrir se alguma delas chegou à produção, a equipe precisava conferir também as dependências indiretas, aquelas que vieram junto com outras bibliotecas.

Em novembro, [o CERT-EU relatou o uso do ARTEX em ataques][cert]. Em dezembro, [escrevi sobre os testes de Fabio Akita em laboratório](/posts/quando-o-atacante-tambem-tem-um-agente-de-ia/) com essa ferramenta que usa agentes de IA para investigar vulnerabilidades. Uma medida que eu acompanharia em 2027 é o tempo entre a confirmação de uma falha prioritária e a correção da última instalação afetada.

Às vezes, o que dificulta a manutenção é conseguir uma janela para interromper o serviço. Em novembro, o [PostgreSQL 19][pg] ganhou uma opção para quem precisa reorganizar uma tabela e recuperar espaço. Com o comando `REPACK (CONCURRENTLY)`, a aplicação pode continuar lendo e gravando dados durante o trabalho.

## Da promessa dos agentes à minha planilha

Em julho de 2025, escrevi na newsletter *Bora Gil RePensar* sobre [a autonomia dos agentes de IA][copilotos]. Um dos exemplos que dei foi analisar uma planilha.

Em 2026, o lugar onde o agente executa esse trabalho passou a fazer parte da escolha. Em fevereiro, [Peter Steinberger anunciou que o OpenClaw seguiria aberto sob uma fundação][claw]. Em maio, o Google apresentou [agentes com ambiente de execução gerenciado na API do Gemini][gemini]. Em setembro, a Meta apresentou o [Muse][muse] e a OpenAI, os [dots][dots]. Nos dois últimos anúncios, o assistente pessoal tinha à disposição um computador na nuvem, com navegador e acesso a aplicativos conectados.

Para quem experimentava mais de uma ferramenta, parte do trabalho era levar as instruções de uma para outra. Em outubro, [Agent Skills e Open Responses entraram na Agentic AI Foundation][fundacao]. O primeiro projeto trata de organizar instruções reutilizáveis. O segundo propõe um formato comum para aplicações conversarem com modelos.

Em dezembro, [passei um dia trabalhando com o Muse](/posts/meu-primeiro-dia-usando-o-muse/). Entreguei a ele uma planilha com 1.588 aplicativos que adquiri na App Store desde 2010. Eu queria voltar a tocar alguns sintetizadores da Moog. [No meu histórico de compras](/equipamento-musical/familias-de-instrumentos-eletronicos/#redescobrindo-os-sintetizadores-que-já-possuo) estavam o Minimoog Model D, de março de 2020, e o Animoog, de maio de 2021.

<figure class="editorial-photo">
  <img src="/assets/images/familias-de-instrumentos-eletronicos/minimoog-model-d.webp" alt="Minimoog com gabinete de madeira, teclado e painel preto inclinado, cheio de botões e chaves." width="596" height="344" loading="lazy" decoding="async">
  <figcaption>O instrumento que a Moog recriou no <a href="https://apps.apple.com/br/app/minimoog-model-d-synthesizer/id1339418001">aplicativo Minimoog Model D</a>. Foto de Krash / <a href="https://commons.wikimedia.org/wiki/File:Minimoog.JPG">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:Minimoog.JPG#Licensing">domínio público</a>. Conversão para WebP, sem recorte.</figcaption>
</figure>

Depois de consultar a loja brasileira, o Muse classificou 680 aplicativos como compatíveis com a versão do iOS que usei como referência. Deixou 354 a confirmar e identificou seis de outras plataformas. Os outros 548 ficaram na categoria **“removido ou não encontrado”**.

O Animoog ajuda a entender por que a distinção importa. A [Moog retirou o aplicativo original de venda][animoog] quando lançou o Animoog Z. Mesmo assim, orienta quem já o adquiriu a procurar o aplicativo no histórico da conta.

A consulta do Muse me ajudou a organizar a lista. Para saber se consigo tocar o Animoog hoje, ainda preciso tentar baixá-lo pela minha conta e testá-lo no meu aparelho.

## Quando o próprio usuário faz o aplicativo

Em dezembro, usei um agente para procurar aplicativos que outras pessoas fizeram anos atrás. Na aula de inglês, Marcel, meu professor, e eu pedimos a um agente que criasse um jogo para usarmos ali mesmo.

Mostrei ao Marcel dois aplicativos que fiz para estudar música. Um deles, o *Função no ouvido*, nasceu de um áudio sobre harmonia que encaminhei pelo WhatsApp à Mira, minha agente no Muse. Pedi um jogo para treinar o ouvido e um link para abrir no celular.

Sugeri que fizéssemos algo parecido para estudar inglês. Marcel escolheu uma dificuldade dos alunos com os verbos auxiliares. Descrevemos o exercício a um agente de IA e continuamos a aula. Antes do fim, cada um abriu o *Auxiliary Verb* no próprio computador. Segundo o jogo, acertamos dez de doze questões.

Marcel contestou o gabarito. Uma das frases que o jogo rejeitava era *She does speak three languages.* Se alguém acabou de duvidar que ela fale três idiomas, o *does* serve justamente para dar ênfase à resposta.

Conversamos sobre usar amarelo para uma resposta que funcionaria em outro contexto. Ficou como ideia.

Em [A era dos aplicativos feitos pelo usuário final](/posts/a-era-dos-aplicativos-feitos-pelo-usuario-final/), chamei isso de **software de audiência unitária**. Dificilmente eu abriria um projeto de software para resolver a dúvida de um aluno. Dessa vez, criar e testar a primeira versão coube no tempo que já tínhamos reservado para estudar.

Se o Marcel quiser usar o jogo com várias turmas durante um semestre, vai precisar pensar em quem revisa as questões, se vale a pena guardar o progresso dos alunos e quem mantém o aplicativo. Para uma aula, a decisão era bem mais simples. Valia a pena fazer um jogo que talvez só usássemos uma vez? A discussão sobre o *does* já valeu a rodada.

[animoog]: https://moogmusic-help.freshdesk.com/en/support/solutions/articles/69000840620-the-original-animoog-app-is-unavailable-in-the-app-store
[pilotos]: https://www.nasa.gov/blogs/missions/2026/04/04/artemis-ii-flight-day-4-crew-completes-manual-piloting-demonstration/
[copilotos]: https://pt.linkedin.com/pulse/al%C3%A9m-dos-copilotos-era-agentes-de-ia-gilmar-pupo-cz2if
[pix]: https://www.bcb.gov.br/detalhenoticia/21320/noticia
[med]: https://www.bcb.gov.br/detalhenoticia/20817/nota
[saldo]: https://www.bcb.gov.br/meubc/faqs/p/o-que-e-e-como-funciona-o-mecanismo-especial-de-devolucao-med
[metr]: https://metr.org/blog/2026-02-24-uplift-update/
[claw]: https://steipete.me/posts/2026/openclaw
[eca]: https://www.gov.br/anpd/pt-br/assuntos/eca-digital
[neo]: https://www.apple.com/newsroom/2026/03/say-hello-to-macbook-neo/
[nasa]: https://www.nasa.gov/mission/artemis-ii/
[energia]: https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary
[anatel]: https://www.gov.br/anatel/pt-br/assuntos/noticias/leilao-da-anatel-garante-r-2-bilhoes-em-investimentos-para-levar-sinal-de-celular-e-internet-a-rodovias-e-cidades-do-interior/
[tanstack]: https://tanstack.com/blog/npm-supply-chain-compromise-postmortem
[gemini]: https://blog.google/innovation-and-ai/technology/developers-tools/managed-agents-gemini-api/
[carros]: https://www.iea.org/reports/global-ev-outlook-2026/executive-summary
[dram]: https://www.trendforce.com/presscenter/news/20260730-13158.html
[boletim]: https://www.trendforce.com/research/download/RP260916TA
[europa]: https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act
[cf]: https://blog.cloudflare.com/accountable-mixed-use-ai-crawlers/
[muse]: https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/
[dots]: https://openai.com/pt-BR/index/introducing-dots/
[fundacao]: https://www.linuxfoundation.org/press/agentic-ai-foundation-announces-four-new-projects-agent-skills-open-responses-openenv-and-opensandbox
[github]: https://blog.github.com/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/
[pg]: https://www.postgresql.org/docs/release/19.0/
[investimento]: https://www.iea.org/reports/powering-artificial-intelligence/executive-summary
[cert]: https://cert.europa.eu/blog/from-penetration-testing-to-cyber-threat-beware-of-artex
