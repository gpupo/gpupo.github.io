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

Un copiloto generalmente espera la siguiente instrucción. A un agente se le da un objetivo, interpreta el contexto, elige pasos y utiliza herramientas para avanzar. La diferencia parece pequeña en la interfaz, pero cambia mucho el diseño del sistema.

El error es llamar a cualquier integración con un LLM un agente. Una aplicación que envía un mensaje y muestra la respuesta puede ser útil sin tener autonomía. Yo usaría el término agente cuando hay un ciclo explícito de percepción, decisión y acción.

<figure class="editorial-photo">
  <a href="https://commons.wikimedia.org/wiki/File:An_agent_in_its_environment._The_agent_takes_sensory_input_from_the_environment,_and_produces_as_output_actions_that_affect_it._The_interaction_is_usually_an_ongoing,_non-terminating_one..PNG">
    <img src="/assets/images/referencias-wikipedia/agente-ambiente.png" alt="Dos cajas, agente y entorno, conectadas por flechas de entrada sensorial y salida de acción." width="312" height="196" loading="lazy" decoding="async">
  </a>
  <figcaption>Esquema conceptual de interacción agente-entorno: recibe información y produce acciones. El dibujo ayuda a visualizar el ciclo, sin especificar una arquitectura LLM. Autor: Lyesice. <a href="https://commons.wikimedia.org/wiki/File:An_agent_in_its_environment._The_agent_takes_sensory_input_from_the_environment,_and_produces_as_output_actions_that_affect_it._The_interaction_is_usually_an_ongoing,_non-terminating_one..PNG">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0">CC BY-SA 3.0</a>. Copia optimizada.</figcaption>
</figure>

## Un modelo sencillo

Para analizar a un agente, empiezo con cuatro partes.

Como referencia conceptual, [CoALA organiza las arquitecturas de agentes](https://www.bpstrat.com.br/post/cognitive-architecture-md/) en memoria, acciones y componentes de procesos de decisión.

### Modelo

Es el componente que interpreta la petición, organiza una estrategia y decide qué paso probar. El modelo no necesita realizar todo por sí mismo. Necesita que se le dé un contexto suficiente y operar dentro de límites conocidos.

### Percepción y estado

El agente necesita saber cuándo actuar y qué ha sucedido. Un evento, un mensaje, un cambio en un sistema o una tarea creada pueden iniciar el flujo. El estado registra entradas, decisiones, resultados y asuntos pendientes.

Apátridas, cada ejecución comienza desde cero. Con un estado mal definido, el agente puede repetir acciones o interpretar información antigua como actual.

### Herramientas

Estas son las interfaces que conectan al agente con el mundo real: API, base de datos, sistema de archivos, terminal, CRM o calendario. Cada herramienta debe indicar claramente qué hace, qué parámetros acepta y qué efectos secundarios produce.

Cuando estas integraciones necesitan ser descubiertas y reutilizadas por diferentes aplicaciones, [Model Context Protocol (MCP)](/es/tecnologia/mcp-conecta-agentes-con-herramientas-pero-no-resuelve-la-seguridad-por-si-sola/) proporciona una interfaz común. Estandariza parte de la conexión, pero no reemplaza la autorización, confirmación y auditoría.

### Límites

La autonomía no elimina la gobernanza. Definiría permisos, límites de costos, tiempo máximo, acciones que requieren confirmación y una forma de detener el flujo. También registraría cada llamada para que una decisión pueda auditarse más tarde.

## Donde los agentes tienen sentido

Los agentes pueden ayudar con el servicio, la clasificación, el análisis de datos, el mantenimiento del sistema y la automatización interna. Son más interesantes cuando hay muchas decisiones repetitivas y una persona no necesita aprobar cada paso.

Esto no significa que cada proceso deba ser entregado a una cadena de agentes. Una regla determinista es más fácil de probar cuando resuelve el problema. Yo usaría IA donde la entrada es variable, la interpretación es relevante y hay una forma segura de verificar la salida.

Los sistemas multiagente pueden dividir la planificación, la ejecución y la revisión. La división ayuda cuando cada rol tiene diferentes contextos, herramientas y criterios de éxito. También aumenta la complejidad de la coordinación, la observabilidad y el diagnóstico.

## Comience pequeño

Antes de crear un agente autónomo, elegiría una tarea reversible, de bajo impacto y resultado verificable. El primer objetivo no sería parecer inteligente. Demostraría que el flujo termina, deja huellas y se puede corregir cuando falla.

Los copilotos ayudan a la persona a trabajar. Los agentes se hacen cargo de parte del flujo de trabajo. La elección entre los dos depende del riesgo de la acción, la calidad de los datos y el coste de supervisar el proceso.
