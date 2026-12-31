# A bookmarklet to ask ChatGPT for the TL;DR of any page

Published: 2026-08-11
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/a-bookmarklet-to-ask-chatgpt-for-the-tl-dr-of-any-page/
Language: en
Portuguese original: https://www.gpupo.com/posts/bookmarklet-tldr-chatgpt/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: ChatGPT, JavaScript, Bookmarklet, Jekyll, Automation

---

I maintain a link on my websites that offers the reader the option of starting with a summary of the text. The HTML file that gave rise to this post contains a portable variation of this idea: instead of only working on my articles, it uses the page that is open in the browser.

<figure class="editorial-photo">
  <img src="/assets/images/bookmarklet-tldr-chatgpt/bookmark.webp" alt="A patterned strip marks a page in an open book." width="1280" height="1072" loading="lazy" decoding="async">
  <figcaption>A Florentine paper bookmark. Birdiefromlisnews (original uploader) / <a href="https://commons.wikimedia.org/wiki/File:Book_with_florentine_paper_bookmark.jpg">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:Book_with_florentine_paper_bookmark.jpg#Licensing">public domain</a>. Uncropped WebP copy.</figcaption>
</figure>

It's a bookmarklet, a favorite whose address starts with `javascript:`. When triggered, it takes `location.href`, puts the URL in a prompt, and opens it in a new ChatGPT tab.

The code does not copy the page content and does not call the OpenAI API. It sends ChatGPT the public address and read request. This difference matters: the result still depends on ChatGPT being able to access the page.

## Drag this link to the bookmarks bar

On a desktop browser, show the bookmarks bar and drag the button below to it:

<p>
  <a class="btn btn-primary" aria-label="TL;DR on ChatGPT; drag to favorites bar" title="Drag to favorites bar" href="javascript:(()=&gt;{const u=location.href;const p=`Por favor, abra esta URL com busca na web e leia o artigo completo:

${u}

Depois de ler o conteúdo real do artigo:
1) Resuma os cinco pontos mais importantes e a conclusão.
2) Explique quais detalhes, dados e insights eu perco por não ler o artigo completo.
3) Sugira uma boa pergunta de follow-up para continuar a conversa sobre o artigo.`;window.open(&#x27;https://chatgpt.com/?q=&#x27;+encodeURIComponent(p),&#x27;_blank&#x27;,&#x27;noopener&#x27;)})()">TL;DR → ChatGPT</a>
</p>

After:

1. open the article you want to summarize;
2. click **TL;DR → ChatGPT** in favorites;
3. review the prompt opened in ChatGPT;
4. send the message.

If the browser does not accept dragging, create a common bookmark, edit it and paste the code from the next section into the URL field. Clicking the button on this page itself also works as an example: the current page will be the URL included in the prompt.

## The full address of the favorite

This is the bookmarklet on a single line, in the format that needs to be saved as a URL:

```javascript
javascript:(()=>{const u=location.href;const p=`Por favor, abra esta URL com busca na web e leia o artigo completo:\n\n${u}\n\nDepois de ler o conteúdo real do artigo:\n1) Resuma os cinco pontos mais importantes e a conclusão.\n2) Explique quais detalhes, dados e insights eu perco por não ler o artigo completo.\n3) Sugira uma boa pergunta de follow-up para continuar a conversa sobre o artigo.`;window.open('https://chatgpt.com/?q='+encodeURIComponent(p),'_blank','noopener')})()
```

A draggable HTML version uses exactly this address in the `href` attribute:

```html
<a href="javascript:(()=>{const u=location.href;const p=`Por favor, abra esta URL com busca na web e leia o artigo completo:\n\n${u}\n\nDepois de ler o conteúdo real do artigo:\n1) Resuma os cinco pontos mais importantes e a conclusão.\n2) Explique quais detalhes, dados e insights eu perco por não ler o artigo completo.\n3) Sugira uma boa pergunta de follow-up para continuar a conversa sobre o artigo.`;window.open('https://chatgpt.com/?q='+encodeURIComponent(p),'_blank','noopener')})()">TL;DR → ChatGPT</a>
```

A `javascript:` URL executes code in the context of the current page. [MDN documentation](https://developer.mozilla.org/en-US/docs/Web/URI/Reference/Schemes/javascript) recommends not using this scheme for regular browsing and notes that security policies may block it. Here it has a deliberately restricted purpose: to be installed by the user as a favorite. I wouldn't install a bookmarklet without reading its code first.

## What happens when I click

The expanded version is easier to inspect:

```javascript
const articleUrl = window.location.href;

const prompt = `Por favor, abra esta URL com busca na web e leia o artigo completo:

${articleUrl}

Depois de ler o conteúdo real do artigo:
1) Resuma os cinco pontos mais importantes e a conclusão.
2) Explique quais detalhes, dados e insights eu perco por não ler o artigo completo.
3) Sugira uma boa pergunta de follow-up para continuar a conversa sobre o artigo.`;

const chatgptUrl =
  `https://chatgpt.com/?q=${encodeURIComponent(prompt)}`;

window.open(chatgptUrl, '_blank', 'noopener');
```

`encodeURIComponent()` prevents spaces, accents, line breaks, and characters like `&` from being interpreted as separate parts of the URL. The [function reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/encodeURIComponent) precisely describes its use to encode a value that will be placed in a query string.

The third argument of `window.open()` uses `noopener`, preventing the new tab from receiving a reference to the source window. The option is part of the [documented features of `window.open()`](https://developer.mozilla.org/en-US/docs/Web/API/Window/open).

The prompt asks for three results. In addition to the five points and the conclusion, it asks for details missed by the abbreviated reading and a question to continue the conversation. This second item avoids pretending that one TL;DR equals the entire article.

## An example with a fixed URL

Within a website, the URL of the article is already known. There is no need to capture the current tab. This link opens the same prompt for “Publishing Python apps to Nomad without Docker”:

<p>
  <a class="btn" href="https://chatgpt.com/?q=Please+open+this+URL+with+web+search+and+read+the+full+article%3A%0A%0Ahttps%3A%2F%2Fwww.gpupo.com%2Fen%2Ftech%2Fpublishing-python-apps-to-nomad-without-docker%2F%0A%0AAfter+reading+the+actual+content+of+the+article%3A%0A1%29+Summarize+the+five+most+important+points+and+the+conclusion.%0A2%29+Explain+what+details%2C+data+and+insights+I+miss+by+not+reading+the+full+article.%0A3%29+Suggest+a+good+follow-up+question+to+continue+the+conversation+about+the+article." target="_blank" rel="noopener noreferrer">Open the example in ChatGPT ↗</a>
</p>

The destination is made up of two parts:

```text
https://chatgpt.com/?q=[PROMPT CODIFICADO]
```

The example does not call an API endpoint and does not perform processing on gpupo.com. The browser just opens a ChatGPT URL containing the prompt.

## How is this implemented on my sites

gpupo.com and the BP Strat website use the same design to provide a TL;DR on all pages in certain layouts. At gpupo.com, the reader can choose between ChatGPT and Claude. Both links come from the same prompt and only change the destination URL. On BP Strat, the implementation continues to point to Claude.

On gpupo.com, the code is directly at `_layouts/post.html`. All content with `layout: post` receives the link. On the BP Strat, the logic was extracted to `_includes/tldr-claude.html`; post and document layouts reuse include and inform whether the content is an “article” or a “document”.

In both cases, Liquid mounts the prompt during the Jekyll build. On gpupo.com, the component with both options can be written like this:


```liquid
{% assign canonical_url = page.url | absolute_url %}
{% capture tldr_prompt %}
Por favor, abra esta URL com busca na web e leia o artigo completo:
{{ canonical_url }}

Depois de ler o conteúdo real do artigo:
1) Resuma os cinco pontos mais importantes e a conclusão.
2) Explique quais detalhes, dados e insights o leitor perde por não ler o artigo completo.
3) Sugira uma boa pergunta de follow-up para continuar a conversa sobre o artigo.
{% endcapture %}

{% assign encoded_prompt = tldr_prompt | strip | url_encode %}
{% assign chatgpt_tldr_url =
  'https://chatgpt.com/?q=' | append: encoded_prompt %}
{% assign claude_tldr_url =
  'https://claude.ai/new?q=' | append: encoded_prompt %}

Se preferir começar por um resumo, peça um TL;DR ao
<a href="{{ chatgpt_tldr_url }}" target="_blank" rel="noopener noreferrer">ChatGPT</a>
ou ao
<a href="{{ claude_tldr_url }}" target="_blank" rel="noopener noreferrer">Claude</a>.
```


The `absolute_url` filter matches the URL and `baseurl` configured on the site with the page path. `url_encode` does the work in the build that `encodeURIComponent()` does in the browser. These filters are described in [Jekyll documentation](https://jekyllrb.com/docs/liquid/filters/).

This design has a global component and does not require JavaScript to link each article. If the prompt changes, the change is in the layout or include, not in all posts. The bookmarklet remains separate because it needs to discover at run time which page the user has opened, including outside my sites.

## The limit I made explicit

The prototype that originated this post uses the `?q=` parameter as an interface convenience. In a query on August 11, 2026, [official OpenAI documentation](https://developers.openai.com/) did not present a public contract defining it as a stable API.

That's why I would treat it as a throwaway integration. If the format changes, the sites bookmark and component will need to be adjusted. For contract-controlled integration, authentication, errors, and structured responses, the path is the official API, not a ChatGPT interface URL.

I also wouldn't use the bookmark with private pages. The URL and prompt are sent to ChatGPT. Pages that require authentication, block automated access, or are unpublished may not be read. If the response does not demonstrate contact with the actual content, all that remains is to copy the relevant excerpt or provide the file directly in a conversation.
