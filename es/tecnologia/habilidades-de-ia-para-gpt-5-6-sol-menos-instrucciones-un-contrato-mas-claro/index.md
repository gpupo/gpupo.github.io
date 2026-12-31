# Habilidades de IA para GPT-5.6 Sol: menos instrucciones, un contrato más claro

Published: 2026-08-10
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/habilidades-de-ia-para-gpt-5-6-sol-menos-instrucciones-un-contrato-mas-claro/
Language: es-ES
Portuguese original: https://www.gpupo.com/artigos/ai-skills-para-gpt-5-6-sol-menos-instrucao-mais-contrato/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Inteligencia artificial, Habilidades de IA, GPT-5.6, Codex, Agentes de IA, Ingeniería rápida

---

Durante mucho tiempo, escribir una buena Habilidad de IA significaba explicar mucho al modelo. Era común encontrar archivos llenos de instrucciones como:

<figure class="editorial-photo">
  <img src="/assets/images/ai-skills-para-gpt-5-6-sol-menos-instrucao-mais-contrato/checklist.webp" alt="Una persona al aire libre sostiene una lista de verificación impresa." width="862" height="1150" loading="lazy" decoding="async">
  <figcaption>Una lista de verificación de compostaje, un ejemplo de desarrollo de software externo. <a href="https://commons.wikimedia.org/wiki/File:The_checklist_for_the_composting_%286881977059%29.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

```text
First analyze the repository.
Then identify the relevant files.
Make sure you understand the architecture.
Always preserve existing conventions.
Before changing anything...
After completing the task...
```

Los modelos anteriores a menudo necesitaban más *andamios* para mantener la concentración, seguir una secuencia de trabajo, o no olvidar una restricción importante. Con GPT-5.6 Sol, empecé a notar que algunas de estas habilidades han envejecido.

El problema no es solo consumir más tokens. Una habilidad demasiado detallada puede diluir la prioridad de las pocas reglas que realmente importan. En lugar de guiar, comienza a microgestionar.

[La guía oficial de OpenAI para GPT-5.6](https://developers.openai.com/api/docs/guides/latest-model) apunta en la misma dirección: el modelo puede inferir mejor la intención del contexto, pero aún debe recibir el contexto del dominio, las restricciones, los umbrales de aprobación y los criterios de éxito. En una muestra interna de revisiones de agentes de código, el sistema más delgado solicita puntuaciones mejoradas en aproximadamente un 10% a 15%, reduce los tokens totales en un 41% a 66% y el costo en un 33% a 67%.

Para mí, es un criterio para revisar lo que aún debe hacerse explícito.

## Las viejas habilidades trataron de enseñar al agente a trabajar

Muchas habilidades fueron escritas casi como pequeños programas. Describen:

- que archivos abrir primero;
- en qué orden analizar;
- qué pensar antes de actuar
- qué revisar después;
- qué preguntas internas hacer;
- cómo romper cada paso.

El resultado suele ser algo así:

```markdown
First inspect the repository structure.

Then read the README.

Then identify architecture files.

Make sure you understand the existing conventions.

Before creating new components, inspect similar existing components.

After implementation, verify that the changes follow the existing architecture.
```

Nada de esto es necesariamente incorrecto, pero mucho de esto es esperado comportamiento de un agente competente. Con Sol, prefiero no tratar de programar cada paso mental necesario para resolver el problema. Prefiero definir el contrato.

## Del procedimiento al contrato

Una habilidad adecuada para este modelo puede ser más pequeña sin dejar de ser rigurosa. En lugar de explicar en detalle cómo analizar un sistema de diseño, puedo escribir:

```markdown
# Purpose

Maintain DESIGN.md as the visual memory of the product.

# When to use

Use when creating or materially changing the product UI.

# Requirements

DESIGN.md must capture:

- visual principles
- typography
- colors and tokens
- component conventions
- layout patterns
- interaction patterns
- intentional exceptions

# Behavior

Inspect the current product before modifying DESIGN.md.

Preserve existing decisions unless the implementation clearly supersedes them.

Prefer observed implementation over invented conventions.

# Output

Update DESIGN.md directly.

Keep it concise and useful to another coding agent.
```

La diferencia es dejar de prescribir cómo debe pensar el agente y definir lo que debe ser cierto cuando termine.

## El framework que estoy usando

Para las nuevas habilidades, prefiero esta jerarquía:

```text
Purpose
↓
When to use
↓
Sources of truth
↓
Requirements
↓
Constraints
↓
Definition of done
```

El flujo de trabajo solo llega cuando el pedido realmente importa. Una migración bancaria, por ejemplo, puede requerir:

```text
backup → migrate → validate → cleanup
```

En este caso, la secuencia es parte de la seguridad de la operación. Para tareas como analizar la arquitectura, crear un componente o actualizar la documentación, generalmente no necesito prescribir cada paso.

## Qué pasó al revisar 25 habilidades

Esta idea ya no es solo una hipótesis de edición. Revisamos individualmente las 25 habilidades que utilizamos con GPT-5.6 Sol.

Los archivos principales pasaron de 3.830 a 1.366 líneas, lo que supone una reducción de aproximadamente el 64% en nuestro conjunto de habilidades, no una reducción esperada para ningún repositorio.

Durante la revisión, eliminamos repeticiones, ejemplos redundantes, procedimientos obvios e instrucciones que controlaban excesivamente el razonamiento del modelo. Al mismo tiempo, conservamos:

- fuentes de la verdad;
- tecnologías obligatorias;
- límites de autorización;
- acciones destructivas y normas de seguridad;
- ajustes listos.

Mantenemos flujos de trabajo ordenados solo cuando la secuencia es importante. Los casos que quedan incluyen despliegues, commits y etiquetas de Nomad, entrenamiento de modelos y cambios con shadcn.

También mantuvimos referencias técnicas detalladas para Godot, shadcn y PostgreSQL, porque estas API y operaciones son lo suficientemente frágiles como para justificar la especificidad. En contraste, eliminamos ejemplos redundantes de la habilidad Obsidian.

La revisión también encontró un problema de seguridad: había credenciales reales en las habilidades de Wiki.js y Vaultwarden. Se han eliminado. Este hallazgo reforzó el criterio de que una habilidad debe ser corta, pero no puede perder restricciones o información de seguridad para acortarse.

## Lo que vale la pena hacer explícito

Reducir una habilidad no significa eliminar todo. Algunas instrucciones llevan información que el modelo no puede inferir de manera confiable.

### Restricciones

```text
Do not modify generated files.
```

### Fuente de la verdad

```text
The implementation is the primary source of truth.
```

### Decisiones específicas del proyecto

```text
Use shadcn/ui components instead of creating equivalent custom components.
```

### Definición de slack

```text
The task is complete only when DESIGN.md reflects the implemented UI.
```

Estas reglas son más valiosas que las guías genéricas como:

```text
Carefully analyze the project before making changes.
```

También mantendría ejemplos que codifican un requisito de producto, corrigen un error recurrente o evitan una ambigüedad conocida. El corte debe lograr la repetición y el procedimiento genérico, no el conocimiento del proyecto.

## Una regla simple

He estado usando esta heurística:

> Si elimino esta instrucción, un ingeniero competente todavía sabría lo que es el
> ¿Sí?

Si la respuesta es sí, probé la habilidad sin ella. Por ejemplo:

```text
Analyze the existing code carefully before making changes.
Make sure you understand the current architecture and conventions.
```

puede girar:

```text
Preserve the repository's existing architecture and conventions.
```

O bien, desaparece, dependiendo del contexto. La segunda versión contiene una restricción objetiva. La primera describe el comportamiento esperado.

## El riesgo de demasiada instrucción

Imagine una habilidad con 80 reglas. Tal vez cinco son fundamentales para el proyecto y el resto son recomendaciones, procedimientos genéricos, ejemplos y explicaciones. El modelo debe distinguir lo que es esencial de lo que es solo orientación.

En mi interpretación, una habilidad más pequeña puede funcionar mejor porque aumenta la relación señal-ruido:

```text
mais instrução ≠ mais controle
```

El límite de esta regla aparece cuando el pedido protege datos, una acción requiere aprobación, una tecnología es obligatoria o una excepción de proyecto contradice lo que el agente inferiría. En estos casos, la brevedad no compensa la pérdida de seguridad o precisión.

## El contexto del proyecto también necesita un límite

Solo pregunta:

```text
Analyze the entire repository before starting.
```

Prefiero una instrucción con fuentes, resultados esperados y criterios de detención:

```markdown
Review the current project context before starting implementation work.

Build an accurate mental model of the project using the repository itself as the primary source of truth.

Inspect the relevant project context, including when available:

- README and project documentation
- AGENTS.md, CLAUDE.md, DESIGN.md, PRD.md, SPEC.md, ADRs, and similar context files
- repository structure
- configuration and dependency files
- existing implementation patterns
- tests and validation tooling
- recent changes when they materially help explain the current state

Determine:

- what the project does
- its current architecture
- important conventions and constraints
- the relevant domain model
- existing decisions that should be preserved
- the likely impact area of the requested work

Do not modify files during this review.

Avoid exhaustive repository exploration when the relevant context is already clear.

Treat implemented code and explicit project decisions as stronger evidence than assumptions or generic best practices.

After reviewing the context, proceed with the requested task using the project's existing architecture and conventions.

If you discover a material ambiguity, contradiction, or risk that affects the implementation, surface it before making an irreversible decision.
```

La parte más importante para mí es:

```text
Avoid exhaustive repository exploration when the relevant context is already clear.
```

Crea un criterio de detención. "Comprender el proyecto" no significa "leer todos los archivos del repositorio".

## Un aviso para revisar las habilidades antiguas

También empecé a utilizar el propio agente para modernizar mis habilidades:

```markdown
Review the existing AI skill for use with GPT-5.6 Sol.

Preserve the skill's intent, important constraints, sources of truth, and definition of done.

Identify and remove instructions that are unnecessarily verbose, repetitive, procedural, obvious, or that over-specify how the model should reason or execute the task.

Prefer declarative instructions that define:

- purpose
- when the skill applies
- sources of truth
- required outcomes
- constraints
- definition of done

Keep workflows only when execution order is materially important.

Preserve explicit rules for:

- safety or irreversible actions
- files or areas that must not be modified
- required technologies or conventions
- authoritative project sources
- non-obvious decisions
- output requirements

Consolidate duplicate or overlapping instructions.

Remove examples when the rule is already clear without them. Keep examples only when they prevent a likely ambiguity or recurring failure mode.

Do not add generic best practices unless they are necessary to the skill's specific purpose.

Prefer outcome-oriented instructions over step-by-step prompting.

The revised skill should be shorter, clearer, and easier for the model to prioritize without losing important behavior.

When finished, provide:

1. the revised skill
2. a brief summary of what was removed, consolidated, or preserved
3. any instruction you intentionally kept despite its verbosity, and why
```

Para una revisión más agresiva, añado:

```text
Assume GPT-5.6 Sol is competent by default.

Instruct only where project-specific behavior, constraints, or outcomes differ from what a capable coding agent would reasonably infer.
```

## Las habilidades como contexto operativo

He estado pensando cada vez menos en las habilidades de IA como programas para controlar un LLM. Se parecen más al contexto operativo. Para tareas generales, supongo que el modelo puede analizar código, identificar patrones, navegar por un repositorio, comparar alternativas y descomponer problemas.

La habilidad debe agregar lo que él no sabe:

```text
como este projeto funciona
quais decisões já foram tomadas
quais restrições existem
qual fonte é autoritativa
o que não deve mudar
como sabemos que o trabalho terminou
```

El principio que estoy adoptando es:

> **Las habilidades describen la intención, las limitaciones, las fuentes de la verdad y el estado de ejecución.
> el modelo posee la estrategia de ejecución.**

O, en forma más corta:

> **No le enseñes al agente a pensar cuando sea suficiente decir lo que debe ser.
>respetado.**

Mi expectativa es que muchas habilidades creadas para generaciones anteriores pueden ser entre 30% y 60% más pequeñas sin perder capacidad. Este rango es una estimación de revisión, no un resultado medido.

Empezaría con una habilidad que ya funciona, eliminaría un grupo de instrucciones a la vez y repetiría las mismas tareas. El criterio no es terminar con el archivo más pequeño. Se trata de preservar el resultado, los límites y la seguridad utilizando menos contexto y menos microgestión.
