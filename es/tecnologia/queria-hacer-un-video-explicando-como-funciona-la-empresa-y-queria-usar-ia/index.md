# Quería hacer un vídeo explicando cómo funciona la empresa y quería usar IA.

Published: 2026-10-09
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/queria-hacer-un-video-explicando-como-funciona-la-empresa-y-queria-usar-ia/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/remotion-agente-local-video-como-codigo/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-10-21
Tags: Inteligencia artificial, Agentes de IA, Eliminación, El vídeo como código, Automatización, Codex

---

Recientemente, surgió una necesidad muy común:

> Quería hacer un vídeo explicando cómo funciona la empresa. Mostrar el
> procesos, cómo se conectan las cosas, quién hace qué. Y quería usar
> inteligencia artificial para producir este video.

Ante esta solicitud, es tentador buscar una herramienta de generación de vídeo de IA: escribir un mensaje, describir algunas escenas y recibir un video.

Pero explicar cómo funciona una empresa requiere representar correctamente procesos, reglas, responsabilidades, sistemas y relaciones. Si la intención es mostrar cómo entra un pedido, por qué áreas pasa y cómo llega al cliente, las imágenes de las personas que trabajan en una oficina no explican estas conexiones.

Es necesario contar una historia que corresponda a la realidad.

Mi sugerencia fue usar **Remotion junto con un agente de programación local**.

<figure class="editorial-photo">
  <img src="/assets/images/remotion-agente-local-video-como-codigo.webp" alt="Ilustración en blanco y negro de una persona que planea un vídeo sobre el flujo entre el cliente, comercial, operaciones, finanzas y entrega, utilizando Remotion y un agente local." width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>Remotion y un agente local como propuesta para representar y revisar un proceso de la empresa.</figcaption>
</figure>

## En lugar de generar un video, programe un video

[Remotion](https://www.remotion.dev/docs/the-fundamentals) permite crear vídeos mediante React y JavaScript. Las escenas se describen en código: un componente recibe el número de fotograma actual y define lo que debería aparecer en ese momento.

El texto, los gráficos, los diagramas, las transiciones y las imágenes se pueden organizar en componentes, y el avance de los fotogramas determina cuándo aparece, se mueve o desaparece cada elemento.

El resultado sigue siendo un vídeo convencional. El proyecto puede ser [renderizado por Remotion Studio o línea de comandos](https://www.remotion.dev/docs/render) y distribuidos en formatos como [MP4](https://www.remotion.dev/docs/miscellaneous/video-formats). **Lo que cambia es la representación del proyecto: el vídeo ahora se describe por código.**

Imagine una animación explicando un proceso de la empresa. La primera escena presenta al cliente. La segunda muestra la entrada de un pedido. Luego aparecen los departamentos involucrados, los sistemas utilizados y los pasos hasta la entrega.

Cada departamento puede ser un componente visual. Las conexiones pueden ser animadas, y las responsabilidades aparecen con el flujo. Si un paso cambia, podemos modificar esa parte de la composición, aunque todavía necesitamos renderizar y revisar el resultado.

Remotion también le permite [parametrizar vídeos con datos](https://www.remotion.dev/docs/parameterized-rendering). Esto abre la posibilidad de reutilizar una composición con otros textos, marcadores o información, en lugar de mantener un diseño separado para cada variación.

[La documentación de la emoción para los agentes](https://www.remotion.dev/docs/ai/coding-agents) introduce este flujo con herramientas como Codex y Claude Code. Dependiendo de las herramientas y permisos disponibles, el agente puede leer archivos, crear componentes, modificar código y ejecutar comandos en el entorno de desarrollo.

Remotion también mantiene [Agent Skills](https://www.remotion.dev/docs/ai/skills), con orientación para composiciones, animación, audio, fuentes, sincronización y renderizado. Ayudan a guiar el trabajo, pero no reemplazan la revisión del código y el resultado visual. Es el papel de las instrucciones reutilizables que discuto en [A Skill es mucho menos mágico de lo que parece](/es/tecnologia/una-skill-tiene-mucha-menos-magia-de-lo-que-parece/).

Una solicitud inicial podría ser:

> Quiero explicar cómo funciona la empresa en aproximadamente tres minutos.
>
> Comience por presentar al cliente y luego muestre cómo se realiza una solicitud
> las áreas comercial, operativa y financiera.
>
> Usa diagramas animados, textos cortos y lenguaje visual simple.
>
> Quiero revisar cada escena antes de producir la versión final.

El agente puede ayudar a transformar esta descripción en componentes y escenas. Después, las solicitudes de revisión se vuelven más específicas:

- “Esta transición es demasiado rápida”
- “Quiero destacar el paso entre estas dos áreas”
- “Esta parte tiene que mostrar que hay dos posibilidades”
- “Sustituimos este texto por un diagrama”

Estamos modificando un proyecto. El cambio se puede concentrar en el código de escena correspondiente, sin requerir una nueva generación de todas las imágenes.

**IA ayuda a construir el video; la animación puede ser realizada por el software sin una nueva llamada de modelo para cada renderizado.** Esto supone que los materiales necesarios ya están disponibles y que el proyecto no depende de la generación externa durante el procesamiento.

El agente puede seguir produciendo código incorrecto o animación inapropiada. La previsibilidad de la ejecución no garantiza que la escena explique el proceso correctamente.

## ¿Por qué un agente local?

Prefiero soluciones en las que los archivos de trabajo estén bajo nuestro control. En este escenario, el agente trabaja en un directorio informático, con el código, las imágenes, los textos y otros materiales de producción.

Podemos versionar el script y el código con Git, comparar cambios y recuperar una composición anterior. Es la idea de [crear puntos de control](/es/tecnologia/versionar-es-crear-puntos-de-control/) del proyecto: preservar un estado que ya se ha revisado antes de continuar modificándolo.

También mantendría disponibles las fuentes, imágenes, audio y versiones de dependencia necesarias para reproducir ese estado. Guardando solo el código no conserva un archivo externo que se ha sobrescrito o ya no existe.

El uso de un agente local le permite aprovechar herramientas de desarrollo como Node.js, editores de código y scripts de automatización. La [separación entre modelo, herramientas y permisos](/es/tecnologia/como-usar-un-harness-como-asistente-para-tomar-notas/) sigue siendo relevante: el agente solo puede operar el proyecto de acuerdo con el acceso que ofrece el entorno.

Ejecutar el agente localmente no significa necesariamente que el modelo de IA también sea local. Dependiendo de la herramienta, las solicitudes y los fragmentos de archivos se pueden enviar a servicios externos. Comprobaría este flujo antes de trabajar con información interna o confidencial.

Lo que busco es mantener un proyecto accesible y revisable, con los materiales necesarios para continuar la producción en otras sesiones y herramientas.

## El guión sigue siendo el principal problema

Antes de producir cualquier animación, tenemos que averiguar **lo que realmente queremos explicar**.

La forma en que opera una empresa puede incluir excepciones, soluciones, actividades manuales, responsabilidades compartidas y procesos que nadie ha documentado completamente. Un hermoso diagrama de flujo puede ocultar precisamente estas particularidades.

Una IA no los conoce solo porque lleva el nombre de la empresa. Puede ayudar a organizar la información, identificar inconsistencias en el script y proponer visualizaciones. Alguien necesita proporcionar y validar el conocimiento sobre la operación.

Empezaría con un documento sencillo que describiera un proceso importante y las relaciones entre sus pasos, y luego organizaría una secuencia de escenas.

El primer vídeo no necesitaría mostrar a toda la empresa. Este corte serviría para validar el lenguaje visual, el nivel de detalle y el esfuerzo necesario para producir nuevas animaciones. Quien ejecute el proceso debe comprobar si el camino y las responsabilidades están representados correctamente.

Una vez establecida la estructura, otros vídeos podrían aprovechar los mismos componentes, como por ejemplo, una formación de integración de empleados que reutilizaría las representaciones de departamentos y sistemas de una presentación institucional.

## No todas las escenas deben ser generadas por IA

Este enfoque le permite elegir cómo producir cada parte del material.

Para mostrar la fachada, podemos usar una fotografía real. Para representar el flujo de información entre dos sistemas, comenzaría con un diagrama animado. Para presentar indicadores, usaría gráficos construidos a partir de los datos que queremos explicar.

Cuando tiene sentido, las imágenes, la narración u otros materiales producidos con IA pueden ingresar a la composición. No hay obligación de generar todo de esta manera.

Para este tipo de video, reservaría imágenes para escenas donde la ilustración no necesita reproducir un detalle operativo. Un diagrama con la flecha incorrecta o una responsabilidad asignada a la zona incorrecta puede enseñar un proceso que la empresa no ejecuta.

El criterio es hacer que alguien entienda la operación presentada.

## Una producción que puede seguir evolucionando

El aspecto que más me interesa de esta combinación es mantener el material audiovisual como un proyecto que puede evolucionar.

Los procesos se reorganizan, los sistemas se reemplazan y los departamentos asumen nuevas responsabilidades. Cuando estos elementos están en componentes reutilizables, se puede incorporar un cambio en un punto conocido del proyecto.

Esto no elimina la edición, revisión y validación. Un cambio en un componente compartido también puede afectar a varias escenas; Yo revisaría las composiciones que reutilizan este elemento.

La emoción requiere un entorno de desarrollo y tiene su curva de aprendizaje. Un agente puede reducir el trabajo de escribir cada componente, pero aún tendrá que lidiar con fallas en la ejecución, el ritmo, la legibilidad, el audio y la coherencia visual.

También evaluaría las [condiciones de licencia](https://www.remotion.dev/license) para el uso previsto. La licencia proporciona el uso gratuito y las situaciones de licencia comercial; Mantener los archivos localmente no determina cuál se aplica.

Para una producción puntual, una herramienta de edición ya familiar para el equipo puede requerir menos preparación. Consideraría Remotion principalmente al revisar procesos, reutilizar componentes y generar variaciones son partes recurrentes del trabajo.

## La herramienta no necesita hacer todo

Esta propuesta sigue la división de responsabilidades que discuto en el texto sobre [Jev, Clef y modelos de decisión en los agentes](/es/tecnologia/jev-y-clef-cuando-usar-modelos-de-decision-en-agentes-de-ia/): examinar el trabajo de cada paso antes de entregarlo a un LLM.

Aquí, el agente interpreta las instrucciones y modifica el proyecto. La emoción hace que las composiciones se definan en código. Una persona sigue siendo responsable de la narrativa y la corrección de la información.

Por eso mi sugerencia para esa conversación fue un agente local y Remotion. Para un vídeo explicativo que necesita ser preciso, revisable y reutilizable, comenzaría con un proceso, algunas escenas y una revisión de alguien que conozca la operación.

### Referencias

- [La emoción: los fundamentos](https://www.remotion.dev/docs/the-fundamentals)
- [Remotion — Renderiza tu vídeo](https://www.remotion.dev/docs/render)
- [Remotion — Formatos de vídeo](https://www.remotion.dev/docs/miscellaneous/video-formats)
- [Remotion — Vídeos paramétricos](https://www.remotion.dev/docs/parameterized-rendering)
- [Remotion — Promoviendo vídeos con agentes de codificación](https://www.remotion.dev/docs/ai/coding-agents)
- [Remotion — Habilidades de agente](https://www.remotion.dev/docs/ai/skills)
- [Licencia de Remotion — ](https://www.remotion.dev/license)

Fuentes consultadas el 9 de octubre de 2026.
