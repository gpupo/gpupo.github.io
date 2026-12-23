# OWASP Noir: quais rotas mudaram antes do deploy?

Published: 2026-12-12
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tecnologia
Content type: article
Canonical: https://www.gpupo.com/posts/owasp-noir-e-governanca-de-apis/
Tags: APIs, Segurança da informação, Governança, Engenharia de software, OWASP, OpenAPI

---

Uma equipe troca a versão de uma API e atualiza o contrato. A versão antiga some da documentação. Isso não responde à pergunta operacional: alguém desligou a versão antiga em todos os ambientes?

A pergunta também vale no sentido contrário. Uma rota pode existir no código, mas não estar ativa em produção. Pode depender de uma configuração, ficar atrás de um gateway ou pertencer a um serviço que nem está implantado naquele ambiente.

O [OWASP Noir](https://owasp.org/projects/noir) me chamou a atenção porque ajuda a investigar essa diferença antes de publicar uma versão. Ele lê o código e inventaria os pontos de entrada que consegue identificar: caminhos, métodos HTTP, parâmetros e, quando disponíveis, os arquivos de origem. Um crawler depende do que consegue descobrir na aplicação em execução. Uma rota sem link na interface pode passar despercebida por ele e ainda aparecer na análise do código. [Documentação do Noir](https://owasp-noir.github.io/noir/get_started/overview/)

## Três mapas da mesma API

Eu separaria três coisas que costumam aparecer misturadas na discussão:

1. **O contrato.** O que a equipe diz que mantém e para quem. Uma especificação OpenAPI pode fazer parte desse registro.
2. **O código.** O que uma revisão do repositório consegue identificar. É aqui que o Noir ajuda.
3. **A implantação.** O que está ativo em cada host e ambiente, quem consegue acessar e sob quais condições. Eu buscaria essa resposta nos registros de deploy, na configuração do gateway e no inventário de nuvem, cruzando a versão implantada com as regras de acesso de cada ambiente.

A [OWASP trata a gestão inadequada de inventário como um risco de segurança de APIs](https://api-security.owasp.org/editions/2023/en/0xa9-improper-inventory-management/). A recomendação inclui registrar hosts, versões, ambientes e quem deveria ter acesso à rede. Nenhuma lista extraída de um único repositório responde a tudo isso.

O trabalho útil está nas divergências. Se o código tem uma rota que não aparece no contrato, eu quero saber se ela é interna, se ficou para trás numa migração ou se deveria estar documentada. Se a rota sumiu do código, mas uma versão mais antiga continua implantada, a retirada ainda não terminou.

<figure class="editorial-photo">
  <a href="/assets/images/owasp-noir-e-governanca-de-apis-diagrama.webp">
    <img src="/assets/images/owasp-noir-e-governanca-de-apis-diagrama.webp" alt="Diagrama com contrato, código e implantação convergindo para a revisão no pull request. oasdiff, Spectral e Apicurio aparecem no contrato; Noir no código; deploy, gateway e acesso na implantação." width="1440" height="1080" loading="lazy" decoding="async">
  </a>
  <figcaption>Contrato, código e implantação oferecem evidências diferentes para a revisão. O diagrama representa o fluxo que eu proporia, com validação pela equipe. Clique para ampliar.</figcaption>
</figure>

## O relatório que eu colocaria no pull request

O recurso mais interessante do Noir, para mim, é a [comparação entre revisões do Git](https://owasp-noir.github.io/noir/usage/more_features/diff/). Ela separa rotas adicionadas, removidas e alteradas. Dependendo do que o analisador consegue reconhecer, também sinaliza mudanças em requisitos de acesso. A própria documentação observa que uma falha de análise pode fazer uma rota aparecer como removida. Eu trataria cada mudança como uma pista para revisar, não como um veredito.

Imagine um pull request que acrescenta uma operação de exportação. Um inventário com centenas de linhas deixa essa mudança fácil de perder. No pull request, uma linha nova com o arquivo de origem permite perguntar: **quem precisa exportar esses dados e em quais ambientes?** Se o requisito era acesso interno, o revisor já sabe o que precisa conferir no código e na configuração de implantação.

Para essa comparação em CI, a revisão de referência precisa estar disponível: no GitHub Actions, `fetch-depth: 0` é uma forma de evitar o checkout raso. O lado novo inclui arquivos não rastreados; se o caminho analisado não existia na revisão antiga, todas as suas rotas aparecem como adicionadas. Eu conferiria essas condições antes de interpretar o volume de mudanças. [Cuidados do diff com Git](https://owasp-noir.github.io/noir/usage/more_features/diff/#diffing-against-a-git-revision)

Eu começaria por um serviço que a equipe conhece bem. Usaria a saída `markdown-table`, preparada para comentários de pull request, sem bloquear o merge, e revisaria uma amostra com quem mantém a API. Antes de adotar uma regra de bloqueio, eu gostaria de saber se o relatório trouxe mudanças que os revisores teriam deixado passar e quanto trabalho deu separar os sinais úteis do ruído.

## Três projetos para completar a revisão

O Noir ajuda a entender o que mudou no código. Eu colocaria três projetos ao lado dele, cada um respondendo a uma pergunta diferente.

**[oasdiff](https://github.com/oasdiff/oasdiff): a mudança quebra o contrato?** Ele compara duas versões da especificação OpenAPI e sinaliza incompatibilidades para os clientes existentes. Tornar obrigatório um campo que antes era opcional, por exemplo, pode quebrar uma integração sem adicionar ou remover uma única rota. É o primeiro que eu colocaria no mesmo pull request do Noir: um mostra o que mudou no código; o outro, o que mudou no compromisso com quem usa a API.

**[Spectral](https://stoplight.io/open-source/spectral): o contrato segue as regras da equipe?** O Spectral aplica regras à especificação. Eu começaria por uma regra pequena, como exigir que a documentação de uma operação depreciada aponte para sua substituta. A equipe deixa de conferir essa convenção à mão em cada revisão. O resultado diz se o documento atende à regra, não se o serviço se comporta como o documento promete.

**[Apicurio Registry](https://www.apicur.io/registry/): onde está a versão aprovada do contrato?** É um registro versionado para artefatos como especificações OpenAPI, esquemas de eventos e definições de ferramentas MCP. Os [recursos de descoberta de agentes e ferramentas MCP são experimentais e vêm desativados por padrão](https://www.apicur.io/registry/docs/apicurio-registry/3.5.x/getting-started/assembly-agent-registry-quickstart.html#agent-data-and-feature-flags_registry). Isso interessa quando várias equipes, serviços e agentes precisam consultar a mesma versão sem depender de arquivos espalhados. O registro pode dizer qual contrato foi publicado; ligar esse contrato à versão em execução ainda é trabalho da implantação.

Eu não instalaria os quatro de saída. Começaria com **Noir e oasdiff** num serviço que já tem OpenAPI. Adicionaria o Spectral quando houver regras que a equipe repete em toda revisão, e o registro quando encontrar o contrato certo começar a dar trabalho.

## Onde eu usaria um agente

Em [Quando o atacante também tem um agente de IA](/posts/quando-o-atacante-tambem-tem-um-agente-de-ia/), escrevi sobre a perspectiva de quem olha um sistema de fora. Aqui me interessa o que a equipe pode fazer com a informação que já tem: o código, as revisões e as decisões de implantação.

O Noir oferece contexto estruturado para revisão assistida por IA. Eu usaria um agente para resumir o que mudou, apontar o arquivo que sustenta cada observação e listar o que ainda falta confirmar. Começaria pelas regras estáticas, sem o recurso opcional de inferir rotas com um modelo. Caso precisasse desse recurso para um framework pouco coberto, manteria os resultados inferidos separados dos extraídos e verificaria o que seria enviado ao provedor antes de usar código privado. A documentação [detalha o que é enviado ao provedor](https://owasp-noir.github.io/noir/get_started/ai_power/#what-gets-sent), incluindo o conteúdo completo dos arquivos selecionados, e lista os [provedores disponíveis](https://owasp-noir.github.io/noir/usage/ai_providers/).

Meu critério para adotar a ferramenta é simples: ela precisa ajudar alguém a tomar uma decisão melhor sobre uma mudança concreta. Se o resultado for só um inventário maior para manter, a equipe ganhou mais uma fila. Se uma mudança de acesso chega ao revisor com evidência suficiente para ele decidir antes do deploy, o inventário passou a servir à revisão.

*Este texto se baseia na documentação dos projetos e da OWASP. Não executei as ferramentas para este artigo; o exemplo de exportação é hipotético.*
