# Cloudflare distingue entre búsqueda, entrenamiento y agentes. La política de gpupo.com

Published: 2026-09-16
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/cloudflare-distingue-entre-busqueda-entrenamiento-y-agentes-la-politica-de-gpupo-com/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/cloudflare-busca-treinamento-agentes-gpupo-com/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Cloudflare, Agentes de IA, Rastreadores, robots.txt, Arquitectura Web

---

He preparado `gpupo.com` para ser leído no solo en un navegador, sino también por motores de búsqueda y agentes. El sitio ofrece contenido estático, mapa del sitio, RSS, [ `llms.txt`](https://www.gpupo.com/llms.txt) y representaciones Markdown de páginas editoriales. En otro experimento, [Utilicé todo el sitio web como un corpus para iniciar conversaciones con ChatGPT](/es/tecnologia/preguntales-a-mis-textos-todo-el-sitio-como-contexto-para-chatgpt/).

<figure class="editorial-photo">
  <img src="/assets/images/cloudflare-busca-treinamento-agentes-gpupo-com/data-center.webp" alt="Edificios bajos se extienden a través de una llanura con montañas en la distancia." width="1280" height="562" loading="lazy" decoding="async">
  <figcaption>Un centro de datos en Utah, mostrado para ilustración. Swilsonmc / <a href="https://commons.wikimedia.org/wiki/File:Utah_Data_Center_Panorama_%28cropped%29.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

Este trabajo planteó una cuestión de política: quiero que el contenido sea encontrado y consultado por un agente en nombre de una persona, pero no trato su publicación como una autorización genérica para la formación modelo. La búsqueda, la formación y el acceso de agentes son diferentes actividades para el sitio web.

Así que no quería elegir entre bloquear todos los rastreadores de IA y permitir cualquier uso del contenido.

Cloudflare ya separaba el tráfico en **Buscar**, **Capacitación** y **Agente** categorías [desde julio](https://blog.cloudflare.com/bot-preference-sync/). El 15 de septiembre de 2026, la empresa [anuncian un cambio en estos controles](https://blog.cloudflare.com/accountable-mixed-use-ai-crawlers/): el viejo **Bloquear bots de IA** se suspenderá y el **Deshabilitar la formación de IA** ahora la opción permite una política más específica para los rastreadores que combinan la búsqueda y la formación.

En el panel, elegí esta configuración:

```text
Search   → Allow
Training → Disallow AI Training
Agent    → Allow
```

Representa lo que quiero para el sitio. Una verificación adicional, sin embargo, mostró que la selección de la política en el panel no fue suficiente para aplicarla al host canónico `gpupo.com`.

## Buscar: Quiero que se encuentre el contenido

Cloudflare define **Buscar** como la actividad de rastrear páginas para construir un índice de búsqueda. No veo ninguna razón para evitar este acceso en mi sitio web.

Quiero que los motores de búsqueda puedan descubrir un texto publicado y llevar al lector a la fuente original. Por eso guardé:

```text
Search → Allow
```

Esta opción también evita bloquear completamente los rastreadores de uso mixto como Applebot, Bingbot y Googlebot, que pueden participar tanto en la búsqueda como en los usos relacionados con la IA. La distinción entre usos debe ocurrir en la política de capacitación, no eliminando el sitio de los índices.

## Formación: optar por no participar no solo significa publicar una solicitud

Publicar un texto en la Web y permitir que sea indexado no significa, para mí, ofrecer una autorización genérica para la formación de modelos. Por eso elegí:

```text
Training → Disallow AI Training
```

El nombre podría sugerir que esta opción solo escribe una directiva en `robots.txt`, pero el comportamiento descrito por Cloudflare tiene dos partes:

- [**Sincronización de preferencias de bot**](https://blog.cloudflare.com/bot-preference-sync/) publica la preferencia de no capacitación para rastreadores de uso mixto considerada *Responsable*, que permanecen libres para la búsqueda;
- Otros rastreadores de entrenamiento son bloqueados por la red, incluyendo rastreadores de entrenamiento dedicados que no necesitan ser mantenidos para preservar el descubrimiento de búsqueda.

Cloudflare explica que una directiva en `robots.txt`, por sí sola, no identifica el propósito de una solicitud ni evita que un rastreador decida ignorarla. La combinación de preferencias publicadas, clasificación de bots y bloqueo de bordes intenta cubrir estos diferentes casos.

Aún así, no trato **Deshabilitar la formación de IA** La clasificación depende de la identificación del rastreador y el soporte de los operadores no es uniforme. En el anuncio del 15 de septiembre, por ejemplo, Cloudflare informa que Bing aún no recibe automáticamente esta preferencia por la seguridad de los rastreadores. `robots.txt`Microsoft planea ofrecer este motor a principios de 2027.

Incluso cuando se aplica al tráfico que pasa a través de Cloudflare, mi decisión es una política y una barrera parcial, no es una prueba de que ningún contenido se utilizará para la capacitación.

## Agente: Quiero permitir consultas en nombre de una persona

En la clasificación de Cloudflare, **Agente** cubre agentes dirigidos por una persona, como bots que buscan en una página un chat y agentes que usan un navegador. Este es un uso que quiero permitir:

```text
Agent → Allow
```

Si alguien le pregunta a un asistente cómo organizo mis notas personales, quiero que el agente pueda encontrar los textos relevantes, consultar el material y atribuir la respuesta al corpus. Esto es diferente de incorporar todos mis textos en los pesos de un modelo.

Los agentes de bloqueo contradirían el trabajo que he hecho para hacer que el sitio sea legible por software. Liberarlos, por otro lado, no requiere que trate la capacitación como el mismo tipo de acceso.
