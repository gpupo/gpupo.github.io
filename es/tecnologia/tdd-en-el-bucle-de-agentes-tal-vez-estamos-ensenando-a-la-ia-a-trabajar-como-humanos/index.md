# TDD en el bucle de agentes: tal vez estamos enseñando a la IA a trabajar como humanos

Published: 2026-08-11
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/tdd-en-el-bucle-de-agentes-tal-vez-estamos-ensenando-a-la-ia-a-trabajar-como-humanos/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/tdd-no-loop-do-agente/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: TDD, Agentes, AI, Pruebas de software, Ingeniería de software

---

Leí **“TDD dentro del bucle del agente: ¿teatro o valor real?”**, de Birgitta Böckeler, y me quedé con una pregunta: ¿cuántas prácticas de ingeniería siguen siendo buenas cuando la persona que ejecuta todo el proceso es un agente?

<figure class="editorial-photo">
  <img src="/assets/images/tdd-no-loop-do-agente/test-driven-development.webp" alt="Los ciclos de enclavamiento conectan pruebas, codificación y refactorización." width="1280" height="751" loading="lazy" decoding="async">
  <figcaption>El ciclo de desarrollo basado en pruebas. Xarawn / <a href="https://commons.wikimedia.org/wiki/File:TDD_Global_Lifecycle.png">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

No se trata de si las pruebas siguen siendo necesarias, sino más bien de si es necesario separar las pruebas como evidencia de la TDD como secuencia de trabajo.

Para una persona, escribir una prueba que falla, implementar el mínimo para hacerla pasar, y refactorizar reduce el espacio del problema, acorta la retroalimentación y ayuda a administrar la incertidumbre. Cuando un agente recibe toda la especificación, escribe la prueba y la implementación, y observa el resultado solo, no todos estos beneficios se conservan automáticamente.

## Lo que el experimento realmente comparó

En [experimento publicado en el sitio web de Martin Fowler](https://martinfowler.com/articles/exploring-gen-ai/tdd-in-the-agent-loop.html), Böckeler preparó tres tareas de lógica de negocio totalmente nuevas, en tamaños pequeños, medianos y grandes. En cinco lotes, comparó las soluciones producidas dos veces con instrucciones TDD y dos veces sin ellas. Uno de los lotes también incluyó dos pruebas de primera ejecución, sin el ciclo incremental completo.

Todas las ejecuciones requerían al menos un 80% de cobertura. Claude Sonnet 4.6 generó las soluciones y también se utilizó, en una evaluación separada, para verificar que las ejecuciones impulsadas por TDD habían seguido el proceso. Claude Opus 4.8 comparó el código, el diseño y las pruebas sin saber qué flujo había producido cada solución. El autor también examinó la cobertura, la puntuación de mutación, los cambios, las llamadas a herramientas y las fichas.

El [experiment repository](https://github.com/birgitta410/tdd-comparisons/) contiene indicaciones, resultados, evaluaciones y código. Esta apertura permite inspeccionar el material, pero no transforma el estudio en un punto de referencia integral: algunas soluciones sin TDD se reutilizaron en las tres rondas de la tarea promedio, la muestra es pequeña y parte de la noción de calidad se dejó a una rúbrica creada por el propio modelo evaluador.

## No surgió una clara ventaja para TDD

En tareas pequeñas y medianas, las soluciones sin TDD a menudo ocupaban los primeros puestos en la evaluación. Después de que el indicador obtuviera una revisión de diseño y un paso de refactorización más explícitos, una solución TDD fue primero. En la misma ronda, otra ejecución con el mismo indicador llegó al último.

En la tarea más grande, una solución sin TDD fue primero y la otra fue la última; las dos soluciones de TDD estaban en el medio. Considerando todos los lotes, hubo buenos y malos resultados en ambos modos, con un rendimiento general ligeramente peor para TDD en la evaluación de Opus. Las puntuaciones de mutación tampoco mostraron una diferencia consistente a favor del proceso.

En este conjunto de tareas, requerir TDD no produjo una mejora discernible.

## El resultado más interesante apareció en el camino

Después de evaluar ciegamente las soluciones, Opus recibió registros de sesión e intentó explicar las diferencias. En las ejecuciones no TDD y de prueba primero, los agentes tendían a diseñar tipos, contratos, casos marginales y estructura antes de escribir código. En las ejecuciones TDD, el diseño surgió de las decisiones locales y no siempre fue revisado. La primera prueba podría fijar la forma de la solución demasiado pronto.

Esta es una hipótesis generada a partir de los registros, no una relación causal demostrada. Sin embargo, expone una posible tensión: la instrucción de implementar solo lo necesario para la siguiente prueba limita deliberadamente la visión del problema, mientras que el agente tiene acceso a la especificación completa desde el principio.

Evitaría concluir que un modelo puede mantener todo el problema en su “cabeza”. El contexto disponible no es confiable para la memoria. Los agentes ignoran los requisitos, pierden relaciones con los archivos y hacen suposiciones con confianza. Pero estos defectos no son idénticos a las limitaciones humanas que ayudaron a dar forma a TDD. Aplicar el mismo ritual requiere una doble verificación si combate el problema correcto.

## La prueba primero no hace que la prueba sea independiente

Un caso del experimento hace que esta diferencia sea concreta. En una ejecución de TDD, la prueba [repitió la lógica utilizada por la implementación para calcular el valor esperado](https://github.com/birgitta410/tdd-comparisons/blob/main/tdd-analysis-01-medium-redo/sol-2026-07-10_16-40-51/tdd-analysis-1783694844961.md#potential-issues--observations). La prueba se había escrito primero, pero se mantuvo autorreferencial.

El ciclo puede volverse verde incluso si la comprensión original era incorrecta. Cuando el mismo sistema produce implementación, expectativa y confirmación, puede cometer dos errores compatibles.

El paso rojo también pierde algo de su significado sin un punto de revisión independiente. Ver un fallo de prueba prueba prueba que hubo un fallo, pero no que falló por la razón esperada. Un agente puede omitir un paso, anular el código o aceptar un mensaje de error que no coincide con el comportamiento que debería especificar.

Esto no invalida la prueba primero cuando una persona escribe el escenario o revisa la prueba antes de la implementación. En este arreglo hay una separación entre aquellos que establecen expectativas y aquellos que intentan cumplirlas. El experimento cuestiona TDD completamente dentro del bucle autónomo, no todos los usos de TDD en el desarrollo asistido por IA.

## El coste ha aumentado, pero no debe leerse como una factura

El flujo de TDD también produjo sesiones más grandes. El número promedio de tokens registrados fue de aproximadamente 8,5 veces el de las ejecuciones sin TDD en la tarea pequeña, 2,96 veces en la tarea media y 4,89 veces en la tarea grande.

Estos factores no equivalen a un aumento del coste financiero. La métrica agregó entrada, salida, lectura y escritura de caché en todos los cambios. A medida que se vuelve a leer el contexto acumulado, se cuenta el mismo material más de una vez, y se agregaron lecturas de caché sin considerar que cuestan menos que los tokens nuevos. El autor tampoco registró los aciertos de caché por separado.

Los datos apoyan una conclusión direccional: TDD requirió más turnos y movió más contexto. No apoya la afirmación de que el proyecto de ley sería exactamente 2.96, 4.89 u 8.5 veces mayor. Incluso con esta limitación, los costes operativos importan cuando la mejora esperada no aparece en los resultados.

## ¿Qué cambiaría en el bucle?

Mi interpretación no es eliminar las pruebas o dar libertad sin restricciones al agente, sino cambiar el énfasis de la reproducción del proceso a la independencia de la verificación.

En lugar de asumir que el resultado será mejor porque el agente corrió `red → green → refactor`, yo pediría evidencia vinculada al riesgo del cambio:

- pruebas de regresión que ya existían antes de la implementación;
- escenarios de aceptación escritos o aprobados por una persona;
- revisar las nuevas pruebas contra la especificación, no solo contra el código;
- pruebas de mutación para observar si la suite detecta cambios en el comportamiento;
- tipos, análisis estático y reglas arquitectónicas ejecutables;
- revisión separada de los casos de diseño y borde.

El agente todavía puede usar TDD si ayuda. La diferencia es que el ritual ya no se acepta como evidencia. El entorno evalúa lo que se entregó utilizando señales que no dependen únicamente de la narrativa de la sesión en sí.

Si tuviera que dar a este énfasis un nombre provisional, sería **Desarrollo impulsado por la verificación**. No como una nueva metodología o manifiesto, sino como un recordatorio: en un flujo con agentes, la pregunta principal es quién o qué puede contrarrestar una solución plausible y errónea.

## Lo que este experimento no responde

Las tareas eran nuevas, relativamente pequeñas y se centraban en la lógica empresarial. El experimento no cubrió una amplia base heredada, simultaneidad, sistemas distribuidos, interfaces, requisitos de seguridad o un equipo que mantuviera el código durante meses.

Tampoco aisló todas las variables. El modelo que juzgó la calidad es otro LLM, la rúbrica no estaba completamente definida antes de las ejecuciones y ninguno de los agentes siguió TDD perfectamente. Otras plantillas, avisos y tareas pueden producir resultados diferentes.

Por lo tanto, “TDD está muerto” sería una conclusión que los datos no apoyan. La lectura más útil es otra: una práctica creada y refinada para las personas no debe entrar en el bucle de un agente por herencia. Si agrega instrucciones, cambios y costo, su contribución debe aparecer en evaluaciones comparables.

Tal vez estamos tratando de enseñar a los agentes a trabajar como humanos cuando el verdadero desafío es construir una mejor manera de verificar un sistema que no funciona como nosotros. Las pruebas siguen siendo centrales. Lo que ya no es automático es la idea de que el camino hacia ellos debe seguir siendo el mismo.
