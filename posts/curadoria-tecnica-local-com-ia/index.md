# Como filtrei notícias técnicas no homelab com Miniflux e um modelo local

Published: 2026-06-10
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tecnologia
Content type: article
Canonical: https://www.gpupo.com/posts/curadoria-tecnica-local-com-ia/
Tags: IA, Homelab, Automação, Curadoria, Miniflux

---

Eu já tinha fontes de notícias suficientes. Queria gastar menos tempo separando o que valia a leitura para os problemas técnicos que estou tentando resolver.

<figure class="editorial-photo">
  <img src="/assets/images/curadoria-tecnica-local-com-ia/sieve.webp" alt="Três peneiras de laboratório com aros metálicos sobre uma bancada." width="1200" height="900" loading="lazy" decoding="async">
  <figcaption>Peneiras para separação de materiais por tamanho. BMK Wikimedia / <a href="https://commons.wikimedia.org/wiki/File:Laboratory_sieves_BMK.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Cópia em WebP, sem recorte.</figcaption>
</figure>

Construí uma pequena esteira de curadoria para o homelab. O Miniflux coleta artigos de várias fontes, um modelo local analisa cada item e os aprovados são publicados em um canal do Mattermost.

## O fluxo

O processamento segue uma sequência simples:

1. o Miniflux coleta os itens;
2. o modelo resume e traduz o texto para português;
3. uma instrução define se o conteúdo merece atenção;
4. o item é marcado como processado;
5. somente os aprovados seguem para o Mattermost.

Na primeira execução em produção, o modelo analisou 23 notícias. Nove chegaram ao Mattermost e 14 ficaram de fora, uma redução de aproximadamente 60,9% no volume que eu receberia.

Esse número mede o volume que deixei de receber. Para saber se o filtro escolheu bem, preciso olhar também as 14 notícias descartadas.

## O que foi descartado

O filtro rejeitou hype de IA, opiniões sem profundidade técnica, anúncios corporativos, conteúdo introdutório e tendências sociais sem relação com engenharia.

Ele priorizou temas como kernel Linux, BPF, sistemas operacionais, hardware, engenharia de dados, pipelines e ferramentas voltadas para desenvolvedores.

Essa lista não deveria ser tratada como regra definitiva. Um item fora dos temas favoritos pode ser importante. Por isso, eu manteria uma forma de consultar os descartados e revisaria amostras periodicamente.

## Automação não substitui critério

O modelo não sabe sozinho o que é relevante para mim. O resultado depende da instrução, das fontes, do idioma e da possibilidade de recuperar um item que foi classificado incorretamente.

Eu acompanharia pelo menos três sinais:

- quantidade de itens processados;
- proporção de aprovados;
- falsos negativos encontrados durante uma revisão manual.

Também separaria o trabalho determinístico da interpretação. Coletar, marcar como lido e publicar são tarefas que podem seguir regras. Resumir e julgar relevância são tarefas onde o modelo pode ajudar, mas precisam de observação.

Se uma notícia importante ficar de fora, quero conseguir recuperá-la e entender que parte da instrução vale a pena rever.
