# Cómo usan los agentes de Codex las skills para repetir una tarea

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

En Codex, una [skill](https://developers.openai.com/plugins/concepts/skills) no es un agente independiente. Es un paquete de instrucciones, recursos y scripts opcionales que enseña al agente a seguir un flujo de trabajo reutilizable. El agente sigue siendo responsable de interpretar la tarea, cargar la skill apropiada y ejecutar el trabajo.

<figure class="editorial-photo">
  <img src="/assets/images/ai-skills-como-capacidades-configuradas/tool.webp" alt="Herramientas de carpintería con mango de madera se encuentran sobre un fondo blanco." width="1280" height="1051" loading="lazy" decoding="async">
  <figcaption>Herramientas recuperadas del Mary Rose. Peter Crossman / Mary Rose Trust / <a href="https://commons.wikimedia.org/wiki/File:MaryRose-carpentry_tools1.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

Una skill bien definida especifica el alcance de la tarea, los datos de entrada, el resultado esperado y cómo comprobar que el trabajo ha terminado. Me resulta más útil pensar en esos términos que en un prompt largo que «sabe hacerlo todo».

## El contrato de una skill
{:#el-contrato-de-una-habilidad}

Describiría cada skill con al menos:

- objetivo;
- contexto mínimo necesario;
- herramientas que puede utilizar;
- archivos o sistemas que puede cambiar;
- formato de salida;
- condiciones de parada;
- situaciones que requieren escalar el problema.

Una skill para revisar pruebas no debe guiar cambios en toda la arquitectura. Una skill para consultar registros no debe autorizar el reinicio de un servicio. La restricción hace que el flujo de trabajo sea más predecible.

## Estrategia, ejecución y tiempo

El operador define la estrategia y el agente aplica las skills adecuadas en cada etapa, lo que le permite combinar diferentes flujos de trabajo: explorar un repositorio, escribir una propuesta, ejecutar pruebas, revisar un cambio o resumir un incidente.

El momento importa. Si el agente carga una skill de revisión antes de que exista la implementación, no tendrá el material necesario. Una skill de compresión aplicada demasiado tarde puede hacer que el contexto sea costoso. El flujo debe indicar cuándo se aplica cada skill y qué evidencia entrega al siguiente paso.

## Cómo evitar un catálogo de skills confuso
{: id="cómo-evitar-un-catálogo-de-habilidades-confuso"}

Empezaría con pocas skills y observaría:

1. qué tareas realiza cada skill;
2. dónde suele faltar contexto;
3. qué herramientas entrañan riesgos;
4. qué salidas necesitan validación humana;
5. si la división reduce el trabajo o simplemente agrega coordinación.

También registraría ejecuciones. Sin ese historial, es difícil saber si la skill mejoró el proceso o simplemente produjo respuestas más largas.

Con instrucciones, recursos y criterios de finalización explícitos, puedo reutilizar el flujo de trabajo, limitar lo que hace el agente y comprobar los resultados sin depender de una única conversación perfecta.
