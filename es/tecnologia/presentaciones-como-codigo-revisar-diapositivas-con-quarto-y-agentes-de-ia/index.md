# Presentaciones como código. Revisar diapositivas con Quarto y agentes de IA

Published: 2026-11-14
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/presentaciones-como-codigo-revisar-diapositivas-con-quarto-y-agentes-de-ia/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/apresentacoes-com-quarto-revealjs-e-agentes-de-ia/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-11-14
Tags: Ingeniería de software, Agentes de IA, Productividad

---

Una presentación técnica requiere elegir qué explicar, en qué orden y en qué detalle. Es fácil llenar las diapositivas y descubrir durante el ensayo que la secuencia no ayuda a contar la historia.

Cuando el contenido está en archivos de texto, puedo trabajar en estas opciones con herramientas que ya utilizo para desarrollar software: editor, Git y un agente con acceso al repositorio. Puedo solicitar una revisión de la fuente, examinar qué cambió y guardar la versión que tenía sentido.

La base que tengo en el repositorio de BP STRAT usa **Quarto para generar Reveal.js** el contenido está en archivos `.qmd`, junto con un tema compartido, imágenes y documentos de apoyo. Esta estructura existe; Las solicitudes al agente que presento aquí son ejemplos de cómo trabajar con ella. No hay automatización para revisar y publicar solo las cubiertas.

<figure class="editorial-photo">
  <img src="/assets/images/apresentacoes-com-quarto-revealjs-e-agentes-de-ia.webp" alt="Libreta, tarjetas de presentación y pantalla de presentación conectadas por una línea, en dibujo de lápiz azul." width="1536" height="1024" loading="eager" decoding="async">
  <figcaption>De la fuente a la presentación: ilustración conceptual generada por la IA.</figcaption>
</figure>

## ¿Qué significa tratar una presentación como un código?

En este caso, significa mantener el contenido y la configuración en archivos que puedo editar y editar. El archivo `.qmd` reúne Markdown, metadatos, imágenes, diagramas y notas de voz. Quarto renderiza la presentación al navegador usando Reveal.js, según [documentación oficial](https://quarto.org/docs/presentations/revealjs/).

La organización del proyecto es esta, con algunos archivos omitidos:

```text
presentations/
├── _quarto.yml
├── index.qmd
├── filters/slides.lua
├── _sass/custom/quarto.scss
├── images/
└── slides/
    ├── template.qmd
    ├── _about.qmd
    ├── sdlc-spec-driven-ai.qmd
    └── slides-assets/
```

`_quarto.yml` concentra la configuración. El tema Sass define la apariencia compartida. En `slides/` son las presentaciones. La salida va a `_build`, que está fuera de control de versiones, al igual que los HTML generados en esta carpeta de presentaciones.

Para revisar un cambio, miro la fuente. Para evaluar lo que se presentará, necesito mirar el resultado. Estos son dos controles diferentes, y ambos importan.

## El agente necesita saber lo que la presentación debe hacer

“Mejorar estas diapositivas” deja demasiadas decisiones abiertas. ¿Mejorar para quién? ¿Para una conversación de veinte minutos o una sesión de entrenamiento de dos horas? ¿El público ya conoce el tema?

Para empezar definiría la audiencia, duración, objetivo y fuentes que el agente puede consultar. Un ejemplo de este repositorio:

> Revise `presentations/slides/sdlc-spec-driven-ai.qmd` para una charla de 25 minutos dirigida al liderazgo de ingeniería. El objetivo es explicar cómo las especificaciones ayudan a guiar el trabajo con los agentes. Lea la cubierta y los documentos relacionados en `docs/metodologia/sdd/`. Identifique repeticiones, saltos en el razonamiento y diapositivas densas. Edite la fuente mientras conserva el tema. No agregue números o citas sin fuentes. Explique qué se eliminó o reorganizó y qué aún requiere revisión humana.

Los 25 minutos son una limitación para este ejemplo, no un tiempo medido para el mazo existente. La intención es proporcionar criterios para la revisión: una presentación introductoria pide diferentes opciones que la capacitación técnica.

El acceso al repositorio también le permite consultar el material que soporta el discurso. Si una diapositiva explica una decisión arquitectónica, el agente puede leer el documento relacionado antes de reescribir la explicación. Esto proporciona contexto; la conferencia de afirmación sigue siendo necesaria.

Para un pequeño cambio, prefiero una petición igualmente pequeña:

> Revise solo la diapositiva “El problema es viejo”. Acorte los temas y lleve la explicación larga a las notas del presentador. Preservar el sentido técnico y otras diapositivas.

Entonces, diff ayuda a responder una pregunta concreta: ¿El agente hizo el mensaje más claro o eliminó una advertencia que necesitaba?

## No todo lo que tengo que decir debe aparecer en la pantalla

El formato permite guardar notas junto a la diapositiva. La [Documentación de presentación de cuarto](https://quarto.org/docs/presentations/revealjs/presenting.html) describe el uso de estas notas en la vista del presentador. La sintaxis aparece en la plantilla del proyecto:

```markdown
## Uma decisão por slide

Uma mensagem central que o público deve levar.

::: {.notes}
Explicar o contexto e apresentar um exemplo durante a fala.
:::
```

Esta separación proporciona un destino para las explicaciones que necesitan acompañar la presentación, pero dejar la pantalla densa. Puedo pedirle al agente que proponga este desplazamiento y verifique si la diapositiva aún se sostiene durante el discurso.

Los mazos también tienen diagramas de Sirena escritos en la fuente. Las etiquetas y las relaciones se pueden revisar junto con el texto que explica el dibujo. Aún así, un diagrama correcto puede ser ilegible cuando se procesa. No puedo medir esto solo leyendo Markdown.

## El tema resuelve la parte compartida

En la configuración existente, las presentaciones reutilizan el mismo tema de Sass, con un fondo oscuro, texto claro, acentos naranjas, Genos en los títulos e Inter en el cuerpo. Estos son detalles de identidad de BP STRAT, no requisitos de Quarto.

La decisión útil es centralizar lo que debería ser común. Un cambio en el color del título comienza con el tema; una diapositiva con demasiadas ideas requiere una revisión del contenido. Mesing con el tamaño de fuente para adaptarse a todo puede posponer la decisión de cortar.

Hay precauciones de reutilización en el proyecto. Las fuentes provienen de Google Fonts, y algunas rutas de logotipo y fondo provienen de la raíz del sitio. Para presentar sin una red o servir los archivos en un subdirectorio, verificaría estas dependencias en el destino.

La plantilla también incluye `_about.qmd`, que contiene un cierre institucional y un ejemplo con marcadores de posición. La reutilización de este archivo requiere revisar lo que se está incluyendo.

## El rendering es parte de la revisión

Con Quarto instalado, desde la raíz del repositorio:

```bash
cd presentations
quarto preview
```

Para generar las salidas:

```bash
quarto render
```

El destino configurado es `_build`. Al revisar, separaría la lectura en pasajes: primero la secuencia de ideas; luego los términos, ejemplos y fuentes; finalmente, la composición renderizada. Esto evita tratar de solucionar un problema de argumento simplemente cambiando el diseño.

En el navegador, necesito comprobar que el texto encaja, que las imágenes son lo suficientemente grandes y que los diagramas son legibles. En el ensayo, necesito averiguar si puedo explicarlo en el tiempo disponible.

Si el agente tiene acceso al navegador, puedo incluir la inspección visual en el pedido. Si solo pudo leer `.qmd`, debería registrar esta limitación. Una fuente organizada no prueba la legibilidad de la diapositiva.

## Generar la cubierta y publicarla son pasos separados

El repositorio reúne el sitio web y las presentaciones, pero Jekyll excluye `presentations` de la compilación. El flujo de trabajo de publicación consultado ejecuta Jekyll y no renderiza el proyecto Quarto.

Por lo tanto, agregar una `.qmd` no es suficiente para poner una presentación en el aire utilizando el flujo actual. Todavía necesita definir el destino de las diapositivas, renderizar el proyecto e incorporar la salida en la entrega. Las fuentes, imágenes y rutas deben trabajar en esta dirección.

El catálogo local ya tiene otra parte resuelta: un filtro Lua pasa por la `.qmd` directamente en `slides/`, ignora los nombres que comienzan con subrayado y crea enlaces a los HTML. Esto también incluye `template.qmd`. La convención de nombres organiza la lista, pero no es un sustituto de una decisión sobre lo que está listo para aparecer en ella.

## El siguiente paso se ajusta a una sola diapositiva

Para aquellos que ya trabajan con Git y necesitan mantener las presentaciones técnicas cerca de la documentación, este enfoque ofrece una base de revisión práctica. Hay un costo: mantener el entorno de renderizado, el tema y la publicación. Si el equipo necesita editar todo en una herramienta visual y no funciona con repositorios, evaluaría este coste antes de adoptar el formato.

Empezaría con un mazo existente y un problema específico: una diapositiva densa, un pasaje que no conecta dos ideas o un diagrama difícil de explicar. Le daría al agente el objetivo y las fuentes, revisaría la diferencia y abriría el resultado en el navegador.

El argumento y el ensayo permanecen conmigo. El cambio solo merece quedarse cuando ayuda a explicar el tema a esa audiencia, en el tiempo que tengo para presentarlo.




<section class="editorial-carousel" data-editorial-carousel data-carousel-separator=" de " aria-roledescription="carrusel" aria-labelledby="apresentacoes-com-quarto-revealjs-e-agentes-de-ia-title">
  <h2 id="apresentacoes-com-quarto-revealjs-e-agentes-de-ia-title">Presentaciones como código, en cinco marcos</h2>
  <p>Un guion para revisar diapositivas con un agente, revisar cambios y ensayar. Las imágenes conservan el texto original en portugués. La transcripción está en español.</p>
  <p class="editorial-carousel__hint">Desliza el dedo para pasar de diapositiva. Con el foco en el carrusel, puedes usar las flechas del teclado.</p>
  <div class="editorial-carousel__viewport" id="apresentacoes-com-quarto-revealjs-e-agentes-de-ia-slides" data-carousel-viewport tabindex="0" role="group" aria-label="Diapositivas del carrusel">
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="diapositiva" aria-label="1 de 5">
      <a href="/assets/images/carousels/apresentacoes-com-quarto-revealjs-e-agentes-de-ia/01.webp" title="Abrir la diapositiva 1 a tamaño original">
        <img src="/assets/images/carousels/apresentacoes-com-quarto-revealjs-e-agentes-de-ia/01.webp" alt="Diapositiva original en portugués. Presentaciones como código

Cuarto + Reveal.js + Agentes de IA

Contenido de texto.
Git cambia.
Revisa antes de presentar.

Fuente → Revisión → Diapositivas

Gilmar Pupo · gpupo.com

1/5" width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Diapositiva 1 de 5 · Presentaciones como código · Diapositiva renderizada con Python y Pillow.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="diapositiva" aria-label="2 de 5">
      <a href="/assets/images/carousels/apresentacoes-com-quarto-revealjs-e-agentes-de-ia/02.webp" title="Abrir la diapositiva 2 a tamaño original">
        <img src="/assets/images/carousels/apresentacoes-com-quarto-revealjs-e-agentes-de-ia/02.webp" alt="Diapositiva original en portugués. Dale un gol al agente

“Mejorar tus diapositivas” deja mucho abierto.

Información pública, duración y objetivo.
Indicar las fuentes de apoyo.
Pide justificación para los recortes.

Audiencia → Tiempo → Objetivo

Gilmar Pupo · gpupo.com

2/5" width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Diapositiva 2 de 5 · Dale al agente un objetivo · Diapositiva renderizada con Python y Pillow.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="diapositiva" aria-label="3 de 5">
      <a href="/assets/images/carousels/apresentacoes-com-quarto-revealjs-e-agentes-de-ia/03.webp" title="Abrir la diapositiva 3 a tamaño original">
        <img src="/assets/images/carousels/apresentacoes-com-quarto-revealjs-e-agentes-de-ia/03.webp" alt="Diapositiva original en portugués. Revisa lo que cambió

La diferencia ayuda a evaluar cada cambio.

Revisa los términos, ejemplos y advertencias.
Mover explicaciones a notas
cuando la pantalla se vuelve densa.

Texto → Diff → Decisión

Gilmar Pupo · gpupo.com

3/5" width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Diapositiva 3 de 5 · Revisa lo que cambió · Diapositiva renderizada con Python y Pillow.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="diapositiva" aria-label="4 de 5">
      <a href="/assets/images/carousels/apresentacoes-com-quarto-revealjs-e-agentes-de-ia/04.webp" title="Abrir la diapositiva 4 a tamaño original">
        <img src="/assets/images/carousels/apresentacoes-com-quarto-revealjs-e-agentes-de-ia/04.webp" alt="Diapositiva original en portugués. Abrir diapositivas en el navegador

El Markdown Organizado no prueba legibilidad.

Renderizar y comprobar el texto,
imágenes y diagramas.
Luego ensaya en voz alta.

Render → Verificar → Prueba

Gilmar Pupo · gpupo.com

4/5" width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Diapositiva 4 de 5 · Abrir diapositivas en el navegador · Diapositiva renderizada con Python y Pillow.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="diapositiva" aria-label="5 de 5">
      <a href="/assets/images/carousels/apresentacoes-com-quarto-revealjs-e-agentes-de-ia/05.webp" title="Abrir la diapositiva 5 a tamaño original">
        <img src="/assets/images/carousels/apresentacoes-com-quarto-revealjs-e-agentes-de-ia/05.webp" alt="Diapositiva original en portugués. Comienza con una sola diapositiva

Elige un problema que puedas evaluar.

Pide una revisión limitada.
Lea la diferencia y compruebe la salida.
El argumento queda con quien lo presenta.

Objetivo → Revisión → Ensayo

Gilmar Pupo · gpupo.com

5/5" width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Diapositiva 5 de 5 · Comience con una sola diapositiva · Diapositiva renderizada con Python y Pillow.</figcaption>
    </figure>
    
  </div>
  <div class="editorial-carousel__controls" data-carousel-controls hidden>
    <button class="btn" type="button" data-carousel-previous aria-controls="apresentacoes-com-quarto-revealjs-e-agentes-de-ia-slides" aria-label="Diapositiva anterior" disabled><span aria-hidden="true">←</span> Anterior</button>
    <span class="editorial-carousel__status" data-carousel-status role="status" aria-live="polite" aria-atomic="true">1 de 5</span>
    <button class="btn" type="button" data-carousel-next aria-controls="apresentacoes-com-quarto-revealjs-e-agentes-de-ia-slides" aria-label="Diapositiva siguiente">Siguiente <span aria-hidden="true">→</span></button>
  </div>
  <details class="editorial-carousel__transcript">
    <summary>Leer la transcripción</summary>
    <ol>
      <li><p>Presentaciones como código<br />
<br />
Cuarto + Reveal.js + Agentes de IA<br />
<br />
Contenido de texto.<br />
Git cambia.<br />
Revisa antes de presentar.<br />
<br />
Fuente → Revisión → Diapositivas<br />
<br />
Gilmar Pupo · gpupo.com<br />
<br />
1/5</p></li>
      <li><p>Dale al agente un objetivo<br />
<br />
“Mejorar tus diapositivas” deja mucho abierto.<br />
<br />
Información pública, duración y objetivo.<br />
Indicar las fuentes de apoyo.<br />
Pide justificación para los recortes.<br />
<br />
Audiencia → Tiempo → Objetivo<br />
<br />
Gilmar Pupo · gpupo.com<br />
<br />
2/5</p></li>
      <li><p>Revisa lo que cambió<br />
<br />
La diferencia ayuda a evaluar cada cambio.<br />
<br />
Revisa los términos, ejemplos y advertencias.<br />
Mover explicaciones a notas<br />
cuando la pantalla se vuelve densa.<br />
<br />
Texto → Diff → Decisión<br />
<br />
Gilmar Pupo · gpupo.com<br />
<br />
3/5</p></li>
      <li><p>Abrir diapositivas en el navegador<br />
<br />
El Markdown Organizado no prueba legibilidad.<br />
<br />
Renderizar y comprobar el texto,<br />
imágenes y diagramas.<br />
Luego ensaya en voz alta.<br />
<br />
Render → Verificar → Prueba<br />
<br />
Gilmar Pupo · gpupo.com<br />
<br />
4/5</p></li>
      <li><p>Comience con una sola diapositiva<br />
<br />
Elige un problema que puedas evaluar.<br />
<br />
Pide una revisión limitada.<br />
Lea la diferencia y compruebe la salida.<br />
El argumento queda con quien lo presenta.<br />
<br />
Objetivo → Revisión → Ensayo<br />
<br />
Gilmar Pupo · gpupo.com<br />
<br />
5/5</p></li>
    </ol>
  </details>
</section>
<script src="/assets/js/editorial-carousel.js" defer></script>
