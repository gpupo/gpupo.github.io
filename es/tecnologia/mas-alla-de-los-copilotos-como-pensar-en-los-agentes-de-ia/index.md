# Más allá de los copilotos: cómo pensar en los agentes de IA

Published: 2025-07-16
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/mas-alla-de-los-copilotos-como-pensar-en-los-agentes-de-ia/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/agentes-de-ia-alem-dos-copilotos/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-07
Tags: AI, Agentes, Automatización, Arquitectura

---

Si le pido a un copiloto que redacte una respuesta a una incidencia, yo decido qué hacer con el borrador. ¿Y si le pido al sistema que haga un seguimiento de la incidencia, consulte el historial y decida si conviene derivarla a alguien?

Yo hablaría de un *agente* cuando el sistema observa el resultado de una acción y, en función de ese resultado y del objetivo que le he dado, decide qué hacer a continuación. Eso cambia lo que necesito registrar y los permisos que estoy dispuesto a conceder.

<figure class="editorial-photo">
  <a href="https://commons.wikimedia.org/wiki/File:An_agent_in_its_environment._The_agent_takes_sensory_input_from_the_environment,_and_produces_as_output_actions_that_affect_it._The_interaction_is_usually_an_ongoing,_non-terminating_one..PNG">
    <img src="/assets/images/referencias-wikipedia/agente-ambiente.png" alt="Dos cajas, agente y entorno, conectadas por flechas de entrada sensorial y salida de acción." width="312" height="196" loading="lazy" decoding="async">
  </a>
  <figcaption>El agente recibe información del entorno y actúa sobre él. El diagrama de Lyesice muestra el ciclo sin especificar una arquitectura de modelos de lenguaje. <a href="https://commons.wikimedia.org/wiki/File:An_agent_in_its_environment._The_agent_takes_sensory_input_from_the_environment,_and_produces_as_output_actions_that_affect_it._The_interaction_is_usually_an_ongoing,_non-terminating_one..PNG">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0">CC BY-SA 3.0</a>. Copia optimizada.</figcaption>
</figure>

## Un modelo sencillo

Para analizar a un agente, empiezo con cuatro partes.

Como referencia conceptual, [CoALA organiza las arquitecturas de agentes](https://www.bpstrat.com.br/post/cognitive-architecture-md/) en torno a la memoria, las acciones y la toma de decisiones.

### Modelo

El modelo interpreta la petición, traza un plan y elige el siguiente paso. Necesita contexto suficiente para tomar esa decisión y límites claros sobre lo que puede hacer.

### Percepción y estado

El agente necesita saber cuándo actuar y qué ha sucedido. Un evento, un mensaje, un cambio en un sistema o una tarea creada pueden iniciar el flujo. El estado registra entradas, decisiones, resultados y asuntos pendientes.

Si el agente no registra que ya ha derivado una incidencia, puede volver a derivarla en la siguiente ejecución. Si el estado está desactualizado, puede tratar como abierta una incidencia que alguien ya ha resuelto.

### Herramientas

Estas son las interfaces que conectan al agente con el mundo real: API, base de datos, sistema de archivos, terminal, CRM o calendario. Cada herramienta debe indicar claramente qué hace, qué parámetros acepta y qué efectos secundarios produce.

Cuando estas integraciones necesitan ser descubiertas y reutilizadas por diferentes aplicaciones, [Model Context Protocol (MCP)](/es/tecnologia/mcp-conecta-agentes-con-herramientas-pero-no-resuelve-la-seguridad-por-si-sola/) proporciona una interfaz común. Estandariza parte de la conexión, pero no reemplaza la autorización, confirmación y auditoría.

### Límites

La autonomía no elimina la gobernanza. Definiría permisos, límites de gasto, tiempo máximo, acciones que requieren confirmación y una forma de detener el flujo. También registraría cada llamada para que una decisión pueda auditarse más tarde.

## Cuándo tiene sentido usar agentes

Los agentes pueden ayudar en la atención al cliente, la clasificación de incidencias, el análisis de datos, el mantenimiento del sistema y la automatización interna. Son más interesantes cuando hay muchas decisiones repetitivas y una persona no necesita aprobar cada paso.

Esto no significa que cada proceso deba ser entregado a una cadena de agentes. Una regla determinista es más fácil de probar cuando resuelve el problema. Yo usaría IA donde la entrada es variable, la interpretación es relevante y hay una forma segura de verificar la salida.

Los sistemas multiagente pueden dividir la planificación, la ejecución y la revisión. La división ayuda cuando cada rol tiene diferentes contextos, herramientas y criterios de éxito. También aumenta la complejidad de la coordinación, la observabilidad y el diagnóstico.

## Por dónde empezaría

Elegiría una tarea reversible y de bajo impacto. En el caso de las incidencias, dejaría que el agente propusiera el equipo de destino y pediría a una persona que confirmara la asignación. Antes de prescindir de esa confirmación, comprobaría que el proceso termina, que puedo reconstruir cada decisión y que hay forma de corregir un error.
