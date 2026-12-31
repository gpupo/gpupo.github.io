# Jekyll para agentes: Markdown en la compilación, sin convertir el blog en una aplicación

Published: 2026-08-26
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/jekyll-para-agentes-markdown-en-la-compilacion-sin-convertir-el-blog-en-una-aplicacion/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/jekyll-para-agentes-markdown-no-build/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Jekyll, Agentes de IA, Markdown, Páginas de GitHub, Cloudflare, Arquitectura web

---

En agosto de 2026, miré a `gpupo.com` como una fuente que los agentes de IA necesitan para poder descubrir, acceder e interpretar.

<figure class="editorial-photo">
  <img src="/assets/images/jekyll-para-agentes-markdown-no-build/printing-press.webp" alt="Una prensa de madera con un tornillo vertical y un soporte inclinado para papel." width="862" height="1150" loading="lazy" decoding="async">
  <figcaption>Una imprenta del tipo utilizado por Gutenberg. Museo Internacional de la Impresión / <a href="https://commons.wikimedia.org/wiki/File:Gutenberg_press.png">Wikimedia Commons</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>. Copia WebP sin recortar.</figcaption>
</figure>

El punto de partida fue una automatización *disposición del agente* la primera nota fue:

**2/100.**

La herramienta sugirió respuestas OpenAPI, JSON, negociación de contenido, documentación para desarrolladores y otras capacidades comunes en los productos API. Mi sitio web, sin embargo, es un blog de Jekyll publicado como archivos estáticos en páginas de GitHub. [La documentación propia de GitHub describe a Jekyll como un generador de sitios estáticos](https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll/about-github-pages-and-jekyll).

La puntuación no es un estándar de calidad universal. Este informe tampoco registra una rúbrica que permita comparar la calificación con otros sitios. Solo uso los números para comparar las ejecuciones de la misma auditoría que trabajo.

La pregunta útil no era cómo llegar a 100, sino qué fallas impedían el acceso al contenido y qué sugerencias empujarían al blog a una arquitectura que no necesitaba.

## El primer fracaso fue antes de Jekyll

La auditoría dijo que la página de inicio no funcionaba sin JavaScript y que varios agentes estaban bloqueados. Esto no encajaba con la arquitectura: el HTML ya está creado en la construcción y llega listo en el navegador.

El bloqueo estaba en Cloudflare. Mantuve una regla de seguridad que impedía el acceso internacional. Para los visitantes brasileños, el sitio funcionó. Para la auditoría realizada fuera de Brasil, el camino terminó en un desafío antes del contenido:

```text
agente
  ↓
Cloudflare
  ↓
challenge
  ✕
site
```

La herramienta no recibió el HTML e interpretó el resultado como una falta de contenido utilizable.

Retiré el bloque y volví a hacer la misma auditoría. La nota pasó de:

**2 → 55**

Ni una sola línea de Jekyll había cambiado. La primera mejora de *disposición del agente* era hacer que el contenido fuera accesible para el consumidor que intentaba evaluarlo.

Esto también expuso una limitación de la puntuación: la puntuación inicial mezclaba la accesibilidad de la red y la organización del contenido en una sola medida.

## La redirección descartó el camino

El dominio canónico es:

```text
https://www.gpupo.com
```

El dominio sin `www` existe para redirigir a él. La regla anterior se comportó así:

```text
gpupo.com/*
→
https://www.gpupo.com
```

Captó la ruta original, pero no la reutiliza en el destino. Por lo tanto:

```text
https://gpupo.com/posts/algum-artigo/
```

terminó en:

```text
https://www.gpupo.com/
```

Una URL inexistente también terminó en la página de inicio con HTTP `200`. Esto impidió que el consumidor distinga un artículo movido de un recurso inexistente.

[Documentación de Google sobre cambios en URL](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) advierte que redirigir demasiadas URL a una página irrelevante, como el hogar, puede tratarse como *suave 404*. El problema no era exclusivo de los agentes; el comportamiento HTTP era incorrecto para cualquier cliente.

Corrigí la regla para preservar la ruta y la cadena de consulta:

```text
https://gpupo.com/posts/foo/
→
https://www.gpupo.com/posts/foo/
```

Ahora una ruta inexistente permanece inexistente en el dominio canónico y recibe HTTP `404`.

## Robots y mapa del sitio ya resolvieron parte del descubrimiento

`robots.txt` ya permitía el acceso general y señalaba el mapa del sitio:

```text
User-agent: *
Allow: /

Sitemap: https://www.gpupo.com/sitemap.xml
```

El mapa del sitio también existía. No necesitaba crear una capa de descubrimiento paralela para descartar los mecanismos que la web ya ofrece.

Mi interpretación es que los motores de búsqueda y los agentes comparten parte de las mismas necesidades en un sitio editorial:

- URLs estables;
- redirecciones que preservan el recurso;
- estado HTTP coherente;
- contenido accesible sin ejecución obligatoria de JavaScript;
- mapa del sitio, feed y metadatos;
- una URL canónica identificable.

Esto no hace que el SEO y el acceso al agente sean equivalentes. Simplemente evita reconstruir una infraestructura de descubrimiento que ya funciona como una novedad.

## La auditoría solicitó negociación de contenido

Uno de los controles esperaba esta solicitud:

```http
GET /posts/meu-artigo/
Accept: text/markdown
```

La cabecera `Accept` permite a un cliente para indicar qué tipos de medios que prefieren recibir. Este mecanismo es parte de la negociación de contenido definido por [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html#section-12.5.1).

Para cumplir con la comprobación en la misma URL, tendría que colocar una capa capaz de inspeccionar la solicitud y elegir entre HTML y Markdown:

```text
cliente
  ↓
proxy ou worker
  ↓
GitHub Pages
```

No quería introducir el tiempo de ejecución solo para satisfacer la auditoría. Elegí generar una representación de Markdown dedicada durante la compilación.

HTML sigue siendo canónico:

```text
/posts/meu-artigo/
```

y la misma compilación también publica:

```text
/posts/meu-artigo/index.md
```

La estructura resultante es estática:

```text
/posts/foo/
    ├── index.html
    └── index.md
```

Una sola fuente editorial genera ambas representaciones. No hay un `artigo-para-agentes.md` mantenido manualmente junto con el artículo original.

## Markdown publicado no es una copia del archivo de origen

El archivo utilizado por Jekyll contiene detalles del proceso editorial, como el contenido del frente, comentarios internos y expresiones líquidas. No deben aparecer sin tratamiento en la representación pública.

El plugin que se ejecuta en la compilación captura el contenido, resuelve Liquid, elimina los comentarios internos y agrega metadatos públicos. El resultado sigue este formulario:

```markdown
# Título do artigo

Published: 2026-08-26
Author: Gilmar Pupo
Canonical: https://www.gpupo.com/posts/exemplo/
Tags: Jekyll, Agentes de IA

---

Conteúdo...
```

Los campos internos como `layout`, `published` y `permalink` no se copian. HTML sigue siendo la URL para citar, compartir e indexar; Markdown es una representación alternativa para leer.

Esta separación mantiene dos contratos explícitos:

- el archivo fuente pertenece al proceso editorial;
- `index.md` pertenece al producto publicado.

## HTML anuncia la alternativa

En las páginas que tienen representación de Markdown, `<head>` incluye:

```html
<link
  rel="alternate"
  type="text/markdown"
  href="/posts/foo/index.md">
```

El cliente no tiene que adivinar la convención solo por el nombre del archivo. HTML apunta a la representación alternativa y conserva su propia `canonical`.

También publiqué:

```text
https://www.gpupo.com/llms.txt
```

Utilizo este archivo como una puerta de entrada editorial. Presenta la autoría, el alcance, las áreas principales, el mapa del sitio, el feed y la convención HTML / Markdown. También dice explícitamente que el sitio no ofrece API, OAuth, MCP o webhooks públicos.

No trato a `llms.txt` como un reemplazo para `robots.txt`, sitemap, feed o HTML. Documenta cómo consumir este sitio web específico.

## La convención llegó a las páginas

Después de los artículos, amplié la generación a páginas editoriales seleccionadas. El resultado sigue una transformación predecible:

```text
/                    → HTML
/index.md            → Markdown

/about/              → HTML
/about/index.md      → Markdown

/posts/foo/          → HTML
/posts/foo/index.md  → Markdown
```

La previsibilidad reduce el descubrimiento a una regla general. También evita diferentes excepciones para el hogar, las páginas institucionales y las publicaciones.

## La construcción comprueba ambos lados

La implementación obtuvo su propia validación. Después de generar el sitio web, la prueba verifica, entre otros puntos:

- si cada publicación tiene una representación de Markdown;
- si `rel="alternate"` apunta a un archivo existente;
- si el HTML conserva exactamente un `canonical`;
- si el asunto principal y el líquido no resuelto no se filtraron al documento público;
- si no se han publicado borradores, publicaciones futuras y contenido eliminado;
- si las URL HTML y Markdown existentes responden en pruebas locales;
- si las rutas inexistentes siguen retornando `404`.

Estas pruebas comprueban las propiedades bajo control de construcción: existencia, vinculación entre representaciones, aislamiento editorial y comportamiento básico de rutas.

## La puntuación alcanzaba los 80

Después de los cambios, la misma auditoría atribuyó:

**80/100.**

Los números intermedios se veían así:

```text
2  → acesso bloqueado antes do conteúdo
55 → acesso liberado
80 → redirects, descoberta e Markdown estático revisados
```

Esta lectura es una interpretación del proceso, no la descomposición oficial del algoritmo de la herramienta.

Algunos de los temas identificados por la auditoría fueron material para el blog:

- los agentes no pudieron llegar al sitio;
- redirecciona descartado el camino;
- recursos inexistentes terminaron en casa;
- no había ninguna representación explícita de Markdown;
- el descubrimiento específico del agente fue limitado.

Otros controles pertenecían a otro tipo de producto:

- OpenAPI;
- OAuth;
- MCP;
- webhooks;
- Documentación API;
- recursos para que los desarrolladores integren un servicio.

El blog no ofrece una API pública. Crear un `/openapi.json` sin operaciones útiles mejoraría la presencia de un artefacto esperado por el cheque, pero no la capacidad de leer los artículos.

## `Accept: text/markdown` permanece sin implementar

La URL canónica sigue devolviendo HTML independientemente de este encabezado:

```http
Accept: text/markdown
```

Markdown vive en su propia URL estática. Esta fue una decisión consciente.

Si el mismo URL seleccionado la representación basada en `Accept`, también tendría que tratar la caché como parte del contrato.La [sección sobre `Vary`](https://www.rfc-editor.org/rfc/rfc9110.html#section-12.5.5) de RFC 9110 explica cómo esta cabecera informa qué campos de la solicitud influye en la respuesta y se extiende la clave utilizada para la reutilización en caché.

Es posible implementar esta negociación en un proxy o trabajador. En el estado actual, el coste sería una nueva capa operativa para ofrecer algo que las URL dedicadas ya resuelvan lo suficiente para mi caso.

La comprobación correspondiente continúa fallando. La limitación se documenta en lugar de ocultarse mediante una implementación parcial.

## La preparación del agente no transforma cada producto en una API

Para una aplicación bancaria o un SaaS con integraciones, API, OAuth, MCP y webhooks pueden ser parte del problema real. Para este sitio editorial, mi necesidad se hizo más estrecha:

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

La arquitectura permanece:

```text
Jekyll
  ↓
build
  ↓
arquivos estáticos
  ↓
GitHub Pages
```

No se ha creado ningún banco, backend o API para aumentar la puntuación.

El cambio estructural encaja en la construcción:

```text
uma fonte editorial
       │
       ├── HTML canônico
       └── Markdown alternativo
```

La auditoría fue de 2 de 80, pero el criterio de decisión no fue maximizar la puntuación. Arreglé los defectos que impedían el acceso y el descubrimiento, mantuve explícito lo que el sitio no ofrecía y rechacé la infraestructura que no coincidía con el producto.
