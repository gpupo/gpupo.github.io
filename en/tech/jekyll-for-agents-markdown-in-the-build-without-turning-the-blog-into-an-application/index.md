# Jekyll for agents: Markdown in the build, without turning the blog into an application

Published: 2026-08-26
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/jekyll-for-agents-markdown-in-the-build-without-turning-the-blog-into-an-application/
Language: en
Portuguese original: https://www.gpupo.com/posts/jekyll-para-agentes-markdown-no-build/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Jekyll, AI Agents, Markdown, GitHub Pages, Cloudflare, Web architecture

---

In August 2026, I looked at `gpupo.com` as a source that AI agents need to be able to discover, access, and interpret.

<figure class="editorial-photo">
  <img src="/assets/images/jekyll-para-agentes-markdown-no-build/printing-press.webp" alt="A wooden press with a vertical screw and a sloping stand for paper." width="862" height="1150" loading="lazy" decoding="async">
  <figcaption>A printing press of the kind Gutenberg used. International Printing Museum / <a href="https://commons.wikimedia.org/wiki/File:Gutenberg_press.png">Wikimedia Commons</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>. Uncropped WebP copy.</figcaption>
</figure>

The starting point was an automated *agent readiness* audit. The first note was:

**2/100.**

The tool suggested OpenAPI, JSON responses, content negotiation, developer documentation and other capabilities common in API products. My website, however, is a Jekyll blog published as static files on GitHub Pages. [GitHub's own documentation describes Jekyll as a static site generator](https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll/about-github-pages-and-jekyll).

The score is not a universal quality standard. This report also does not record a rubric that allows the grade to be compared with other sites. I only use the numbers to compare runs of the same audit as I work.

The useful question wasn't how to get to 100. It was what flaws prevented access to the content and what suggestions would just push the blog into an architecture it didn't need.

## The first failure was before Jekyll

The audit said that the home page did not work without JavaScript and that several agents were blocked. This didn't fit with the architecture: the HTML is already created in the build and arrives ready in the browser.

The block was on Cloudflare. I maintained a security rule that prevented international access. For Brazilian visitors, the site worked. For the audit carried out outside Brazil, the path ended in a challenge before the content:

```text
agente
  ↓
Cloudflare
  ↓
challenge
  ✕
site
```

The tool did not receive the HTML and interpreted the result as a lack of usable content.

I removed the block and ran the same audit again. The note went from:

**2 → 55**

Not a single line of Jekyll had changed. The first improvement of *agent readiness* was to make the content reachable for the consumer trying to evaluate it.

This also exposed a limitation of the score: the initial score mixed network accessibility and content organization into a single measure.

## The redirect discarded the path

The canonical domain is:

```text
https://www.gpupo.com
```

The domain without `www` exists to redirect to it. The previous rule behaved like this:

```text
gpupo.com/*
→
https://www.gpupo.com
```

It captured the original path, but did not reuse it at the destination. Therefore:

```text
https://gpupo.com/posts/algum-artigo/
```

ended in:

```text
https://www.gpupo.com/
```

A non-existent URL also ended up on the home page with HTTP `200`. This prevented the consumer from distinguishing a moved article from a non-existent resource.

[Google's documentation on URL changes](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) warns that redirecting too many URLs to an irrelevant page, such as home, may be treated as *soft 404*. The problem was not exclusive to agents; HTTP behavior was wrong for any client.

I corrected the rule to preserve path and query string:

```text
https://gpupo.com/posts/foo/
→
https://www.gpupo.com/posts/foo/
```

Now a non-existent path remains non-existent in the canonical domain and receives HTTP `404`.

## Robots and sitemap already solved part of the discovery

`robots.txt` already allowed general access and pointed to the sitemap:

```text
User-agent: *
Allow: /

Sitemap: https://www.gpupo.com/sitemap.xml
```

The sitemap also already existed. I didn't need to create a parallel discovery layer to discard mechanisms that the web already offers.

My interpretation is that search engines and agents share part of the same needs on an editorial site:

- Stable URLs;
- redirects that preserve the resource;
- coherent HTTP status;
- accessible content without mandatory JavaScript execution;
- sitemap, feed and metadata;
- an identifiable canonical URL.

This does not make SEO and agent access equivalent. It just avoids rebuilding a discovery infrastructure that already works as a novelty.

## The audit requested content negotiation

One of the checks expected this request:

```http
GET /posts/meu-artigo/
Accept: text/markdown
```

The `Accept` header allows a customer to indicate which types of media they prefer to receive. This mechanism is part of the content negotiation defined by [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html#section-12.5.1).

To fulfill the check at the same URL, I would need to place a layer capable of inspecting the request and choosing between HTML and Markdown:

```text
cliente
  ↓
proxy ou worker
  ↓
GitHub Pages
```

I didn't want to introduce runtime just to satisfy the audit. I chose to generate a dedicated Markdown representation during the build.

HTML remains canonical:

```text
/posts/meu-artigo/
```

and the same build also publishes:

```text
/posts/meu-artigo/index.md
```

The resulting structure is static:

```text
/posts/foo/
    ├── index.html
    └── index.md
```

A single editorial source generates both representations. There is no manually maintained `artigo-para-agentes.md` alongside the original article.

## Published Markdown is not a copy of the source file

The file used by Jekyll contains details of the editorial process, such as front matter, internal comments and Liquid expressions. They should not appear untreated in public representation.

The plugin run in the build captures the content, resolves Liquid, removes internal comments, and adds public metadata. The result follows this form:

```markdown
# Título do artigo

Published: 2026-08-26
Author: Gilmar Pupo
Canonical: https://www.gpupo.com/posts/exemplo/
Tags: Jekyll, Agentes de IA

---

Conteúdo...
```

Internal fields such as `layout`, `published` and `permalink` are not copied. HTML remains the URL for citing, sharing and indexing; Markdown is an alternative representation for reading.

This separation maintains two explicit contracts:

- the source file belongs to the editorial process;
- `index.md` belongs to the published product.

## HTML announces the alternative

On pages that have Markdown representation, `<head>` includes:

```html
<link
  rel="alternate"
  type="text/markdown"
  href="/posts/foo/index.md">
```

The client doesn't have to guess the convention just from the file name. HTML points to the alternative representation and preserves its own `canonical`.

I also published:

```text
https://www.gpupo.com/llms.txt
```

I use this file as an editorial gateway. It presents authorship, scope, main areas, sitemap, feed and the HTML/Markdown convention. It also explicitly says that the site does not offer public API, OAuth, MCP or webhooks.

I do not treat `llms.txt` as a replacement for `robots.txt`, sitemap, feed or HTML. It documents how to consume this specific website.

## The convention reached the pages

After the articles, I extended the generation to selected editorial pages. The result follows a predictable transformation:

```text
/                    → HTML
/index.md            → Markdown

/about/              → HTML
/about/index.md      → Markdown

/posts/foo/          → HTML
/posts/foo/index.md  → Markdown
```

Predictability reduces discovery to a rule of thumb. It also avoids different exceptions for the home, institutional pages and posts.

## The build checks both sides

The implementation gained its own validation. After generating the website, the test checks, among other points:

- whether each published post has a Markdown representation;
- if `rel="alternate"` points to an existing file;
- if the HTML preserves exactly one `canonical`;
- whether front matter and unresolved Liquid were not leaked to the public document;
- if drafts, future posts and deleted content have not been published;
- whether existing HTML and Markdown URLs respond in local testing;
- if non-existent paths keep returning `404`.

These tests check properties under build control: existence, linking between representations, editorial isolation, and basic behavior of routes.

## The score reached 80

After the changes, the same audit attributed:

**80/100.**

The intermediate numbers looked like this:

```text
2  → acesso bloqueado antes do conteúdo
55 → acesso liberado
80 → redirects, descoberta e Markdown estático revisados
```

This reading is an interpretation of the process, not the official decomposition of the tool's algorithm.

Some issues identified by the audit were material for the blog:

- agents were unable to reach the site;
- redirects discarded the path;
- non-existent resources ended up at home;
- there was no explicit Markdown representation;
- agent-specific discovery was limited.

Other checks belonged to another type of product:

- OpenAPI;
- OAuth;
- MCP;
- webhooks;
- API documentation;
- resources for developers to integrate a service.

The blog does not offer a public API. Creating a `/openapi.json` without useful operations would improve the presence of an artifact expected by the check, but not the ability to read the articles.

## `Accept: text/markdown` remains unimplemented

The canonical URL still returns HTML regardless of this header:

```http
Accept: text/markdown
```

Markdown lives in its own static URL. This was a conscious decision.

If the same URL selected the representation based on `Accept`, I would also need to treat the cache as part of the contract. The [section about `Vary`](https://www.rfc-editor.org/rfc/rfc9110.html#section-12.5.5) of RFC 9110 explains how this header informs which fields of the request influenced the response and extends the key used for reuse in caches.

It is possible to implement this negotiation in a proxy or worker. In the current state, the cost would be a new operational layer to offer something that dedicated URLs already solve sufficiently for my case.

The corresponding check continues to fail. The limitation is documented rather than hidden by a partial implementation.

## Agent readiness does not transform every product into an API

For a banking application or a SaaS with integrations, API, OAuth, MCP and webhooks can be part of the real problem. For this editorial site, my need became narrower:

```text
descobrir
   ↓
acessar
   ↓
ler
   ↓
navegar
   ↓
citar
```

The architecture remains:

```text
Jekyll
  ↓
build
  ↓
arquivos estáticos
  ↓
GitHub Pages
```

No bank, backend or API created to increase the score.

The structural change fits in the build:

```text
uma fonte editorial
       │
       ├── HTML canônico
       └── Markdown alternativo
```

The audit was 2 out of 80, but the decision criterion was not to maximize the score. I fixed the flaws that prevented access and discovery, kept explicit what the site didn't offer, and rejected infrastructure that didn't match the product.
