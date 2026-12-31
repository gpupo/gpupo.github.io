# Flow por fuera. Cuándo usar un agente solo, fan-out o Crew

Published: 2026-08-20
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/flow-por-fuera-cuando-usar-un-agente-solo-fan-out-o-crew/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/flow-por-fora-agents-onde-autonomia-agrega/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-15
Tags: Agentes de IA, Arquitectura de software, Orquestación, Flow, Crew

---

En [el primer texto de esta serie](/es/tecnologia/agent-decide-crew-colabora-y-flow-orquesta-los-sistemas-con-ia/), propuse una separación:

**El agente es autonomía, la tripulación es colaboración, el flujo es orquestación.**

Esta distinción es útil cuando una pregunta aparentemente simple comienza a confundir responsabilidades.

Considere:

> ¿Cuánto tengo pendiente y aún no se me debe?

Para responder, el sistema puede necesitar interpretar el significado de “no vencido”, definir el período, consultar los registros, calcular el total, validar los datos y componer la respuesta.

Es posible poner todo dentro de un agente. Posibilidad, sin embargo, no decide si se trata de una buena frontera.

## El flujo controla el camino

Empezaría por describir el proceso sin elegir una biblioteca:

```text
Flow

├── interpretar intenção
├── validar parâmetros
├── consultar dados
├── calcular
├── validar
├── analisar contexto
└── comunicar
```

Luego asignaría una implementación a cada paso:

```text
interpretar_intencao  → LLM ou Agent
validar_parametros    → código
consultar_dados       → Tool / API
calcular              → código
validar               → código
analisar_contexto     → Agent ou Crew
comunicar             → LLM
```

El flujo no es “la parte determinista”. Es el lugar donde el orden, las dependencias, las excepciones y las reglas de detención son visibles. Dentro de él puede haber etapas probabilísticas y deterministas.

## Pregunta simple: Agente solo

Si la pregunta pertenece claramente a un solo dominio, llamaría directamente al experto:

```text
Flow
  ↓
Agent especializado
  ↓
verificação
  ↓
resposta
```

No hay ninguna razón automática para crear una tripulación. El agente puede interpretar la solicitud y pedir a la herramienta los datos necesarios. Flow aún mantiene la verificación y decide qué hacer si falla.

Esta ruta también reduce el coste de una decisión innecesaria: un gerente no necesita elegir entre expertos que no tienen relación con la pregunta.

## Pregunta combinada: fan-out y fan-in

Ahora imagine:

> ¿Cómo se relacionan mis próximos pagos con la previsión de efectivo para el período?

Hay al menos dos dominios. Un equipo podría ser una opción, pero primero preguntaría si los agentes necesitan hablar o delegar entre sí.

Si cada análisis se puede hacer de forma independiente, Flow puede coordinar el trabajo:

```text
                         Flow
                          │
                  ┌───────┴───────┐
                  ↓               ↓
             Agent Caixa     Agent Pagamentos
                  │               │
                  └───────┬───────┘
                          ↓
                         merge
                          ↓
                       análise
```

A este diseño lo llamaría fan-out/fan-in: el proceso distribuye las piezas, espera los resultados y los reúne. Los agentes trabajan en paralelo, pero no necesitan ser presentados como un equipo si no hay colaboración entre ellos.

`merge` también necesita un contrato. El flujo debe saber qué campos necesita devolver cada agente, cómo representar los datos faltantes y qué hacer cuando uno de los análisis falla.

## Recomendación de solución: Tripulación

La tripulación aparece cuando la investigación cambia dependiendo de las contribuciones de los expertos.

Considere:

> ¿Qué alternativas tenemos para reducir la presión financiera de las próximas semanas?

Un agente responsable de las soluciones puede decidir qué alternativas evaluar:

```text
Crew Soluções

        Manager
           │
     decide e delega
     ┌─────┼─────┐
     ↓     ↓     ↓
  Agent A Agent B Agent C
```

Aquí hay una razón concreta para la tripulación: delegación dinámica. Un experto puede elegir una combinación de artistas y utilizar el resultado de un análisis para guiar al siguiente.

En la propuesta que motivó esta serie, este fue el caso más claro de colaboración. El diseño, aún no probado en producción, separa el lugar donde Crew parece necesario de los caminos que pueden ser coordinados por Flow.

## Auditoría cualitativa y verificación fáctica

El mismo cuidado se aplica a un auditor agente.

Un auditor puede evaluar:

- si la conclusión es coherente con los datos presentados;
- si la recomendación respeta las restricciones;
- si se ignora alguna premisa;
- si hay una contradicción o problema de comunicación.

Esto es diferente de comprobar:

```text
40 registros somam 985626.84?
```

Para esta pregunta usaría:

```text
sum(records) == reported_total
```

Mi recomendación es dejar la auditoría cualitativa en el Agente y la verificación computable en el código. Un segundo LLM puede producir una crítica útil, pero no es una fuente independiente de la suma que hizo el primer LLM.

## Las reglas de detención también pertenecen a Flow

Cuando se cuestiona una respuesta, “intentar de nuevo” no debería ser toda la política:

```text
novo resultado
    ↓
nova contestação
    ↓
outro resultado
```

El flujo puede convertir el caso en una regla explícita:

```text
resultado divergiu?
       ↓
recalcular por caminho determinístico
       ↓
continua divergindo?
   ┌───────┴───────┐
  não             sim
   ↓               ↓
seguir        interromper
                  ↓
            revisão humana
```

Una discrepancia de hecho no debe tratarse como una invitación a dibujar un nuevo número, sino que necesita una nueva consulta, un cálculo independiente o una interrupción.

## El riesgo que introduce el flujo

La separación de rutas también crea un nuevo punto de fallo: el clasificador de intención. Si envía una pregunta combinada a un agente en solitario, la respuesta puede aparecer completa y dejar un dominio fuera.

Yo probaría este límite antes de afirmar que el nuevo diseño mejoró el sistema. Un pequeño conjunto ayuda: frasear variaciones para la misma pregunta, cuentas con diferentes volúmenes y casos que requieren paginación. El criterio no solo sería una respuesta correcta; También estaría dirigiendo cada caso al camino que puede responderlo completamente.

El flujo en el exterior no es una defensa contra los agentes, es una forma de reservar autonomía para las decisiones que lo requieran y mantener el proceso observable cuando las piezas comienzan a interactuar.

En [tercer texto](/es/tecnologia/llm-y-calculos-el-modelo-interpreta-el-software-agrega/), me ocupo de la frontera más concreta de esta arquitectura: el LLM puede decidir qué cálculo debe ocurrir, pero no debería ser la calculadora.
