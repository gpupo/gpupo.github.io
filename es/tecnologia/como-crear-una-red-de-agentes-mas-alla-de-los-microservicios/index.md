# Cómo crear una red de agentes más allá de los microservicios

Published: 2026-08-04
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/como-crear-una-red-de-agentes-mas-alla-de-los-microservicios/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/pipeline-de-agentes-rede-versionada/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: AI, Agentes, Arquitectura, Microservicios, Versiones, Observabilidad

---

Recientemente, un cliente me preguntó cómo crear una versión de los microservicios de una plataforma de chatbots, agentes y automatización.

El sistema no era un conjunto tradicional de API independientes, cada microservicio representaba un paso de procesamiento: uno recibía la entrada, otro clasificaba la intención, otro buscaba el contexto, otro realizaba una acción y, al final, algún componente consolidaba la respuesta.

La primera reacción sería aplicar el control de versiones semántico a cada servicio y seguir adelante:

```text
intent-classifier: 1.4.0
context-retriever: 2.1.3
response-generator: 3.0.1
```

Esto solo resuelve parte del problema.

Cuando estos servicios trabajan juntos para producir un solo resultado, no es suficiente saber qué versión de cada componente está desplegada, sino que también es necesario saber qué combinación de componentes formó el flujo, cómo se conectaron y qué ajustes determinaron el comportamiento de esa ejecución.

Fue en este punto que empecé a representar el sistema como una red versionada. Esta representación ayuda a ver cada agente o automatización como un nodo dentro de un gráfico organizado en capas.

## Desde el transportador lineal hasta la red de procesamiento

Es común representar una automatización como una línea:

```text
Entrada → Classificação → Consulta → Processamento → Resposta
```

Esta representación funciona siempre y cuando el flujo sea simple.

En la práctica, los sistemas basados en agentes dejan de ser lineales rápidamente.

Se puede enviar un mensaje simultáneamente a:

- un clasificador de intención;
- un detector de riesgos;
- un mecanismo de recuperación de contexto;
- un agente responsable de identificar al cliente;
- una política de seguridad;
- un mecanismo de decisión.

Los resultados pueden ser enviados a diferentes agentes especializados, que posteriormente alimentan otro componente responsable de consolidar la salida.

El flujo comienza a parecerse más a esto:

```text
Entradas
   ↓
Camada de preparação
   ↓
Camada de entendimento
   ↓
Camada de decisão
   ↓
Camada de execução
   ↓
Camada de consolidação
   ↓
Saída
```

Dentro de cada capa puede haber varios nodos.

Algunos se ejecutan en paralelo. Otros solo se activan cuando se cumple una determinada condición. Algunos pueden fallar sin detener todo el procesamiento. Otros son críticos para la respuesta final.

Esta vista cambia la discusión sobre el control de versiones.

<figure class="editorial-photo">
  <img src="/assets/images/pipeline-agentes-rede-versionada.png" alt="Comparación entre un pipeline tradicional y una red de agentes con seis capas de entrada, interpretación, contexto, decisión, ejecución y salida." width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>A la izquierda se versiona cada servicio por separado. A la derecha, el comportamiento depende de las conexiones entre los agentes de la red.</figcaption>
</figure>

## Cada agente funciona como un nodo en la red

Cada agente, servicio o automatización puede ser tratado como un nodo.

Toma ciertas entradas, realiza una transformación y produce una salida.

Por ejemplo, un nodo podría recibir:

```json
{
  "message": "Quero cancelar minha assinatura",
  "customer_id": "12345"
}
```

Y producir:

```json
{
  "intent": "subscription_cancellation",
  "confidence": 0.94
}
```

Otro nodo puede recibir esta intención y decidir qué política se debe aplicar. Un tercero puede consultar el historial del cliente. Un cuarto puede verificar si hay algún pendiente financiero.

El resultado final no es producido por un solo servicio, sino que surge de la combinación de nodos que participaron en la ejecución.

Esta es la parte más importante de la representación: el comportamiento pertenece a la red, no solo a cada nodo individual.

Un clasificador puede seguir funcionando perfectamente cuando se prueba solo y aún así cambiar el comportamiento general del sistema al cambiar la forma en que clasifica ciertos mensajes.

Un cambio aparentemente pequeño a un nodo puede dirigir miles de ejecuciones a diferentes rutas.

## Una capa representa una responsabilidad

La capa no tiene que ser solo una división visual, sino que puede representar una responsabilidad arquitectónica.

En una plataforma de agentes, podría organizar el flujo de esta manera.

### Capa de entrada

Recibe mensajes, eventos, archivos, llamadas a la API o comandos.

También puede normalizar formatos, eliminar contenido no válido y agregar metadatos iniciales.

### Capa de interpretación

Identifica la intención, el idioma, el tema, la prioridad, el riesgo y el contexto probable.

Aquí es donde suelen aparecer clasificadores, extractores y pequeños modelos especializados.

### Capa de contexto

Consulta documentos, bases de datos, memoria de conversación, sistemas internos y servicios externos.

Estos podrían ser motores de búsqueda, RAG, API corporativas y herramientas de enriquecimiento.

### Capa de decisión

Elija la ruta de procesamiento.

Puede decidir qué agente debe ejecutarse, qué herramientas están permitidas, si la operación requiere la aprobación humana o si la solicitud debe bloquearse.

### Capa de ejecución

Realizar acciones concretas.

Puede abrir un ticket, actualizar un registro, emitir un documento, generar un análisis o activar otra automatización.

### Capa de salida

Consolide resultados, aplique políticas de respuesta, formatee contenido y entregue resultados al usuario o al próximo sistema.

Esta organización permite reemplazar un nodo sin rediseñar toda la red, siempre y cuando los contratos de entrada y salida sigan siendo compatibles.

## Reemplazar un nodo sin reemplazar la red

Imagine que la capa de interpretación tiene un servicio llamado `intent-classifier`.

La versión actual utiliza un modelo más grande y relativamente caro:

```text
intent-classifier: 2.3.0
```

El equipo desarrolla una versión más rápida:

```text
intent-classifier: 2.4.0
```

La nueva versión mantiene el mismo contrato de entrada y salida, pero utiliza una plantilla diferente y un aviso revisado.

En la arquitectura tradicional, simplemente podríamos reemplazar la imagen del contenedor.

En la vista de red, tratamos esto como un reemplazo de un nodo.

La nueva versión puede recibir un porcentaje de tráfico, operar en modo sombra o ser utilizada solo para ciertos clientes. El resto de la red sigue siendo la misma.

Esto le permite realizar:

- Pruebas A/B;
- *canario Liberaciones*;
- tráfico de sombra (*tráfico de sombra*);
- comparación de costos;
- comparación de latencia;
- evaluación de la calidad;
- *retroceder* aislado.

La ventaja no es solo técnica. La organización comienza a evolucionar el sistema en partes, sin transformar cada cambio en una nueva versión completa de la plataforma.

## El nodo tiene una versión. La red también necesita tener

Verificar solo los microservicios es insuficiente.

[GitOps Service Versioning habilidad](https://www.bpstrat.com.br/post/bp-strat-publica-skill-gitops-service-versioning/) aborda una parte operativa de este problema mediante la auditoría de etiquetas, deriva de aguas arriba, y los registros en vivo de las versiones de servicio.

Supongamos que se utiliza una ejecución:

```text
input-normalizer: 1.2.0
intent-classifier: 2.4.0
customer-context: 3.1.2
policy-engine: 1.8.0
response-generator: 4.0.3
```

Esta lista no informa aún:

- qué conexiones se habilitaron;
- qué nodos fueron ignorados;
- qué reglas de enrutamiento estaban activas;
- qué mensajes se usaron;
- el modelo utilizado por cada agente;
- qué herramientas estaban disponibles;
- qué política determinó la salida;
- que parámetros de inferencia fueron configurados.

Por lo tanto, además de la versión de cada nodo, recomiendo mantener un **versión del gráfico**.

Representa una configuración inmutable de la red de procesamiento.

```text
customer-support-graph: 7.3.0
```

La versión `7.3.0` no necesita contener el código de servicios, sino que apunta a una composición específica de componentes, contratos y configuraciones.

## El manifiesto de red

Una forma práctica de hacerlo es mantener un manifiesto versionado.

```yaml
graph:
  name: customer-support
  version: 7.3.0

nodes:
  input-normalizer:
    version: 1.2.0
    output-contract: normalized-message.v2

  intent-classifier:
    version: 2.4.0
    input-contract: normalized-message.v2
    output-contract: classified-intent.v3
    model: qwen3.5-9b
    prompt-version: intent-classifier.14

  customer-context:
    version: 3.1.2
    output-contract: customer-context.v4

  policy-engine:
    version: 1.8.0
    policy-version: support-policy.23

  response-generator:
    version: 4.0.3
    prompt-version: response-generator.31
    model: internal-chat-model-2026-07

routing:
  - from: input-normalizer
    to:
      - intent-classifier
      - customer-context

  - from: intent-classifier
    to: policy-engine

  - from: customer-context
    to: policy-engine

  - from: policy-engine
    to: response-generator
```

Este manifiesto responde a una pregunta esencial:

> ¿Qué red produjo esta respuesta?

Sin esto, una investigación de incidentes puede terminar en una colección de versiones de contenedores sin una representación confiable del comportamiento completo.

## El comportamiento de un agente no está solo en el código

En un microservicio tradicional, el comportamiento se centra típicamente en el código y la configuración.

En los sistemas de agentes, esto se fragmenta.

Un nodo puede cambiar de comportamiento debido a un cambio en:

- código;
- prompt;
- modelo;
- cuantificación;
- temperatura;
- herramientas disponibles;
- base de conocimientos;
- política de seguridad;
- parámetros de recuperación;
- esquema de mensajes;
- configuración orquestal.

Por lo tanto, decir que un agente está en la versión `2.4.0` puede no ser suficiente.

La misma imagen de contenedor, usando el mismo punto final, puede producir respuestas diferentes si cambia la solicitud o la plantilla.

Una identificación más completa podría ser:

```text
node_version: 2.4.0
prompt_version: intent-classifier.14
model_version: qwen3.5-9b-q4_k_m
toolset_version: classifier-tools.3
policy_version: support-policy.23
```

Para garantizar la reproducibilidad, es ideal registrar también una revisión inmutable de la configuración:

```text
runtime_revision: sha256:93f2c1...
```

El punto no es crear complejidad documental, es ser capaz de responder por qué una ejecución se comportó de cierta manera.

## El control de versiones semántico sigue siendo útil

Seguiría usando versiones semánticas en los nodos:

```text
MAJOR.MINOR.PATCH
```

Una posible interpretación:

- `PATCH`: corrección interna sin cambios esperados en el contrato o comportamiento relevante;
- `MINOR`: nueva capacidad compatible con el contrato actual;
- `MAJOR`: cambio incompatible de contrato o comportamiento.

El cuidado está en la expresión “comportamiento relevante”.

En las aplicaciones tradicionales, un cambio que cumple con la API a menudo se considera seguro. En un agente, la respuesta puede cambiar incluso si el JSON sigue siendo idéntico.

Por ejemplo, un clasificador sigue regresando:

```json
{
  "intent": "string",
  "confidence": 0.91
}
```

El contrato no ha cambiado. Sin embargo, una revisión del prompt podría cambiar la clasificación del 12% de las entradas.

Desde la perspectiva de la API, el cambio es compatible. Desde la perspectiva del producto, podría ser un cambio significativo.

Por lo tanto, SemVer debe ir acompañado de evaluaciones de comportamiento.

## Los contratos conectan nodos de red

Los contratos definen cómo fluye la información entre nodos.

Cada conexión debe dejar claro:

- el formato del mensaje;
- campos obligatorios;
- campos opcionales;
- la semántica de cada valor;
- códigos de error;
- normas de compatibilidad;
- límites de tiempo;
- comportamiento en caso de fracaso.

Un problema frecuente es tratar a JSON como un contrato suficiente.

No lo es.

Considere este campo:

```json
{
  "confidence": 0.82
}
```

El número puede representar una probabilidad calibrada, una puntuación relativa, una heurística de modelo o una estimación sin garantía estadística.

El formato es el mismo, pero la semántica puede cambiar.

Verificación de contratos también significa la versión del significado de los datos.

```text
classified-intent.v3
```

Se debe crear una nueva versión cuando un consumidor no puede interpretar la salida de la misma manera.

## No todos los nodos deben ser un microservicio

La representación de la red no debe convertirse en una justificación para crear docenas de servicios independientes.

Un nodo es una unidad de procesamiento lógico. Se puede implementar como:

- una función dentro de un servicio;
- un trabajador;
- una llamada a un modelo;
- una etapa de flujo de trabajo;
- un trabajo;
- una API externa;
- un microservicio;
- intervención humana.

La topología lógica y la topología de implementación son decisiones diferentes.

Puedo tener veinte nodos lógicos ejecutando tres servicios. También puedo separar un nodo crítico en un servicio independiente porque requiere una escala específica, aislamiento o gobierno.

La red describe el procesamiento. Los microservicios describen una posible forma de implementación.

Confundir las dos cosas a menudo produce una arquitectura distribuida que es más costosa de lo que el problema requiere.

## La eliminación de un nodo también debe planificarse

La eliminación de un nodo en una red de agentes puede ocurrir cuando:

- dos agentes se consolidan;
- la validación ya no es necesaria;
- un modelo comienza a realizar múltiples tareas;
- se interrumpe la integración;
- se sustituye una política
- un paso no demuestra suficiente valor.

La eliminación no debe comenzar por eliminar el servicio.

Primero, el nodo puede ser eliminado de la ruta principal. Luego, continúa recibiendo tráfico en modo de sombra para comparar. Luego, los consumidores y los contratos antiguos son desactivados. Solo entonces se elimina el componente.

Este enfoque evita que aparezca una dependencia apenas visible solo después del apagado.

## ¿Reversión de nodos o de redes?

Es una decisión que debe ser explícita.

Cuando el contrato sigue siendo compatible, puede ser posible revertir solo un nodo:

```text
intent-classifier 2.4.0 → 2.3.0
```

Pero una nueva versión del nodo puede haber sido desplegada junto con:

- un nuevo contrato;
- una nueva regla de enrutamiento;
- una nueva política;
- una nueva versión del siguiente agente.

En este caso, el retroceso solo puede producir una combinación que nunca se ha probado.

La alternativa más segura es reactivar una versión anterior del gráfico:

```text
customer-support-graph 7.3.0 → 7.2.1
```

Por lo tanto, cada versión del gráfico debe ser inmutable. Un manifiesto publicado no debe cambiarse silenciosamente. Un cambio debe generar una nueva versión.

## La observabilidad debe seguir la topología

En una red de agentes, los registros aislados de microservicios no son suficientes.

Cada ejecución debe llevar un identificador de correlación de principio a fin. Idealmente, el seguimiento debería mostrar:

```text
Entrada
  → Normalização
  → Classificação
  → Busca de contexto
  → Decisão
  → Execução
  → Consolidação
  → Saída
```

Cada nodo debe registrar al menos:

```text
trace_id
graph_version
node_name
node_version
contract_version
prompt_version
model_version
runtime_revision
duration
status
token_usage
estimated_cost
```

De esta manera, cuando se informa de una respuesta incorrecta, será posible reconstruir la ejecución.

Sin esto, la investigación tiende a terminar con preguntas vagas:

> ¿Qué modelo estaba funcionando en ese momento?

> ¿Se había actualizado ya el aviso?

> ¿El nuevo clasificador recibió todo el tráfico?

> ¿El cliente siguió la regla anterior o la nueva?

Una arquitectura versionada sin telemetría sigue siendo difícil de operar.

## Probar la red, no solo los nodos

Las pruebas unitarias y las pruebas por contrato siguen siendo importantes, pero no validan por sí mismas el comportamiento emergente de la red.

Incluiría al menos tres niveles de evaluación.

El primero valida el nodo de forma aislada. ¿El clasificador reconoce las intenciones esperadas? ¿El agente devuelve JSON válido? ¿La herramienta funciona correctamente?

El segundo valida las conexiones. ¿La salida de un nodo es interpretada correctamente por el siguiente? ¿Son compatibles los contratos? ¿Se manejan errores?

El tercero valida el gráfico completo. Dada una entrada conocida, ¿llega el sistema al resultado esperado? ¿Era la ruta elegida apropiada? ¿Estaba el coste y la latencia dentro del límite?

En los sistemas de agentes, este tercer nivel es el equivalente más cercano a una prueba de producto.

## La versión de red es una decisión de producto

No es necesario crear una nueva versión del gráfico solo cuando hay un cambio técnico.

Puede representar una decisión de producto:

```text
support-graph 7.4.0
```

Versión `7.4.0` los síntomas pueden incluir:

- un nuevo agente de retención;
- una política más restrictiva para las cancelaciones;
- recuperación de contexto mejorada;
- aprobación humana para ciertos casos;
- un modelo más barato para solicitudes simples.

Esto significa que la versión de red se puede vincular directamente a las métricas de negocio:

```text
taxa de resolução
tempo médio de resposta
custo por conversa
taxa de transferência humana
taxa de erro
satisfação do cliente
```

El CTO ya no solo observa la disponibilidad y latencia, sino que comienza a relacionar cada composición de la red con el resultado producido.

## Una estrategia práctica de control de versiones

Para implementar este enfoque, separaría el versionado en cuatro dimensiones.

**Versión de nodo** identifica la implementación de un agente o etapa.

```text
intent-classifier: 2.4.0
```

**Versión del contrato** identifica el formato y la semántica de la comunicación.

```text
classified-intent.v3
```

**Versión de comportamiento** identifica mensajes, plantillas, políticas y herramientas.

```text
intent-classifier-runtime.14
```

**Versión gráfica** identifica la composición completa de la red.

```text
customer-support-graph: 7.3.0
```

La ejecución debe registrar los cuatro.

Con esto, la organización es capaz de cambiar un componente de forma aislada sin perder la capacidad de identificar qué sistema estaba realmente en producción.

## El error de versionar todo como un monolito

Una alternativa sería publicar una única versión para toda la plataforma:

```text
chatbot-platform: 12.7.0
```

Esto simplifica la comunicación pero crea acoplamiento operativo.

Una pequeña solución a un agente puede requerir una nueva versión global. Diferentes equipos ahora dependen de la misma ventana de lanzamiento. Girar hacia atrás un componente puede obligar a todos los demás a ser revertidos.

En el extremo opuesto, solo los servicios de control de versiones individualmente también fallan. La compañía conoce las piezas, pero no puede reconstruir la composición.

La solución está en el medio:

- nodos con ciclos independientes;
- contratos explícitos;
- comportamiento inalterable;
- gráficos versionados;
- liberaciones reproducibles.

## Evolucionar por sustitución, no por reconstrucción

La principal ventaja de representar el sistema como una red es mostrar que puede evolucionar reemplazando gradualmente los nodos.

Un agente antiguo puede permanecer activo mientras se evalúa el nuevo. Un nodo más caro solo se puede usar en casos difíciles. Un componente especializado se puede agregar a una capa sin cambiar los consumidores finales.

La plataforma deja de ser una cinta rígida y se convierte en una red evolutiva.

Pero esta flexibilidad solo funciona cuando sabemos exactamente:

- cual nodo estaba activo;
- qué versión se utilizó;
- qué contrato conecta los componentes;
- qué configuración determinó el comportamiento;
- que la topología produjo la salida.

Sin esto, la flexibilidad se convierte en indeterminación.

## Comience con la versión gráfica

Verificación de solo los microservicios no le permite reconstruir el sistema que produjo una respuesta. La investigación debe comenzar con otra pregunta:

> ¿Qué versión de la red produjo esta decisión?

Si estuviera implementando este flujo, comenzaría registrando la versión del gráfico junto con el rastro de cada ejecución. Luego agregaría las versiones de contrato, las indicaciones, las plantillas y las herramientas. Este primer paso ya transforma una investigación basada en suposiciones en una investigación basada en evidencia.
