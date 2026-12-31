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

**Agent aporta autonomía, Crew permite colaborar y Flow orquesta el proceso.**

Una pregunta aparentemente sencilla basta para ver por qué separo esas responsabilidades.

Por ejemplo,

> ¿Cuál es el importe total pendiente que aún no ha vencido?

Para responder, el sistema puede necesitar interpretar el significado de “no vencido”, definir el período, consultar los registros, calcular el total, validar los datos y componer la respuesta.

Podría encargarle todo a un solo Agent. Antes de hacerlo, me preguntaría qué decisiones quiero dejar en sus manos.

## Cómo dirige Flow cada consulta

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

En Flow puedo ver el orden de los pasos, sus dependencias, las excepciones y las reglas de parada. En el mismo proceso caben pasos probabilísticos y deterministas.

## Un solo Agent para una pregunta sencilla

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

El Agent puede interpretar la pregunta y pedirle los datos a la Tool. Flow se encarga de verificar el resultado y decidir qué hacer si falla la comprobación. Hasta aquí no veo motivo para crear una Crew.

También me ahorro una decisión. Si ya sé qué especialista puede responder, ¿para qué pedirle a un gestor que elija entre varios?

## Pregunta combinada: fan-out y fan-in

Ahora cambiemos la pregunta.

> ¿Cómo afectan mis próximos pagos a la previsión de tesorería del periodo?

Aquí intervienen al menos dos áreas. Antes de crear una Crew, preguntaría si los agentes necesitan hablar entre sí o delegar trabajo unos en otros.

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

A esto lo llamaría fan-out/fan-in. Flow reparte el trabajo, espera a que terminen los análisis y reúne los resultados. Los agentes pueden trabajar en paralelo sin colaborar entre sí.

La operación `merge` también necesita un contrato. Flow debe saber qué campos devuelve cada agente, cómo representar los datos que faltan y qué hacer si falla uno de los análisis.

## Cuándo usaría una Crew para recomendar una solución

Me plantearía usar una Crew si la aportación de cada especialista cambia el rumbo de la investigación.

Por ejemplo,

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

Aquí sí veo una razón para usar Crew. Un especialista puede decidir en quién delegar cada parte del trabajo y usar el resultado de un análisis para orientar el siguiente.

Era el ejemplo más claro de colaboración en la propuesta que dio origen a esta serie. El diseño, que aún no se había llevado a producción, separaba ese caso de las consultas que Flow podía coordinar por su cuenta.

## Auditoría cualitativa y verificación fáctica

Aplico el mismo criterio cuando encargo la revisión a un agente.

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

Dejaría la revisión cualitativa al agente y las comprobaciones que se pueden calcular al código. Un segundo LLM puede aportar una crítica útil, pero carece de una fuente independiente para verificar la suma.

## Las reglas de detención también pertenecen a Flow

Cuando se cuestiona una respuesta, “intentar de nuevo” no debería ser toda la política:

```text
novo resultado
    ↓
nova contestação
    ↓
outro resultado
```

En Flow puedo hacer explícita la regla de parada.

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

Si las cifras no coinciden, necesito volver a consultar los datos, repetir el cálculo por una vía independiente o detener el proceso. Pedirle otra cifra al modelo no resuelve la discrepancia.

## Qué riesgo introduce Flow

El clasificador de intenciones se convierte en otro punto de fallo. Si envía una consulta que abarca dos áreas a un solo especialista, la respuesta puede parecer completa aunque omita una de ellas.

Antes de afirmar que el diseño mejora el sistema, probaría varias formas de plantear la misma pregunta, cuentas con distintos volúmenes de datos y casos que exigen paginación. Además de comprobar la respuesta, miraría si el clasificador eligió una ruta capaz de resolver la consulta entera.

Al dejar la coordinación en manos de Flow, puedo seguir el proceso cuando interactúan varios componentes y reservar la autonomía para las decisiones que la requieren.

En [el tercer artículo de la serie](/es/tecnologia/llm-y-calculos-el-modelo-interpreta-el-software-agrega/), me ocupo de la frontera más concreta de esta arquitectura: el LLM puede decidir qué cálculo debe ocurrir, pero no debería ser la calculadora.
