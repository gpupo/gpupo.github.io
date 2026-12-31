# Encontrar problemas ya no es el problema

Published: 2026-12-09
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/encontrar-problemas-ya-no-es-el-problema/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/encontrar-problemas-deixou-de-ser-o-problema/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-15
Tags: Agentes de IA, Consultoría, Ingeniería de software, Seguridad de la información, Gestión de flujo

---

**Cuando la capacidad de diagnosticar crece más rápido que la capacidad de resolver, la inteligencia artificial puede convertirse en una fábrica de tareas pendientes.**

Durante gran parte de mi carrera, encontrar problemas en sistemas requirió un esfuerzo considerable: investigar comportamientos, comprender arquitecturas, analizar registros, reproducir fallas y estudiar dependencias. Parte del valor de una consultoría era identificar lo que la organización aún no podía ver.

Este trabajo sigue siendo relevante, pero la posibilidad de ampliar la investigación con agentes me lleva a otra pregunta: ¿qué sucede cuando el descubrimiento se vuelve más rápido que el tratamiento?

No estoy diciendo que cada diagnóstico se haya vuelto fácil o que los agentes sustituyan a una evaluación especializada. Mi hipótesis es más limitada: en ciertas situaciones, el cuello de botella puede migrar de la investigación a la decisión y la ejecución.

<figure class="editorial-photo">
  <img src="/assets/images/encontrar-problemas-deixou-de-ser-o-problema.webp" alt="Una lupa magnifica las fichas de una pila alta. A la derecha, una hoja marcada con una conferencia se encuentra junto a una caja de herramientas." width="1600" height="900" loading="eager" decoding="async">
  <figcaption>Ilustración editorial generada por IA para este artículo.</figcaption>
</figure>

## El problema comienza después del diagnóstico

En una reciente conversación de consultoría de seguridad, discutimos la incorporación de agentes de prueba en la rutina de desarrollo. Evaluamos ARTEX como una herramienta de investigación automatizada en un entorno separado de la operación real.

ARTEX es una plataforma de pruebas de intrusión impulsada por IA. La conversación se centró en evaluar la propuesta, sin ninguna ejecución o medición que pueda informar. [Análisis técnico de Microsoft][artex].

Durante la conversación, surgió una observación: ejecutar la herramienta era quizás la parte más simple. Cada descubrimiento requeriría análisis y decisión. Algunos podrían requerir cambios arquitectónicos; otros, cambios de código, dependencias o infraestructura.

Una investigación podría producir más trabajo del que el equipo podría absorber en el mismo intervalo. Esta posibilidad, aún sin medir en este caso, es el punto de partida de la reflexión.

La capacidad de identificar no produce automáticamente la capacidad de resolver.

## La economía del diagnóstico está cambiando

Podemos usar agentes para explorar más componentes, repetir evaluaciones y organizar pruebas. La ganancia efectiva depende de la herramienta, el entorno y la verificación de los hallazgos.

Incluso cuando el análisis se acelera, modificar un sistema puede seguir requiriendo:

- entender las reglas de negocio;
- revisar las decisiones arquitectónicas;
- preservar la compatibilidad y los datos históricos;
- equipos de coordinación;
- las consecuencias de la prueba;
- preparar el despliegue y la recuperación.

Discovery produce conocimiento. La resolución cambia un sistema que ya tiene compromisos. Estos compromisos no desaparecen porque la herramienta de análisis ha mejorado.

## La deuda diagnóstica

Denomino deuda operacional a la acumulación de actividades pospuestas que dificultan la realización de un proceso.

Aquí uso **deuda de diagnóstico** para otra perspectiva: problemas identificados que aún no han recibido una decisión o tratamiento compatible con su relevancia. Es una analogía de este texto, no una métrica estandarizada.

Una vulnerabilidad potencial, una inconsistencia de documentos y una sugerencia arquitectónica añaden conocimiento, pero no tienen la misma naturaleza o urgencia. Cada descubrimiento debe ser examinado: ¿existe realmente? ¿Cuál es el impacto? ¿Requiere intervención? ¿Quién puede decidir?

Arreglarlo de inmediato no es el único resultado legítimo. Podemos descartar un falso positivo, aceptar un riesgo por parte de una autoridad competente, mitigar sus consecuencias o posponer el tratamiento con condiciones para su revisión.

La deuda aparece cuando la decisión no se produce o cuando una acción necesaria permanece pendiente sin responsable y sin seguimiento. No considero el mero conocimiento de una limitación una obligación automática de eliminarla.

## La paradoja de la observabilidad

La misma pregunta se puede hacer de observabilidad. Identificar consultas ineficientes, operaciones redundantes o patrones inusuales le ayuda a entender el sistema. Pero un panel no, por sí mismo, hace los cambios que sugiere su lectura.

Una organización puede ampliar la visibilidad sin ampliar la respuesta. Habrá más evidencia, tal vez incluso interpretaciones producidas por agentes, mientras que las decisiones continúan esperando espacio en el equipo.

No veo esto como un argumento para observar menos, veo una razón para conectar cada hallazgo relevante a un proceso de decisión, sin convertir cada desviación en una solicitud de cambio inmediato.

## Una fábrica de tareas pendientes

Considere dos situaciones hipotéticas, con tasas mensuales constantes y contando hallazgos únicos, sin duplicados:

| Indicador mensual | Antes | Después |
|---|---:|---:|
| Problemas identificados y validados | 20 | 100 |
| Problemas resueltos | 15 | 30 |
| Adición neta a la cola | 5 | 70 |

En este modelo, no hay otros cierres, como la aceptación o eliminación de riesgos. El saldo mensual es la diferencia entre problemas validados y resueltos: **20 − 15 = 5** y **100 − 30 = 70**. Los números no son resultados de la consultoría.

La capacidad de resolución se duplicó, pero la capacidad de descubrimiento se incrementó cinco veces. El equipo resuelve más y acumula problemas más rápidamente.

Esto no demuestra que el sistema se haya vuelto menos seguro. Algunos de los problemas pueden ser antiguos y solo se han descubierto recientemente. El aumento de la cola revela la necesidad de administrar el conocimiento, no necesariamente un aumento equivalente en la exposición.

Sin priorización, partes responsables y decisiones de tratamiento, el agente comienza a producir trabajo más rápido de lo que la organización puede enviarlo.

## El informe como producto de consultoría

Un diagnóstico independiente puede ser exactamente lo que la organización necesita. No considero que toda consultoría deba emprender la implementación, ni que un informe sin ejecución inmediata ya no sea valioso.

Pero, cuando el objetivo es modificar el sistema, la calidad del análisis no es suficiente para demostrar resultados. Alguien necesita decidir, organizar la capacidad y verificar la intervención.

Mi hipótesis es que la abundancia de diagnósticos puede aumentar la relevancia relativa de este monitoreo:

| Dimensión | Énfasis diagnóstico | Énfasis en la ejecución |
|---|---|---|
| Objetivo | Entender la situación | Traer un cambio definitivo |
| Entrega | Pruebas y recomendaciones | Intervención supervisada y verificada |
| Unidad de trabajo | Hallazgo analizado | Problema abordado o decisión formalizada |
| Priorización | Ordenar descubrimientos | Organizar la capacidad de intervención |
| Resultado a evaluar | Calidad y utilidad del diagnóstico | Efectos y consecuencias del cambio |

Estos énfasis pueden coexistir, con distintas responsabilidades contractuales. Acercar la investigación y la ejecución no debe comprometer la independencia de una evaluación que debe ser independiente.

## Acercar el descubrimiento a la resolución

En la conversación, discutimos un flujo incremental: investigar el entorno autorizado y enviar los hallazgos relevantes para la validación y el tratamiento antes de esperar un informe final con todos los hallazgos.

Después de un cambio revisado, el entorno de evaluación se actualizaría y se repetiría la prueba. La propuesta se puede representar así:

1. Investigar el entorno autorizado e identificar un hallazgo.
2. Validar su evidencia y su impacto.
3. Definir el tratamiento: corregir, mitigar, aceptar, posponer o descartar.
4. Cuando hay intervención, preparar, revisar y probar el cambio.
5. Actualizar el entorno de evaluación y comprobar el resultado y posibles regresiones.
6. Si el resultado no se confirma, reanudar el tratamiento; si es así, registrar la evidencia y los riesgos residuales.
7. Continuar la investigación, preservando la referencia de la versión evaluada.

La aceptación y el aplazamiento deben registrar las partes responsables y revisar las condiciones. Descartes necesita justificación. Estos resultados también alimentan la continuidad del flujo, sin implementar una corrección.

Es un flujo propuesto, no una descripción de un sistema ya implementado. El descubrimiento comienza a alimentar un proceso de decisión y cambio.

Esto no requiere detener toda la investigación en cada inconsistencia. La cobertura, la criticidad, la calidad de la evidencia y la capacidad de intervención deben guiar las referencias. También es necesario preservar qué versión se evaluó: cambiar continuamente el objetivo sin registrar su configuración puede dificultar la reproducción de los hallazgos.

## El entorno de investigación también necesita ingeniería

En el caso de la seguridad, el entorno de evaluación debe tener un alcance autorizado y límites explícitos. La separación de la operación real es parte de la propuesta discutida, no una garantía automática de ausencia de riesgo.

Definiría objetivos, credenciales, conectividad, datos de prueba y recuperación. Un entorno aislado que mantiene el acceso a la producción o puede llegar a sistemas externos sigue teniendo efectos más allá de sus máquinas.

La representación también debe ser apropiada para la pregunta. Diferentes configuraciones y dependencias pueden hacer que una prueba no sea representativa; copiar datos y secretos indiscriminadamente crea otra exposición.

La herramienta es un componente. Las condiciones de construcción para investigar, interpretar lo que representa la prueba y registrar sus limitaciones también requieren ingeniería.

## Agentes que producen trabajo para otros agentes

Podemos distribuir funciones entre agentes o etapas de un flujo:

| Función | Responsabilidad propuesta |
|---|---|
| Investigación | Producir hipótesis y evidencia iniciales |
| Validación | Examinar la evidencia y reducir los falsos positivos |
| Análisis de impacto | Identificar consecuencias y dependencias |
| Aplicación | Preparar una propuesta de cambio |
| Revisión | Evaluar el código y los posibles efectos secundarios |
| Verificación | Repita las pruebas y examine el resultado |
| Coordinación | Monitorear estados, partes responsables y prioridades |

Estas son responsabilidades lógicas, no el requisito de ejecutar siete agentes. Un investigador puede crear cientos de hallazgos; un implementador puede crear docenas de cambios; el revisor puede generar nuevos problemas con los que lidiar.

Multiplicar agentes no resuelve la capacidad de completar, ni garantiza la independencia: diferentes modelos pueden repetir la misma interpretación errónea.

Separaría los permisos, preservaría la evidencia y definiría criterios externos al agente de ejecución para las acciones que requieren aprobación. Los registros de auditoría y los resultados verificables deben respaldar el cierre, en lugar de confiar únicamente en la declaración del agente de cambio.

## La importancia de limitar el trabajo en curso

[Kanban Guide][kanban] trata sobre el control del trabajo iniciado y aún no completado, dentro de límites de flujo definidos. Aplico esta perspectiva a las colas entre descubrimiento, triaje y remediación.

No basta con limitar el número de cambios de código si los descubrimientos siguen llegando sin análisis. Necesitamos mirar las colas por separado y decidir qué actividades pueden comenzar con la capacidad disponible.

Si la cola de revisión está llena, reservaría la capacidad para verificar las correcciones que ya están en curso. Si el retraso está en triage, ajustaría la frecuencia de las evaluaciones que se pueden reprogramar.

Esto no debe suspender la supervisión esencial ni evitar la escalada de un riesgo urgente. Los controles deben anticipar excepciones y distinguir la detección continua de las evaluaciones que pueden programarse.

El objetivo es preservar la capacidad de terminar y evitar que la prioridad cambie con cada nuevo informe.

## No todo lo que se puede mejorar debe mejorarse ahora.

Una recomendación técnicamente correcta no es necesariamente la mejor intervención en ese momento. La organización necesita considerar el impacto, la explotación posible u observada, las dependencias, el coste del cambio y la recuperabilidad.

[La metodología SSVC][ssvc] de CISA proporciona una referencia para priorizar las respuestas de vulnerabilidad de acuerdo con criterios explícitos. No es un plan para todas las mejoras de software, pero ejemplifica la diferencia entre encontrar un defecto y decidir su respuesta en contexto.

Distinguiría el riesgo inaceptable, el impacto en los objetivos actuales, las oportunidades pertinentes, el aplazamiento justificable y los cambios cuyo coste aún no es sostenible.

La aceptación del riesgo debe tener una persona autorizada y las condiciones para su revisión. “No encaja ahora” no debe convertirse en una clasificación permanente que nadie vuelva a examinar.

Los agentes pueden organizar alternativas. Los criterios de relevancia deben provenir de la organización, no solo de la preferencia técnica del modelo.

## La resolución también debe ser probada

Hacer un cambio no demuestra que el problema ha desaparecido. Un fracaso puede continuar por otro camino, o la intervención puede introducir regresiones.

Mantendría distintos estados:

| Situación | Significado |
|---|---|
| Identificado | Hay una hipótesis o evidencia inicial |
| Validado | La existencia fue confirmada dentro del alcance evaluado |
| Priorizado | Se definen la relevancia y el enrutamiento |
| Bajo tratamiento | Se está preparando o implementando una intervención |
| Cambio aplicado | Se realizó un cambio con la intención de abordar el problema |
| Verificado | Hay evidencia del resultado de la verificación y los límites |

Prefiero “cambio aplicado” a “corregido” antes de la verificación, para no anticipar la conclusión. La aceptación, mitigación, posposición y falsos positivos requieren sus propios registros.

Una comprobación en el laboratorio no prueba que la misma versión se haya implementado en producción. La supervisión debe distinguir los entornos y confirmar la configuración utilizada, de acuerdo con las autorizaciones de proceso.

## Medir la resolución, no solo el descubrimiento

Contar los hallazgos, informes o cambios ayuda a entender la actividad. Para evaluar el resultado, agregaría:

| Indicador | Lo que le permite investigar |
|---|---|
| Tasa de validación | Qué hallazgos únicos se confirman |
| Tiempo hasta la decisión | Esperando entre el descubrimiento y el reenvío |
| Existencias y antigüedad de los atrasos | Acumulación y no tratamiento |
| Tiempo de resolución | Duración de la intervención hasta que se verifique su resultado |
| Tasa de verificación | Qué cambios han tenido su eficacia examinada |
| Reincidencia | Reaparición de problemas tratados |
| Regresiones | Nuevos problemas asociados a las intervenciones |
| Riesgo residual | Exposición que queda, con sus incertidumbres |

Las definiciones deben ser consistentes: los duplicados no son problemas nuevos, un cambio en el estado no es resolución y el riesgo residual no se reduce necesariamente a un recuento.

También es posible mejorar las cifras cerrando artículos sin pruebas o eligiendo solo los más fáciles. Me gustaría ver el impacto y la calidad de los cierres, no solo su cantidad.

## El dilema de la automatización

La automatización de la investigación puede cambiar el esfuerzo hacia la interpretación, la priorización, la coordinación y la supervisión. Este es el patrón que trato de entender: la ejecución de un paso se acelera, mientras que sus consecuencias continúan requiriendo trabajo en los siguientes pasos.

En [Making software become easy. Mantener el software sigue siendo difícil.](/es/tecnologia/crear-software-es-cada-vez-mas-facil-mantenerlo-sigue-siendo-dificil/), discuto la responsabilidad que queda después de la creación. En [Security Theater in the Age of IA Agents](/es/tecnologia/teatro-de-seguridad-en-la-era-de-los-agentes-de-ia/), examino el límite de tratar las aprobaciones repetidas como supervisión suficiente.

Aquí, la pregunta es cómo evitar una mayor capacidad de diagnóstico simplemente cambiando la ubicación del cuello de botella. No considero que esta consecuencia sea inevitable; depende de cómo organizamos el proceso completo.

## El futuro de la consultoría técnica

Creo que parte del valor de la consultoría puede cambiar hacia la comprensión del contexto, la evaluación de alternativas y el seguimiento de los cambios. Es una hipótesis sobre el servicio, no una predicción demostrada por una herramienta o conversación.

Una organización puede necesitar solo una evaluación independiente. Otra puede necesitar ayuda para convertir el diagnóstico en un pequeño conjunto de intervenciones viables. Reconocer esta diferencia ayuda a definir el alcance y la responsabilidad.

Para el trabajo orientado a la ejecución, buscaría un producto que relacione los hallazgos con las decisiones, las partes responsables, las intervenciones y la evidencia del resultado. No todos los descubrimientos deben convertirse en una corrección, pero ningún descubrimiento relevante debe pasar desapercibido solo porque se entregó el informe.

## De la abundancia de descubrimientos a la capacidad de transformación

Antes de aumentar la frecuencia de las revisiones, miraría la cola que ya existe. ¿Qué hallazgos aún están esperando decisión? ¿Quién puede referirlos? ¿Qué evidencia será suficiente para confirmar que el tratamiento funcionó?

[artex]: https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/ "Microsoft Security — analizar da plataforma ARTEX"
[kanban]: https://kanbanguides.org/the-kanban-guide "La Guía Kanbançã define y controla el trabajo en andamento"
[ssvc]: https://www.cisa.gov/sites/default/files/publications/cisa-ssvc-guide%20508c.pdf "Guía de clasificación de vulnerabilidades específicas para los interesados de CISA"
