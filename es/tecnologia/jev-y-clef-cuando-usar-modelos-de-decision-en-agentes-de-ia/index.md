# Jev y Clef: cuándo usar modelos de decisión en agentes de IA

Published: 2026-10-04
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/jev-y-clef-cuando-usar-modelos-de-decision-en-agentes-de-ia/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/modelos-de-decisao/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-10-21
Tags: Agentes de IA, Arquitectura de software, Inteligencia artificial, LLM, Modelos de decisión

---

Un agente que recibe un mensaje puede necesitar elegir una cola, seleccionar una herramienta y decidir si la operación requiere aprobación antes de redactar una respuesta. Estos pasos tienen diferentes responsabilidades. ¿Cuántos de estos estamos delegando a un LLM incluso cuando no requieren generación de texto o razonamiento abierto?

[ByteByteGo número 227](https://blog.bytebytego.com/p/ep227-top-9-places-to-use-jev), publicado el 26 de septiembre de 2026, presentó a Jev de TypeSafe IA como un ejemplo de esta discusión. Mi lectura es que la oportunidad va más allá del producto: separar la generación de contenido de las decisiones operativas que organizan el trabajo de un agente.

Modelos como Jev y Clef se especializan en la clasificación, puntuación y elección entre alternativas definidas por el programa. La propuesta es devolver directamente los valores que el código puede consumir:

~~~text
contexto → modelo de decisão → escolha tipada + probabilidades
~~~

Para usar este tipo de función, buscaría una decisión frecuente, limitada y medible donde esta compensación podría reducir el coste o la latencia sin aumentar los errores.

<figure class="editorial-photo">
  <img src="/assets/images/jev-clef-modelos-de-decisao.webp" alt="Ilustración de una persona que planea un agente frente a un tablero que enumera reglas, Jev y Clef, generación de contenido, aprobación humana y ejecución por el sistema." width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>Reglas, modelos de decisión y LLM en el flujo de un agente. Obra de arte creada por ChatGPT 6.1 Sol.</figcaption>
</figure>

## Comience con la decisión, no con el modelo

Imagine un flujo de apoyo.

Un mensaje debe ser clasificado por área, urgencia y riesgo. Hoy puede ser enviado a un LLM, que lee el texto, explica lo que entendió y devuelve un JSON. Funciona, pero estamos utilizando tecnología generativa para una elección que el sistema ya conoce:

~~~text
área: cobrança | suporte | vendas
urgência: sim | não
risco: baixo | médio | alto
~~~

Este es un posible caso para un modelo de decisión. Explicar al cliente, investigar un cargo duplicado y negociar una excepción siguen siendo problemas separados.

Podemos separar el flujo así:

| trabajo | probablemente el componente |
|---|---|
| validar contrato, saldo o permiso | regla determinista o consulta |
| clasificar el área, la urgencia y el riesgo | modelo de decisión |
| resumir el caso y proponer una respuesta | LLM |
| aprobar una excepción de alto impacto | persona responsable |

Consideramos el uso del componente cuando varias de estas condiciones están presentes:

- la salida pertenece a un conjunto conocido de alternativas;
- la decisión se produce en volumen suficiente para que el coste o la latencia importen;
- Las categorías pueden cambiar y sería costoso mantener un clasificador para cada nueva taxonomía.
- hay ejemplos históricos u otra forma confiable de medir los éxitos y errores;
- una elección equivocada puede ser bloqueada, revertida o reenviada;
- el sistema ya sabe qué hacer cuando la confianza es baja
- la llamada está en la ruta crítica y unos segundos marcan la diferencia.

**Evitamos** inicio con:

- obligaciones que pueden expresarse como reglas exactas;
- decisiones excepcionales, en las que el ahorro operativo sería irrelevante;
- problemas abiertos que requieran investigación o producción de contenido;
- situaciones sin resultados observables para evaluar el modelo;
- acciones irreversibles o de alto impacto sin otra barrera de control.

También comprobaría dónde está el cuello de botella real. En un ejemplo hipotético, reducir una inferencia de 500 a 40 milisegundos puede tener poco efecto si el flujo aún espera quince minutos para la aprobación humana.

## Lo que Jev y Clef ofrecen

El 15 de septiembre de 2026, TypeSafe IA anunció [Jev](https://typesafe.ai/blog/introducing-system-one-models-and-jev), Es su primer producto en la categoría que denomina **Sistema Uno**. Según la empresa, utiliza su propia arquitectura y un método de formación llamado **RLCD: aprendizaje reforzado para decisiones calibradas**.

[La documentación de Jev](https://docs.typesafe.ai/introduction) describe una API que recibe el estado de la aplicación y preguntas de tres tipos:

- <code>noul</code>: la probabilidad de que una declaración sea verdadera, entre 0 y 1;
- <code>choice</code>: una elección entre alternativas definidas por el programa;
- <code>score</code>: una puntuación según criterios en una escala ordenada.

Las respuestas de <code>choice</code> y <code>score</code> incluyen distribuciones de probabilidad y un campo de confianza. El código utiliza estos valores para decidir el siguiente paso, aplicar límites o solicitar una revisión.

El 1 de octubre de 2026, [Cloudflare anunció Clef y Clef-flash](https://developers.cloudflare.com/changelog/post/2026-10-01-clef-workers-ai/), con 27 y 9 mil millones de parámetros, respectivamente. Ambos tienen una ventana de contexto de 64 mil tokens. Según la compañía, los pesos se publicaron bajo la licencia Apache 2.0 y los modelos también están disponibles en Workers IA.

Un modelo de decisión también intenta cambiar el trabajo realizado, en lugar de generar tokens hasta que se forme una respuesta válida, se optimiza para evaluar las opciones permitidas y asignarles probabilidades.

~~~text
LLM + Structured Output
        ↓
modelo generativo restrito a um formato

modelo de decisão
        ↓
modelo especializado em avaliar opções predefinidas
~~~


## “Cero alucinaciones” no significa cero decisiones equivocadas

[TypeSafe utiliza la expresión “Zero Hallucinations”](https://typesafe.ai/blog/introducing-system-one-models-and-jev) al introducir Jev. La garantía técnica descrita por la empresa es más estrecha: como el esquema y las alternativas se definen antes de la ejecución, el modelo no produce una salida fuera de este espacio.

La seguridad de tipo impide respuestas inprocesables. No elimina errores de juicio, sesgo, contexto insuficiente, ataques al contenido de entrada o cambios en el comportamiento de los datos.

## Nueve lugares para examinar el uso de un LLM

### 1. Ruta entre modelos

Un agente puede clasificar una solicitud antes de seleccionar el componente que la va a cumplir: un modelo pequeño, un LLM con mayor capacidad de razonamiento o una función ya implementada.

Yo compararía el coste de enrutamiento con el ahorro en el resto del flujo. Enrutar una tarea difícil a un modelo insuficiente puede aumentar los intentos y el coste final.

### 2. Barreras de seguridad e identificación de riesgos

Un clasificador puede ayudar a identificar riesgos conocidos en solicitudes o documentos externos, incluidos posibles intentos de inyección rápida.

Esto sería una capa adicional de protección. El contenido que ha pasado la revisión aún debe tratarse como entrada no confiable; el sistema continúa aplicando permisos y restricciones de ejecución.

### 3. Control de llamadas de herramientas

Una llamada puede clasificarse como lectura, escritura, cambio sensible u operación que requiere confirmación. Consultar un archivo y eliminarlo, por ejemplo, puede seguir diferentes políticas.

La autorización efectiva debe ser determinada por reglas y permisos explícitos, considerando la herramienta, los argumentos y el recurso afectado.

### 4. Control de información

Una bandeja de entrada puede separar mensajes urgentes, comerciales, informativos o destinados al archivado. El mismo principio se aplica a las llamadas y los documentos.

Empezaría con categorías con criterios claros y una ruta de corrección. Archivar un mensaje urgente tiene una consecuencia diferente a reenviarlo a la cola equivocada.

### 5. Reclasificación y selección de contexto

En un flujo RAG, que recupera documentos para soportar una respuesta, un componente puede puntuar la relevancia de los resultados. Si la búsqueda devuelve veinte documentos candidatos, el agente podría seleccionar cinco antes de la generación.

Seleccionar contexto puede evitar enviar material solo relacionado con el tema. Es la distinción que discuto en [No cree un agente que conozca toda la empresa](/es/tecnologia/no-crees-un-agente-que-conozca-toda-la-empresa/): tener acceso a una base no requiere mantenerlo completo en contexto. Comprobaría si el recorte conserva la evidencia y la información necesarias que contradicen la respuesta esperada.

### 6. Evaluación de las respuestas de LLM

En ciertas tareas, un evaluador experto puede calificar la respuesta de un LLM y reemplazar una segunda llamada generativa utilizada como juez, una práctica conocida como *LLM como juez*.

Se podría evaluar la relevancia y el cumplimiento de los criterios previamente definidos.

### 7. Orden por lotes

Categorizar productos, identificar tipos de documentos o etiquetar miles de eventos son candidatos cuando se conoce el conjunto de categorías.

Además del coste por registro, vería los errores recurrentes por categoría. La clasificación errónea repetida de lotes puede requerir una corrección mayor que el ahorro inicial.

### 8. Decisiones en tiempo real

Un sistema de monitorización puede clasificar eventos y seleccionar rutas de procesamiento según su naturaleza y urgencia, reservando análisis generativos para ocurrencias seleccionadas.

La baja latencia solo ayuda si la calidad cumple con el flujo. En operaciones de alto impacto, la velocidad no elimina los controles, la validación y la reincidencia.

### 9. enrutamiento basado en la confianza

Una clasificación con suficiente confianza puede proceder al procesamiento; Los casos ambiguos pueden ser referidos a un LLM o a una persona. Este mecanismo se llama *puerta de confianza*.

Definiría los límites por tipo de decisión y coste de error. Una estimación elevada por sí sola no garantiza el éxito: los límites deben probarse en los datos de la aplicación, como discuto a continuación.

## ¿Dónde aplicaría esto en la práctica?

Los nueve casos también se pueden combinar en el mismo flujo. Estos son algunos proyectos en los que me gustaría ver esta separación.

### Markdown y Obsidian

Imagine un agente responsable de organizar la información en un almacén de notas de Obsidian, como en el ejemplo de [harness como asistente de notas](/es/tecnologia/como-usar-un-harness-como-asistente-para-tomar-notas/). Antes de escribir, debe seleccionar notas, cargar instrucciones aplicables y verificar los permisos de cambio de archivos.

Un clasificador podría identificar la naturaleza de la solicitud, mientras que un motor de relevancia seleccionaría notas. Los permisos de carga y escritura de instrucciones seguirían reglas explícitas, sin depender de la clasificación que se respetara.

El LLM vendría a interpretar información, sintetizar contenido o producir un documento. Mediría si la selección reduce las llamadas sin omitir el contexto necesario.

### Generación de anuncios

Un agente que produce anuncios de equipos usados puede recibir tipo, fabricante, modelo, condición y precio como datos estructurados. Antes de escribir, el sistema puede:

- comprobar los campos obligatorios;
- utilizar la categoría registrada o clasificar una descripción ambigua;
- identificar la venta o el intercambio en función de los datos recibidos;
- seleccione el modelo de anuncio;
- inconsistencias para revisión.

La validación de campo y la selección por categoría explícita se pueden hacer en código. Un modelo de decisión solo sería útil cuando hay ambigüedad. Después, LLM recibiría los datos para proponer la redacción del anuncio. Los atributos críticos aún provendrían de la fuente estructurada, y el texto generado tendría que compararse con él antes de publicar. Esta es la separación explorada en [LLM local para la descripción del producto: generar texto sin inventar atributos](/es/tecnologia/llm-local-para-la-descripcion-del-producto-generar-texto-sin-inventar-atributos/).

### Documentación técnica

Separaría la identificación de documentos, la selección de plantillas, la validación de datos y la generación de contenido.

Si hay tres plantillas bien definidas y la categoría ya está registrada, el código puede seleccionar el diseño y verificar los campos obligatorios. Un modelo de decisión puede ayudar a clasificar la entrada ambigua; LLM es responsable de las partes que requieren elaboración en lenguaje natural.

Esta división le permite probar la selección y validación por separado de la calidad del texto generado.

### Observabilidad y funcionamiento

Un flujo de observabilidad puede combinar reglas para condiciones conocidas, clasificadores para categorizar eventos y LLM para analizar ocurrencias seleccionadas.

Comenzaría por el reenvío, preservando los eventos originales y las alertas deterministas. Antes de permitir el descarte automático, verificaría si el clasificador no detecta eventos relevantes y cómo recuperar una decisión incorrecta.

## No todas las decisiones requieren inteligencia artificial

El primer filtro es comprobar si hay algo que inferir. Un campo obligatorio puede ser validado en código; una categoría explícita puede seleccionar una plantilla.

Esta división sigue los criterios discutidos en [El agente decide, la tripulación colabora y Flow orquesta los sistemas con IA](/es/tecnologia/agent-decide-crew-colabora-y-flow-orquesta-los-sistemas-con-ia/): identificar la responsabilidad antes de elegir la abstracción.

| responsabilidad | cuándo usar |
|---|---|
| código y reglas | decisión conocida, objetiva y determinista |
| modelos de decisión | clasificación, puntuación u opciones limitadas con ambigüedad |
| LLM generativos | interpretación de problemas abiertos, planificación, síntesis o producción de contenido |

Jev no necesita ser el centro de la arquitectura. Clasificadores tradicionales, modelos más pequeños y mecanismos de puntuación también son alternativas. Compararía cada componente con la solución más simple que cumpla con los requisitos, incluida la integración, la evaluación, la observabilidad y la mantenibilidad.

Una arquitectura multimodelo puede costar menos por ejecución y requerir más trabajo para operar. La elección depende del volumen, la latencia, la precisión y el coste total, no solo del precio de la inferencia.

## El modelo participa en el flujo; el código mantiene el control

No pondría el modelo de decisión en lugar de las reglas de negocio, sino que vendría después de las reglas exactas y antes de los componentes más caros o más abiertos.

La “alta confianza” no debe ser una autorización universal, sino que la política también debe considerar el impacto, la reversibilidad, la identidad de quien solicitó la acción y el estado actual del sistema.

El pseudocódigo a continuación ilustra una política de reenvío. Las funciones y los campos son abstracciones de aplicaciones, no una reproducción de la API de Jev:

~~~python
decision = decision_model.evaluate(context, choices)

if decision.timed_out or not decision.valid:
    action = use_safe_fallback()

else:
    policy = policies[decision.choice]

    if not permissions.allow(actor, decision.choice, resource):
        action = deny_action()

    elif (
        decision.confidence >= policy.auto_threshold
        and policy.reversible
        and policy.low_risk
    ):
        action = execute(decision.choice)

    elif decision.confidence >= policy.analysis_threshold:
        action = ask_llm_to_analyze(decision, context)

    else:
        action = request_human_review(decision, context)

record(decision, action, final_outcome)
~~~

La revisión LLM adicional o revisión humana no elimina las comprobaciones de permisos en la ejecución posterior. La autorización también debe ocurrir cuando se usa la herramienta, con los argumentos y el estado actuales.

Sin registrar lo que el modelo decidió, qué política se aplicó y cuál fue el resultado final, no hay manera de evaluar la calidad, investigar incidentes o ajustar los umbrales.

## El caso de negocio debe incluir errores

En [publicado por Cloudflare](https://blog.cloudflare.com/clef-decision-models/), los resultados de latencia media fueron:

| modelo | latencia media |
|---|---:|
| Jev | 524.1ms |
| Clef | 209.3ms |
| Clef-flash | **38,8 ms** |
| Laya | 5,8ms |

Cloudflare dice que ha realizado 43 evaluaciones y señala que Laya ganó en velocidad, pero perdió calidad en las pruebas presentadas. Usaría estos números para formular una hipótesis, no para aprobar una compra. Fueron publicados por un competidor y dependen del hardware, la red, la carga, los datos y la definición de calidad.

Esta lectura sigue la preocupación de [Un número correcto todavía puede contar la historia equivocada en la tecnología](/es/tecnologia/un-numero-correcto-todavia-puede-contar-la-historia-equivocada-en-tecnologia/): la métrica debe ir acompañada del escenario y el costo de los errores.

Para el flujo completo, estimaría cada cuota en reales por mes:

~~~text
benefício mensal
  = economia com chamadas de LLM
  + economia com trabalho manual
  + valor da redução de latência
  - custo do modelo
  - custo dos fallbacks
  - custo de operação
  - custo esperado dos erros
~~~

El coste esperado de los errores es parte de la comparación. Para una decisión de bajo impacto, puede ser pequeño. Para fraude, crédito, acceso, salud, seguridad o transacciones financieras, puede dominar toda la cuenta.

Además de la mediana, me gustaría medir:

- latencia p95 y p99;
- tasa de tiempo muerto;
- disponibilidad;
- costo por mil decisiones
- proporción enviada a LLM;
- proporción enviada a las personas;
- tasa y coste de falsos positivos y falsos negativos;
- resultados de negocio después de la decisión.

Un modelo más rápido que transfiere demasiados casos para su revisión puede costar más al final.

## La probabilidad calibrada necesita trabajar en nuestros datos

Si un modelo binario bien calibrado asigna una probabilidad cercana a 0,93 a muchos casos comparables, esperamos que aproximadamente el 93% de ellos pertenezca a la clase positiva. [documentación de calibración de scikit-learn](https://scikit-learn.org/stable/modules/calibration.html) utiliza esta interpretación por frecuencia.

Esto no significa que una respuesta individual sea “93% correcta”. Tampoco significa que la calibración publicada por el proveedor seguirá siendo válida para nuestros clientes, idiomas, productos o patrones de fraude.

En la práctica, crearía diferentes límites por decisión:

~~~text
ordenar uma fila interna
→ tolerância maior a erro

bloquear uma conta
→ tolerância menor e caminho de contestação

autorizar uma ação irreversível
→ outra verificação ou aprovação humana
~~~

En la [documentación de Jev sobre la confianza](https://docs.typesafe.ai/confidence), <code>confidence</code> es una estadística derivada de la distribución de probabilidad. No representa una probabilidad adicional de acierto. En el caso de <code>choice</code>, compara la probabilidad más alta con la de una distribución uniforme. Para <code>score</code>, también tiene en cuenta la distancia entre niveles.

Validaría la relación entre este campo y los errores observados antes de elegir los umbrales de automatización. Un valor de confianza de 0,93 no significa, en sí mismo, que el 93% sea correcto, y un solo umbral global puede ocultar las diferencias entre las tareas.

## Lo implementaría en cinco pasos

### 1. Elegir una decisión estrecha

Comenzaría con una sola bifurcación con volumen, resultados observables y bajo impacto. “¿Qué cola recibe esta llamada?” es un mejor experimento que “¿puede el agente administrar la operación solo?”

Definiría antes de probar:

- quién es responsable de la decisión;
- lo que cuenta como un golpe;
- que el error es más caro;
- ¿Cuál es la línea de base actual?
- cuando el experimento debe ser detenido.

### 2. Construir una evaluación interna

Utilizaría casos históricos representativos, incluidas excepciones y períodos recientes. Compararía el modelo de decisión con el flujo actual, no solo con otro modelo.

Separaría los datos utilizados para elegir los umbrales de los utilizados para la evaluación final. También miraría segmentos con diferentes comportamientos, como el idioma, el producto, la región, el canal o el tipo de cliente.

### 3. Ejecutar en modo de sombra

El modelo recibiría entradas reales y registraría decisiones sin controlar el resultado. Este paso le permite medir la latencia, el costo, la calibración y las divergencias sin exponer a los clientes al nuevo flujo.

El modo Shadow no elimina el riesgo de datos. Antes de activarlo, sigue siendo necesario verificar la retención, la residencia, el acceso, los datos personales y los términos de uso del proveedor.

### 4. Automatizar solo el carril seguro

Después de las pruebas, una pequeña parte de las decisiones autorizadas, reversibles y de bajo impacto se liberarían dentro de los límites de confianza validados, y el resto continuaría en el flujo existente.

Se utilizaría *característica bandera*, La exposición aumentaría solo si las métricas comerciales, de riesgo y operativas se mantuvieran dentro de los límites definidos.

### 5. Supervise el resultado, no solo el modelo

Registraría la versión del modelo, el esquema de preguntas, las alternativas ofrecidas, las probabilidades, la latencia, la política aplicada, el retroceso y el resultado posterior.

Una decisión calibrada en el mes de lanzamiento puede no ser fiable después de un cambio de producto, una campaña comercial o una nueva estrategia de ataque.

### Fuentes consultadas

- [ByteByteGo EP EP227: Los 9 mejores lugares para usar Jev](https://blog.bytebytego.com/p/ep227-top-9-places-to-use-jev), publicado el 26 de septiembre de 2026
- [TypeSafe IA — Documentación de Jev](https://docs.typesafe.ai/introduction)
- [TypeSafe IA — Confianza](https://docs.typesafe.ai/confidence)
- [TypeSafe IA — Presentamos System One Models & Jev](https://typesafe.ai/blog/introducing-system-one-models-and-jev)
- [Cloudflare — Presentamos Clef](https://blog.cloudflare.com/clef-decision-models/)
- [Desarrolladores de Cloudflare — Clef no Workers IA](https://developers.cloudflare.com/changelog/post/2026-10-01-clef-workers-ai/)
- [OpenAI — Presentando resultados estructurados en la API](https://openai.com/index/introducing-structured-outputs-in-the-api/)
- [scikit-learn — Calibración de probabilidad](https://scikit-learn.org/stable/modules/calibration.html)
