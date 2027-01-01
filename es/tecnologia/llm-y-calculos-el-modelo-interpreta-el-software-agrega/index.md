# El modelo interpreta la pregunta y el software hace la suma

Published: 2026-08-20
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/llm-y-calculos-el-modelo-interpreta-el-software-agrega/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/o-llm-pode-decidir-o-calculo-nao-deveria-ser-a-calculadora/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-10-21
Tags: Agentes de IA, LLM, Ingeniería de software, Fiabilidad, Orquestación

---

En los dos primeros textos, organicé la arquitectura en torno a tres conceptos:

**Agent decide.**

**Crew colabora.**

**Flow controla la ejecución.**

Quedaba una responsabilidad por hacer explícita.

**El software hace cumplir las reglas.**

Llegué a esa conclusión al analizar un agente financiero. La herramienta devolvió decenas de filas y el modelo sumó los importes en texto libre. La misma pregunta sobre la misma cuenta dio seis totales distintos en seis intentos. Los seis eran incorrectos.

¿Qué significa «no vencido»? ¿Se incluye el día de hoy? ¿Qué ocurre al llegar al límite de paginación? Son reglas que deben quedar claras en el contrato de la herramienta. Añadir más agentes a Crew no las resuelve.

## Cuando los datos son correctos y la conclusión es incorrecta

Imagina una herramienta que devuelve exactamente los registros financieros solicitados, sin perder una sola fila.

El agente recibe estos importes.

```text
10
20
30
```

Ahora tiene que responder al usuario. Si hace la suma en texto libre, podría devolver `60` en un intento, `50` en otro y `70` en un tercero.

El ejemplo es deliberadamente pequeño. El punto no es la dificultad de la suma. Esta es la propiedad esperada:

**misma entrada, misma salida.**

Eso es un `Deterministic Step`.

Para sumar, contar, comparar, ordenar o aplicar una regla de fechas necesito código que pueda ejecutar, probar y auditar.

## Por qué repetir el cálculo no sirve para verificarlo

Es tentador corregir una respuesta incorrecta con:

> inténtalo de nuevo.

Pero una nueva generación es otra inferencia, puede producir otro número sin crear ninguna relación fiable con el resultado anterior.

Tampoco es suficiente agregar una frase:

```text
LLM calcula
    ↓
LLM confere
    ↓
✓ validado
```

El segundo LLM puede criticar la explicación, pero no tiene una fuente independiente para probar la aritmética. El sello ha cambiado; la naturaleza del proceso no.

## El modelo puede decidir lo que necesita ser calculado

Esto no significa eliminar el LLM del proceso. La pregunta:

> ¿Cuál es el importe total pendiente que aún no ha vencido?

puede convertirse en una intención estructurada:

```json
{
  "status": "open",
  "due_date": {"greater_than_or_equal": "today"},
  "operation": "sum",
  "field": "original_amount"
}
```

Interpretar variaciones como “¿qué queda por pagar?” o “¿cuál es mi exposición hasta fin de mes?” es una parte semántica del problema. El modelo puede proponer el filtro, el período, el campo y la operación.

Pero este resultado sigue siendo una propuesta. Antes de ejecutarse, el software debe validar el esquema, limitar los campos y operaciones permitidos y aplicar la regla de negocio para las fechas. El LLM no debe decidir solo si "hoy" ingresa al conjunto de elementos no vencidos.

Después de eso, el runtime ejecuta:

```text
SUM(original_amount)
```

y devuelve un resultado estructurado para que el LLM lo explique.

## La herramienta no tiene que ser una función para cada oración

Una interfaz componible puede mantener la flexibilidad sin delegar la aritmética al modelo:

```text
aggregate(
    dataset="payments",
    filters={
        status: "open",
        due_date: >= today
    },
    group_by=["due_date"],
    metrics=[
        count(),
        sum("original_amount")
    ]
)
```

El agente decide los parámetros que coinciden con la intención. La herramienta valida y ejecuta. El resultado puede incluir recuento, total, agrupaciones, intervalo de fechas, indicación de truncamiento e identificadores para las fuentes utilizadas.

Esta división le permite responder muchas preguntas sin crear una función especial para cada frase de usuario.

## Qué reglas debe especificar el contrato de la herramienta

El caso que dio origen a esta serie me hizo ver que, además de dar acceso a la base de datos, la herramienta tiene que explicar qué representan los datos que devuelve.

Al menos comprobaría:

- cómo se definen «abierto», «vencido» y «no vencido»;
- qué zona horaria y qué fecha del servidor determinan el valor de `today`;
- si el día actual está incluido o no en cada filtro;
- qué campo monetario puede agregarse;
- si la respuesta se truncó debido al límite de páginas;
- cómo sabe quien hace la consulta que quedan registros por recuperar;
- qué resumen calculado de forma determinista acompaña a las filas devueltas.

Si el límite de la herramienta se excede silenciosamente, el cálculo puede ser correcto para las filas recibidas y incorrecto para el conjunto que el usuario solicitó. El modelo no debería tener que deducir esto mirando una lista parcial.

## Cuando la pregunta va más allá de la agregación

Algunas preguntas piden transformaciones más abiertas:

> Elimina los tres pagos más grandes, compara las dos quincenas y calcula cómo cambia la concentración.

Una alternativa es dejar que LLM defina una transformación limitada y ejecute el código en un sandbox:

```text
LLM define transformação
        ↓
validação de schema e permissões
        ↓
sandbox executa código
        ↓
resultado estruturado
        ↓
LLM explica
```

Sandboxing no transforma automáticamente el código generado en código de confianza. Necesita límites de recursos, acceso restringido a datos, operaciones permitidas, tiempo máximo y grabación de ejecución. La elección depende del impacto de la operación y del entorno en el que se ejecute.

## Cómo hacer cumplir una regla en el código

Pensemos en esta instrucción.

> Si los resultados no coinciden, detente.

Puedo incluirla en el prompt. También puedo aplicarla en Flow mediante código.

```text
if result != deterministic_result:
    stop()
```

Son mecanismos diferentes. El primero es la guía que el modelo puede interpretar. El segundo es una condición del sistema.

Cuanto mayor sea el impacto de una operación, más me interesa que el código haga cumplir las reglas de autorización, límites de importe, idempotencia, coherencia, reintentos, parada y escalado.

## Cuándo pedir una revisión humana

La automatización no tiene que significar que cada excepción será resuelta por el modelo.

Si una validación falla, dos fuentes divergen, un cambio tiene un alto impacto o el resultado no se puede explicar con los datos disponibles, Flow puede abortar:

```text
situação normal
      ↓
automação

situação excepcional
      ↓
revisão humana
```

Esto no es un defecto en la arquitectura, es la consecuencia de reconocer que el proceso tiene estados en los que la evidencia no apoya una decisión automática.

## Cómo encajan las piezas

Después de esta serie, el modelo mental que estoy usando es:

```text
                    FLOW
             controla o processo
                    │
       ┌────────────┼────────────┐
       ↓            ↓            ↓
     AGENT        CÓDIGO        CREW
     decide       garante      colabora
       │                           │
       ↓                           ↓
     SKILLS                     AGENTS
       │                           │
       ↓                           ↓
     TOOLS                      TOOLS
```

Todo esto se debe a los permisos, la observabilidad, los límites y la intervención humana. No hay una sola pieza responsable de asegurar todo el sistema.

Cuando diseño el siguiente agente, trato de responder primero:

1. ¿Qué parte de la entrada es ambigua?
2. qué decisión necesita juicio;
3. qué operación debe ser repetible;
4. qué evidencia valida el resultado;
5. quién o qué interrumpe el proceso cuando esta evidencia no aparece.

Dejaría que el modelo interpretara la pregunta y eligiera los parámetros. Para comprobar la respuesta, quiero repetir el cálculo con los mismos datos y reglas sin volver a preguntarle al modelo.
