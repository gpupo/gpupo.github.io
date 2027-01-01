# Un único punto de acceso para modelos locales y en la nube. Por qué elegí LiteLLM

Published: 2026-05-14
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/un-unico-punto-de-acceso-para-modelos-locales-y-en-la-nube-por-que-elegi-litellm/
Language: es-ES
Portuguese original: https://www.gpupo.com/artigos/litellm-gateway-modelos-locais-cloud/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: AI, LiteLLM, LLM, Arquitectura, Infraestructura

---

Cuando una aplicación llama a un único modelo, apuntar directamente al proveedor parece ser la solución más sencilla. El problema comienza cuando el mismo entorno comienza a combinar un modelo local para tareas baratas, un servicio remoto para mayores demandas y un proveedor en la nube para casos donde la calidad o la capacidad importan más que el coste.

<figure class="editorial-photo">
  <img src="/assets/images/litellm-gateway-modelos-locais-cloud/router-computing.webp" alt="Los cables amarillos se conectan a los módulos de red dentro de un gabinete." width="1280" height="960" loading="lazy" decoding="async">
  <figcaption>Un router Cisco ASR 9006. Redfox hq (quien subió el archivo original) / <a href="https://commons.wikimedia.org/wiki/File:ASR9006.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

Sin una capa intermedia, cada aplicación necesita saber a qué URL llamar, cómo autenticarse, qué SDK usar, qué modelos hay disponibles y qué hacer cuando un proveedor falla. Cambiar el modelo ya no es una decisión operativa y comienza a requerir cambios distribuidos en el código.

En mi homelab, la decisión fue colocar [LiteLLM Proxy](https://docs.litellm.ai/) entre las aplicaciones y los proveedores. Ofrece una API compatible con OpenAI y puede enrutar llamadas a modelos locales, otras instancias de LiteLLM y servicios en la nube.

```text
Aplicações, scripts e ferramentas
             ↓
        LiteLLM local
       ↙       ↓       ↘
modelo local  gateway remoto  provedor cloud
```

El objetivo no era ocultar completamente la infraestructura, sino concentrar las decisiones que no debían extenderse a cada cliente: qué modelo usar, dónde está, quién puede llamarlo, cuánto cuesta y cómo observar lo que está sucediendo.

## El acoplamiento aparece antes de que nos demos cuenta

Es común que una aplicación comience con variables como estas:

```bash
export OPENAI_BASE_URL="https://provedor-a.exemplo/v1"
export OPENAI_API_KEY="..."
export DEFAULT_MODEL="modelo-do-provedor-a"
```

Para un experimento aislado, esto es adecuado. Pero, cuando hay varios consumidores, la configuración se multiplica:

* un script elige un modelo local;
* una herramienta de línea de comandos apunta directamente a la nube;
* un servicio utiliza otro SDK porque el proveedor solicita una interfaz diferente;
* una clave con demasiados privilegios aparece en más entornos de los que debería;
* cambiar de modelo requiere cambiar la configuración en varios repositorios.

El coste de esta dispersión no es solo mantenimiento. Reduce la capacidad de responder preguntas básicas: ¿qué aplicación usó qué modelo? ¿Cuánto costó? ¿Qué falló? ¿Qué clientes aún dependen del proveedor anterior?

Una puerta de enlace no resuelve automáticamente estas preguntas, pero crea el lugar donde se pueden abordar de manera consistente.

## La frontera que quería crear

LiteLLM funciona como traductor y proxy. La aplicación habla una interfaz conocida, y la puerta de enlace traduce la llamada al proveedor configurado. La documentación del proyecto describe el soporte para múltiples proveedores, respuestas de formato OpenAI, enrutamiento, modelos de respaldo y seguimiento de uso. [La página oficial](https://docs.litellm.ai/) es la mejor referencia para verificar la lista de integraciones y características de la versión en uso.

En mi caso, la frontera se veía así:

```text
Cliente
  → POST /v1/chat/completions
  → alias de modelo
  → LiteLLM
  → implementação escolhida para aquele alias
```

El cliente no necesita saber si `chat-rapido` es servido por una instancia local o un proveedor externo. Necesita saber que hay límites de capacidad y que el alias tiene un propósito claro.

Esta última parte es importante. Evitaría exponer alias que solo repitan el nombre del proveedor, como `modelo-x-provedor-y`. Eso solo trasladaría el acoplamiento al nombre.

Prefiero nombres vinculados a la intención de uso:

```text
chat-rapido
codigo-padrao
raciocinio
embedding-local
```

El alias es una promesa operativa. `chat-rapido`, por ejemplo, puede priorizar el coste y el tiempo de respuesta. Si el backend cambia, la promesa debe seguir siendo válida o el alias debe obtener una nueva versión.

## Un archivo de configuración hace visible la decisión

Una configuración reducida podría comenzar así:

```yaml
model_list:
  - model_name: chat-rapido
    litellm_params:
      model: ollama/modelo-local
      api_base: os.environ/OLLAMA_BASE_URL

  - model_name: raciocinio
    litellm_params:
      model: vertex_ai/modelo-gerenciado
      vertex_ai_project: os.environ/VERTEX_PROJECT
      vertex_ai_location: os.environ/VERTEX_LOCATION

  - model_name: codigo-padrao
    litellm_params:
      model: openai/codigo-remoto
      api_base: os.environ/REMOTE_GATEWAY_BASE_URL
      api_key: os.environ/REMOTE_GATEWAY_API_KEY
```

Los valores son genéricos a propósito. El punto es mostrar las tres clases de destino que necesitaba manejar:

* un servidor local, apropiado cuando la tarea se ajusta al hardware disponible;
* un proveedor de la nube, para modelos que no tienen sentido alojar;
* otra puerta de enlace compatible, que le permite delegar una parte del catálogo en una instancia remota.

El archivo de configuración no debe llevar claves reales. Hace referencia a variables de entorno o un mecanismo de secretos. Por lo tanto, el mismo manifiesto puede entrar en el control de versiones sin convertir las credenciales en contenido de repositorio.

## El encadenamiento de puertas de enlace tiene un uso específico

LiteLLM también puede usar otra instancia compatible con OpenAI como destino. En la configuración, esto aparece como un modelo con el prefijo `openai/`, una URL base y una credencial limitada para la puerta de enlace remota.

```yaml
model_list:
  - model_name: codigo-padrao
    litellm_params:
      model: openai/codigo-remoto
      api_base: os.environ/REMOTE_GATEWAY_BASE_URL
      api_key: os.environ/REMOTE_GATEWAY_API_KEY
```

Este encadenamiento es útil cuando una instancia local necesita mantener el contrato para sus clientes, pero no debería necesitar conocer todos los proveedores, políticas y credenciales disponibles en otro entorno.

Lo usaría para separar responsabilidades, no para construir una cadena arbitraria de proxies. Cada salto agrega latencia, nuevos modos de falla y un paso de diagnóstico adicional. Si el cliente puede llamar al destino correcto con una política clara, un proxy adicional podría ser complejidad.

## La aplicación cambia poco

Después de configurar la puerta de enlace, un cliente compatible con OpenAI apunta a una única URL:

```python
from openai import OpenAI

client = OpenAI(
    base_url="https://llm.interno/v1",
    api_key="chave-do-cliente"
)

response = client.chat.completions.create(
    model="chat-rapido",
    messages=[
        {"role": "user", "content": "Resuma estes pontos."}
    ]
)
```

La ganancia es que el código del cliente se centra en la interacción: mensaje, respuesta, transmisión, herramientas y manejo de errores. El enrutamiento, las claves del proveedor y la elección del backend están en la puerta de enlace.

Esto también ayuda cuando las herramientas más antiguas ya entienden el protocolo OpenAI pero no son compatibles de forma nativa con un proveedor en particular. En lugar de cambiar la herramienta, configuro la URL de la puerta de enlace y un alias permitido para ese uso.

## ¿Cuándo se puede recurrir a otro modelo?
{: id="fallback-no-es-sinónimo-de-cambiar-ningún-modelo"}

Si un modelo deja de estar disponible, la puerta de enlace puede probar otro destino. Antes de activar ese mecanismo de respaldo, preguntaría qué puede aceptar el cliente en lugar de la respuesta esperada.

Separaría las tareas en dos grupos.

En el primero, hay operaciones que toleran la variación: resumir texto, clasificar contenido, extraer un campo simple, generar una primera versión. Un fallback a un modelo equivalente puede reducir la falta de disponibilidad sin comprometer el resultado.

En el segundo, hay tareas en las que el comportamiento del modelo es parte del requisito: una respuesta con una herramienta específica, un análisis que requiere un contexto amplio, una decisión con una política sensible o una generación de código que se aplicará automáticamente. En estos casos, cambiar el modelo sin previo aviso puede crear una respuesta formalmente exitosa pero incorrecta para el producto.

Comenzaría con el enrutamiento explícito y solo agregaría un fallback después de definir:

* qué modelos son realmente equivalentes para esa tarea;
* qué parámetros y herramientas deben existir en ambos destinos;
* cómo sabrá el cliente que ha cambiado el modelo;
* qué prueba de calidad protege el cambio;
* cuándo conviene mostrar el fallo al usuario.

La puerta de enlace hace posible el cambio. No convierte diferentes modelos en componentes intercambiables por definición.

## La gobernanza comienza con la clave correcta

Un error común es colocar la credencial administrativa de la puerta de enlace en todos los consumidores. Esto convierte cualquier script en un cliente con el poder de administrar modelos, claves y presupuesto.

Separaría al menos tres niveles de acceso:

* una credencial administrativa, reservada para la administración de la puerta de enlace;
* credenciales de aplicación, limitadas a los alias y límites necesarios;
* credenciales de proveedor, mantenidas únicamente por la puerta de enlace.

LiteLLM permite usar claves virtuales, establecer límites y seguir el uso por proyecto. Me resulta útil para asignar costes cuando hay varios clientes. Incluso en un entorno pequeño, separar las credenciales reduce el impacto de una filtración y aclara quién usa cada modelo.

También decidiría qué registrar. Para operar el servicio suelen bastar la latencia, el estado, el modelo, el número de tokens y el coste. Guardar los prompts y las respuestas completas puede ayudar a depurar errores, pero exige una política de acceso y conservación adecuada al contenido.

## Lo que miraría antes de agregar más modelos

Con muchos modelos disponibles, el problema cambia de la integración a la elección. Ponerlos todos en el catálogo no ayuda si nadie sabe cuál usar.

Para cada alias y cada cliente, seguiría estas métricas.

* tasa de éxito y categorías de error;
* latencia, especialmente p50 y p95;
* tokens de entrada y salida;
* coste estimado de los destinos de pago;
* número de veces que se usa el modelo de respaldo;
* concentración de uso en un único modelo;
* fallos por límites de solicitudes o por superar el tiempo de espera.

Si las solicitudes a `chat-rapido` necesitan más contexto o herramientas que no están disponibles en local, buscaría errores, cambios al modelo de respaldo o aumentos de latencia. Podría ajustar el alias, crear otro más específico u orientar al cliente hacia un modelo con los recursos adecuados.

## Cuando no crearía esta puerta de enlace

Para una aplicación pequeña, un solo proveedor y una sola credencial bien protegida, agregar LiteLLM puede ser más infraestructura que beneficio. El proxy debe actualizarse, monitorearse, autenticarse e incluirse en la ruta crítica de la solicitud.

Tampoco lo trataría como un sustituto de la evaluación del modelo. La puerta de enlace puede reenviar una llamada; no demuestra que el modelo elegido cumpla con la calidad, la privacidad o el coste requerido para la tarea.

Consideraría introducirlo cuando aparezca al menos una de estas condiciones:

* dos o más aplicaciones consumen diferentes modelos;
* existe una intención real de cambiar entre local y nube;
* hay que medir los costes por proyecto o cliente.
* el equipo quiere eliminar las credenciales del proveedor de las aplicaciones;
* distintas herramientas ya soportan una interfaz compatible con OpenAI.

## Conclusión

LiteLLM resolvió un problema de organización: separar lo que la aplicación quiere hacer de la infraestructura que ejecuta el modelo.

Empezaría con dos o tres alias bien definidos. Guardaría las credenciales de los proveedores en la puerta de enlace y mediría la latencia, los errores y el coste desde el primer cliente. Añadiría reglas de enrutamiento, modelos de respaldo o nuevos destinos cuando el uso real lo justificara.

Cuando cambio de modelo, puedo revisar y probar el ajuste en la puerta de enlace sin modificar cada aplicación.
