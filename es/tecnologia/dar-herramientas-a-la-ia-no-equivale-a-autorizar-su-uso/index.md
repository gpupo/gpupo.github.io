# Dar herramientas a la IA no equivale a autorizar su uso

Published: 2026-10-29
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/dar-herramientas-a-la-ia-no-equivale-a-autorizar-su-uso/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/dar-ferramentas-a-ia-nao-e-dar-autorizacao/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Agentes de IA, MCP, Seguridad, Arquitectura de software, Autorización

---

Imagine un asistente conectado al sistema financiero de una empresa.

<figure class="editorial-photo">
  <img src="/assets/images/dar-ferramentas-a-ia-nao-e-dar-autorizacao/key-ring.webp" alt="Tres llaves cuelgan de un anillo con una etiqueta azul de “Conducción segura”." width="360" height="327" loading="lazy" decoding="async">
  <figcaption>Un juego de llaves de coche. Mpelletier1, <a href="https://www.atlantictraining.com/">Entrenamiento Atlántico</a> / <a href="https://commons.wikimedia.org/wiki/File:Car_Keys.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

El usuario pregunta cuánto ha vendido en el mes. El asistente consulta los datos y muestra el resultado.

Luego, pregunta qué clientes están en el valor predeterminado. El asistente hace otra consulta, organiza la información y responde.

Hasta ahora, hemos estado utilizando un modelo de lenguaje como interfaz para consultar un sistema.

Pero luego viene una tercera petición:

"Envíe un cargo a todos estos clientes"

La conversación continúa sucediendo en la misma interfaz. Para el usuario, parece ser solo otra instrucción.

Desde el punto de vista arquitectónico, sin embargo, algo importante ha cambiado.

El asistente dejó de consultar información y comenzó a solicitar una operación que produce efectos fuera de la conversación.

**Es en esta transición, de respuesta a acción, que considero una de las decisiones más importantes en la arquitectura de agentes.**

## Una API disponible no es una autorización

Durante mucho tiempo, hemos diseñado interfaces para que las personas operen sistemas. Construimos pantallas, formularios, botones y flujos de confirmación.

Ahora podemos ofrecer estas mismas capacidades directamente a los agentes de IA.

Protocolos como [MCP](/es/tecnologia/mcp-conecta-agentes-con-herramientas-pero-no-resuelve-la-seguridad-por-si-sola/) facilitan esta integración. Un agente puede descubrir herramientas, consultar información y solicitar operaciones sin tener que navegar a través de la interfaz gráfica.

Pero poner a disposición una herramienta no resuelve la cuestión de quién está autorizado a usarla.

En el ejemplo financiero, la comprobación de valores predeterminados y el envío de cargos son capacidades diferentes.

La primera requiere acceso a la información y la segunda puede producir consecuencias comerciales, financieras e incluso jurídicas.

No me gustaría que esta distinción se basara únicamente en una instrucción que le diga al modelo que tenga cuidado.

Si un agente no está autorizado para enviar cargos, la herramienta responsable de enviar debe evitar la operación.

El modelo puede decidir solicitar una acción y el sistema debe decidir si la ejecuta.

Esta separación es importante porque los modelos de lenguaje no son mecanismos de control de acceso.

Interpretan instrucciones, trabajan con contexto y pueden cometer errores. Los permisos y las reglas de negocio deben seguir siendo verificados por componentes que ofrezcan garantías más predecibles.

## No todas las decisiones necesitan un agente

También hay una tendencia a transformar cualquier automatización en una solución agentic.

Si el sistema necesita calcular el total vendido en el mes, una consulta SQL resuelve el problema.

Si necesita identificar títulos vencidos, las reglas convencionales pueden hacerlo.

No veo ninguna ventaja en la entrega de estas operaciones a un modelo de lenguaje para que pueda descubrir, con cada ejecución, cómo realizar cálculos que ya se conocen.

El agente comienza a agregar valor cuando necesita interpretar una solicitud, elegir entre las capacidades disponibles o lidiar con situaciones que no encajan fácilmente en un flujo predefinido.

Incluso en estos casos, prefiero que la ejecución continúe dependiendo de operaciones explícitas.

El agente puede interpretar la petición "Quiero entender por qué han aumentado los valores predeterminados" y decidir qué consultas realizar.

Pero [los cálculos, filtros y reglas de acceso todavía pertenecen al sistema](/es/tecnologia/llm-y-calculos-el-modelo-interpreta-el-software-agrega/).

Esta división evita que la IA tenga que reconstruir las reglas de negocio dentro del prompt.

También facilita las pruebas, ya que puedo comprobar por separado si la consulta produce el resultado correcto y si el agente elige la consulta adecuada.

**No todo lo que el agente puede hacer necesita ser delegado al modelo.**

## La información puede ser errónea

Otro problema aparece cuando el agente utiliza la información para decidir el siguiente paso.

Supongamos que encuentra un cargo vencido y recomienda ponerse en contacto con el cliente.

¿Qué pasa si el pago se hizo hace unos minutos, pero aún no se ha conciliado?

El agente puede haber consultado correctamente el sistema y llegado a una conclusión inapropiada porque los datos disponibles estaban desactualizados.

No basta con saber qué información se recuperó, es importante conocer su origen, su tiempo de actualización y las condiciones en las que puede considerarse válida.

Este cuidado se vuelve importante cuando la información deja de apoyar una sola respuesta y comienza a justificar una operación.

Antes de enviar el cargo, por ejemplo, el sistema podría comprobar el estado del título de nuevo.

El modelo no necesita realizar la comprobación, sino que puede ser una regla convencional ejecutada en el momento de la operación.

Esto reduce la dependencia de la capacidad del agente para darse cuenta por sí solo de que la información merece confirmación.

También ayuda a separar dos responsabilidades: interpretar lo que se debe hacer y garantizar que las condiciones para hacerlo sigan siendo válidas.

## La autonomía debe tener diferentes límites para diferentes acciones.

No creo que la autonomía de un agente deba ser tratada como un solo escenario: encendido o apagado, autónomo o supervisado.

Depende de lo que se esté realizando.

En el ejemplo financiero, permitiría que el agente consultara la información dentro de los permisos otorgados y preparara propuestas de cobro.

La presentación real podría requerir aprobación.

En otro escenario, la empresa podría autorizar cargos automáticos de ciertos tipos, respetando los límites y reglas previamente definidos.

Lo importante es que la autorización pertenezca a la operación, no a la confianza que alguien pone en el modelo.

También considero el impacto de una decisión y la dificultad de deshacerla.

Una consulta incorrecta puede producir una respuesta incorrecta. Un cargo enviado incorrectamente ya ha llegado a otra persona. Cancelar la operación en el sistema no significa que el destinatario ya no reciba el mensaje.

Esto significa que detener, revertir y compensar son problemas diferentes.

Un agente puede ser detenido antes de la siguiente acción. Una operación completada puede ser revertida. Otros requerirán una medida compensatoria.

Estas posibilidades deben ser parte del diseño del sistema.

## La ejecución no se completa

Hay una diferencia que considero especialmente importante en las integraciones: la diferencia entre solicitar una operación y confirmar su resultado.

Una API puede responder que ha aceptado el envío de un mensaje.

Esto no significa necesariamente que el mensaje haya sido entregado.

Asimismo, registrar una solicitud de pago no significa que el pago se haya realizado.

Un agente que recibe una respuesta satisfactoria e inmediatamente le dice al usuario que la operación ha terminado puede estar anticipando la finalización.

Por lo tanto, prefiero tratar las operaciones con efectos externos como procesos cuyo estado necesita ser monitoreado.

¿Se recibió la solicitud? ¿Se ejecutó? ¿Hubo confirmación? ¿Se puede repetir sin generar duplicación?

Estas preguntas son familiares en la ingeniería de sistemas distribuidos.

Los agentes no eliminan estos problemas, de hecho, pueden hacerlos más frecuentes, porque deciden cuándo solicitar operaciones y cuándo volver a intentarlo.

Una integración fiable debe proporcionar al agente formas de verificar el resultado sin confiar en una interpretación optimista de la respuesta anterior.

## ¿Quién es responsable de lo que hace el agente?

Cuando un agente recibe una herramienta, estamos creando una nueva forma de activar una capacidad que ya tiene reglas, responsabilidades y consecuencias.

No debemos debilitar estas reglas solo porque la solicitud ahora viene en lenguaje natural.

Tampoco necesitamos que una persona apruebe cada pequeña operación, lo que eliminaría parte de los beneficios de la automatización.

Lo que necesitamos es decidir de antemano qué operaciones pueden ocurrir automáticamente, cuáles requieren confirmación y cuáles no deberían estar disponibles.

Y registrar lo suficiente para entender lo que sucedió.

¿Quién solicitó la acción? ¿Qué datos se utilizaron? ¿Qué operación se realizó? ¿Qué confirmó el sistema?

Sin estas respuestas, es difícil investigar errores y expandir la autonomía de forma segura.

Creo que gran parte de la ingeniería de agentes se centrará menos en crear avisos con capacidad de decisión y más en crear entornos en los que esas decisiones puedan ejecutarse, verificarse y restringirse.

La interfaz puede seguir siendo una conversación, pero detrás de ella, sigue habiendo sistemas con estados, permisos, transacciones y responsabilidades.

**Un agente puede decidir qué solicitar. La arquitectura determina lo que realmente puede hacer.**
