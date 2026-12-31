# LLM y cálculos: el modelo interpreta, el software agrega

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

**El agente decide.**

**La tripulación colabora.**

**Controles de flujo.**

Falta una capa que no debería estar implícita:

**garantías de software.**

Esta conclusión se obtuvo de un análisis de caso de un agente financiero. La herramienta devolvió registros, pero el modelo recibió docenas de líneas e hizo la suma en texto libre. La misma pregunta, repetida seis veces para la misma cuenta, generó seis valores diferentes; ninguno era correcto.

El problema no era solo de estilo de respuesta. La definición de “no caducado”, el tratamiento de la fecha actual y el límite de paginación también debían incluirse en el contrato de la herramienta. Estos puntos pertenecían a la capa de datos y ejecución, no al número de agentes dentro de Crew.

## Cuando los datos son correctos y la conclusión es incorrecta

Imagine una herramienta que consulta registros financieros. No falla, no pierde líneas y devuelve los datos que solicitó.

Luego el agente recibe:

```text
10
20
30
```

si el modelo calcula en texto, una ejecución podría producir una respuesta al usuario. `60`, otro `50`, Y un tercio `70`.

El ejemplo es deliberadamente pequeño. El punto no es la dificultad de la suma. Esta es la propiedad esperada:

**misma entrada, misma salida.**

Eso es un `Deterministic Step`.

Una suma, un recuento, una comparación, una regla de pedido y una regla de fecha no necesitan creatividad. Necesitan una implementación que se pueda ejecutar, probar y auditar.

## El reintento no es verificación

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

> ¿Cuánto tengo pendiente y aún no se me debe?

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

## El contrato de la herramienta debe cargar las reglas

El caso que motivó esta serie mostró por qué una herramienta no es solo el acceso al banco. También necesita explicar el contrato de datos.

Al menos comprobaría:

- ¿Cuál es la definición de “abierto”, “vencido” y “no vencido”?
- qué zona y qué fecha del servidor representan `today`;
- si el día actual está incluido o no en cada filtro;
- qué campo monetario puede agregarse;
- si la respuesta se truncó debido al límite de páginas;
- cómo el consumidor descubre que los registros aún existen;
- que acompaña a las filas devueltas.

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

## La barandilla no debería ser solo una frase

Considere la instrucción:

> si hay desacuerdo, no continúe.

Puede estar en el prompt. También puede existir en Flow y en el código:

```text
if result != deterministic_result:
    stop()
```

Son mecanismos diferentes. El primero es la guía que el modelo puede interpretar. El segundo es una condición del sistema.

Cuanto mayor sea el impacto de una operación, más prefiero que la regla importante sea ejecutable: límite de valor, autorización, idempotency, consistencia, reintento, parada y escalada.

## El lugar del humano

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

## El dibujo completo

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

El LLM puede decidir el cálculo que representa la intención del usuario. La ejecución del cálculo, sin embargo, debe estar en una capa que no necesite ser improvisada.
