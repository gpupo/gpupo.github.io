# Las habilidades de IA son flujos reutilizables, no agentes

Published: 2026-04-18
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/las-habilidades-de-ia-son-flujos-reutilizables-no-agentes/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/ai-skills-como-capacidades-configuradas/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: AI, Agentes, Desarrollo, Automatización

---

En el Codex, un [habilidad](https://developers.openai.com/plugins/concepts/skills) no es un agente independiente. Es un paquete de instrucciones, recursos y scripts opcionales que enseña al agente a seguir un flujo de trabajo reutilizable. El agente sigue siendo responsable de interpretar la tarea, cargar la habilidad apropiada y ejecutar el trabajo.

<figure class="editorial-photo">
  <img src="/assets/images/ai-skills-como-capacidades-configuradas/tool.webp" alt="Herramientas de carpintería con mango de madera se encuentran sobre un fondo blanco." width="1280" height="1051" loading="lazy" decoding="async">
  <figcaption>Peter Crossman / Mary Rose Trust / El hombre de las herramientas. <a href="https://commons.wikimedia.org/wiki/File:MaryRose-carpentry_tools1.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

Esta definición es más útil que tratar una habilidad como un largo mensaje de “sabe cómo hacer todo”. Una habilidad bien definida tiene alcance, entrada, salida y criterios para saber si el trabajo está terminado.

## El contrato de una habilidad

Describe cada habilidad con al menos:

- objetivo;
- contexto mínimo necesario;
- herramientas que puede utilizar;
- archivos o sistemas que puede cambiar;
- formato de salida;
- condiciones de parada;
- situaciones que requieren escalada.

Una habilidad para revisar pruebas no debe guiar cambios en toda la arquitectura. Una habilidad para consultar registros no debe autorizar el reinicio de un servicio. La restricción hace que el flujo de trabajo sea más predecible.

## Estrategia, ejecución y tiempo

El operador define la estrategia y el agente aplica las habilidades adecuadas en cada etapa, lo que le permite combinar diferentes flujos de trabajo: explorar un repositorio, escribir una propuesta, ejecutar pruebas, revisar un cambio o resumir un incidente.

El momento importa. Si el agente carga una habilidad de revisión antes de que exista la implementación, no tendrá el material necesario. Una habilidad de compresión aplicada demasiado tarde puede hacer que el contexto sea costoso. El flujo debe indicar cuándo ingresa cada habilidad y qué evidencia entrega al siguiente paso.

## Cómo evitar un catálogo de habilidades confuso

Empecemos con algunas habilidades y observemos:

1. qué tareas realiza cada persona;
2. donde el contexto es a menudo deficiente;
3. qué herramientas producen riesgo;
4. qué salidas necesitan validación humana;
5. si la división reduce el trabajo o simplemente agrega coordinación.

También registraría ejecuciones. Sin historia, es difícil saber si la habilidad mejoró el proceso o simplemente produjo respuestas más largas.

El valor de una habilidad no es parecer autónoma. Se trata de hacer que un flujo de trabajo sea reutilizable, limitado y observable. Con instrucciones explícitas, recursos y criterios de finalización, el agente pasa de confiar en una sola conversación perfecta a realizar responsabilidades que pueden ser probadas.
