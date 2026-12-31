# La tecnología en el segundo trimestre de 2026

Published: 2026-08-02
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/la-tecnologia-en-el-segundo-trimestre-de-2026/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/a-tecnologia-de-2026q2/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Tecnología, AI, Agentes, Seguridad, Arquitectura, Observabilidad

---

El problema en el segundo trimestre de 2026 ya no es decidir si un modelo puede responder, sino decidir cuándo puede actuar un sistema: consultar datos, llamar a herramientas y cambiar el estado de una operación sin que sea imposible explicarlo o revertirlo.

<figure class="editorial-photo">
  <img src="/assets/images/a-tecnologia-de-2026q2/printed-circuit-board.webp" alt="Una placa verde con circuitos integrados y conectores alrededor de sus bordes." width="1280" height="960" loading="lazy" decoding="async">
  <figcaption>Una placa de circuito impreso de un reproductor de DVD. © Raimond Spekking / <a href="https://commons.wikimedia.org/wiki/File:SEG_DVD_430_-_Printed_circuit_board-4276.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

En [mi informe 2025](/es/tecnologia/la-tecnologia-del-2025/), escribí que la inteligencia artificial estaba dejando el bombo para entrar en las operaciones de la empresa. Mi lectura es que este movimiento continuó en el segundo trimestre de 2026, pero el centro de la discusión ha cambiado. Anteriormente, el enfoque estaba en las personas que utilizan modelos como copilotos, chats y generadores de contenido. Ahora, los sistemas reciben objetivos, contexto de acceso, ejecutan pasos y coordinan procesos.

El cambio central es el cambio de **Es que responde** a **Es que actúa**.

Mi lectura para este trimestre es que los agentes han progresado, pero la ventaja no es dar a un modelo la máxima autonomía. Se trata de combinar modelos, herramientas, permisos, evaluación y supervisión en un flujo que el equipo pueda operar.

## El cambio de núcleo: de las respuestas a las acciones

Un agente no es una entidad mágica. Es un sistema que recibe un objetivo, consulta el contexto, elige entre herramientas y ejecuta una secuencia de pasos. Esto te acerca más a la ingeniería de sistemas distribuidos que simplemente crear indicaciones.

Cuando el sistema puede leer una base de datos, abrir un archivo, llamar a una API o cambiar un registro, la pregunta relevante ya no es solo “¿qué modelo usar?”

> ¿Qué acciones puede realizar este sistema, con qué datos, permisos y límites?

Esta es una decisión arquitectónica. La interfaz sigue siendo importante, pero el riesgo y el valor están en lo que sucede después de que el usuario expresa la intención.

## Lo que se confirmó

### La IA entró en producción, pero con un alcance definido

Los modelos ya aparecen en productos, flujos internos y herramientas de desarrollo. Sin embargo, la integración debe comenzar con tareas que tengan límites claros.

En los casos en que la autonomía era más útil, encontré características similares:

- tarea reversible;
- herramientas bien definidas;
- permisos reducidos;
- datos controlados;
- validación humana en puntos críticos.

Para un nuevo proyecto, comenzaría con un paso específico en el proceso, no con la promesa de que un agente administrará toda la operación. Esta opción reduce el coste de aprendizaje y hace que los errores sean observables.

### Los modelos y portafolios más pequeños ganaron espacio

No todas las tareas necesitan el modelo más grande disponible [encuesta académica publicada en 2025](https://arxiv.org/abs/2501.05465), basado en aproximadamente 160 artículos, analizó modelos con entre 1 y 8 mil millones de parámetros y encontró casos en los que la especialización, la calidad de los datos y la eficiencia compensan el tamaño. Esto no hace que los modelos pequeños sean mejores para ningún problema. Hace que la elección del modelo sea una decisión arquitectónica.

Esto es lo que también he estado observando en mis pruebas locales. El [Qwen 3.5 9B en RTX 5060 Ti](/es/tecnologia/qwen-3-5-en-una-rtx-5060-ti-de-minutos-a-7-48-segundos/) completó mi suite estándar en 7.48 segundos y pasó los tres criterios automáticos. Este resultado se mantiene para esa configuración; no es una comparación controlada de GPU.

En lugar de elegir un solo modelo, evaluaría un portafolio con diferentes funciones:

- modelos locales para datos sensibles;
- pequeños modelos para tareas predecibles;
- modelos más grandes para problemas complejos;
- pasarelas para controlar el acceso y el coste;
- enrutamiento según el riesgo, la latencia y la calidad.

El modelo puede ser reemplazado cuando el costo, la calidad o la restricción de privacidad cambian. El producto debe continuar funcionando incluso cuando se produzca este cambio.

### La observabilidad se convirtió en trazabilidad

Los registros y las métricas siguen siendo necesarios, pero no solo explican por qué un agente tomó una determinada decisión. Para reconstruir una ejecución, también registraría:

- el indicador y el contexto utilizados;
- herramientas y sus argumentos;
- decisiones intermedias pertinentes;
- consumo, coste y latencia de tokens;
- calidad de la respuesta;
- fracasos, rechazos y acciones tomadas.

En [Encuesta anual de CNCF publicada en enero de 2026](https://www.cncf.io/wp-content/uploads/2026/01/CNCF_Annual_Survey_Report_final.pdf), El mismo informe muestra la brecha entre la ambición de la IA y la infraestructura necesaria para operarla: el 47% de las organizaciones desplegó modelos solo ocasionalmente y solo el 7% lo hizo diariamente.

Estos números ayudan a separar la demostración de la operación. Un sistema que no le permite reconstruir sus decisiones aún no está listo para recibir más autonomía.

### Los protocolos abiertos ayudan, pero no eliminan la arquitectura

Los eventos, las API y los componentes desacoplados siguen siendo importantes, y el cambio también está en la estandarización de la comunicación entre modelos, herramientas y agentes.

[MCP](/es/tecnologia/mcp-conecta-agentes-con-herramientas-pero-no-resuelve-la-seguridad-por-si-sola/) conecta modelos con herramientas y fuentes de datos. A2A trata sobre la comunicación y la coordinación entre agentes. En abril de 2026, [Linux Foundation informó](https://www.linuxfoundation.org/press/a2a-protocol-surpasses-150-organizations-lands-in-major-cloud-platforms-and-sees-enterprise-production-use-in-first-year) que más de 150 organizaciones soportaban A2A, con implementaciones de producción y SDK listos para producción en cinco idiomas.

Estos protocolos reducen el trabajo de integración, pero no resuelven contratos, permisos, control de versiones, manejo de fallos u observabilidad. La interoperabilidad es útil cuando estos límites también se definen.

### La energía y la eficiencia comenzaron a afectar a la arquitectura

La privacidad, la sostenibilidad y el coste siempre han sido parte de algunas decisiones tecnológicas. Ahora, el consumo de energía también comienza a limitar directamente dónde y cómo puede ocurrir la inferencia.

Según [Agencia Internacional de la Energía](https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary), En 2025, el consumo de electricidad de los centros de datos crecerá un 17%, mientras que los centros de datos centrados en la IA crecerán un 50%. En la proyección central de la agencia, el consumo global de los centros de datos aumentará de aproximadamente 485 TWh en 2025 a 950 TWh en 2030.

En la práctica, consideraría estos factores al evaluar una solución:

- eficiencia por tarea;
- número de parámetros;
- cuantificación;
- ubicación de la inferencia;
- uso real de las GPU;
- costo energético por resultado producido.

El modelo más capaz no siempre es el modelo correcto. La elección debe considerar la calidad, el costo, la latencia, la privacidad y la energía en el mismo escenario de uso.

### La seguridad ahora incluye identidades no humanas

Zero Trust, MFA, cifrado y protección de datos siguen siendo esenciales. La diferencia es que ahora hay nuevos participantes dentro de la infraestructura: agentes.

Un agente puede consultar bases de datos, abrir archivos, llamar a APIs, enviar mensajes o modificar sistemas. Un error de solicitud, configuración o autorización puede convertirse en un fallo operativo.

En mayo de 2026, CISA, NSA y agencias de otros cuatro países publicaron conjuntamente la guía. [La adopción cuidadosa de los servicios de inteligencia artificial agentic](https://www.cyber.gov.au/sites/default/files/2026-05/careful_adoption_of_agentic_ai_services.pdf). El documento recomienda la adopción gradual, tareas de bajo riesgo, privilegios restringidos, monitoreo continuo, supervisión humana y planificación de fallas.

Trataría a cada agente como una identidad no humana, con:

- credenciales propias;
- permisos mínimos;
- accesos temporales;
- herramientas autorizadas;
- límites de ejecución;
- auditoría de cada acción;
- posibilidad de interrupción y reversión.

No es suficiente proteger al modelo, es necesario proteger todo lo que puede hacer.

### Las interfaces comenzaron a representar la intención

El usuario puede introducir una intención, como investigar un incidente, preparar un cambio, organizar información o ejecutar un proceso, y el sistema sugiere o toma los pasos necesarios.

Esto no elimina pantallas, formularios y paneles, sino que siguen siendo útiles para mostrar el contexto, solicitar la aprobación y revisar el resultado. La interfaz ya no representa cada paso de la operación, sino que debe dejar claro qué pretende hacer el agente, qué ha hecho y qué depende de la autorización.

Una interfaz que oculta las acciones del sistema reduce las capacidades de supervisión, y una interfaz que presenta la intención, el progreso, los permisos y los resultados puede reducir el trabajo sin ocultar el riesgo.

## Lo que no fue confirmado

### Autonomía ilimitada

Los agentes han evolucionado, pero siguen sujetos a errores, interpretaciones incorrectas y comportamientos inesperados. La autonomía útil aparece primero en entornos limitados. El agente solo que dirige una empresa entera sigue siendo una demostración, no una política operativa que adoptaría.

### Un modelo único para todo

El mercado buscaba un modelo universal, la operación demostró que el costo, la privacidad, la latencia, el contexto, el idioma, la especialización y la ejecución local pesan tanto como las clasificaciones generales.

En muchos contextos, una arquitectura multimodelo es más flexible, lo que no significa distribuir tareas sin criterios: el enrutamiento debe medirse y revisarse cuando cambia la calidad o el costo.

### Reemplazaría a los sistemas existentes

La IA no ha eliminado bases de datos, API, mensajería, observabilidad, control de acceso o ingeniería de software, sino que, por el contrario, cuanto más entra en los sistemas, más importante es la infraestructura predecible que lo rodea.

El papel de la IA es agregar una capa de toma de decisiones y ejecución. No reemplaza los contratos y mecanismos que mantienen la operación controlable.

## Cómo evaluaría un proyecto de IA hoy

Para transformar esta lectura en una decisión, usaría una secuencia simple.

### 1. Definir una tarea reversible

Elija un paso en el que se pueda corregir un error sin comprometer los clientes, los datos o el funcionamiento del sistema. También defina lo que el agente no puede hacer.

### 2. Elija el modelo basado en el contexto

Compara calidad, latencia, costo, privacidad y disponibilidad de la ejecución local. Una pequeña prueba con datos representativos vale más que una clasificación genérica.

### 3. Formalizar herramientas y permisos

Cada herramienta debe tener un contrato, argumentos validados, su propia identidad y permisos mínimos. La aprobación humana debe ocurrir antes de acciones que no son reversibles.

### 4. Crear evaluación antes de ampliar el uso

Cree un conjunto de casos reales, pruebas de regresión y criterios de calidad. Los cambios en el indicador, los datos, las herramientas o el proveedor pueden cambiar el comportamiento del sistema.

### 5. Medir la ejecución de la producción

Registrar la cadena de llamadas, el contexto utilizado, la latencia, el costo, los fallos y la calidad percibida. Sin este historial, el equipo no puede saber si una mejora realmente redujo el trabajo o simplemente cambió el tipo de error.

### 6. Incluir la eficiencia y la gobernanza por diseño

El inventario de modelos, el abastecimiento de datos, los registros de ejecución, la evaluación de riesgos y la supervisión humana deben ingresar a la arquitectura cuando el contexto lo requiera.

En el segundo trimestre de 2026, la Unión Europea avanzó en dos frentes. En mayo, alcanzó un [acuerdo político para ajustar el calendario de las reglas de alto riesgo](https://digital-strategy.ec.europa.eu/en/news/eu-agrees-simplify-ai-rules-boost-innovation-and-ban-nudification-apps-protect-citizens) y abrió una [consulta sobre las directrices de clasificación para estos sistemas](https://digital-strategy.ec.europa.eu/en/consultations/targeted-consultation-draft-guidelines-classification-high-risk-artificial-intelligence-systems). Las reglas para los sistemas autónomos de alto riesgo se programaron para diciembre de 2027; las integradas en los productos, para agosto de 2028.

Esto no significa que todas las aplicaciones de IA sean de alto riesgo, sino que el inventario, la trazabilidad y el análisis de riesgos no deben dejarse hasta el final del proyecto.

## Conclusión

El objetivo de 2026 no es encontrar el modelo más impresionante, sino definir lo que un sistema puede hacer, en qué condiciones y con qué evidencia de que su comportamiento sigue siendo seguro, útil y económicamente viable.

Si hoy empiezo un proyecto con agentes, elegiría una tarea pequeña y reversible, establecería los permisos, crearía una evaluación con casos reales y mediría la calidad, el coste y la latencia antes de expandir el alcance. Esta ruta le permite aprender de la operación sin transformar cada experimento en un cambio irreversible.
