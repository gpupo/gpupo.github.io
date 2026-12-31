# La ventana de contexto y la superficie de un escritorio

Published: 2026-11-24
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/la-ventana-de-contexto-y-la-superficie-de-un-escritorio/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/janela-de-contexto-e-a-superficie-da-mesa-de-trabalho/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Inteligencia artificial, Agentes de IA, Ventana de contexto

---

La ventana de contexto limita la cantidad de material que un modelo puede considerar en una sola ejecución. Durante una clase sobre agentes de IA, utilicé una tabla de trabajo para explicar este límite.

<figure class="editorial-photo">
  <img src="/assets/images/janela-de-contexto-e-a-superficie-da-mesa-de-trabalho.webp" alt="Mesa vista desde arriba con libros, documentos y un cuaderno cerrado a la izquierda, dejando espacio libre para un cuaderno abierto y un bolígrafo a la derecha." width="1200" height="800" loading="eager" decoding="async">
  <figcaption>Ilustración proporcionada por Gilmar Pupo.</figcaption>
</figure>

Imagínese una mesa pequeña. Usted deja el cuaderno, abre un cuaderno y ahora necesita buscar dónde poner el resto. En una mesa más grande, puede extender documentos, verificar referencias y mantener el trabajo en progreso a la vista.

La ventana de contexto tiene una relación similar a esta superficie. Esto cambia la forma en que preparo tareas, elijo plantillas y organizo conversaciones con agentes.

## Lo que ocupa esta mesa

Cuando le entrego una asignación a un agente, la pregunta que acabo de escribir es solo parte del material que reciben.

Las instrucciones de operación, el historial de conversaciones, extractos de documentos, resultados de búsqueda y respuestas de herramientas también pueden estar sobre la mesa. Lo que el agente produjo antes puede devolver como material de consulta en la siguiente etapa.

Este espacio se mide en fichas, unidades en las que se representa el contenido del modelo. Para usar la analogía, simplemente entienda que cada material ocupa una parte de la superficie disponible.

Y la tabla necesita acomodar el trabajo que aún se producirá. La entrada y la salida comparten el límite de la ventana; en los modelos de razonamiento, los tokens utilizados en este procesamiento también pueden ingresar esta cuenta. También hay un límite específico para la salida. Una tabla grande, por lo tanto, no significa una respuesta de tamaño ilimitado. La documentación de OpenAI detalla esto [input, output and reasoning count](https://developers.openai.com/api/docs/guides/conversation-state#managing-the-context-window).

## Necesitas tener espacio para trabajar

En clase, dibujé una entrada que crecía hasta que había poco espacio para la salida. Es una forma de visualizar un límite concreto: si lleno casi toda la ventana con material de entrada, reduzco la capacidad disponible para la continuación.

Esto no significa que cada pregunta larga tendrá una respuesta corta o mala. Mientras haya suficiente capacidad, una entrada extensa puede ser justo lo que requiere la tarea. Al acercarse al límite, el comportamiento depende de la herramienta: puede evitar la ejecución, reducir el contexto, comprimir el historial o limitar la continuación.

En el escritorio físico, es la diferencia entre tener los documentos necesarios abiertos y acumular tantos papeles que no hay dónde escribir.

Por lo tanto, antes de añadir otro archivo, me gusta preguntar: **¿Este material ayuda a realizar la tarea actual?**

## El archivo puede permanecer en el armario

Un punto en esta comparación merece atención: tener un documento disponible y usar su contenido en ese momento son situaciones diferentes.

Puedo tener una carpeta con cientos de archivos y solo poner tres documentos sobre la mesa. El resto permanece guardado y se puede consultar cuando sea necesario.

Con un agente que tenga herramientas de lectura y búsqueda, puedo organizar el trabajo de la misma manera: localizar los archivos relevantes, leer los extractos necesarios y volver a las fuentes cuando surja una pregunta.

La existencia del archivo en el ordenador no garantiza que su contenido esté en contexto. Del mismo modo, eliminar su contenido de la conversación no tiene por qué significar eliminar el archivo.

Esta distinción ayuda a separar lo que se salva de lo que se está considerando ahora. [Obsidian [archivos organizados con Bases](/es/tecnologia/bases-de-obsidian-para-organizar-notas-y-trabajar-con-agentes-de-ia/) son un ejemplo de material que puedo guardar en archivos y consultar dependiendo de la tarea.

## Una mesa más grande no lo resuelve todo

Al elegir un modelo, el tamaño de la ventana es una característica importante, pero debe evaluarse junto con la capacidad de realizar la tarea.

Una persona puede tener un escritorio enorme y aún no saber analizar los documentos que recibe. La analogía también tiene este límite: el espacio disponible y la competencia para trabajar son dimensiones diferentes.

Por lo tanto, no deduzco el tamaño de la ventana solo por el precio, el nombre o la posición de un modelo en una familia. Tampoco trato una configuración de mayor esfuerzo de razonamiento como si aumentara la tabla.

Tengo que observar si el modelo contiene el material necesario y si puede producir un resultado adecuado, y tengo que revisar este resultado.

## La compresión es reorganizar el material

A medida que avanza la conversación, se van incorporando nuevos roles, algunas herramientas utilizan la compresión para seguir funcionando: reducen la representación del historial y conservan la información para los siguientes pasos.

En la analogía, es como reemplazar parte de la batería con enchufes de continuidad. La implementación puede ir más allá de un resumen legible, pero la idea práctica es liberar espacio llevando adelante el estado requerido. [Comprpresión OpenAI](https://developers.openai.com/api/docs/guides/compaction), por ejemplo, puede producir un elemento opaco que lleva estado y razonamiento con menos tokens.

La compresión es útil. El cuidado es comprobar si lo que importa para la próxima tarea todavía está disponible: decisiones, restricciones, excepciones y referencias.

Una decisión registrada solo en medio de la conversación depende de cómo se tratará esta historia. Prefiero convertir decisiones importantes en registros que pueda revisar y a los que el agente pueda referirse nuevamente.

## Antes de limpiar la mesa, guarde su trabajo

En clase, mi guía era limpiar la mesa cuando hay un cambio de actividad.

Esto requiere prepararse para la continuidad. Si pasé una hora definiendo reglas con el agente y comencé otra sesión sin registrar esas reglas, es posible que tenga que reconstruir parte del trabajo.

Antes de cerrar un paso, puedo preguntar:

> Registrar el objetivo actual, las decisiones aprobadas, las restricciones, los archivos producidos, los asuntos pendientes y el siguiente paso. Indique dónde están las fuentes que tendremos que consultar nuevamente.

Reviso este registro y lo mantengo con el proyecto. En la siguiente sesión, sirve como punto de partida, acompañado de las instrucciones y documentos necesarios.

El archivo solo ayuda si se carga o se consulta. Mantenerlo es parte del trabajo; prepare su recuperación también. Detallo este cuidado en [El trabajo del agente necesita sobrevivir a la conversación](/es/tecnologia/el-trabajo-del-agente-necesita-sobrevivir-a-la-conversacion/).

## Organizar el contexto es parte de la ejecución

En el ejemplo de la clase, estábamos creando un agente para apoyar la preparación de reuniones para una célula de la iglesia. Hubo una etapa de investigación y definición de pautas, seguida de la producción del material de la semana.

Tras registrar las directrices aprobadas, la etapa de producción podría comenzar con estas reglas y el mensaje que serviría de base para la reunión. Los documentos de investigación seguirían estando disponibles para consulta.

Así es como trato de organizar el trabajo con los agentes: definir lo que debe estar sobre la mesa ahora, registrar lo que se decidió y preparar el siguiente paso.

Antes de buscar una mesa más grande, vale la pena mirar los papeles que dejé tirados.

## Referencias técnicas

- [OpenAI — Estado de conversación](https://developers.openai.com/api/docs/guides/conversation-state): límites de ventana, entradas, salidas y tokens de razonamiento.

- [OpenAI X Compactación](https://developers.openai.com/api/docs/guides/compaction): reducción del contexto y continuidad del estado.
