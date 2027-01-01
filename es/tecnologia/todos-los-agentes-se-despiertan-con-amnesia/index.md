# Todos los agentes se despiertan con amnesia

Published: 2026-10-01
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/todos-los-agentes-se-despiertan-con-amnesia/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/todo-agente-acorda-com-amnesia/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-10-26
Tags: Agentes de IA, Gestión del contexto, AGENTS.md, Habilidades, Documentación

---

Una forma útil de pensar sobre los agentes de IA es asumir una regla simple:

**cada agente se despierta con amnesia.**

Esta es una regla arquitectónica, no una descripción literal de todas las plataformas. Hay sistemas capaces de preservar el estado de una sesión y reanudarla más tarde. [Documentación](https://developers.openai.com/api/docs/guides/agents-api/overview) de la API de Agentes de OpenAI, por ejemplo, describe sesiones duraderas, reanudación y compresión automática de contexto.

Aún así, no quiero que la continuidad de un proyecto dependa únicamente de este estado. Una sesión puede ser cerrada, reanudada o reemplazada. El trabajo importante debe seguir siendo comprensible fuera de él.

Puede que ayer haya pasado horas trabajando con un agente. Puede que haya explicado las reglas, corregido las decisiones, mostrado ejemplos y finalmente haya llegado a un excelente resultado.

Hoy, al comenzar otra sesión, no debes depender de la esperanza de que él “recordará”.

Lo que realmente importa debe estar en el proyecto.

## La sesión no es un proyecto

Una sesión es un espacio de trabajo. Acumula contexto, crece e incluso puede permanecer disponible durante algún tiempo. El proyecto debe sobrevivir cuando esa sesión ya no es accesible o cuando parte de su contenido se ha resumido.

Por eso me gusta pensar en un agente no como una conversación, sino como un directorio:

```text
meu-agente/
├── AGENTS.md
├── skills/
├── knowledge/
├── templates/
├── decisions/
└── output/
```

Al comenzar a trabajar, el agente puede redescubrir instrucciones, conocimientos, ejemplos, decisiones y resultados anteriores.

El modelo proporciona la capacidad general. El proyecto proporciona continuidad.

## El peligro de la memoria de conversación

Mientras una sesión funcione bien, es fácil creer que ese conocimiento se ha incorporado al agente.

No necesariamente.

Una regla importante puede existir solamente en un mensaje enviado hace horas. Una decisión puede estar oculta en medio de una conversación extendida. Un detalle que hizo que el resultado funcionara puede desaparecer de la vista cuando se resume el contexto.

Por lo tanto, cada vez que algo se vuelve importante, vale la pena hacer una pregunta:

> **¿Es sólo una conversación o ya se ha convertido en parte del proyecto?**

Si la respuesta es “es solo en la conversación”, hay un problema. La información todavía necesita encontrar un lugar duradero consistente con su función.

## Persiste lo que aprendemos

El destino depende del tipo de aprendizaje.

Cuando descubrimos una regla estable para trabajar en el repositorio, podemos registrarla en [`AGENTS.md`](/es/tecnologia/como-orienta-agents-md-a-los-agentes-dentro-de-un-repositorio/).

Cuando descubrimos un procedimiento recurrente, con entradas y resultados reconocibles, podemos transformarlo en una habilidad.

Cuando producimos un buen ejemplo, podemos mantenerlo entre los artefactos de referencia. Cuando tomamos una decisión importante, podemos registrar el contexto, las alternativas y las consecuencias en `decisions/` o documentación de proyecto equivalente.

No todo el contenido necesita ir a Git. Los secretos no deben ser registrados, y los resultados generados solo necesitan ser preservados cuando sirven como entrada futura, evidencia u objeto de auditoría. El criterio no es mantener todo; es hacer redescubrir de lo que depende el próximo trabajo.

El agente no necesita recordar lo que sucedió. Necesita ser capaz de **redescubre lo que importa**.

## El traspaso es un cambio de turno

Para trabajos más largos, hay una técnica simple: el traspaso.

Antes de finalizar una sesión, registramos:

- lo que se hizo;
- qué decisiones se tomaron;
- donde se encuentran los archivos;
- los controles ya se hayan realizado;
- lo que falta;
- ¿Qué problemas permanecen abiertos?

En la siguiente sesión, comenzamos con el traspaso y confirmamos que todavía corresponde al estado real del proyecto.

```text
sessão 1
   ↓
handoff.md
   ↓
sessão 2
   ↓
handoff.md
   ↓
sessão 3
```

`handoff.md` no necesita acumular toda la historia. Puede representar el estado actual: trabajo completado, próxima acción y riesgos conocidos. La historia está en Git, siguiendo la misma lógica que [proyecto puntos de control](/es/tecnologia/versionar-es-crear-puntos-de-control/).

Esta separación reduce un riesgo: una transferencia que solo crece termina convirtiéndose en otra larga conversación, difícil de consultar y fácil de contradecir. Para ser útil, debe actualizarse cuando el estado cambia y eliminar problemas que ya se han resuelto.

No es una memoria sofisticada, es todo lo contrario: una solución simple, barata y predecible.

## Las sesiones son desechables

Este cambio de mentalidad cambia lo que tratamos como patrimonio.

La sesión no es el activo. Los activos son:

```text
instruções
conhecimento
skills
artefatos
decisões
histórico
```

Todo esto debe existir de una forma que pueda ser leída de nuevo por otra sesión y, cuando se trata de un requisito de proyecto, por otro modelo.

Esta portabilidad no es automática. Una habilidad puede depender de una herramienta específica, y diferentes agentes interpretan las instrucciones de diferentes maneras. Aún así, los archivos legibles por humanos, los formatos abiertos, los criterios explícitos y las pruebas reducen lo que se bloquea en una sola conversación o plataforma.

La sesión puede terminar. El proyecto continúa.

## La pregunta correcta

En lugar de preguntar:

> **¿Cómo puedo hacer que el agente recuerde todo?**

Tal vez sea mejor preguntar:

> **¿Qué necesita encontrar cuando se despierte mañana?**

La segunda pregunta conduce a una arquitectura más simple, que dirige las reglas a las instrucciones, los procedimientos a las habilidades, las decisiones a los documentos y el estado actual para una transferencia verificable.

Cualquier agente puede despertarse con amnesia.

Si una decisión solo queda registrada en la conversación, el siguiente agente quizá tenga que tomarla de nuevo.




<section class="editorial-carousel" data-editorial-carousel data-carousel-separator=" de " aria-roledescription="carrusel" aria-labelledby="todo-agente-acorda-com-amnesia-title">
  <h2 id="todo-agente-acorda-com-amnesia-title">¿Qué sigue para la próxima sesión?</h2>
  <p>Collages editoriales generados con IA a partir de este ensayo. Las imágenes conservan el texto original en portugués. La transcripción está en español.</p>
  <p class="editorial-carousel__hint">Desliza el dedo para pasar de diapositiva. Con el foco en el carrusel, puedes usar las flechas del teclado.</p>
  <div class="editorial-carousel__viewport" id="todo-agente-acorda-com-amnesia-slides" data-carousel-viewport tabindex="0" role="group" aria-label="Diapositivas del carrusel">
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="diapositiva" aria-label="1 de 4">
      <a href="/assets/images/carousels/todo-agente-acorda-com-amnesia/01.webp" title="Abrir la diapositiva 1 a tamaño original">
        <img src="/assets/images/carousels/todo-agente-acorda-com-amnesia/01.webp" alt="Diapositiva original en portugués. Cada agente se despierta con amnesia. Piense en ello como una regla de arquitectura: el trabajo importante debe permanecer comprensible fuera de la conversación. Collage de papel ilustrativo en azul, verde y ocre." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Diapositiva 1 de 4 · Todos los agentes se despiertan con amnesia · Ilustración generada por IA.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="diapositiva" aria-label="2 de 4">
      <a href="/assets/images/carousels/todo-agente-acorda-com-amnesia/02.webp" title="Abrir la diapositiva 2 a tamaño original">
        <img src="/assets/images/carousels/todo-agente-acorda-com-amnesia/02.webp" alt="Diapositiva original en portugués. Finaliza la sesión. El proyecto continúa. Una sesión puede ser cerrada, resumida o reemplazada. Las reglas y decisiones necesitan un lugar duradero. Collage de papel ilustrativo en azul, verde y ocre." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Diapositiva 2 de 4 · La sesión termina. El proyecto continúa. · Ilustración generada por IA.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="diapositiva" aria-label="3 de 4">
      <a href="/assets/images/carousels/todo-agente-acorda-com-amnesia/03.webp" title="Abrir la diapositiva 3 a tamaño original">
        <img src="/assets/images/carousels/todo-agente-acorda-com-amnesia/03.webp" alt="Diapositiva original en portugués. Grabar donde tiene sentido. Reglas sobre AGENTS.md. Procedimientos de habilidades. Decisiones en la documentación. El agente necesita encontrar lo que importa de nuevo. Collage de papel ilustrativo en azul, verde y ocre." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Diapositiva 3 de 4 · Graba donde tiene sentido · Ilustración generada por IA.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="diapositiva" aria-label="4 de 4">
      <a href="/assets/images/carousels/todo-agente-acorda-com-amnesia/04.webp" title="Abrir la diapositiva 4 a tamaño original">
        <img src="/assets/images/carousels/todo-agente-acorda-com-amnesia/04.webp" alt="Diapositiva original en portugués. ¿Qué necesita para encontrar mañana? Un traspaso actualizado: lo que se hizo, decisiones, archivos, cheques, asuntos pendientes y la próxima acción. Lea en gpupo.com. Collage de papel ilustrativo en azul, verde y ocre." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Diapositiva 4 de 4 · ¿Qué necesita encontrar mañana? · Ilustración generada por IA.</figcaption>
    </figure>
    
  </div>
  <div class="editorial-carousel__controls" data-carousel-controls hidden>
    <button class="btn" type="button" data-carousel-previous aria-controls="todo-agente-acorda-com-amnesia-slides" aria-label="Diapositiva anterior" disabled><span aria-hidden="true">←</span> Anterior</button>
    <span class="editorial-carousel__status" data-carousel-status role="status" aria-live="polite" aria-atomic="true">1 de 4</span>
    <button class="btn" type="button" data-carousel-next aria-controls="todo-agente-acorda-com-amnesia-slides" aria-label="Diapositiva siguiente">Siguiente <span aria-hidden="true">→</span></button>
  </div>
  <details class="editorial-carousel__transcript">
    <summary>Leer la transcripción</summary>
    <ol>
      <li><p>Todos los agentes se despiertan con amnesia<br />
<br />
Piense en ello como una regla de la arquitectura: el trabajo importante debe permanecer comprensible fuera de la conversación.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
      <li><p>La sesión termina. El proyecto continúa.<br />
<br />
Una sesión puede ser cerrada, reanudada o reemplazada. Las reglas y decisiones necesitan un lugar duradero.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
      <li><p>Graba donde tiene sentido<br />
<br />
Reglas sobre AGENTS.md. Procedimientos de habilidades. Decisiones en documentación.<br />
<br />
El agente necesita encontrar lo que importa de nuevo.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
      <li><p>¿Qué necesita encontrar mañana?<br />
<br />
Un traspaso actualizado: qué se hizo, decisiones, archivos, comprobaciones, asuntos pendientes y próxima acción.<br />
<br />
Lea en gpupo.com.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
    </ol>
  </details>
</section>
<script src="/assets/js/editorial-carousel.js" defer></script>
