# El software agéntico también necesita que alguien lo cuide

Published: 2026-08-29
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/el-software-agentico-tambien-necesita-que-alguien-lo-cuide/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/software-agentico-tambem-precisa-de-quem-cuide/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-24
Tags: Agentes de IA, Ingeniería de software, Desarrollo agnético, Calidad de software, Inteligencia artificial

---

yo estaba terminando *El diario de mi padre*, de Jiro Taniguchi, cuando me detuve en una página sobre la producción de sake.

Un personaje dice:

> “Presta atención. El sake es como la gente. No puede convertirse en un buen sake si
> no hay nadie que lo levante con dedicación”

En la página anterior, el sake ya había sido comparado con un ser vivo. La frase tiene sentido dentro de la historia, pero seguí pensando en ello después.

E inevitablemente, pensé en el software. Más específicamente, en esta nueva forma de desarrollar con agentes de IA.

<figure class="editorial-photo">
  <img src="/assets/images/software-agentico-cuidado.jpg" alt="Página del Diario de mi padre con personajes que acompañan grandes barriles de sake." width="1024" height="1365" loading="lazy" decoding="async">
  <figcaption>Una página que inició la asociación entre el cuidado en la producción de sake y el desarrollo de software.</figcaption>
</figure>

## La velocidad favorece el siguiente paso

Nos estamos volviendo muy buenos produciendo cosas rápidamente. Usted describe una funcionalidad y el agente la implementa. Aparece un error y él lo corrige. Falta una pantalla y la crea. Una prueba se rompe y lo intenta de nuevo.

Precisamente por eso, aparece una nueva tentación: transformar el desarrollo en una secuencia de cambios que se traducen en una nueva transformación de la vida. **siguiente, siguiente, siguiente**.

El resultado apareció, la prueba pasó, la ejecución terminó y seguimos adelante.

Pero producir software nunca ha sido solo hacer que aparezca lo siguiente. El bucle puede avanzar rápidamente sin ningún paso para verificar si los cambios continúan formando un sistema coherente.

Una abstracción que no tenía que existir.

Una dependencia añadida porque resolvió el problema en ese momento.

Un poco de duplicación aquí.

Una excepción allí.

Una prueba que confirma la implementación, pero no el comportamiento esperado.

Una decisión arquitectónica tomada casi por accidente durante una secuencia de indicaciones.

Cada cambio puede parecer aceptable cuando se ve solo. Mi interpretación es que el riesgo está en acumulación: el sistema comienza a perder coherencia antes de que haya un error importante capaz de interrumpir el flujo.

## La ingeniería cambia de lugar

He estado pensando cada vez más que el uso de agentes en el desarrollo no significa la externalización de ingeniería.

Menos tiempo de escritura de implementación.

Más tiempo observando, evaluando, restringiendo, probando, eligiendo y corrigiendo la dirección.

Cuando el agente produce una gran parte del código, alguien todavía necesita evaluar si la solución se ha vuelto más simple o más complicada, si una decisión coincide con las anteriores y si el comportamiento entregado coincide con el problema original.

No hay necesidad de tocar cada línea. Es necesario mantener la responsabilidad de lo que entra en el sistema.

## Antes del siguiente *siguiente*

En los flujos de desarrollo agnóstico, usaría la pausa entre una entrega y la siguiente para verificar cuatro cosas:

1. comparar el comportamiento entregado con el problema que debería ser resuelto;
2. revisar abstracciones, dependencias, duplicaciones y excepciones introducidas;
3. comprobar la decisión con los límites y convenios ya adoptados en el sistema;
4. confirmar que el conjunto sigue en la dirección prevista, no solo que la última tarea está terminada.

Esta revisión no necesita tener el mismo peso para cada cambio. Un cambio pequeño y fácil de revertir permite una inspección más ligera. Cuanto mayor sea el impacto y el coste de la corrección posterior, más atención pondría antes de aceptar el resultado y seguir adelante.

Cada vez podemos automatizar más la producción. La responsabilidad de la coherencia, los límites y la dirección recae en quien decide encarnar el cambio.

Antes de volver a escribir **next**, quiero mirar otra vez el sistema en su conjunto.

## Referencia

- Taniguchi, Jiro. *El diario de mi padre*. Pipoca & Nanquim, 2024.




<section class="editorial-carousel" data-editorial-carousel data-carousel-separator=" de " aria-roledescription="carrusel" aria-labelledby="software-agentico-cuidado-title">
  <h2 id="software-agentico-cuidado-title">Antes del siguiente, en cuatro marcos</h2>
  <p>Collages editoriales generados con IA a partir de este ensayo. Las imágenes conservan el texto original en portugués. La transcripción está en español.</p>
  <p class="editorial-carousel__hint">Desliza el dedo para pasar de diapositiva. Con el foco en el carrusel, puedes usar las flechas del teclado.</p>
  <div class="editorial-carousel__viewport" id="software-agentico-cuidado-slides" data-carousel-viewport tabindex="0" role="group" aria-label="Diapositivas del carrusel">
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="diapositiva" aria-label="1 de 4">
      <a href="/assets/images/carousels/software-agentico-cuidado/01.webp" title="Abrir la diapositiva 1 a tamaño original">
        <img src="/assets/images/carousels/software-agentico-cuidado/01.webp" alt="Diapositiva original en portugués. El software agente también necesita alguien que se encargue de ello. Los agentes aceleran la producción de código. La coherencia, la complejidad y la dirección aún exigen atención. Collage de papel ilustrativo en azul, verde y ocre." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Diapositiva 1 de 4 · El software agéntico también necesita que alguien lo cuide · Ilustración generada por IA.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="diapositiva" aria-label="2 de 4">
      <a href="/assets/images/carousels/software-agentico-cuidado/02.webp" title="Abrir la diapositiva 2 a tamaño original">
        <img src="/assets/images/carousels/software-agentico-cuidado/02.webp" alt="Diapositiva original en portugués. El siguiente paso puede ocultar la acumulación. Una dependencia aquí. Una duplicación allí. Cada cambio parece aceptable, pero el conjunto puede perder coherencia. Collage de papel ilustrativo en azul, verde y ocre." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Diapositiva 2 de 4 · El siguiente paso puede ocultar la acumulación · Ilustración generada por IA.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="diapositiva" aria-label="3 de 4">
      <a href="/assets/images/carousels/software-agentico-cuidado/03.webp" title="Abrir la diapositiva 3 a tamaño original">
        <img src="/assets/images/carousels/software-agentico-cuidado/03.webp" alt="Diapositiva original en portugués. La ingeniería cambia de lugar. Menos tiempo de escritura. Más tiempo de evaluación, pruebas y corrección de la dirección. Collage de papel ilustrativo en azul, verde y ocre." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Diapositiva 3 de 4 · La ingeniería cambia de lugar · Ilustración generada por IA.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="diapositiva" aria-label="4 de 4">
      <a href="/assets/images/carousels/software-agentico-cuidado/04.webp" title="Abrir la diapositiva 4 a tamaño original">
        <img src="/assets/images/carousels/software-agentico-cuidado/04.webp" alt="Diapositiva original en portugués. Antes de la siguiente. Compruebe el comportamiento, la complejidad, los límites y la dirección. Alguien todavía tiene que cuidar de él. Leer en gpupo.com. Collage de papel ilustrativo en azul, verde y ocre." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Diapositiva 4 de 4 · Antes de la siguiente · Ilustración generada por IA.</figcaption>
    </figure>
    
  </div>
  <div class="editorial-carousel__controls" data-carousel-controls hidden>
    <button class="btn" type="button" data-carousel-previous aria-controls="software-agentico-cuidado-slides" aria-label="Diapositiva anterior" disabled><span aria-hidden="true">←</span> Anterior</button>
    <span class="editorial-carousel__status" data-carousel-status role="status" aria-live="polite" aria-atomic="true">1 de 4</span>
    <button class="btn" type="button" data-carousel-next aria-controls="software-agentico-cuidado-slides" aria-label="Diapositiva siguiente">Siguiente <span aria-hidden="true">→</span></button>
  </div>
  <details class="editorial-carousel__transcript">
    <summary>Leer la transcripción</summary>
    <ol>
      <li><p>El software agéntico también necesita que alguien lo cuide<br />
<br />
Los agentes aceleran la producción de código. La coherencia, la complejidad y la dirección aún exigen atención.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
      <li><p>El siguiente paso puede ocultar la acumulación<br />
<br />
Una dependencia aquí, una duplicación allá, cada cambio parece aceptable, pero el todo puede perder coherencia.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
      <li><p>La ingeniería cambia de lugar<br />
<br />
Menos tiempo de escritura de la implementación. Más tiempo de evaluación, pruebas y corrección de la dirección.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
      <li><p>Antes de la siguiente<br />
<br />
Verifica el comportamiento, la complejidad, los límites y la dirección.<br />
<br />
Alguien todavía tiene que cuidarlo.<br />
<br />
Lea en gpupo.com.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
    </ol>
  </details>
</section>
<script src="/assets/js/editorial-carousel.js" defer></script>
