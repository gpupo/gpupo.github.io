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

Al analizar un agente financiero me encontré con dos problemas distintos.

El agente tardaba demasiado en responder a preguntas sencillas. En un caso documentado, la misma pregunta sobre la misma cuenta dio seis cifras distintas en seis intentos. Las seis eran incorrectas.

Una sola `Crew` jerárquica de 12 miembros recibía una tarea genérica. Era tentador atribuir ambos problemas a la orquestación. El enrutamiento podía resultar caro e impreciso, pero para comprobar las sumas necesitaba una fuente independiente del modelo.

Es un caso concreto. La propuesta aún se estaba discutiendo y sería prematuro usarla como referencia para comparar sistemas. Lo que sí cambió fue mi forma de nombrar las responsabilidades.

<figure class="editorial-photo">
  <img src="/assets/images/agent-crew-flow-orchestration.png" alt="Diagrama de estilo de boceto que muestra agentes y herramientas distribuidos alrededor de un flujo con pasos de ejecución y validación" width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>Una lectura visual de la composición: los agentes interpretan y deciden, el flujo coordina los pasos y el software ejecuta y verifica las operaciones concretas.</figcaption>
</figure>

## Qué decisiones dejo en manos de un Agent

Para mí, un `Agent` recibe un objetivo, interpreta el contexto disponible y elige cómo avanzar. Puede usar herramientas si las necesita.

El valor está en la libertad sobre el camino: un agente puede investigar una situación, elegir una fuente, comparar alternativas o decidir qué experto consultar.

Esto no significa que cada tarea interpretativa necesite un agente independiente, ya que un solo agente puede realizar múltiples pasos de investigación cuando pertenecen al mismo objetivo y no requieren coordinación entre roles.

El límite aparece cuando la tarea ya tiene una secuencia conocida y una regla de salida exacta. Para calcular una suma o verificar una igualdad, la autonomía no agrega juicio útil. Solo puede introducir variación.

## Cuándo tiene sentido formar una Crew

Una `Crew` es un equipo de agentes. Para decidir si necesito uno, me fijo en cómo colaboran sus miembros.

Buscaría situaciones como estas.

- un agente delega parte del problema en otro;
- el resultado de un experto cambia la investigación del siguiente;
- los participantes comparten contexto y dependen unos de otros;
- alguien tiene que elegir dinámicamente qué expertos involucrar.

En el caso que dio origen a esta serie, vi ese tipo de delegación sobre todo en el núcleo de soluciones, que podía elegir entre cuatro ejecutores. Otros especialistas se ocupaban de su propio dominio, elaboraban un análisis o se limitaban a traducir un resultado. Agruparlos en una misma `Crew` no hacía que colaborasen.

Si al quitar la Crew solo cambia el aspecto del diagrama, me cuesta justificarla.

## Qué controla Flow

Queda por decidir en qué orden se ejecutan los pasos y bajo qué condiciones.

`Flow` puede determinar:

- qué camino seguirá una solicitud;
- qué pasos se ejecutan en paralelo;
- cuándo se reúnen los resultados;
- qué errores permiten reintentar una operación;
- cuándo una validación detiene el proceso;
- cuándo hace falta la aprobación de una persona.

Así distingo las tres responsabilidades.

**Agent es la unidad de autonomía.**

**Crew es la unidad de colaboración.**

**Flow es la unidad de orquestación.**

Un Flow puede llamar a un LLM para interpretar una pregunta, ejecutar código para calcular un importe, consultar una API y solicitar una revisión humana. Aunque algunos pasos sean probabilísticos, puedo ver y controlar la secuencia.

## Qué pasa cuando todo acaba en una Crew

Un dibujo como este puede parecer completo:

```text
Crew

├── Agent de classificação
├── Agent especialista
├── Agent calculador
├── Agent auditor
└── Agent redator
```

El problema es que el diagrama mezcla responsabilidades distintas.

- la clasificación y la interpretación pueden justificar una llamada al modelo;
- el cálculo debe seguir una regla ejecutable;
- la validación factual debe comparar valores o invariantes;
- un LLM puede redactar la respuesta una vez comprobados los hechos;
- el proceso controla el enrutamiento, los reintentos y las condiciones de parada.

Si llamo `Agent` a cada uno de esos bloques, corro el riesgo de introducir variación en tareas que podría probar con entradas y salidas bien definidas.

## Un vocabulario para decidir la implementación

Antes de crear un agente, clasificaría la responsabilidad:

| Responsabilidad | Primera opción que evaluaría | Pregunta clave |
| --- | --- | --- |
| Interpretar un lenguaje ambiguo | LLM o agente | ¿Hay contexto o juicio para explorar? |
| Consultar un sistema externo | Tool | ¿Hay un contrato de entrada y salida? |
| Sumar, contar o comparar | Código | ¿La misma entrada debería producir la misma salida? |
| Elegir el siguiente paso | Flow | ¿La regla de enrutamiento debe ser observable? |
| Delegar entre especialistas | Crew | ¿El resultado de un especialista cambia lo que hará el siguiente? |
| Explicar el resultado | LLM | ¿Los hechos ya han sido calculados y validados? |

Esta tabla es un filtro para evitar que la primera decisión sea “¿qué agente vamos a crear?” La pregunta anterior es “¿qué tipo de responsabilidad hay aquí?”

## Menos agentes pueden concentrar la autonomía

Puedo sacar del agente los cálculos, los reintentos, los permisos y las reglas de parada sin reducir necesariamente el uso de IA. Así concentro la autonomía en las tareas que exigen investigar, interpretar algo ambiguo o ejercer el juicio.

El agente puede operar dentro de estructuras que garantizan límites, estado y repetibilidad. No necesita reemplazar el código que ya sabe cómo realizar estas funciones.

Cuando diseño una arquitectura, empiezo por enumerar las responsabilidades. Después decido cuáles corresponden a Agent, Crew, Flow, Tool o al código.

En [el siguiente texto de la serie](/es/tecnologia/flow-por-fuera-cuando-usar-un-agente-solo-fan-out-o-crew/), aplico esta separación a un chatbot que consulta información financiera.
