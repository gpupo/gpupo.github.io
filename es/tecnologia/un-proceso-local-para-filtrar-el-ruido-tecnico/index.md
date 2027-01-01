# Un proceso local para filtrar el ruido técnico

Published: 2026-06-10
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/un-proceso-local-para-filtrar-el-ruido-tecnico/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/curadoria-tecnica-local-com-ia/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: AI, Homelab, Automatización, Curaduría, Miniflux

---

No necesitaba otra fuente de noticias. Necesitaba dedicar menos tiempo a descartar contenido que no estuviera relacionado con los problemas técnicos que estoy tratando de resolver.

<figure class="editorial-photo">
  <img src="/assets/images/curadoria-tecnica-local-com-ia/sieve.webp" alt="Tres tamices de laboratorio con bordes metálicos descansan sobre un banco de trabajo." width="1200" height="900" loading="lazy" decoding="async">
  <figcaption>Los tamices separan materiales por tamaño de partícula. BMK Wikimedia / <a href="https://commons.wikimedia.org/wiki/File:Laboratory_sieves_BMK.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

Construí un pequeño sistema de filtrado para el homelab. Miniflux recopila artículos de varias fuentes, un modelo local analiza cada elemento y los aprobados se publican en un canal de Mattermost.

## El flujo

El procesamiento sigue una secuencia simple:

1. Miniflux recoge los artículos;
2. el modelo resume y traduce el texto al portugués;
3. una instrucción define si el contenido merece atención;
4. el artículo se marca como procesado;
5. sólo los aprobados van a Mattermost.

En la primera ejecución en producción, el modelo analizó 23 noticias. Nueve llegaron a Mattermost y 14 quedaron fuera, una reducción aproximada del 60,9 %.

Esa cifra mide cuánto dejé de recibir. Para evaluar la selección, también tendría que revisar las 14 noticias descartadas.

## Lo que fue descartado

El filtro rechazó el sensacionalismo en torno a la IA, las opiniones que carecen de profundidad técnica, los anuncios corporativos, el contenido introductorio y las tendencias sociales no relacionadas con la ingeniería.

El filtro dio prioridad a temas como el kernel de Linux, BPF, sistemas operativos, hardware, ingeniería de datos, pipelines y herramientas de desarrollo.

Esta lista no debe ser tratada como una regla definitiva. Un elemento fuera de los temas favoritos puede ser importante. Por lo tanto, mantendría una forma de consultar los descartados y revisar las muestras periódicamente.

## La automatización no sustituye a los criterios

El modelo no sabe por sí mismo lo que es relevante para mí. El resultado depende de la instrucción, las fuentes, el idioma y la posibilidad de recuperar un elemento que fue mal clasificado.

Vigilaría al menos tres señales:

- cantidad de artículos procesados;
- proporción de los aprobados;
- falsos negativos encontrados durante una revisión manual.

También separaría el trabajo determinista de la interpretación. Recopilar, marcar como leído y publicar son tareas que pueden seguir reglas. Resumir y juzgar la relevancia son tareas donde el modelo puede ayudar, pero requieren observación.

Si se descarta una noticia importante, quiero poder recuperarla y averiguar qué parte de la instrucción conviene revisar.
