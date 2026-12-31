# Un bookmarklet para pedirle a ChatGPT un resumen de cualquier página

Published: 2026-08-11
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/un-bookmarklet-para-pedirle-a-chatgpt-un-resumen-de-cualquier-pagina/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/bookmarklet-tldr-chatgpt/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: ChatGPT, JavaScript, Bookmarklet, Jekyll, Automatización

---

Mantengo un enlace en mis sitios web que ofrece al lector la opción de comenzar con un resumen del texto. El archivo HTML que dio lugar a este post contiene una variación portátil de esta idea: en lugar de solo trabajar en mis artículos, utiliza la página que está abierta en el navegador.

<figure class="editorial-photo">
  <img src="/assets/images/bookmarklet-tldr-chatgpt/bookmark.webp" alt="Una tira estampada marca una página en un libro abierto." width="1280" height="1072" loading="lazy" decoding="async">
  <figcaption>Un marcador de papel florentino. Birdiefromlisnews (quien subió el archivo original) / <a href="https://commons.wikimedia.org/wiki/File:Book_with_florentine_paper_bookmark.jpg">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:Book_with_florentine_paper_bookmark.jpg#Licensing">dominio público</a>. Copia WebP sin recortar.</figcaption>
</figure>

Es un *bookmarklet*, un marcador cuya dirección comienza con `javascript:`. Cuando se activa, toma `location.href`, coloca la URL en un mensaje y la abre en una nueva pestaña de ChatGPT.

El código no copia el contenido de la página y no llama a la API de OpenAI. Envía a ChatGPT la dirección pública y la solicitud de lectura. Esta diferencia importa: el resultado aún depende de que ChatGPT pueda acceder a la página.

## Arrastra este enlace a la barra de marcadores

En un navegador de escritorio, muestra la barra de marcadores y arrastra el botón de abajo hacia ella:

<p>
  <a class="btn btn-primary" aria-label="TL;DR en ChatGPT. Arrastra el enlace a la barra de marcadores" title="Arrastra el enlace a la barra de marcadores" href="javascript:(()=&gt;{const u=location.href;const p=`Por favor, abra esta URL com busca na web e leia o artigo completo:

${u}

Depois de ler o conteúdo real do artigo:
1) Resuma os cinco pontos mais importantes e a conclusão.
2) Explique quais detalhes, dados e insights eu perco por não ler o artigo completo.
3) Sugira uma boa pergunta de follow-up para continuar a conversa sobre o artigo.`;window.open(&#x27;https://chatgpt.com/?q=&#x27;+encodeURIComponent(p),&#x27;_blank&#x27;,&#x27;noopener&#x27;)})()">TL;DR → ChatGPT</a>
</p>

El mensaje del ejemplo original está en portugués. Puedes cambiarlo en el código del marcador.

1. Abre el artículo que quieras resumir.
2. Pulsa **TL;DR → ChatGPT** en la barra de marcadores.
3. Revisa el mensaje que se abre en ChatGPT.
4. Envíalo.

Si el navegador no te deja arrastrar el enlace, crea un marcador normal, edítalo y pega el código del siguiente apartado en el campo de la URL. También puedes probar el botón aquí mismo. En ese caso, el mensaje incluirá la dirección de esta página.

## La dirección completa del marcador

Este es el marcador en una sola línea, en el formato que debe guardarse como una URL:

```javascript
javascript:(()=>{const u=location.href;const p=`Por favor, abra esta URL com busca na web e leia o artigo completo:\n\n${u}\n\nDepois de ler o conteúdo real do artigo:\n1) Resuma os cinco pontos mais importantes e a conclusão.\n2) Explique quais detalhes, dados e insights eu perco por não ler o artigo completo.\n3) Sugira uma boa pergunta de follow-up para continuar a conversa sobre o artigo.`;window.open('https://chatgpt.com/?q='+encodeURIComponent(p),'_blank','noopener')})()
```

Una versión HTML arrastrable usa exactamente esta dirección en el atributo `href`:

```html
<a href="javascript:(()=>{const u=location.href;const p=`Por favor, abra esta URL com busca na web e leia o artigo completo:\n\n${u}\n\nDepois de ler o conteúdo real do artigo:\n1) Resuma os cinco pontos mais importantes e a conclusão.\n2) Explique quais detalhes, dados e insights eu perco por não ler o artigo completo.\n3) Sugira uma boa pergunta de follow-up para continuar a conversa sobre o artigo.`;window.open('https://chatgpt.com/?q='+encodeURIComponent(p),'_blank','noopener')})()">TL;DR → ChatGPT</a>
```

Una URL `javascript:` ejecuta código en el contexto de la página actual. [Documentación MDN](https://developer.mozilla.org/en-US/docs/Web/URI/Reference/Schemes/javascript) recomienda no usar este esquema para la navegación regular y señala que las políticas de seguridad pueden bloquearlo. Aquí tiene un propósito deliberadamente restringido: ser instalado por el usuario como favorito. No instalaría un marcador sin leer su código primero.

## ¿Qué sucede cuando hago clic?

La versión ampliada es más fácil de inspeccionar:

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

`encodeURIComponent()` evita que espacios, acentos, saltos de línea y caracteres como `&` se interpreten como partes separadas de la URL. La [función de referencia](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/encodeURIComponent) describe con precisión su uso para codificar un valor que se colocará en una cadena de consulta.

El tercer argumento de `window.open()` utiliza `noopener`, lo que impide que la nueva pestaña reciba una referencia a la ventana de origen. La opción es parte de las [características documentadas de `window.open()`](https://developer.mozilla.org/en-US/docs/Web/API/Window/open).

El prompt pide tres resultados. Además de los cinco puntos y la conclusión, pide detalles que no se han visto en la lectura abreviada y una pregunta para continuar la conversación. Este segundo ítem evita pretender que un TL;DR es igual a todo el artículo.

## Un ejemplo con una URL fija

Dentro de un sitio web, la URL del artículo ya se conoce. No hay necesidad de capturar la pestaña actual. Este enlace abre el mismo mensaje para “Publicar aplicaciones Python en Nomad sin Docker”:

<p>
  <a class="btn" href="https://chatgpt.com/?q=Por+favor%2C+abra+esta+URL+con+la+b%C3%BAsqueda+web+y+leer+el+art%C3%ADculo+completo%3A%0A%0Ahttps%3A%2F%2Fwww.gpupo.com%2Fes%2Ftecnologia%2Fpublicar-aplicaciones-de-python-en-nomad-sin-docker%2F%0A%0ADespu%C3%A9s+de+leer+el+contenido+real+del+art%C3%ADculo%3A%0A1%29+Resumir+los+cinco+puntos+m%C3%A1s+importantes+y+la+conclusi%C3%B3n.%0A2%29+Explicar+qu%C3%A9+detalles%2C+datos+e+ideas+echo+de+menos+al+no+leer+el+art%C3%ADculo+completo.%0A3%29+Sugiere+una+buena+pregunta+de+seguimiento+para+continuar+la+conversaci%C3%B3n+sobre+el+art%C3%ADculo." target="_blank" rel="noopener noreferrer">Abra el ejemplo en ChatGPT ↗</a>
</p>

El destino se compone de dos partes:

```text
https://chatgpt.com/?q=[PROMPT CODIFICADO]
```

El ejemplo no llama a un punto final de la API y no realiza procesamiento en gpupo.com. El navegador solo abre una URL de ChatGPT que contiene el mensaje.

## ¿Cómo se implementa esto en mis sitios?

gpupo.com y el sitio web de BP Strat utilizan el mismo diseño para proporcionar un TL;DR en todas las páginas en ciertos diseños. En gpupo.com, el lector puede elegir entre ChatGPT y Claude. Ambos enlaces provienen del mismo mensaje y solo cambian la URL de destino. En BP Strat, la implementación continúa apuntando a Claude.

En gpupo.com, el código está directamente en `_layouts/post.html`. Todo el contenido con `layout: post` recibe el enlace. En BP Strat, la lógica se extrajo a `_includes/tldr-claude.html`; la reutilización de diseños de publicaciones y documentos incluye e informa si el contenido es un "artículo" o un "documento".

En ambos casos, Liquid monta el mensaje durante la compilación Jekyll. En gpupo.com, el componente con ambas opciones se puede escribir así:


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


El filtro `absolute_url` coincide con la URL y `baseurl` configurado en el sitio con la ruta de la página. `url_encode` hace el trabajo en la compilación que `encodeURIComponent()` hace en el navegador. Estos filtros se describen en [Documentación de Jekyll](https://jekyllrb.com/docs/liquid/filters/).

Este diseño tiene un componente global y no requiere JavaScript para vincular cada artículo. Si el mensaje cambia, el cambio está en el diseño o no en todas las publicaciones. El bookmarklet permanece separado porque necesita descubrir en tiempo de ejecución qué página ha abierto el usuario, incluso fuera de mis sitios.

## El límite que explicito

El prototipo que originó esta publicación utiliza el parámetro `?q=` como una conveniencia de la interfaz. En una consulta el 11 de agosto de 2026, [documentación oficial de OpenAI](https://developers.openai.com/) no presentó un contrato público que lo definiera como una API estable.

Por eso lo trataría como una integración desechable. Si el formato cambia, el marcador y el componente de los sitios deberán ajustarse. Para la integración controlada por contrato, la autenticación, los errores y las respuestas estructuradas, la ruta es la API oficial, no una URL de la interfaz ChatGPT.

Tampoco usaría el marcador con páginas privadas. La URL y el mensaje se envían a ChatGPT. Las páginas que requieren autenticación, bloquean el acceso automatizado o no se publican pueden no leerse. Si la respuesta no demuestra contacto con el contenido real, lo único que queda es copiar el extracto relevante o proporcionar el archivo directamente en una conversación.
