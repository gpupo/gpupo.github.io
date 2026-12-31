# 2026 fue el año de la web para agentes

Published: 2026-12-10
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/2026-fue-el-ano-de-la-web-para-agentes/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/2026-foi-o-ano-do-website-agentico/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-10
Tags: Agentes de IA, web agentica, Arquitectura Web, Jekyll, Markdown, Páginas de GitHub

---

Si quieres saber cómo retomo el trabajo con un agente, puedes buscar un artículo en el archivo de gpupo.com o hacer una pregunta en la página de inicio. El formulario envía la pregunta a ChatGPT con instrucciones para que busque los textos pertinentes y responda a partir de ellos. Así puedes empezar por una pregunta cuya respuesta esté repartida entre varios artículos. [Explora este sitio con IA][inicio]

Para mí, 2026 fue el año en que empecé a tener en cuenta cómo leen los agentes al diseñar mi web. En febrero, Cloudflare presentó una función que permite servir Markdown a quien lo solicite por HTTP. Ese mismo mes, el equipo de Chrome abrió el acceso a una versión preliminar de WebMCP para que los sitios pudieran ofrecer herramientas a los agentes. Son dos problemas de diseño distintos. ¿Cómo facilitar la lectura de los contenidos durante una investigación? ¿Qué acciones puede realizar un agente en el sitio? [Markdown para agentes de Cloudflare][cloudflare-markdown] · [Presentación de WebMCP por el equipo de Chrome][webmcp]

En mi caso, empecé por la lectura. Quiero que el agente encuentre lo que publiqué, sepa qué tipo de texto tiene delante y pueda llevar al lector hasta la fuente. Sigo generando el sitio con Jekyll y publicando los archivos en GitHub Pages. Lo que cambió fueron las direcciones, el contenido que genera Jekyll y la forma de enviar la pregunta. [Cómo preparo gpupo.com para los agentes][build-para-agentes]

<figure class="editorial-photo">
  <img src="/assets/images/2026-foi-o-ano-do-website-agentico.webp" alt="Una hoja de cálculo vinculada a una ventana marcada HTML y un archivo index.md. Aparece una burbuja de preguntas sobre la ventana." width="1600" height="900" loading="eager" decoding="async">
  <figcaption>Ilustración editorial generada por IA.</figcaption>
</figure>

## Lo primero fue conseguir que el agente llegara al artículo

En agosto, una auditoría automática dio a gpupo.com un 2 sobre 100. Según la herramienta, para leer el contenido hacía falta ejecutar JavaScript. Jekyll ya generaba HTML listo para leer. Lo que recibía el agente antes de llegar al artículo era una página de verificación de Cloudflare. La provocaba una regla que yo había configurado para restringir el acceso desde otros países. Al quitarla, la puntuación subió a 55 en la misma auditoría. Encontré la pista al examinar la respuesta que recibía quien intentaba leer la página. [Resultados de la auditoría de agosto][build-para-agentes]

También corregí la redirección del dominio sin `www`. Antes llevaba al visitante a la portada y se perdía la dirección del artículo. Ahora conserva la ruta y los parámetros de consulta. Si la ruta no existe, el servidor del dominio canónico devuelve un `404`. Comprobé ambos casos en diciembre. Así, el agente que sigue un enlace puede distinguir el artículo que buscaba de una página inexistente. [Ejemplo de dirección sin `www`][redirect]

## Jekyll genera HTML y Markdown desde la misma fuente

Escribo el artículo en un archivo Markdown del repositorio. Jekyll genera la página HTML. Durante la compilación, un complemento escrito en Ruby recoge el contenido, procesa los fragmentos de Liquid, elimina los comentarios internos y añade datos públicos como la autoría, la fecha y la dirección canónica. El resultado son dos archivos estáticos. [Ejemplo en HTML][exemplo-html] · [El mismo artículo en Markdown][exemplo-md]

Uso la versión HTML para citar, compartir e indexar cada artículo. En la cabecera, una línea indica dónde encontrar la versión alternativa. Esta es la que aparece en el propio artículo sobre el proceso de compilación.

```html
<link rel="alternate" type="text/markdown"
      href="/posts/jekyll-para-agentes-markdown-no-build/index.md">
```

En diciembre comprobé que la dirección canónica devolvía `text/html` incluso al enviar la cabecera `Accept: text/markdown`. La dirección de `index.md` devolvía `text/markdown`. Al publicar cada formato en su propia dirección, puedo servir los dos como archivos estáticos. Así me ahorro tener que negociar el formato en cada petición. [Dirección canónica][exemplo-html] · [Versión en Markdown][exemplo-md]

El mapa del sitio y el feed permiten descubrir lo que he publicado. El archivo `llms.txt` es mi «lee esto primero». Indica al agente dónde buscar los textos y qué dirección citar para que el lector pueda consultar la fuente. [El archivo `llms.txt` de gpupo.com][llms] · [La propuesta de formato][llms-proposta]

## La pregunta define por dónde empezar

En **Explora este sitio con IA**, un script prepara el mensaje en el navegador y abre ChatGPT con la pregunta y las instrucciones en la URL. También intenta copiar el mensaje al portapapeles. Si falla, muestra el texto para que el lector pueda copiarlo a mano. La conversación empieza en ChatGPT. [Cómo funciona el formulario][pergunte]

El punto de partida depende de dónde se formule la pregunta.

| ¿Dónde se hace la pregunta? | Fuente indicada en el mensaje |
|---|---|
| Inicio | `llms.txt`, que apunta a los índices y textos relevantes |
| Una sección, como Música | El índice de la sección en Markdown y las páginas que comparten su ruta |
| Una ficha de la Biblioteca comentada | La ficha en HTML y, si hace falta consultarla, la fuente externa |

Si quiero saber cómo conservar las decisiones que tomé en una sesión de IA, por ejemplo, tengo dos puntos de partida en el archivo. Un texto trata del contexto que necesita recuperar el agente. El otro repasa los registros que me permiten retomar el trabajo. Una buena respuesta debería indicar de qué página sale cada idea y qué parte es una síntesis del agente. [Todos los agentes se despiertan con amnesia][amnesia] · [El trabajo del agente debe sobrevivir a la conversación][trabalho-do-agente]

En Ficción, tanto el Markdown como las instrucciones identifican a los narradores y a los personajes como parte de la obra. En la Biblioteca comentada, cada ficha distingue mi comentario del vídeo o documento original. Una afirmación puede ser mía, de una fuente externa o de un personaje. Las instrucciones piden al agente que respete esas diferencias y avise si le faltan pruebas. Que las siga y fundamente su respuesta en las fuentes depende del agente que reciba la pregunta. [Ficción][ficcao] · [Ejemplo de la Biblioteca comentada][biblioteca]

## ¿Qué compruebo antes de publicar?

Durante la compilación compruebo que cada artículo que deba tener una versión en Markdown la tenga, que el enlace del HTML lleve a ese archivo y que ambos indiquen la misma dirección canónica. Las pruebas también comprueban la respuesta `404`, la exclusión de borradores y la eliminación de metadatos internos. Otra prueba verifica si el formulario dirige al agente al índice o a la ficha que corresponde en cada caso. Puedo repetir estas comprobaciones cada vez que publico. [Cómo se validan los archivos públicos durante la compilación][build-para-agentes]

Si montara otra web editorial, empezaría por un artículo y probaría el recorrido completo. Abriría su dirección pública en HTML, seguiría el enlace a la versión en Markdown y comprobaría si contiene los datos necesarios para citar el texto. El índice resulta útil cuando hay varios caminos posibles. Añadiría el formulario si quisiera que el visitante pudiera empezar con una pregunta.

En gpupo.com, una pregunta puede pasar por un agente y llevar a varios textos. Cuando una respuesta me atribuya una afirmación, quiero que el lector pueda abrir la página de la que procede y comprobar qué escribí.

[inicio]: /es/#ask-my-texts-home-title
[cloudflare-markdown]: https://blog.cloudflare.com/markdown-for-agents/
[webmcp]: https://developer.chrome.com/blog/webmcp-epp
[build-para-agentes]: /es/tecnologia/jekyll-para-agentes-markdown-en-la-compilacion-sin-convertir-el-blog-en-una-aplicacion/
[redirect]: https://gpupo.com/es/tecnologia/jekyll-para-agentes-markdown-en-la-compilacion-sin-convertir-el-blog-en-una-aplicacion/?origem=blog
[exemplo-html]: /es/tecnologia/jekyll-para-agentes-markdown-en-la-compilacion-sin-convertir-el-blog-en-una-aplicacion/
[exemplo-md]: /es/tecnologia/jekyll-para-agentes-markdown-en-la-compilacion-sin-convertir-el-blog-en-una-aplicacion/index.md
[llms]: /llms.txt
[llms-proposta]: https://llmstxt.org/
[pergunte]: /es/tecnologia/preguntales-a-mis-textos-todo-el-sitio-como-contexto-para-chatgpt/
[amnesia]: /es/tecnologia/todos-los-agentes-se-despiertan-con-amnesia/
[trabalho-do-agente]: /es/tecnologia/el-trabajo-del-agente-necesita-sobrevivir-a-la-conversacion/
[ficcao]: /ficcao/
[biblioteca]: /biblioteca/praticar-nao-e-estudar-a-licao-que-salvou-nelson-faria/
