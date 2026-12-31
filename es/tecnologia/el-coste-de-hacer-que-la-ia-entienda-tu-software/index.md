# El coste de hacer que la IA entienda tu software

Published: 2026-10-29
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/el-coste-de-hacer-que-la-ia-entienda-tu-software/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/o-custo-de-fazer-a-ia-entender-seu-software/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Agentes de IA, Arquitectura de software, Costes, Contexto, Ingeniería de software

---

Pida a un agente de IA que realice un pequeño cambio en una aplicación. Tal vez cambie una regla de validación, agregue un campo o corrija un comportamiento.

<figure class="editorial-photo">
  <img src="/assets/images/o-custo-de-fazer-a-ia-entender-seu-software/code-review.webp" alt="Dos personas examinan el código en la misma estación de trabajo." width="1280" height="960" loading="lazy" decoding="async">
  <figcaption>Programación en pareja. Vajrapani666 / <a href="https://commons.wikimedia.org/wiki/File:Pair_Programming_3.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

El cambio puede requerir solo unas pocas líneas de código, pero el agente comienza leyendo archivos, buscando referencias, investigando dependencias e intentando averiguar cómo funciona el sistema.

A veces, después de consumir miles de tokens, finalmente encuentras el lugar correcto para hacer el cambio.

En la siguiente sesión, ante otra tarea, parte de este trabajo comienza de nuevo.

Es fácil ver este proceso y concluir que estamos gastando demasiados tokens. Pero la pregunta que me interesa es otra: **¿Por qué se necesita tanto trabajo para entender un cambio tan pequeño?**

Quizás estamos pagando a la IA para descubrir relaciones que la arquitectura misma debería hacer evidentes.

## El código no se explica por sí mismo

Una de las promesas de los agentes de programación es que podemos entregar una tarea y dejar que investiguen el repositorio, encuentren los archivos necesarios e implementen la solución.

Esto funciona, pero investigar un sistema tiene un costo.

Imagine una regla de negocio distribuida entre el backend, el frontend y algunos procesos auxiliares. Para un desarrollador familiarizado con el proyecto, estas relaciones pueden ser parte del conocimiento acumulado a lo largo de los meses.

Para que un agente comience en una nueva sesión, debe ser descubierto.

Busca referencias, lee implementaciones y trata de reconstruir dependencias entre componentes. Cuando las responsabilidades se mezclan o dependen de convenciones indocumentadas, esta investigación crece.

No estamos enfrentando un nuevo problema. Los desarrolladores también pasan tiempo entendiendo los sistemas.

La diferencia es que una persona conserva parte de este conocimiento entre las tareas, mientras que un agente a menudo necesita recibir o recuperar el contexto nuevamente.

Con la IA, parte de este esfuerzo aparece como consumo de tokens.

Si un cambio requiere menos contexto para comprenderlo, esto puede indicar una arquitectura que es más fácil de modificar. Es una hipótesis interesante, pero tendría cuidado de convertir el consumo de tokens en una métrica directa de calidad.

## Los tokens no miden la arquitectura

El consumo de tokens depende de muchas cosas además del código.

El modelo elegido, la forma en que utiliza las herramientas, el historial de conversaciones y el número de intentos pueden cambiar en gran medida el resultado.

Un agente puede consumir menos tokens simplemente porque ha recibido menos información. Esto no significa que tenga una mejor comprensión del problema. Tal vez se haya perdido una dependencia importante.

También puedo reducir el consumo evitando que se realicen controles adicionales. La factura disminuye, pero el riesgo puede aumentar.

Para mí, el indicador más interesante sería el **el coste de completar un cambio correctamente**.

Esto incluye investigación, implementación, pruebas, correcciones y revisión.

Un agente que consume más tokens porque realizó pruebas relevantes puede ser más rentable que uno que produjo una respuesta corta y dejó un defecto para que alguien lo encuentre más tarde.

El consumo sigue siendo útil. Solo necesita ser interpretado junto con el resultado.

## El agente no necesita conocer a toda la empresa

En mi trabajo con agentes, he prestado mucha atención a los archivos de instrucciones, como [`AGENTS.md`](/es/tecnologia/como-orienta-agents-md-a-los-agentes-dentro-de-un-repositorio/), y formas de preservar las decisiones entre sesiones.

La idea no es crear una enciclopedia sobre el proyecto y entregarla al modelo.

Es exactamente lo contrario.

Un agente debe entender qué tarea debe realizar, qué restricciones debe respetar, dónde buscar información relevante y cómo verificar si ha terminado.

Esto requiere seleccionar el contexto.

Un archivo `AGENTS.md` puede presentar la organización del repositorio, los comandos de prueba y las reglas de desarrollo fundamentales. La documentación específica permanece separada, disponible cuando es necesario.

Lo mismo ocurre con las decisiones arquitectónicas. Si un equipo decide no agregar una cierta dependencia, no hay necesidad de reconstruir toda la discusión con cada nueva sesión.

**Guardar conocimiento no significa poner todo el conocimiento en la ventana del contexto.**

La información puede estar en el repositorio, en una base de conocimiento u otro almacenamiento persistente. Lo importante es poder recuperarla cuando sea relevante.

Esta distinción cambia la responsabilidad de aquellos que desarrollan sistemas con agentes.

No basta con elegir un buen modelo, es necesario diseñar el entorno en el que trabaja.

## El coste de comenzar de nuevo

Una característica de los agentes es que sus sesiones pueden ser temporales. El contexto utilizado para resolver un problema hoy puede no estar disponible mañana.

Este comportamiento me llevó a valorar algo bastante simple: [puntos de control](/es/tecnologia/versionar-es-crear-puntos-de-control/).

Cuando una tarea requiere varios pasos, algo de información debe sobrevivir a la conversación.

¿Qué se decidió? ¿Qué ya se ha implementado? ¿Qué pruebas se realizaron? ¿Qué queda por verificar?

Esta información se puede conservar en archivos versionados, planes de ejecución u otros mecanismos persistentes.

En la siguiente sesión, el agente recupera el estado requerido y continúa desde allí.

El objetivo no es eliminar la investigación, sino evitar que tenga que comenzar una y otra vez.

Esto también se aplica a las herramientas utilizadas por el agente.

Si una consulta devuelve cientos de piezas de información, pero la decisión depende de solo tres, ¿por qué enviarlo todo al modelo?

Los filtros, consultas y transformaciones convencionales pueden preparar datos antes de entregarlos a la IA.

Hay una diferencia importante entre **dando acceso a la información y colocando toda la información dentro de la**.

Los datos menos irrelevantes pueden significar menos consumo, pero también menos distracciones mientras corres.

## La arquitectura sigue importando

Es tentador imaginar que los modelos cada vez más capaces harán que algunas precauciones de ingeniería tradicionales sean innecesarias.

Si la IA puede entender un sistema complejo, ¿por qué dedicar tanto esfuerzo a organizar el código?

Porque la comprensión no es lo mismo que modificar de manera segura.

Un agente puede identificar que una regla está distribuida en varios componentes, lo que no elimina las dependencias entre ellos.

Una arquitectura con responsabilidades claras ayuda tanto a los que escriben código manualmente como a los que delegan tareas a los agentes.

Y la ganancia no viene simplemente de tener menos archivos o menos líneas.

A veces, la separación de responsabilidades aumenta la cantidad de código, pero reduce el conocimiento necesario para modificar una parte específica del sistema.

Un módulo con dependencias explícitas y sus propias pruebas puede ser más fácil de entender que una función corta que depende de los comportamientos distribuidos en toda la aplicación.

El mismo problema aparece cuando un nuevo desarrollador se une al proyecto.

**La IA no elimina el coste de la complejidad, en muchos casos, solo cambia la forma en que pagamos por ella.**

## El coste que realmente me preocupa

Cuando pienso en usar IA en el desarrollo, no solo quiero saber cuánto cuesta una llamada de modelo.

Quiero entender cuánto trabajo se necesita para convertir una intención en un cambio creíble.

Una tarea puede parecer barata porque el modelo generó código rápidamente, pero aún puede requerir una revisión exhaustiva o varias correcciones.

Otro puede consumir más tokens y entregar una implementación acompañada de pruebas y pruebas suficientes para facilitar la revisión.

Simplemente comparar la factura para estas tareas no sería informativo.

Tampoco atribuiría automáticamente el alto consumo a problemas arquitectónicos.

A veces la tarea es difícil. A veces el agente está mal configurado. A veces las herramientas devuelven demasiada información. Y en otras situaciones, el código es realmente complicado de cambiar.

Antes de proponer una refactorización para reducir los tokens, trataría de entender dónde se está gastando el esfuerzo.

¿El agente está releyendo los mismos archivos? ¿Repite investigaciones anteriores? ¿Necesita atravesar muchos módulos para realizar un cambio localizado?

Cada respuesta apunta a una intervención diferente.

Algunos implican arquitectura de software, otros implican organización del conocimiento, herramientas o el entorno de ejecución del agente en sí.

El objetivo no es producir software que consuma la menor cantidad de tokens posible.

Se trata de construir sistemas en los que las personas y los agentes puedan trabajar sin tener que redescubrir continuamente lo que ya debería estar claro.

**Si la IA necesita volver a aprender el diseño con cada cambio, tal vez el problema no sea cuánto cuesta la inteligencia. Cualquiera que sea la falta de organización de los costes de conocimiento.**
