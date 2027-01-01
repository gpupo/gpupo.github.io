# Cómo uso Langfuse v4 para convertir trazas en pruebas para la próxima versión

Published: 2026-08-17
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/como-usar-langfuse-v4-para-transformar-trazas-en-pruebas-para-la-proxima-version/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/langfuse-2026q3-observabilidade-avaliacao-engenharia-sistemas-ia/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Langfuse, Observabilidad, Evaluación de IA, OpenTelemetry, Ingeniería de software, Agentes de IA

---

Poner una aplicación LLM en producción rápidamente conduce a preguntas que un registro de E / S no responde bien:

<figure class="editorial-photo">
  <img src="/assets/images/langfuse-2026q3-observabilidade-avaliacao-engenharia-sistemas-ia/software-testing.webp" alt="Los participantes trabajan en ordenadores en filas de mesas en un gran salón." width="1280" height="853" loading="lazy" decoding="async">
  <figcaption>La competencia de pruebas de software TestingCup 2016 en Katowice, Polonia. Radosław Smilgin / <a href="https://commons.wikimedia.org/wiki/File:TestingCup-Polish-Championship-in-Software-Testing-Katowice-2016.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

- qué tipo de producto y qué modelo produjo la respuesta;
- donde la mayor parte del coste y la latencia fue;
- a qué herramienta decidió llamar el agente;
- si el cobrador trajo los documentos apropiados;
- qué versión de la aplicación estaba activa;
- si la respuesta fue buena y, cuando no lo fue, qué parte falló.

Aquí es donde uso Langfuse. El proyecto se presenta como un *código abierto* Plataforma de ingeniería de IA que reúne rastreo, métricas, administración de solicitudes, evaluaciones, conjuntos de datos y experimentos. Estas capacidades se documentan en [repositorio oficial](https://github.com/langfuse/langfuse) y [descripción del producto](https://langfuse.com/docs).

El punto que me interesa no es solo ver una llamada al modelo, sino que se trata de rastrear el comportamiento de una aplicación de IA como un sistema de software y transformar los fallos observados en casos reproducibles para la próxima versión.

Este texto es un clip del 17 de agosto de 2026. Los ejemplos siguen los conceptos de Langfuse v4 y la API Python SDK v4 actual. No son una aplicación completa: funciones como `search_documents()` y `generate_answer()` pertenecen al sistema que se está instrumentando. Como SDK cambian, vale la pena comprobar la guía de migración [Python v3 a v4](https://langfuse.com/docs/observability/sdk/upgrade-path/python-v3-to-v4) antes de copiar un fragmento a otra versión.

## El problema aparece cuando la aplicación se convierte en un sistema

Una llamada aislada puede ser representada así:

```text
usuário → prompt → LLM → resposta
```

La grabación de entradas, salidas, tokens y latencias resuelve gran parte de la investigación en este caso. Un agente real tiende a agregar otros límites:

```text
request
└── agent
    ├── retriever
    ├── generation
    ├── tool → API externa
    ├── outro agent
    │   ├── retriever
    │   └── generation
    ├── guardrail
    └── resposta
```

La respuesta final puede ser incorrecta incluso cuando la generación funcionó como se esperaba. El retriever puede haber elegido el documento incorrecto, la herramienta puede haber recibido argumentos incorrectos, la API externa puede haber devuelto datos incompletos o la barandilla puede haber cambiado la salida.

Sin el árbol entero, todo esto tiende a aparecer como “el modelo falló”. Con el árbol, la investigación comienza en el paso que produjo el comportamiento.

## Qué registran una observación, una traza y una sesión

El [modelo de datos de Langfuse](https://langfuse.com/docs/observability/data-model) organiza la telemetría en tres niveles.

```text
session
└── trace
    ├── observation
    ├── observation
    └── observation
```

Una **observación** registra un paso del trabajo, como generar texto, llamar a una herramienta, recuperar información o evaluar una respuesta. Las observaciones pueden anidarse.

Una **traza** agrupa las observaciones de una operación lógica, como procesar un mensaje. Una **sesión** puede reunir varias trazas relacionadas, por ejemplo, los turnos de una conversación.

Los [tipos de observación](https://langfuse.com/docs/observability/features/observation-types) incluyen `generation`, `agent`, `tool`, `chain`, `retriever`, `evaluator`, `embedding`, `guardrail`, `span` y `event`. El tipo determina qué puedo analizar. Una observación de tipo `generation` incluye el modelo, el consumo y el coste. Si filtro por `tool`, puedo comprobar qué herramienta eligió el agente y qué argumentos le pasó.

Un árbol útil conserva el vocabulario de la aplicación:

```text
customer-support-agent
├── retriever: search-documentation
├── generation: analyze-question
├── tool: billing-api
├── generation: compose-answer
└── guardrail: validate-output
```

## La instrumentación manual necesita contar la misma historia

El primer paso es instalar el SDK y configurar las credenciales. Para Langfuse Cloud, la URL depende de la región; en su propia instalación, apunta a la instancia local.

```bash
python -m pip install --upgrade langfuse

export LANGFUSE_SECRET_KEY="sk-lf-..."
export LANGFUSE_PUBLIC_KEY="pk-lf-..."
export LANGFUSE_BASE_URL="https://cloud.langfuse.com"
```

El ejemplo que sigue indica un flujo pequeño pero coherente. El contexto se propaga antes de abrir la raíz de observación; la recuperación y generación aparecen como niños. El código registra el número de documentos, no su contenido completo, una opción que debe revisarse de acuerdo con la política de datos y la necesidad de depuración.

```python
from langfuse import get_client, propagate_attributes

langfuse = get_client()

with propagate_attributes(
    user_id=user_id,
    session_id=session_id,
    environment="production",
    version=RELEASE,
    tags=["customer-support"],
):
    with langfuse.start_as_current_observation(
        as_type="agent",
        name="answer-user",
        input={"question": question},
    ) as agent:
        with langfuse.start_as_current_observation(
            as_type="retriever",
            name="search-knowledge-base",
            input={"query": question},
        ) as retrieval:
            documents = search_documents(question)
            retrieval.update(
                output={"documents_found": len(documents)}
            )

        with langfuse.start_as_current_observation(
            as_type="generation",
            name="compose-answer",
            model=MODEL,
            input={
                "question": question,
                "document_count": len(documents),
            },
        ) as generation:
            answer = generate_answer(question, documents)
            generation.update(output={"answer": answer})

        agent.update(output={"answer": answer})

langfuse.flush()
```

Usando `start_as_current_observation()` mantiene activo el contexto OpenTelemetry y hace que los hijos hereden del padre. Esta es la forma principal descrita en [guía oficial de instrumentación](https://langfuse.com/docs/observability/sdk/instrumentation). En procesos cortos, `flush()` evita terminar antes de enviar eventos pendientes; Las aplicaciones de servidor normalmente permiten que el SDK recopile y envíe eventos en segundo plano.

## Las integraciones automáticas y OpenTelemetry pueden coexistir

Cuando la aplicación utiliza directamente el SDK Python de OpenAI, el envoltorio Langfuse conserva una interfaz familiar y crea la generación:

```python
from langfuse.openai import openai

completion = openai.chat.completions.create(
    name="support-answer",
    model=MODEL,
    messages=[
        {
            "role": "system",
            "content": "Answer using the provided context.",
        },
        {"role": "user", "content": question},
    ],
)
```

Los parámetros de integración y soporte están en [libro de cocina oficial para OpenAI](https://langfuse.com/guides/cookbook/integration_openai_sdk). Si la llamada se produce dentro de una observación activa, entra en ese árbol en lugar de estar aislada.

En LangChain, `CallbackHandler` transforma eventos de marco en observaciones. La instrumentación manual sigue siendo útil para agregar unidad de dominio que el marco no conoce:

```python
from langfuse import propagate_attributes
from langfuse.langchain import CallbackHandler

handler = CallbackHandler()

with propagate_attributes(
    user_id=user_id,
    session_id=session_id,
    environment="production",
    version=RELEASE,
):
    response = chain.invoke(
        {"question": question},
        config={"callbacks": [handler]},
    )
```

Los [guía de inicio de observabilidad](https://langfuse.com/docs/observability/get-started) Debe tenerse cuidado de no asumir que la instrumentación automática producirá, por sí sola, el mejor árbol para el dominio.

Los SDK actuales se basan en OpenTelemetry. Esto le permite mantener Langfuse en la capa de IA especializada y otra pila para HTTP, banca, CPU, colas e infraestructura:

```text
                    aplicação
                        │
              contexto OpenTelemetry
                 ┌──────┴──────┐
                 ↓             ↓
          observabilidade    Langfuse
            tradicional
          HTTP · DB · CPU    LLM · agent
          filas · infra      tools · evals
```

No significa que todos los tramos deben ir a todos los destinos. El SDK tiene filtros por alcance de instrumentación y la selección necesita equilibrar la capacidad de diagnóstico, el ruido y el costo. [La documentación avanzada de recursos](https://langfuse.com/docs/observability/sdk/advanced-features) explica el filtrado, el muestreo y el aislamiento de los proveedores de OpenTelemetry.

## El contexto transforma el volumen en diagnóstico

Millones de trazas solo permiten la comparación cuando llevan dimensiones consistentes, como usuario, sesión, entorno, versión, función y agente o versión de solicitud.

Estos atributos permiten preguntas que importan a la operación:

- qué versión comenzó a producir más errores;
- qué característica concentra el coste o la latencia;
- qué trazas pertenecen a la misma sesión;
- cómo se comporta un agente en el entorno;
- cuánto consume una conversación o un inquilino.

El `propagate_attributes()` utilizado en el ejemplo es el mecanismo actual para propagar `user_id`, `session_id`, `version`, `tags`, `metadata` y `environment`.La [instrumentation documentation](https://langfuse.com/docs/observability/sdk/instrumentation) señala que `environment` es un atributo de primera clase en el SDK de Python, no solo una clave arbitraria en metadatos.

Langfuse puede recibir el uso y el costo del proveedor o inferirlos de la definición del modelo; Los valores enviados tienen prioridad. [Documentación de tokens y costos](https://langfuse.com/docs/observability/features/token-and-cost-tracking) también advierte que los depósitos superpuestos pueden contar tokens dos veces.

La latencia debe desglosarse por la misma razón. Los números a continuación son ilustrativos, no una medición de este proyecto:

| Paso | Latencia ilustrativa |
| --- | ---: |
| recuperación | 400 ms |
| generación 1 | 1.800 ms |
| herramienta HTTP | 4.700 ms |
| generación 2 | 900 ms |
| validación | 200 ms |

«El agente tardó ocho segundos» describe el síntoma. El árbol muestra por dónde empezar a investigar.

## Observar todavía no te dice si la respuesta fue buena

Una respuesta puede llegar rápido, costar poco y ser incorrecta aunque no haya fallado ninguna llamada. Por eso relaciono cada traza con la evaluación de la respuesta.

Langfuse guarda los resultados de las evaluaciones como **puntuaciones**. Pueden proceder de los usuarios, de una revisión humana, de código, de un LLM que actúa como juez o de otro proceso. Puedo asociarlas a una traza, una observación, una sesión o una ejecución sobre un conjunto de datos. La [documentación sobre puntuaciones](https://langfuse.com/docs/evaluation/scores/overview) distingue valores numéricos, categóricos, booleanos y de texto.

En lugar de un solo “bueno” o “malo” para toda la carrera, puedo separar:

| Objetivo | Ejemplo de señal | Pregunta contestada |
| --- | --- | --- |
| retriever | `retrieval_relevance` | ¿Los documentos apoyan la respuesta? |
| herramienta | `tool_selection` | ¿El agente eligió la operación correcta? |
| generación | `answer_correctness` | ¿El outlet respondió a la solicitud? |
| trace | `user_satisfaction` | ¿El resultado final sirvió al usuario? |

Una mala respuesta puede venir de una buena generación apoyada por el documento equivocado. Una sola puntuación ocultaría esta diferencia.

## Cuánto peso darle a la puntuación de un LLM

Un juez recibe una entrada, salida, contexto y rúbrica, y devuelve una puntuación con una justificación. [LLM-as-a-Judge documentation](https://langfuse.com/docs/evaluation/evaluation-methods/llm-as-a-judge) permite aplicar evaluadores a observaciones de producción o experimentos con conjuntos de datos.

Esto ayuda a evaluar el volumen, pero evitaría convertir al Juez en un árbitro absoluto. Utilizo tres señales con diferentes autoridades:

| Señal | Dónde ayuda | Limitación principal |
| --- | --- | --- |
| regla determinista | schema, regex, campos y contratos objetivos | solo demuestra la regla implementada |
| LLM como juez | criterios semánticos y revisión a escala | puede reproducir sesgos y estar en desacuerdo con los expertos |
| evaluación humana | decisión contextual y casos de alto impacto | cuesta tiempo y no escala de la misma manera |

[Colas de anotación](https://langfuse.com/docs/evaluation/evaluation-methods/annotation-queues) organizan la revisión manual de trazas, observaciones o sesiones y permiten a los expertos añadir puntuaciones, comentarios y resultados corregidos.

En otro post, mostré [cómo uso Langfuse con LLM-as-a-Judge sin tratar la puntuación como verdad](/es/tecnologia/como-uso-langfuse-con-llm-como-juez-sin-tratar-una-puntuacion-como-verdad/). Hay una ejecución observada, números reales, diferencias entre dos proyectos y las razones por las que Judge todavía no funciona como una puerta. Este texto tiene otro papel: organizar las piezas de la plataforma y el bucle que pueden formar.

## Cómo relaciono el conjunto de datos, el experimento y el prompt

Un caso interesante encontrado en producción puede dejar de ser solo un incidente y entrar en el conjunto de evaluación permanente:

```text
falha em produção
      ↓
trace + análise
      ↓
dataset item
      ↓
experiment
      ↓
proteção contra regressão
```

Los [guía de conjuntos de datos](https://langfuse.com/docs/evaluation/experiments/datasets) define cada conjunto de datos como una colección de entradas y, opcionalmente, salidas esperadas. [Modelo de evaluación](https://langfuse.com/docs/evaluation/core-concepts) combina estos elementos con una tarea, métodos de evaluación y una ejecución de experimento.

El mismo conjunto de datos le permite comparar solicitudes de agentes, modelos, recuperadores o versiones. Los números a continuación también son hipotéticos; muestran el formato de la decisión, no el resultado de un punto de referencia:

| Métrica | Versión A | Versión B |
| --- | ---: | ---: |
| corrección | 0,82 | 0,89 |
| latencia | 2,1 s | 2,4 s |
| coste por caso | 0,011 USD | 0,008 USD |

En este ejemplo, la versión B cuesta menos por caso y obtiene una puntuación más alta, pero tarda 0,3 s más. Para elegir tendría que saber cuánta latencia admite la aplicación, si la mejora importa y hasta qué punto puedo fiarme de la evaluación.

Las versiones conservan el contenido exacto; las etiquetas como `staging` y `production` apuntan a la versión utilizada por cada entorno. [La documentación de control de versiones](https://langfuse.com/docs/prompt-management/features/prompt-version-control) muestra que mover la etiqueta también permite la reversión.

```text
prompt version
      ↓
experiment
      ↓
evaluation
      ↓
production label
      ↓
traces e scores
```

Cada traza debe identificar la versión del prompt que se usó. De poco sirve guardar todas las versiones si después no puedo saber cuál produjo una respuesta concreta.

## El auto-alojamiento controla el destino, no el contenido capturado

Langfuse puede ejecutarse en la propia infraestructura. La arquitectura actual se compone de Web, Worker, PostgreSQL, ClickHouse, Redis o Valkey y almacenamiento de objetos. Un dibujo simplificado es:

```text
SDKs e usuários
       ↓
   Langfuse Web
   ├── PostgreSQL
   ├── ClickHouse
   ├── object storage
   └── Redis / Valkey → Worker
                        ├── PostgreSQL
                        ├── ClickHouse
                        └── object storage
```

Los [arquitectura mantenida en el repositorio oficial](https://github.com/langfuse/langfuse/blob/main/CONTRIBUTING.md#architecture-overview) explica el papel de estos componentes. [Docker Compose](https://langfuse.com/self-hosting/deployment/docker-compose) es la ruta más sencilla a una máquina de prueba o entorno, pero la documentación en sí misma señala que esta disposición no ofrece alta disponibilidad, escalabilidad horizontal o respaldo. [implementación con Kubernetes y Helm](https://langfuse.com/self-hosting/deployment/kubernetes-helm), incluyendo servicios de datos externos.

Ya describí [una actualización real de Langfuse en mi Homelab](/es/tecnologia/el-correo-electronico-de-marvin-y-como-administro-mi-infraestructura-en-2026/), con copia de seguridad, restauración, Nomad y un problema de compatibilidad que quedó después de la implementación.

Esta arquitectura también entró en mi pensamiento sobre [cuándo comenzar con PostgreSQL y cuándo aceptar otro servicio](/es/tecnologia/solo-postgres-hasta-que-deja-de-bastar/).

Alojar Langfuse en mi propia infraestructura me permite decidir dónde guardar las trazas. Todavía tengo que elegir qué registrar. Los documentos recuperados, los parámetros de las herramientas, las respuestas, los datos de los usuarios y los metadatos pueden contener información personal, secretos o contenido interno.

La política debe responder, antes de capturar:

- qué campos son necesarios para investigar y evaluar;
- lo que no puede salir de la aplicación;
- lo que hay que enmascarar;
- quién puede acceder a cada entorno;
- cuánto tiempo se conservarán los datos;
- cuando solo graba ID, tamaños o cuentas.

Langfuse ofrece [SDK masking](https://langfuse.com/docs/observability/features/masking), incluso en la etapa de exportación OpenTelemetry. El enmascaramiento es una barrera adicional; no reemplaza la reducción de la recolección en origen. La observabilidad no debe crear una nueva fuga en nombre de la investigación de la anterior.

## Empecemos por el camino crítico

En una nueva aplicación, no instrumentaría todo ni crearía diez partituras a la vez. Comenzaría con el flujo cuyo fallo tiene una consecuencia identificable:

```text
request
   ↓
agent
   ↓
retrieval
   ↓
tools
   ↓
generations
   ↓
response
```

Entonces añadiría:

1. `user_id`, `session_id`, entorno, versión de la aplicación y versiones del agente y del prompt;
2. entrada y salida estrictamente necesarias para revisar el caso;
3. latencia, uso, coste y retroalimentación del usuario;
4. uno o dos controles deterministas vinculados al contrato;
5. una rúbrica semántica corta, cuando hay razones para usar un juez;
6. la revisión humana vinculada a la respuesta exacta que se evaluó.

El siguiente hábito es preguntar, después de cada fracaso relevante: **¿Debería incluirse este caso en el conjunto de datos?** Si la respuesta es sí, el incidente protege ahora una comparación futura. La aplicación no aprende por sí sola; el proceso de ingeniería acumula casos reales y los utiliza para evaluar las versiones.

## El tablero no es el objetivo

Al abrir un panel con miles de trazas es fácil pensar que el problema está resuelto. Todavía hace falta decidir qué hacer con ellas.

El valor aparece cuando hay un bucle operativo:

```text
observar
   ↓
entender e medir
   ↓
transformar em caso reproduzível
   ↓
experimentar e comparar
   ↓
mudar e medir novamente ↺
```

El rastreo es la puerta de enlace. La mayor ganancia aparece cuando una ejecución está vinculada al usuario, sesión, lanzamiento, prompt, costo, latencia, puntuación, retroalimentación, conjunto de datos y experimento.

En este punto, la pregunta ya no es solo “¿qué respondió el modelo?” y comienza a guiar la evolución del sistema:

> **¿Cómo sabemos si este sistema está mejorando?**

Esa es la pregunta que quiero poder contestar antes de publicar la próxima versión.
