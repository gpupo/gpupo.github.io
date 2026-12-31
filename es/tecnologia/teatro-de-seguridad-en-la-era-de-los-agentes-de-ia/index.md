# Teatro de seguridad en la era de los agentes de IA

Published: 2026-12-09
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/teatro-de-seguridad-en-la-era-de-los-agentes-de-ia/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/o-teatro-da-seguranca-na-era-dos-agentes-de-ia/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-15
Tags: Agentes de IA, Seguridad de la información, Gobernanza, Ingeniería de software, Automatización

---

**Cuando todo requiere autorización, autorizar puede dejar de ser una decisión y convertirse en un hábito.**

En una reciente conversación de consultoría de seguridad de la información, discutimos los mecanismos para controlar las conexiones establecidas por los servidores de una empresa.

Una posibilidad sería adoptar una política restrictiva: inventariar las conexiones necesarias, establecer permisos explícitos y bloquear el comportamiento no autorizado. Desde un punto de vista técnico, la propuesta tenía sentido.

Pero imagine el administrador responsable de evaluar cada excepción. Un servidor necesita actualizar una dependencia. Una aplicación necesita consultar un servicio externo. Una integración necesita acceder a otra dirección.

La primera solicitud recibe atención. Después de muchas interrupciones, existe el riesgo de que el administrador pase la aprobación solo para volver al trabajo anterior. Este es un escenario que la propuesta debe considerar, no un comportamiento que observé o midí en esa empresa.

El mecanismo puede continuar produciendo registros de aprobación mientras pierde precisamente de lo que depende: la calidad de la toma de decisiones humanas.

<figure class="editorial-photo">
  <img src="/assets/images/o-teatro-da-seguranca-na-era-dos-agentes-de-ia.webp" alt="Operador con auriculares delante del ordenador, con notificaciones apagadas en segundo plano y una tarjeta de alerta triangular resaltada sobre la mesa." width="1600" height="900" loading="eager" decoding="async">
  <figcaption>Ilustración editorial generada por IA para este artículo.</figcaption>
</figure>

## El teatro de seguridad

Bruce Schneier utiliza la expresión *teatro de seguridad* describir medidas que parecen ofrecer seguridad sin producir la protección que sugieren. [charla de concepto][schneier], distingue la apariencia del resultado real.

Un bloqueo puede reducir los riesgos aunque sea laborioso. El problema surge cuando tratamos la presencia de control como evidencia suficiente de su efectividad.

En tecnología, considero señales para la investigación:

- alertas ignoradas de forma recurrente;
- autorizaciones aprobadas sin análisis;
- informes que no guían las decisiones;
- políticas que fomenten los atajos;
- auditorías que verifiquen las formalidades sin examinar sus efectos;
- indicadores que cuentan las actividades sin evaluar los resultados.

Hay registros, confirmaciones y responsables. Pero ¿cómo se comportan las personas frente al mecanismo? ¿Y qué protección sigue ofreciendo cuando no analizan cada solicitud?

## El conserje que hace demasiadas preguntas

Imagine un conserje que solicita autorización al residente para cada entrada. Inicialmente, verifica las solicitudes.

Ahora incluye los movimientos habituales de los empleados, las entregas previamente autorizadas y el mantenimiento recurrente. El teléfono suena varias veces al día. Para reducir las interrupciones, el residente puede comenzar a autorizar sin verificar o pedirle que deje de llamar.

En este ejemplo, el conserje le pide al residente que haga el mismo esfuerzo para verificar una entrega programada que una visita inesperada.

No basta con atribuir el resultado a la falta de atención del residente, sino que es necesario evaluar el volumen, relevancia y contexto de cada solicitud.

## El comportamiento humano es parte de la arquitectura

Podemos diseñar un mecanismo asumiendo que todas las alertas serán analizadas y todas las autorizaciones serán entendidas. En operaciones, estas tareas compiten con otras responsabilidades.

La habituación a las advertencias de seguridad tiene evidencia experimental. El estudio [*La niebla de las advertencias*, presentado en SOUPS 2019][fog-warnings], investigó cómo las notificaciones no esenciales pueden interferir con la atención prestada a las advertencias de seguridad. Ayuda a comprender el riesgo de repetición, pero no mide directamente la aprobación de los comandos del agente.

También sería inapropiado explicar cada mala decisión por fatiga. A [estudio de las reacciones a las advertencias del navegador][browser-warnings] encontró diferentes razones para seguir o ignorar las alertas, sin una sola causa dominante.

Mi interpretación para los agentes es que debemos considerar tanto la repetición como la comprensión de la solicitud. Reducir el número de confirmaciones no resuelve una autorización que sigue siendo imposible de evaluar.

## Mi propio comportamiento hacia los agentes

En el trabajo diario con agentes de IA, me encuentro con esta contradicción. Dependiendo de la herramienta y su configuración, una sesión puede incluir solicitudes para acceder a recursos, ejecutar comandos, instalar dependencias o usar la red.

Individualmente, una solicitud puede parecer razonable. Posteriormente, las confirmaciones pueden transformar al operador en una especie de aprobador profesional.

Me he encontrado usando agentes en modos de ejecución sin restricciones, informalmente llamados *Modo YOLO*, para evitar esta secuencia. El nombre no describe una configuración universal: los permisos efectivos dependen de la herramienta y el entorno.

No interpreto mi experiencia como prueba de que los controles son innecesarios, sino que me parece un incentivo preocupante: eliminar las interrupciones puede ir acompañado de la concesión de capacidades mucho más elevadas de lo necesario.

Este intercambio debe ser explícito, quiero preservar la fluidez sin darle al agente acceso a recursos que no pertenecen a la actividad.

## La aprobación no es necesariamente supervisión

Un comando puede presentarse correctamente y aún así proporcionar poco contexto sobre sus consecuencias. Para evaluarlo, es posible que necesite conocer las credenciales disponibles, el estado de la aplicación, los archivos alcanzados y los efectos indirectos de los programas ejecutados.

Si la solicitud solo muestra una línea de comandos, ¿tiene el operador suficiente información para decidir?

El agente solicitado, el humano autorizado y el registro fueron producidos. Esto demuestra que hubo una confirmación, pero no necesariamente una decisión informada.

La presencia humana debe ir acompañada de contexto, conocimiento, autoridad y tiempo para ejercer el juicio. Una aprobación útil muestra el objetivo, el alcance, las consecuencias relevantes y las posibilidades de recuperación. También hay ocasiones en que la persona ingresa al flujo para proporcionar información o conocimiento especializado.

## La seguridad debe estar en la arquitectura

Parte de las decisiones pueden tener lugar antes de la ejecución, definiendo el entorno y las capacidades autorizadas.

Un agente de desarrollo puede modificar un repositorio, ejecutar pruebas e instalar dependencias dentro de límites conocidos, sin recibir credenciales de producción ni acceso a los documentos personales del operador.

[OWASP trata el exceso de funcionalidad, permisos y autonomía como componentes de un riesgo de agencia excesivo][excessive-agency]. Su guía incluye limitar las capacidades y hacer cumplir las autorizaciones en los sistemas que realizan las acciones, en lugar de confiar únicamente en el juicio del modelo.

Utilizaría mecanismos como estos según la exposición del proyecto:

| Mecanismo | Finalidad y límite pertinente |
|---|---|
| Aislamiento | Limitar el alcance de la ejecución; los archivos montados y las credenciales aún deben ser controlados |
| El mínimo privilegio | Conceder solo las capacidades requeridas por la tarea |
| Segmentación de red | Restringir el acceso a otros sistemas |
| Políticas de salida | Delimitar destinos externos y excepciones |
| Credenciales temporales y restringidas | Limitar la duración y el alcance del acceso |
| Entornos desechables | Recrear el entorno después de cambios no deseados; esto no deshace los datos ya transmitidos |
| Registros de ejecución protegidos | Apoyo a la investigación y posterior revisión |
| Aprobaciones selectivas | Reserva de intervención humana para las decisiones pertinentes |

Ningún mecanismo único ofrece protección absoluta. Incluso una prueba o instalación puede ejecutar código arbitrario; el nombre de la operación no define su riesgo. El conjunto debe limitar los archivos, secretos, red y servicios accesibles.

La libertad de ejecución puede existir dentro de un límite de acceso restringido.

## No es suficiente controlar quién entra

En la conversación sobre los servidores, el interés estaba en las conexiones iniciadas por ellos. Este lado del tráfico importa porque un sistema puede transmitir datos o acceder a servicios externos incluso cuando las conexiones entrantes están bien delimitadas.

En un entorno de agente, consultar API, descargar dependencias y buscar documentos puede ser parte de la tarea. No sería útil tratar cada salida como un incidente, ni autorizar ningún destino de forma predeterminada.

Empezaría por identificar las comunicaciones esperadas y definir cómo evaluar las excepciones. Una actualización recurrente no debería requerir la misma investigación que enviar datos a un destino desconocido.

La autorización de un dominio tampoco es suficiente para validar cada operación realizada en él. Los servicios legítimos pueden recibir información que el agente no estaba autorizado a transmitir. Destino, propósito, identidad utilizada y datos involucrados necesitan ingresar la decisión.

El objetivo es tener visibilidad y restricciones en el comportamiento, no solo una cola más larga de solicitudes.

## Cuando un agente supervisa a otro agente

Veo la posibilidad de utilizar agentes para organizar la evidencia, correlacionar eventos y explicar por qué una situación merece atención. En lugar de cientos de notificaciones aisladas, el administrador podría recibir un conjunto contextualizado para investigar.

Aún así, el supervisor puede interpretar un evento incorrectamente o ser influenciado por el material analizado. [OWASP describe la inyección indirecta de instrucciones por contenido externo][prompt-injection].Mi aplicación de este riesgo aquí es tratar mensajes, documentos y registros de ejecución como datos potencialmente hostiles, incluyendo al agente que los revisa.

Separaría la interpretación de la evidencia de la aplicación de las restricciones. Las políticas obligatorias deben aplicarse fuera del modelo, en componentes que el modelo no puede modificar. Tampoco debe el supervisor poder concederse nuevos privilegios.

Sería necesario evaluar lo que detecta, lo que se pierde y la calidad de las justificaciones. Reemplazar a una persona que aprueba todo con un modelo que hace lo mismo no resuelve el problema.

## Diseñar diferentes niveles de autonomía

No considero suficiente elegir entre la ejecución bloqueada y el acceso sin restricciones. Prefiero clasificar las operaciones por impacto, reversibilidad, alcance y recursos involucrados.

| Funcionamiento | Posible política, dentro de un entorno previamente delimitado |
|---|---|
| Leer archivos autorizados | Ejecución automática, respetando la clasificación de datos |
| Ejecutar pruebas aisladas | Ejecución automática, sin secretos ni accesos innecesarios |
| Cambiar el código en un espacio de trabajo | Ejecución con registro y posibilidad de revisión |
| Instalar dependencias | Según orígenes del ambiente y política de ejecución |
| Conexiones externas abiertas | Dependiendo del destino, el propósito y los datos transmitidos |
| Acceder a información sensible | Autorización específica para el propósito |
| Cambiar la producción | Revisión y aprobación explícitas |
| Realizar operaciones irreversibles | Control reforzado y confirmación informada |
| Cambiar las políticas de seguridad | Autorización independiente del agente de ejecución |

Estos son ejemplos, no una política ya hecha para cada organización. Una lectura puede exponer un secreto; un cambio aparentemente reversible puede desencadenar una integración con efectos externos.

El principio es evitar que se produzcan consecuencias diferentes en un mismo ritual, ya que la intervención debe corresponder a lo que el operador puede evaluar y lo que está en juego.

## ¿Cómo evaluar si un control funciona?

Vería lo que sucede después de una alerta o solicitud de autorización.

- ¿Qué alertas llevaron a intervenciones relevantes?
- ¿Qué solicitudes podrían resolverse con una política previa?
- ¿Cuánto tiempo y contexto se necesita para entender una solicitud?
- ¿Con qué frecuencia los usuarios omiten o desactivan el control y por qué?
- ¿Cuál es el alcance de una ejecución incorrecta dentro del entorno autorizado?
- ¿Cuánto tiempo se tarda en detectar, contener y recuperarse de un incidente?

También evaluaría fallos que no generaran una alerta, ya que la ausencia de notificaciones no demuestra seguridad y reducir su volumen puede ocultar eventos relevantes.

Una evaluación también necesita rastrear lo que se hizo con los hallazgos confirmados. Discuto cómo medir este trabajo, desde la decisión hasta la solución verificada, en [Encontrar problemas ya no es el problema](/es/tecnologia/encontrar-problemas-ya-no-es-el-problema/).

## El dilema de la automatización

Como automatizamos la ejecución, podemos pasar el trabajo a la supervisión. En el escenario que estoy discutiendo, se requiere entender las excepciones y consecuencias de las acciones que el operador no sigue paso a paso.

Si un agente puede realizar muchas operaciones en secuencia, no tiene sentido suponer que una persona será capaz de analizarlas individualmente con la misma velocidad. Es una hipótesis de cuello de botella que comprobaría al evaluar el flujo de trabajo real.

La alternativa no es simplemente eliminar al humano, sino delimitar lo que puede suceder automáticamente, ofrecer información útil en excepciones y probar si el proceso de revisión sigue siendo viable.

## La atención humana como recurso de seguridad

En ingeniería, gestionamos el procesamiento, la memoria, el almacenamiento, el ancho de banda y la disponibilidad. Considero necesario tratar la atención humana como otro recurso limitado.

Una solicitud tiene un costo. Una alerta irrelevante compite con una situación importante. Por lo tanto, automatizaría las operaciones vinculadas a la política y reservaría la intervención humana para decisiones en las que su juicio podría cambiar el resultado.

Algunas interrupciones son necesarias. Algunas operaciones necesitan ser bloqueadas independientemente de la aprobación rápida.

El objetivo es hacer que cada interrupción lleve una decisión comprensible. Antes de agregar otra confirmación al flujo, me gustaría preguntar: ¿qué puede verificar la persona aquí que el sistema aún no ha podido limitar por arquitectura?

[schneier]: https://www.schneier.com/news/archives/2021/07/going-meta-a-conversation-and-ama-with-bruce-schneier.html "Bruce Schneierç conversa sobre seguridad y teatro de seguridad"
[fog-warnings]: https://www.usenix.org/conference/soups2019/presentation/vance La niebla de las advertencias: SOUP 2019
[browser-warnings]: https://blues.cs.berkeley.edu/publications/an-experience-sampling-study-of-user-reactions-to-browser-warnings-in-the-field-chi-18/ "Un estudio de muestreo de experiencias de las reacciones de los usuarios a las advertencias del navegador en el campo - CHI 2018"
[excessive-agency]: https://genai.owasp.org/llm2026/llm032026-excessive-agency/ "Proyecto de seguridad de IA de la generaciónOWASP: agencia excesiva"
[prompt-injection]: https://genai.owasp.org/llm2026/llm012026-prompt-injection/ "Proyecto de seguridad de IA de generaciónOWASP: inyección rápida"
