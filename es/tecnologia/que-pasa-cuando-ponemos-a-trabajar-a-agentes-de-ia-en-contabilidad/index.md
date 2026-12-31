# ¿Qué pasa cuando ponemos a trabajar a agentes de IA en contabilidad?

Published: 2026-12-23
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/que-pasa-cuando-ponemos-a-trabajar-a-agentes-de-ia-en-contabilidad/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/agentes-de-ia-na-rotina-contabil/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-23
Tags: Inteligencia artificial, Agentes de IA, Codex, Automatización, OCR, Seguridad, Gestión del conocimiento

---

He estado ayudando a personas de pequeñas y medianas empresas a incorporar agentes de IA en sus rutinas administrativas y financieras, utilizando herramientas como Codex en la terminal.

El trabajo incluye la organización de documentos, la revisión de facturas, la clasificación de facturas fiscales y la comprobación de los detalles contra los registros en los sistemas de gestión empresarial.

A medida que sigo estos experimentos, sigo preguntándome cuánto del trabajo podemos delegar, cómo proteger la información de cada empresa y cómo reutilizar lo que aprendemos cada vez.

<figure class="editorial-photo">
  <a href="https://commons.wikimedia.org/wiki/File:Adler_Rechnung_Stephenson_27081835.jpg">
    <img src="/assets/images/agentes-de-ia-na-rotina-contabil/fatura-adler-1835.webp" alt="Manuscrito factura de 1835, con grabado de una locomotora en el cabezal, descripción de los artículos y valores a la derecha." width="1200" height="1508" loading="lazy" decoding="async">
  </a>
  <figcaption>Factura de la locomotora Adler, emitida por Robert Stephenson and Company el 27 de agosto de 1835. Documento reproducido por <a href="https://commons.wikimedia.org/wiki/File:Adler_Rechnung_Stephenson_27081835.jpg">Urmelbeauftragter, Wikimedia Commons</a>, en <a href="https://creativecommons.org/publicdomain/mark/1.0/">dominio público</a>. Redimensionado y convertido a WebP.</figcaption>
</figure>

## ¿Tiene el agente acceso a más datos de los que necesita?

El acceso ilimitado a WhatsApp, por ejemplo, puede hacer que conversaciones, audios y documentos extrapolen el contexto de la tarea administrativa a un agente.

Esto cambia nuestra relación con el software. Durante décadas aprendimos a operar aplicaciones con un conjunto bastante predecible de características. Ahora estamos dando herramientas a sistemas que pueden decidir cómo usarlas.

En la terminal, esta diferencia es bastante evidente.

A medida que ampliamos los permisos de un agente para facilitar su trabajo, podemos ponerle en contacto con información que no es parte de la tarea.

Esto nos llevó a discutir cinco aspectos de los permisos.

- Mantener separados los entornos personales y de trabajo.
- Restringir el acceso a archivos y aplicaciones.
- Permisos de lectura y escritura.
- Autenticación con servicios externos.
- Autorización para operaciones sensibles.

Mi preocupación es decidir qué permisos tienen sentido para cada tarea.

## El trabajo oculto en una carpeta

Hay una cantidad considerable de trabajo administrativo oculto en las carpetas de archivos.

En un ejercicio, el agente procesó más de 750 páginas escaneadas y 200 imágenes individuales utilizando el reconocimiento óptico de caracteres (OCR) incorporado en el sistema operativo. No tuvimos que instalar ninguna herramienta adicional.

<figure class="editorial-photo">
  <a href="https://commons.wikimedia.org/wiki/File:Dokumentenscanner.jpg">
    <img src="/assets/images/agentes-de-ia-na-rotina-contabil/scanner-fujitsu.webp" alt="Fujitsu fi-4110CU escáner de documentos blanco con alimentador de hojas y bandeja de salida." width="900" height="1073" loading="lazy" decoding="async">
  </a>
  <figcaption>Escáner de documentos Fujitsu fi-4110CU, fotografiado en 2005. El escaneo genera la imagen del documento, en el que el OCR puede operar. Foto de Clemens Pfeiffer, <a href="https://commons.wikimedia.org/wiki/File:Dokumentenscanner.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/1.0/">CC BY 1.0</a>. Redimensionado y convertido a WebP.</figcaption>
</figure>

Entre las actividades que he estado explorando están:

- Organizar estados de cuenta de tarjetas de crédito.
- Clasifique los documentos tributarios escaneados.
- Identificar empresas y periodos contables.
- Estandarizar nombres de archivo.
- Desbloquea documentos protegidos con contraseñas conocidas.
- Convierte los informes de Markdown a PDF.
- Identificar documentos faltantes, duplicados o ilegibles.

El agente no pudo encontrar una factura de enero de 2026 y marcó un archivo de imagen como vacío.

En muchos casos, la identificación de un problema pendiente, la recopilación de pruebas y su transmisión a una persona ya es útil.

## ¿Cómo sabe el agente dónde lo dejó ayer?

Una pregunta interesante surgió en la conversación: ¿Cómo sabe el agente lo que estaba haciendo ayer?

He estado grabando en archivos parte del contexto necesario para continuar el trabajo.

Los documentos de Markdown pueden almacenar:

- El objetivo.
- Reglas para organizar el trabajo.
- Decisiones tomadas.
- Tareas completadas.
- Cuestiones pendientes.
- Próximos pasos.

Cuando se inicia una nueva sesión, el agente puede consultar estos registros para reconstruir el contexto necesario.

Esto también permite que otro agente continúe el trabajo, siempre y cuando tenga acceso a los mismos archivos e instrucciones.

La interfaz a través de la cual hablamos con inteligencia artificial se vuelve menos importante que la forma en que organizamos el conocimiento producido durante el trabajo.

## El problema de enseñar lo mismo todos los meses

Un problema recurrente es cómo convertir el cierre mensual de la contabilidad en un proceso que se puede replicar.

Una de las estructuras que hemos discutido divide la documentación en dos grupos.

### Cierre del mes

- Facturas entrantes.
- Facturas por bienes vendidos.
- Facturas por servicios prestados.
- Importar documentos.

### Extractos e informes

- Estados de cuenta bancarios.
- Transacciones y documentos de apoyo.
- Informes de cuentas por cobrar.
- Declaraciones de tarjetas de crédito.

Estos documentos también nos dan una base para verificar los impuestos calculados por el equipo de contabilidad.

Lo que me interesa en particular es la posibilidad de transformar estas directrices en instrucciones permanentes para los agentes.

Si una actividad ocurre cada mes, ¿por qué deberíamos comenzar una nueva conversación con la inteligencia artificial de nuevo explicando cómo se debe realizar?

Podemos documentar el procedimiento, establecer criterios de revisión, crear *habilidades* especializadas y refinarlas con cada ejecución.

## Dos pestañas de terminal, dos trabajos diferentes

Una de las posibilidades que he explorado es el uso de diferentes instancias de Codex para llevar a cabo actividades complementarias.

Mientras un agente organiza y clasifica documentos, otro puede verificar si las facturas respectivas se han lanzado correctamente en un sistema de gestión financiera como el sistema de gestión de cuentas. Conta Azul.

Un tercer agente podría analizar las discrepancias y consolidar las cuestiones pendientes.

Me interesa este enfoque porque permite la distribución de responsabilidades, el establecimiento de contextos más pequeños y la limitación de los permisos de cada agente.

Un agente encargado de identificar las diferencias solo puede trabajar con permiso para leer. Las correcciones pueden depender de la aprobación de una persona.

<figure class="editorial-photo">
  <a href="/assets/images/agentes-de-ia-na-rotina-contabil/fluxo-contabil-agentes.webp">
    <img src="/assets/images/agentes-de-ia-na-rotina-contabil/fluxo-contabil-agentes.webp" alt="Los documentos y registros de Conta Azul pasan por la revisión, consulta, conciliación y presentación de informes, seguidos de la supervisión humana y la validación del cierre." width="1440" height="1200" loading="lazy" decoding="async">
  </a>
  <figcaption>Propuesta de flujo para cierre mensual, con permisos de empresa, supervisión humana y reutilización de procedimientos al mes siguiente. Pulsa sobre la imagen para ampliarla.</figcaption>
</figure>

## Mil registros y un menú

En un ejercicio de conciliación, el agente accedió al banco a través de un navegador automatizado, verificó más de mil registros y detectó una discrepancia de unos pocos centavos.

Luego se topó con un problema aparentemente trivial. No podía cambiar de compañía.

Alguien tuvo que intervenir para completar la interacción con el menú.

Un agente capaz de analizar cientos de documentos, cruzar más de mil registros e identificar pequeñas diferencias financieras encontró su límite en un componente de interfaz gráfica.

El episodio muestra cómo las herramientas e interfaces disponibles influyen en el trabajo del agente. Una tarea simple para una persona puede requerir intervención humana incluso después de un análisis exhaustivo realizado automáticamente.

## El conocimiento que queda después de la conversación

He estado pensando más y más sobre las instrucciones que damos a los agentes como una forma de registrar el conocimiento operativo.

Una explicación que se transmita verbalmente entre dos personas puede dar lugar a:

- procedimientos documentados.
- Reglas de negocio.
- Agentes especializados.
- Habilidades reutilizables.
- Archivos de memoria.
- Listas de ejecución.
- Criterios de revisión.
- Registros de decisiones y excepciones.

Este conocimiento puede ser preservado, versionado, probado y mejorado.

Un procedimiento poco entendido también puede ser automatizado, por lo que la revisión del trabajo de los agentes debe ser parte del procedimiento en sí.

## Entender el trabajo antes de automatizarlo

Estas experiencias se relacionan con una idea sobre la que he escrito: hacer que una empresa sea legible para los agentes de inteligencia artificial.

El agente necesita entender qué información existe, dónde se almacena, qué reglas deben respetarse, cómo interactuar con los sistemas y qué decisiones dependen de una persona.

También necesitas saber cuándo parar.

Los experimentos muestran que podemos procesar cientos de documentos y verificar más de mil registros. Todavía no tengo una medida general del tiempo ahorrado o se evitan errores.

Ya veo el valor de deletrear los procesos que vivieron en la cabeza de las personas durante años. Documentar las reglas y los criterios de revisión para un agente también nos da la oportunidad de reconsiderar cómo hacemos el trabajo.
