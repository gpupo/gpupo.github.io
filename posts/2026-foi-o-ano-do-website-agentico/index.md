# 2026 foi o ano do website agêntico

Published: 2026-12-10
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tecnologia
Content type: article
Canonical: https://www.gpupo.com/posts/2026-foi-o-ano-do-website-agentico/
Tags: Agentes de IA, Web agêntica, Arquitetura Web, Jekyll, Markdown, GitHub Pages

---

Quem chega ao gpupo.com com uma pergunta sobre como eu dou continuidade ao trabalho com um agente pode procurar um artigo no arquivo ou usar o formulário da página inicial. O formulário leva a pergunta ao ChatGPT com instruções para encontrar os textos relevantes e responder a partir deles. É uma maneira de entrar no site por uma pergunta que pode atravessar vários artigos. [Pergunte aos meus textos][inicio]

Na minha retrospectiva, 2026 foi o ano do website agêntico. Foi o ano em que passei a tratar a leitura por agentes como parte do projeto do meu site. Em fevereiro, a Cloudflare apresentou um recurso para entregar Markdown a quem o pedisse na requisição HTTP. No mesmo mês, a equipe do Chrome abriu uma prévia do WebMCP para que sites pudessem expor ferramentas que agentes conseguem acionar. São dois problemas concretos que agora entram no projeto de um website. Um é tornar o conteúdo legível em uma tarefa de pesquisa. O outro é oferecer ações que um agente possa executar. [Markdown for Agents, da Cloudflare][cloudflare-markdown] · [Prévia do WebMCP, da equipe do Chrome][webmcp]

No meu caso, o trabalho começa pela leitura. Quero que um agente encontre no arquivo o que publiquei, entenda que tipo de texto abriu e consiga levar o leitor de volta à fonte. Continuo fazendo o site em Jekyll e publicando os arquivos do build no GitHub Pages. As mudanças estão nos endereços, no conteúdo que o build gera e na forma de encaminhar a pergunta. [O build do gpupo.com para agentes][build-para-agentes]

<figure class="editorial-photo">
  <img src="/assets/images/2026-foi-o-ano-do-website-agentico.webp" alt="Uma folha de rascunho ligada a uma janela marcada HTML e a um arquivo index.md. Um balão de pergunta aparece sobre a janela." width="1600" height="900" loading="eager" decoding="async">
  <figcaption>Ilustração editorial gerada por IA.</figcaption>
</figure>

## A primeira mudança foi fazer o agente chegar ao artigo

Em agosto, uma auditoria automatizada deu 2 de 100 ao gpupo.com. A ferramenta interpretava o acesso como se o conteúdo dependesse de JavaScript. O Jekyll já gerava HTML pronto para leitura. O agente recebia antes uma página de verificação da Cloudflare, causada pela regra que eu mantinha para restringir acessos internacionais. Ao remover a regra, a nota subiu para 55 na mesma auditoria. O dado que orientou a correção foi a resposta que chegava a quem tentava ler o site. [Relato da auditoria de agosto][build-para-agentes]

Também corrigi o redirecionamento do domínio sem `www`. Ele mandava o visitante à página inicial e descartava o endereço do artigo. Agora, o redirecionamento preserva o caminho e a query string. Um caminho inexistente recebe `404` no host canônico. Conferi os dois casos em dezembro. Assim, um agente que segue um link consegue distinguir o artigo que procurava de uma rota ausente. [Endereço de exemplo no domínio sem `www`][redirect]

## O Jekyll gera HTML e Markdown da mesma fonte

Escrevo o artigo em um arquivo Markdown no repositório. O Jekyll gera a página HTML. Um plugin Ruby do build também captura o conteúdo, resolve os trechos em Liquid, retira comentários internos e acrescenta metadados públicos como autoria, data e endereço canônico. Desse trabalho saem dois arquivos estáticos. [Exemplo em HTML][exemplo-html] · [O mesmo artigo em Markdown][exemplo-md]

O HTML é a versão que uso para citação, compartilhamento e indexação. No cabeçalho, uma linha anuncia onde está a versão alternativa. Este é o caminho que o próprio artigo sobre o build publica.

```html
<link rel="alternate" type="text/markdown"
      href="/posts/jekyll-para-agentes-markdown-no-build/index.md">
```

Na checagem de dezembro, a URL canônica respondeu com `text/html` mesmo quando pedi `Accept: text/markdown`. A URL do `index.md` respondeu com `text/markdown`. A escolha de publicar em dois endereços permite que os dois formatos sejam servidos como arquivos estáticos. É o detalhe que me poupou uma camada de negociação de conteúdo no caminho da requisição. [Endereço canônico][exemplo-html] · [Endereço do Markdown][exemplo-md]

O sitemap e o feed dão caminhos para o conteúdo publicado. O `llms.txt` é o meu “leia isto primeiro”. Ele indica ao agente onde procurar os textos e qual endereço citar para que o leitor possa conferir a fonte. [O `llms.txt` do gpupo.com][llms] · [A proposta do formato][llms-proposta]

## A pergunta define por onde começar

Em **Pergunte aos meus textos**, um script monta o prompt no navegador e abre o ChatGPT com a pergunta e as instruções na URL. Ele também tenta copiar o prompt para a área de transferência e, se a cópia automática falhar, mostra o texto para cópia manual. É no ChatGPT que a pessoa inicia a conversa. [Como funciona Pergunte aos meus textos][pergunte]

O contexto de partida muda conforme a página em que a pessoa começa a pesquisa.

| Onde começa a pergunta | Fonte indicada no prompt |
|---|---|
| Página inicial | O `llms.txt`, que aponta para os índices e para os textos relevantes |
| Uma editoria, como Música | O índice Markdown da editoria e as páginas do seu próprio caminho de URL |
| Um item da Biblioteca comentada | A página HTML do dossiê e o link para a fonte externa, quando a consulta a ela for necessária |

Por exemplo, para perguntar como preservo as decisões de uma sessão com IA, dois textos do arquivo dão pontos de partida. Um trata do contexto que o agente precisa recuperar. O outro passa pelos registros que me permitem retomar um trabalho. Uma boa resposta precisa mostrar de quais páginas tirou cada ideia e onde está fazendo uma síntese própria. [Todo agente acorda com amnésia][amnesia] · [O trabalho do agente precisa sobreviver à conversa][trabalho-do-agente]

Em Ficção, o Markdown e o prompt identificam narradores e personagens como parte da obra. Na Biblioteca comentada, a página distingue o comentário que publiquei do vídeo ou documento original. Esses sinais importam porque uma afirmação pode vir de mim, de uma fonte externa ou de um personagem. O prompt orienta o agente a respeitar essas diferenças e a dizer quando faltou evidência. Seguir essas instruções e sustentar a resposta com as fontes depende do agente que recebe a pergunta. [Ficção][ficcao] · [Exemplo da Biblioteca comentada][biblioteca]

## O que confiro antes de publicar

No build, verifico se cada artigo elegível tem seu Markdown, se a alternativa anunciada no HTML existe e se os dois apontam para o mesmo endereço canônico. As verificações também exercitam o `404`, a exclusão de rascunhos e a retirada de metadados internos. Um teste do formulário confere se a instrução enviada em cada contexto aponta para o índice ou para o item correto. Posso repetir essas checagens toda vez que publico um artigo. [Como o build verifica as representações públicas][build-para-agentes]

Se eu estivesse montando outro site editorial, começaria por um artigo e testaria o caminho completo. Abriria o HTML pelo endereço público, seguiria a alternativa Markdown anunciada e conferiria se ela dá informação suficiente para citar o texto. O índice ajuda quando há vários caminhos a percorrer. O formulário faz sentido quando quero dar ao visitante a opção de começar por uma pergunta.

No gpupo.com, a pergunta pode passar por um agente e atravessar vários textos. Quando uma resposta atribuir algo a mim, quero que o leitor consiga abrir a página de onde a afirmação saiu e conferir o que escrevi.

[inicio]: /#ask-my-texts-home-title
[cloudflare-markdown]: https://blog.cloudflare.com/markdown-for-agents/
[webmcp]: https://developer.chrome.com/blog/webmcp-epp
[build-para-agentes]: /posts/jekyll-para-agentes-markdown-no-build/
[redirect]: https://gpupo.com/posts/jekyll-para-agentes-markdown-no-build/?origem=blog
[exemplo-html]: /posts/jekyll-para-agentes-markdown-no-build/
[exemplo-md]: /posts/jekyll-para-agentes-markdown-no-build/index.md
[llms]: /llms.txt
[llms-proposta]: https://llmstxt.org/
[pergunte]: /posts/pergunte-aos-meus-textos-usando-o-site-inteiro-como-contexto-para-o-chatgpt/
[amnesia]: /posts/todo-agente-acorda-com-amnesia/
[trabalho-do-agente]: /posts/o-trabalho-do-agente-precisa-sobreviver-a-conversa/
[ficcao]: /ficcao/
[biblioteca]: /biblioteca/praticar-nao-e-estudar-a-licao-que-salvou-nelson-faria/
