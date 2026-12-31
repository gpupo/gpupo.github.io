# Agent decide, Crew colabora y Flow orquesta los sistemas con IA

Published: 2026-08-20
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/agent-decide-crew-colabora-y-flow-orquesta-los-sistemas-con-ia/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/agent-crew-flow-nao-sao-a-mesma-coisa/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-24
Tags: Agentes de IA, Arquitectura de software, Orquestación, Crew, Flow

---

Un análisis de un agente financiero me dejó con dos problemas diferentes.

Las respuestas fueron más lentas de lo que deberían ser a preguntas simples, y en un caso documentado, la misma pregunta, para la misma cuenta, produjo seis números diferentes en seis intentos, ninguno de ellos correcto.

En la configuración analizada, una única `Crew` jerárquica reunía 12 miembros y recibía una tarea genérica. Era fácil atribuir todos los problemas a la orquestación. Pero los dos síntomas apuntaban a diferentes capas: el enrutamiento podía ser costoso e inexacto; la aritmética necesitaba una fuente independiente del modelo.

No trato este caso como un punto de referencia. Es la observación de una configuración específica y una propuesta que todavía estaba en discusión. Lo que cambió fue mi forma de nombrar responsabilidades.

<figure class="editorial-photo">
  <img src="/assets/images/agent-crew-flow-orchestration.png" alt="Diagrama de estilo de boceto que muestra agentes y herramientas distribuidos alrededor de un flujo con pasos de ejecución y validación" width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>Una lectura visual de la composición: los agentes interpretan y deciden, el flujo coordina los pasos y el software ejecuta y verifica las operaciones concretas.</figcaption>
</figure>

## El agente es autonomía

Mi definición de trabajo es simple: a un `Agent` se le da un objetivo, interpreta el contexto disponible, puede usar herramientas y elige cómo avanzar.

El valor está en la libertad sobre el camino: un agente puede investigar una situación, elegir una fuente, comparar alternativas o decidir qué experto consultar.

Esto no significa que cada tarea interpretativa necesite un agente independiente, ya que un solo agente puede realizar múltiples pasos de investigación cuando pertenecen al mismo objetivo y no requieren coordinación entre roles.

El límite aparece cuando la tarea ya tiene una secuencia conocida y una regla de salida exacta. Para calcular una suma o verificar una igualdad, la autonomía no agrega juicio útil. Solo puede introducir variación.

## Tripulación es colaboración

Un `Crew` es un equipo de agentes, pero una lista de agentes no forma automáticamente un equipo.

Yo usaría esta abstracción cuando hay colaboración real, por ejemplo:

- un agente delega parte del problema a otro
- el resultado de un experto cambia la investigación del siguiente;
- los participantes comparten contexto y dependen unos de otros
- alguien tiene que elegir dinámicamente qué expertos involucrar.

En el análisis que motivó esta serie, la dinámica relación de delegación apareció principalmente en el núcleo Solutions, que podía elegir entre cuatro ejecutores. Otros expertos tenían su propio dominio, producían un análisis o simplemente traducían un resultado. Ponerlos en el mismo `Crew` no transformaba estas actividades en colaboración.

Un equipo comienza a tener sentido cuando la cooperación es parte del trabajo, no cuando queremos que el diagrama se vea más sofisticado.

## El flujo es el proceso

Hay una responsabilidad diferente: decidir el orden y las condiciones de ejecución.

`Flow` puede determinar:

- qué camino seguirá una solicitud;
- que pasos se ejecutan en paralelo;
- cuando se consolidarán los resultados;
- que errores permiten un nuevo intento;
- cuando una validación interrumpe el proceso;
- cuando se requiera la aprobación humana.

Mi definición se veía así:

**El agente es la unidad de autonomía.**

**La tripulación es la unidad de colaboración.**

**Flow es la unidad de orquestación.**

Flujo no significa que todo dentro de ella es determinista. Puede llamar a un LLM para interpretar una pregunta, ejecutar código para calcular un valor, consultar una API y pedir revisión humana. Lo que lo define es hacer que el proceso sea explícito y controlable.

## Cuando todo se convierte en tripulación

Un dibujo como este puede parecer completo:

```text
Crew

├── Agent de classificação
├── Agent especialista
├── Agent calculador
├── Agent auditor
└── Agent redator
```

Pero él mezcla responsabilidades de diferentes naturalezas:

- clasificación e interpretación pueden justificar una llamada al modelo;
- el cálculo debe seguir una regla ejecutable
- la validación factual debe comparar valores o invariantes;
- la escritura puede usar un LLM después de que los hechos estén cerrados;
- el enrutamiento, reintento y parada pertenecen al proceso.

Nombrar cada caja `Agent` no resuelve esta confusión, solo hace que las tareas sean probabilísticas y que quizás puedan probarse con una entrada y salida bien definidas.

## Un vocabulario para decidir la implementación

Antes de crear un agente, clasificaría la responsabilidad:

| Responsabilidad | Abstracción Yo evaluaría primero | Criterios principales |
| --- | --- | --- |
| Interpretar un lenguaje ambiguo | LLM o agente | ¿Hay contexto o juicio para explorar? |
| Consultar un sistema externo | Herramienta | ¿Hay un contrato de entrada y salida? |
| Añadir, contar o comparar | Código | ¿La misma entrada debería producir la misma salida? |
| Elige el siguiente camino | Flow | ¿La regla de enrutamiento debe ser observable? |
| Delegado entre expertos | Crew | ¿El trabajo realmente cambia dependiendo de las contribuciones? |
| Explicar el resultado | LLM | ¿Los hechos ya han sido calculados y validados? |

Esta tabla es un filtro para evitar que la primera decisión sea “¿qué agente vamos a crear?” La pregunta anterior es “¿qué tipo de responsabilidad hay aquí?”

## Menos agentes pueden concentrar la autonomía

Eliminar cálculos, reintentos, permisos y detener reglas de un agente no necesariamente reduce el uso de IA. Mi interpretación es lo contrario: la autonomía se concentra donde ayuda a lidiar con la ambigüedad, la investigación y el juicio.

El agente puede operar dentro de estructuras que garantizan límites, estado y repetibilidad. No necesita reemplazar el código que ya sabe cómo realizar estas funciones.

Cuando diseño una nueva arquitectura, empiezo con una lista de responsabilidades. Solo entonces decido cuáles serán Agente, Tripulación, Flujo, Herramienta o Código.

En [el siguiente texto de la serie](/es/tecnologia/flow-por-fuera-cuando-usar-un-agente-solo-fan-out-o-crew/), aplico esta separación a un chatbot que consulta información financiera.
