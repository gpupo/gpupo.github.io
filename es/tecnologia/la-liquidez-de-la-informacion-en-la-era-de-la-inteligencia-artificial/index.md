# La liquidez de la información en la era de la inteligencia artificial

Published: 2026-12-09
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/la-liquidez-de-la-informacion-en-la-era-de-la-inteligencia-artificial/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/a-liquidez-da-informacao-na-era-da-inteligencia-artificial/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-09
Tags: Inteligencia artificial, Sistemas de información, Ingeniería de software, Datos estructurados, Experiencia de usuario

---

**¿Qué pasaría si la información no necesitara nacer organizada para terminar organizada?**

En muchos sistemas de información, empezamos por identificar los datos necesarios, definir estructuras para almacenarlos y construir interfaces para que las personas alimenten estas estructuras. El formulario representa esta lógica: antes de entregar la información al ordenador, el usuario necesita distribuirla entre los campos esperados.

Este enfoque tiene un propósito legítimo. Necesitamos información que pueda ser relacionada, verificada y utilizada en procesos administrativos, financieros u operativos. Pero la organización requerida en la entrada también puede dificultar la recopilación.

Una reciente conversación de consulta sobre técnicos de campo me llevó a reconsiderar dónde debería ocurrir este esfuerzo. Mi propuesta es explorar la IA para recibir información cerca de su forma y estructura original lo que es necesario después, manteniendo criterios de confirmación. Esta no es una solución que ya haya implementado y evaluado en esta empresa.

<figure class="editorial-photo">
  <img src="/assets/images/a-liquidez-da-informacao-na-era-da-inteligencia-artificial.webp" alt="Una forma de onda, una foto de un tablero industrial y un cuaderno están conectados por líneas azules a una tabla con campos marcados y pendientes." width="1600" height="900" loading="eager" decoding="async">
  <figcaption>Ilustración editorial generada por IA para este artículo.</figcaption>
</figure>

## Cuando el trabajo de grabación compite con el trabajo de ejecución

En la conversación, discutimos las dificultades de una empresa para organizar la información producida por sus técnicos de campo.

Para examinar el problema, imagine a un profesional responsable del mantenimiento de una máquina industrial. Durante un servicio, necesita diagnosticar la falla, identificar componentes, realizar procedimientos, registrar horas, fotografiar el equipo y producir un informe.

Para la organización, estos registros pueden alimentar la supervisión de costos, la planificación de mantenimiento, el historial de equipos y la facturación de servicios.

Para el técnico, grabar todo esto requiere un trabajo adicional: detener la ejecución, acceder a los sistemas, rellenar campos, clasificar fotos y preparar documentos.

En este escenario, el registro puede terminar siendo retrasado. Las fotografías permanecen en los teléfonos móviles, la información circula a través de mensajes e informes esperan preparación. Parte del conocimiento permanece en la memoria de aquellos que realizaron el servicio.

Es la contradicción lo que me interesa: la forma en que el sistema requiere la organización de la información puede dificultar su obtención.

## La estructura como condición de entrada

Cuando diseñamos un sistema a partir de entidades, atributos, relaciones y restricciones, sus interfaces a menudo reflejan estas decisiones.

Si necesitamos almacenar el número de serie, creamos un campo. Si necesitamos identificar un componente, proporcionamos una lista. Si necesitamos registrar un procedimiento, pedimos una descripción en un formulario.

El usuario comienza a hacer dos cosas: comunicar lo que ha pasado y clasificar esta comunicación según las categorías del sistema. Es necesario reconocer los campos correspondientes y adaptar su informe al modelo definido durante el desarrollo.

Este esfuerzo puede ser adecuado para una operación e innecesariamente laborioso para otra. Mi pregunta es si necesitamos requerir toda esta transformación en el momento del registro.

## La liquidez de la información

He estado pensando en un concepto que llamo **información liquidez**. Utilizo la expresión, en este texto, para describir la capacidad de la información para moverse entre representaciones antes de adquirir la estructura requerida para un propósito dado.

Un informe puede comenzar como audio, convertirse en una transcripción, interpretarse como un conjunto de eventos, alimentar registros en una base de datos y luego componer un informe. No necesita permanecer vinculado al formato en el que nació.

Con la ayuda de la IA, podemos experimentar entradas que están más cerca de la comunicación utilizada durante el trabajo: audios, fotos, notas y mensajes. Al final, el proceso aún puede requerir datos estructurados.

La información puede nacer desestructurada sin permanecer así. Lo que propongo cambiar es el momento en el que exigimos su organización y que asuma cada parte de este esfuerzo.

## Mismo trabajo, interfaz diferente

En el escenario del técnico, en lugar de llenar todo el formulario después del mantenimiento, podría grabar un mensaje de voz como este:

> Identificamos un fallo en el sistema de refrigeración. Reemplazamos el componente dañado, comprobamos las conexiones y realizamos pruebas funcionales. El equipo volvió a funcionar normalmente.

Este es un ejemplo hipotético, no una transcripción del servicio discutido en la consulta. El técnico podría agregar una foto de la etiqueta del componente y las imágenes del equipo.

Un agente podría proponer un registro que separa:

- el diagnóstico notificado;
- componente sustituido, cuando se identifique en el informe o las imágenes;
- procedimientos informados;
- pruebas adjuntas;
- los resultados de las pruebas notificados;
- estado operativo notificado;
- datos pendientes de identificación o confirmación.

El mensaje no identifica la máquina, componente, pruebas realizadas, o el tiempo dedicado. El agente tendría que solicitar esta información o consultar a una fuente autorizada, en lugar de rellenar los espacios en blanco para ver si es plausible.

El técnico informó que realizó las pruebas y que el equipo estaba en funcionamiento. El registro debe atribuir esta información al informe. Si el proceso requiere la confirmación de los resultados de la prueba, el agente aún necesita solicitar la evidencia correspondiente.

El técnico seguiría siendo responsable de comunicar el trabajo con precisión. Parte de la tarea de distribuir el informe entre los campos sería asumida por el sistema.

## De la interfaz estática a la interfaz adaptativa

Un formulario define de antemano lo que espera recibir. Puede ofrecer autocompletar, campos condicionales y consultas a otros registros; estas capacidades no dependen necesariamente de la IA.

Lo que un agente añadiría, en esta propuesta, es la posibilidad de interpretar diversos materiales antes de decidir qué preguntar. Con acceso autorizado al registro de equipos, documentos y el contexto del servicio, podría comparar lo que recibió con lo que requiere el proceso.

Si el número de serie ya está confirmado en una orden de trabajo vinculada, no habría razón para solicitarlo nuevamente. Si hay dos máquinas posibles, la interacción debería centrarse en esta ambigüedad.

Diferentes personas podrían seguir diferentes caminos para llegar a registros compatibles con la misma estructura. La interfaz puede adaptarse sin que el modelo de datos pierda rigor.

## La información como materia prima reutilizable

Una descripción de mantenimiento puede contener elementos útiles para diferentes procesos:

| Finalidad | Información que puede ser utilizada, cuando esté disponible |
|---|---|
| Soporte técnico | Diagnóstico y procedimientos realizados |
| Gestión financiera | Registrado explícitamente horas y materiales |
| Gestión de activos | Fallos y componentes reemplazados |
| Ingeniería | Condiciones de funcionamiento y ocurrencias para análisis adicionales |
| Servicio al cliente | Información confirmada para el informe de servicio |
| Gestión del conocimiento | Experiencias que pueden guiar otros servicios |

Preservar el material original le permite considerar otras representaciones sin pedirle a la persona que reescriba todo para cada departamento.

Esto no significa que el informe inicial contenga todos los datos. No se puede extraer tiempo de trabajo de un mensaje que no te informa, ni transformar una ocurrencia aislada en un patrón de defectos. Algunos datos deben complementarse; algunas conclusiones requieren otros registros.

La oportunidad es reducir la grabación repetida de lo que ya se ha comunicado, respetando los permisos de acceso de cada proceso. El destino también importa. Una cuenta suficiente de la historia de la máquina puede dejar al oficial de finanzas esperando horas trabajadas.

## La estructura tardía no significa que no haya estructura

La interpretación de contenido libre no elimina la necesidad de esquemas, reglas de negocio, restricciones de integridad y validación.

Una foto puede leerse incorrectamente. Un audio puede ser ambiguo. El modelo puede producir una interpretación inapropiada y presentarla en un formato perfectamente válido. [Documentación][structured-outputs] de salidas estructuradas de OpenAI, por ejemplo, distingue la conformidad del esquema de la posibilidad de errores en los valores producidos.

Por lo tanto, me parece útil separar cuatro estados:

- **Original:** lo que realmente se comunicó o registró.
- **Interpretado:** lo que el agente entendió de este material.
- **Estructurado:** lo que se organizó de acuerdo con el modelo de datos.
- **Validado:** que pasó los criterios de confirmación del proceso.

Estos estados no tienen que ser una secuencia rígida para todo el documento. Un registro puede tener la identificación del equipo validada y el componente reemplazado aún pendiente. La confirmación debe acompañar cada información relevante, con sus criterios y origen.

Una estructura válida no hace que su contenido sea verdadero.

## Preservar el origen de la información

Diseñaría esta transformación para mantener la relación entre el registro y la fuente que lo originó, dentro de las políticas de acceso y retención de la organización.

Si un mensaje se convierte en un registro técnico, debe ser posible descubrir qué fragmentos admiten sus campos, qué se infirió y qué alguien confirmó más tarde. [W3C familia de especificaciones PROV][prov] proporciona una referencia para representar la procedencia de los datos y las actividades involucradas en su producción. No es necesario adoptar esta especificación completa para reconocer la necesidad de rastrear las transformaciones.

Esta relación permite revisar interpretaciones, corregir clasificaciones y producir otras representaciones, además de evitar que la revisión de un modelo borre el registro anterior sin dejar la historia.

Preservar la fuente no significa guardar todo el audio y las fotos para siempre. Definiría qué materiales deben conservarse, por cuánto tiempo y quién puede acceder a ellos. La trazabilidad también debe respetar estos límites.

Un valor desconocido debe ser identificado como tal. Si es obligatorio completar la operación, el sistema debe mantener el servicio pendiente y dirigir la pregunta a quien pueda responderla.

## No todo tiene que ser una conversación

No creo que los formularios deban desaparecer, seleccionar una opción, rellenar un campo o presionar un botón puede ser más rápido y más confiable que hablar con un agente.

Algunas informaciones deben ser capturadas con precisión en la fuente, las lecturas del sensor, la identificación del código de barras y las opciones entre las opciones conocidas pueden ser mejores entradas que una descripción gratuita.

La propuesta es ampliar el repertorio: combinar formularios, sensores, documentos, conversaciones, fotografías, API y agentes según la tarea.

Para probar este camino, elegiría un tipo de servicio y compararía el proceso actual con el registro asistido. Observaría el esfuerzo del técnico, las correcciones requeridas, los datos que faltan y el trabajo de validación transferido a otros. Reducir el relleno no ayuda si el esfuerzo simplemente reaparece, más, en la revisión.

## Los seres humanos no necesitan pensar como una base de datos

Si el sistema acepta un informe gratuito, la ingeniería se encarga de interpretarlo, confirmar lo que importa y registrar sus orígenes. También debe ofrecer una ruta cuando el modelo comete errores, una integración falla o el técnico prefiere rellenar los campos directamente.

Antes de pedirle al técnico otra forma, comprobaría cuánto de lo que necesitamos ya ha comunicado y qué todavía se necesita para transformar este material en un registro confiable.

[structured-outputs]: https://developers.openai.com/api/docs/guides/structured-outputs "OpenAIçã Salidas de modelo estructurado: conformidade ao esquema e limites de corre — o dos valores"
[prov]: https://www.w3.org/TR/prov-overview/ "W3Cçã PROV: representaâo e intercçõmbio de informaciones de procedencia"
