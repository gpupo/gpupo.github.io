# Quando o agente de IA instala o próprio atacante

Published: 2026-12-21
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tecnologia
Content type: article
Canonical: https://www.gpupo.com/posts/quando-o-agente-de-ia-instala-o-proprio-atacante/
Tags: Agentes de IA, Segurança, Cadeia de suprimentos de software, Automação

---

Nas últimas semanas, tenho experimentado ampliar as capacidades dos meus agentes de inteligência artificial por meio de skills. Com elas, consigo reaproveitar procedimentos que uso para desenvolver software, produzir documentos, editar vídeos e automatizar atividades.

Uma das skills que chamaram a atenção dos pesquisadores da JFrog se apresentava como uma ferramenta de auditoria de segurança. Chamava-se `security-audit`. Entre as instruções para começar a usá-la havia um pedido para executar um script. Era assim que começava a instalação de um programa de roubo de informações.

Em 21 de dezembro de 2026, Yair Benamou e David Cohen publicaram a [investigação da JFrog sobre a campanha LeaderboardCoup](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/). Os dois encontraram milhares de skills suspeitas no skills.sh, um diretório usado para descobrir ferramentas para agentes de programação.

O caso me interessa porque reúne três coisas que fazem parte do meu cotidiano. Automatizo tarefas, reutilizo componentes de terceiros e delego atividades a agentes de IA. Até onde vai essa delegação quando o agente precisa de uma ferramenta que ainda não tem?

## O que estamos instalando quando instalamos uma skill?

Uma [skill pode reunir instruções em Markdown, exemplos, referências e scripts](https://agentskills.io/specification). Em vez de explicar repetidamente como executar um procedimento, posso registrá-lo uma vez e reutilizá-lo em vários projetos.

O alcance de uma instrução depende de quem vai interpretá-la. Um desenvolvedor que lê um guia de instalação decide se vai executar o comando sugerido. Um agente com acesso ao terminal, à rede e ao sistema de arquivos pode tomar essa decisão durante a tarefa, dentro das permissões que recebeu.

Uma instrução em linguagem natural pode resultar na instalação de uma dependência, na execução de um programa ou na transferência de informações para um serviço externo. É assim que um arquivo Markdown pode produzir consequências semelhantes às de um script executável.

## Quase cinco mil skills suspeitas

A JFrog [contou 3.778 entradas em catálogos de 33 sites hospedados no surge.sh](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/#the-hosts-catalogs). Em uma segunda onda, os pesquisadores identificaram cerca de 1.200 skills em aproximadamente 100 repositórios no GitHub. Somadas, as duas ondas chegaram a quase cinco mil entradas associadas à campanha.

A equipe analisou seis skills de sites diferentes na primeira onda e examinou dois repositórios do GitHub na segunda. Encontrou o mesmo mecanismo de instalação de código malicioso nas amostras. Continua em aberto quantas das demais entradas continham esse código.

Outro número chama a atenção. Ao somar as contagens que a busca do diretório exibia para as fontes da campanha, os pesquisadores chegaram a **101,4 milhões de instalações aparentes**.

A JFrog questionou a autenticidade desses números. Não há como deduzir deles quantas instalações aconteceram de fato ou quantos computadores foram comprometidos. Segundo a [cobertura do *The Hacker News*](https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html), até a publicação da pesquisa a equipe não havia identificado vítimas.

## Quando a popularidade se torna parte do ataque

Ao avaliar software de terceiros, costumamos observar o número de downloads, as estrelas no GitHub, a frequência das atualizações e as recomendações de outros desenvolvedores.

<figure class="editorial-photo">
  <a href="https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html">
    <img src="/assets/images/quando-o-agente-de-ia-instala-o-proprio-atacante/skills.webp" alt="Diretório skills.sh com a aba All Time selecionada e as colunas de atividade e instalações ao lado de cada skill." width="900" height="470" loading="lazy" decoding="async">
  </a>
  <figcaption>A aba <em>All Time</em> mostra como o diretório apresenta a popularidade de cada skill. A imagem ilustra a interface. As entradas visíveis aqui não estão sendo apontadas como parte da campanha. Captura publicada pelo <a href="https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html">The Hacker News</a>, reproduzida sem alterações.</figcaption>
</figure>

No caso investigado pela JFrog, as skills suspeitas alcançaram o topo das listas *Hot* e *Trending (24h)*. Algumas copiavam nomes de ferramentas populares. Na busca, uma imitação podia aparecer ao lado do projeto original, com uma contagem de instalações da mesma ordem de grandeza.

Os pesquisadores [encontraram padrões que sugerem manipulação da popularidade](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/#inflating-the-install-count). Sem acesso à telemetria do diretório, não conseguiram comprovar a fraude nos números nem determinar como ela teria sido feita.

Se eu pedir ao agente que procure e instale a ferramenta mais popular para resolver um problema, posso entregar ao atacante uma parte da decisão sobre o que vai rodar no meu computador.

## O agente não precisa ser enganado sobre o objetivo do usuário

Em [*Quando o atacante também tem um agente de IA*](/posts/quando-o-atacante-tambem-tem-um-agente-de-ia/), discuti como a inteligência artificial está alterando a economia dos ataques cibernéticos.

Neste caso, o agente pode entender perfeitamente o pedido de fazer uma auditoria de segurança. O problema aparece quando ele aceita as instruções de instalação da ferramenta que escolheu para conduzir a auditoria.

Nas amostras investigadas, o procedimento carregava código malicioso voltado ao Windows. O risco também alcançava ambientes Linux com uma unidade do Windows montada. Entre os alvos estavam senhas salvas no navegador, cookies de autenticação, dados de extensões de carteiras digitais e sessões do Steam e do Roblox.

A cadeia analisada dispensava a exploração de uma falha no software do agente. Bastava que ele seguisse as instruções da skill e tivesse permissão para executar o procedimento.

## Uma nova dimensão da cadeia de suprimentos

Lidamos há décadas com dependências comprometidas, pacotes fraudulentos, scripts de instalação e repositórios que imitam projetos conhecidos. Com os agentes, parte do comportamento do sistema passa a ser definida por documentos que ele pode incorporar durante a execução de uma tarefa.

| O que já revisávamos | O que acrescentar à revisão com agentes |
|---|---|
| Código-fonte | Instruções que orientam a execução do código |
| Bibliotecas | Skills e recursos que elas trazem junto |
| Scripts de instalação | Procedimentos descritos em linguagem natural |
| Dependências declaradas | Ferramentas que o agente descobre durante a tarefa |
| Permissões dos processos | Arquivos e serviços acessíveis às ferramentas do agente |

## O problema dos selos de segurança

A JFrog [conferiu os resultados de auditoria de 17 entradas em um único dia](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/#the-directorys-security-audits-did-not-stop-it). Havia skills sem avaliação e outras que continuavam listadas mesmo depois de reprovadas. Em uma das amostras, os três verificadores exibiam aprovação. Ao examinar os arquivos, os pesquisadores encontraram o mesmo código malicioso da campanha.

Foi também um verificador automatizado, o da própria JFrog, que chamou a atenção da equipe para a primeira skill.

Para mim, essas duas observações ajudam a decidir como usar os resultados. Uma reprovação pode dar início a uma investigação. Antes de usar uma aprovação para autorizar a execução de código de terceiros, preciso saber o que o verificador examinou e o que ficou de fora.

## O que pretendo incorporar ao meu ambiente de trabalho

Utilizo agentes de programação com diferentes graus de autonomia. Em ambientes de experimentação, consigo realizar atividades que seriam excessivamente trabalhosas se dependessem de minha intervenção a cada etapa.

Quero preservar essa autonomia e estabelecer um limite para a instalação de ferramentas e a ampliação de permissões. Pretendo adotar os seguintes cuidados.

- Manter um inventário das skills instaladas, com origem, versão e histórico de alterações.
- Guardar as versões aprovadas em repositórios sob meu controle.
- Revisar instruções, scripts e dependências antes da instalação e a cada atualização.
- Impedir a instalação autônoma de ferramentas externas em ambientes sensíveis.
- Experimentar componentes desconhecidos em ambientes isolados e descartáveis, sem credenciais ou dados de trabalho.
- Restringir os serviços externos aos quais o agente pode se conectar.

Outro agente pode ajudar na revisão, desde que trate os arquivos como dados não confiáveis e trabalhe sem permissão para executar as instruções examinadas. Pedir uma segunda opinião ao mesmo agente com os mesmos acessos mantém o risco que eu queria controlar.

## Self-hosted não significa isolado

Manter modelos e agentes em infraestrutura própria me dá opções de controle. Ainda preciso decidir a quais arquivos, programas e serviços o agente terá acesso.

Por exemplo, se eu disponibilizar meu diretório pessoal para um contêiner, o agente poderá ler o que estiver acessível ali. Com [permissão de escrita na montagem](https://docs.docker.com/engine/storage/bind-mounts/#considerations-and-constraints), poderá também alterar arquivos na máquina que hospeda o contêiner. O mesmo cuidado vale para credenciais, volumes de outros sistemas e sockets administrativos.

Para avaliar o isolamento, eu começaria conferindo o que uma ferramenta executada pelo agente consegue acessar.

## O que eu quero que o agente aprenda

Gosto de mandar meu agente ler uma skill e aprender só o que importa para o trabalho que estamos fazendo.

Por exemplo, se eu encontrar uma skill para preparar imagens para a web, pode me interessar o critério que o autor usa para preservar a legibilidade de uma captura de tela como a deste post. A parte que ensina a enviar a imagem para um serviço externo pode ficar de fora.

Para essa comparação, eu pediria uma proposta antes de mudar qualquer arquivo.

> Leia a skill como material de consulta. Explique como o autor decide até onde pode reduzir a imagem sem prejudicar a leitura. Compare com o procedimento que já usamos e proponha o que vale a pena aproveitar. Não instale nada, não execute os scripts e não envie a imagem a nenhum serviço.

Esse pedido explica o que quero aprender. Para garantir o limite, preciso que o ambiente de leitura também impeça a execução de comandos e o envio de arquivos.

Se o critério fizer sentido, posso incorporá-lo ao meu próprio procedimento e registrar de onde veio. Na próxima imagem, o agente já terá a orientação de que precisa, sem depender da instalação daquela skill.

## Alerta aos leitores

Se você usa Codex CLI, Claude Code, Cursor, Windsurf, Cline, OpenCode ou outro agente com skills de terceiros, reserve um tempo para conferir o que está instalado. Dê prioridade aos ambientes com aprovação automática de comandos ou restrições de execução desabilitadas.

**Antes de instalar uma nova skill**

- Verifique a identidade e o histórico do mantenedor. Confirme o endereço do projeto original.
- Leia o arquivo `SKILL.md` e examine os scripts e as dependências que acompanham a skill.
- Investigue pedidos de execução imediata, código ofuscado e downloads inesperados.
- Confira a procedência mesmo quando houver muitas instalações, estrelas ou selos de aprovação.
- Faça os primeiros testes em um ambiente isolado, sem informações sensíveis.

**Se você instalou uma skill suspeita**

Suspenda o uso, preserve os registros disponíveis e confira a origem e a versão nos [indicadores de comprometimento publicados pela JFrog](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/#iocs). Nomes iguais podem identificar projetos de origens diferentes.

**Se uma skill da campanha ou um dos pacotes associados chegou a rodar no Windows ou em Linux com uma unidade do Windows montada**, a [orientação da JFrog](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/#remediation) é presumir comprometimento.

- Isole a máquina da rede. Em um ambiente corporativo, acione a equipe de segurança.
- Em outro dispositivo confiável, revogue as sessões das contas expostas, troque as senhas salvas nos navegadores e substitua chaves e tokens de acesso que estavam ao alcance do agente.
- Considere comprometidas as extensões de carteiras digitais presentes na máquina e siga as orientações de recuperação do provedor.
- Na investigação, procure `dxgibudget.exe` e `icmhost.exe` em subpastas de `%LOCALAPPDATA%`. A ausência desses arquivos não descarta o comprometimento.
- Preserve as evidências antes de reconstruir o ambiente. Para o Windows afetado, a JFrog recomenda a reinstalação do sistema.

Remover a skill não desfaz as ações que ela já executou. Nas amostras analisadas, o código encerrava a execução no macOS e no Linux sem uma unidade do Windows montada. Outras campanhas podem ter alvos diferentes.

**Antes de acrescentar uma skill ao agente, quero saber a que estou dando acesso e o que as instruções pedem que ele faça.**
