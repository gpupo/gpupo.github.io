# Cómo convertí vídeos y podcasts en una biblioteca de investigación personal

Published: 2026-08-06
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/como-converti-videos-y-podcasts-en-una-biblioteca-de-investigacion-personal/
Language: es-ES
Portuguese original: https://www.gpupo.com/artigos/biblioteca-pessoal-videos-podcasts/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-24
Tags: Buscar, YouTube, Podcasts, Transcripción, Local AI, Obsidian, FastAPI

---

Durante mucho tiempo, guardé vídeos y podcasts interesantes para verlos más tarde. Cuando finalmente vi uno de ellos, el problema cambió de lugar: unos días después recordé la idea, pero no recordé en qué contenido apareció, en qué sección se discutió o cómo se relacionó con lo que ya estaba estudiando.

El enlace guardado no registraba este contexto, solo señalaba algo que yo tenía la intención de consumir.

Fue por esta frustración que `video-data-product` nació, un proyecto para convertir vídeos de YouTube y episodios de podcast en una biblioteca de investigación personal. Al principio, descargó metadatos y transcripciones. Con el uso, comenzó a organizar referencias, generar artefactos de lectura y reducir el esfuerzo para recuperar una idea antigua.

## El problema estaba en la recuperación

Los vídeos y podcasts son buenos formatos para seguir una conversación, demostración o explicación larga. Son menos convenientes cuando necesito hacer referencia a una idea específica.

Un vídeo de una hora puede contener dos minutos relevantes para una decisión. Un episodio de podcast podría mencionar una referencia importante en medio de una conversación que no quiero volver a visitar en su totalidad. Buscar este pasaje en la memoria o arrastrar la línea de tiempo requiere un alto coste para una pequeña pregunta.

Quería responder a tres preguntas sin volver a ver todo:

- ¿El contenido realmente aborda el tema que estoy investigando?
- ¿En qué pasaje aparece la idea relevante?
- ¿Vale la pena convertir este material en una referencia permanente?

La biblioteca debe ayudar con esta clasificación y preservar el contexto de lo que merece permanecer disponible.

## El conducto de ingestión

El proyecto recibe una URL o identificador y realiza un procesamiento asíncrono:

```text
URL ou ID
  → metadados e descrição
  → legendas ou áudio
  → transcrição normalizada
  → resumo e outros artefatos
  → índice, coleções e referências
```

Para YouTube, uso `yt-dlp` para recopilar los metadatos y obtener los subtítulos disponibles. La transcripción se normaliza y se almacena en texto, además de una versión estructurada por segmentos y marcas de tiempo.

Los podcasts requieren otra ruta. Cuando no hay transcripción publicada, el sistema resuelve los datos del episodio, descarga temporalmente el audio, normaliza el archivo con `ffmpeg` y lo envía al servicio ASR de mi homelab. Este servicio utiliza Whisper detrás de un punto final LiteLLM que admite la API OpenAI. Después de eso, el episodio ingresa los mismos pasos semánticos utilizados por los vídeos.

Una vez procesados, el vídeo y el podcast son artículos del mismo catálogo.

<figure class="editorial-photo">
  <img src="/assets/images/video-data-product-pipeline.svg" alt="Diagrama de la tubería de la biblioteca: YouTube pasa por yt-dlp, los podcasts pasan por ffmpeg y Whisper local, las dos fuentes convergen en una transcripción estructurada y van a análisis con Qwen 3.5." loading="lazy">
  <figcaption>Los vídeos y podcasts tienen diferentes ingestas, pero convergen en la misma transcripción, el mismo canal de IA local y los mismos artefactos de investigación.</figcaption>
</figure>

## La transcripción es el primer artefacto, no el último

La transcripción hace que el contenido se pueda buscar, pero una transcripción completa puede ser de decenas de miles de palabras. Te ayuda a encontrar un extracto, pero no responde rápidamente si vale la pena invertir tiempo en ese elemento.

Por lo tanto, he añadido artefactos derivados:

- resumen para una primera lectura;
- idea principal, con una oración y un párrafo de contexto;
- hoja bibliográfica de Obsidian;
- ideas que resaltan puntos menos obvios;
- mapa conceptual interactivo;
- segmentos con marcas de tiempo para volver a la fuente original.

Estos artefactos tienen diferentes funciones. El resumen se utiliza para la selección. El registro bibliográfico conserva la referencia. Los segmentos permiten la auditoría. El mapa le ayuda a observar las relaciones entre los sujetos.

No trato el análisis generado por el modelo como la fuente final. Cuando una declaración parece importante, vuelvo a la transcripción y, si es necesario, al vídeo o episodio original. El modelo reduce el tiempo de lectura inicial; la fuente sigue siendo responsable de la evidencia.

## La IA local como parte de la arquitectura

La generación de estos artefactos ocurre con la IA local. La aplicación no llama directamente a una API de modelo público: envía solicitudes a través de HTTP a LiteLLM que mantengo en homelab, utilizando una interfaz compatible con la API OpenAI. En la configuración registrada en agosto de 2026, los cinco pasos de análisis se realizan con el modelo `qwen/qwen3.5-9b`.

El modelo no está acoplado al backend FastAPI. LiteLLM funciona como una puerta de enlace entre la aplicación y la infraestructura de inferencia, por lo que puedo cambiar el modelo o ajustar el enrutamiento sin reescribir la tubería. Cada tarea también tiene su propio indicador, versionado junto con el código: resumir, extraer la idea principal, producir la hoja bibliográfica, encontrar ideas y crear el mapa conceptual.

Este diseño mantiene las transcripciones y análisis dentro de mi infraestructura y hace posible reprocesar la colección sin convertir cada experimento en el consumo de una API comercial. El coste no desaparece; cambia a capacidad de inferencia, energía, tiempo de cola y operación de homelab. A cambio, obtengo control sobre los modelos, las indicaciones y hacia dónde van los datos.

El mismo principio se aplica a los podcasts sin una transcripción publicada. Whisper se ofrece como otro servicio detrás de la puerta de enlace local. Para la aplicación, el análisis de texto y ASR utilizan contratos conocidos; para mí, siguen siendo componentes que puedo observar, actualizar y reemplazar de forma independiente.

<figure class="editorial-photo">
  <img src="/assets/images/video-data-product-ia-local.svg" alt="Diagrama de arquitectura local: FastAPI y el trabajador envían texto y audio a LiteLLM en Homelab, que enruta las solicitudes a Qwen 3.5 y Whisper antes de devolver los resultados para el almacenamiento y la consulta." loading="lazy">
  <figcaption>O LiteLLM desacopla la aplicación de los modelos: Qwen 3.5 se encarga de los artefactos semánticos y Whisper de la transcripción, ambos dentro de homelab.</figcaption>
</figure>

## La interfaz se convirtió en una herramienta de detección

Hoy uso la aplicación como una combinación de bandeja de entrada, catálogo y herramienta de búsqueda. Envié contenido sin decidir en ese momento si merece una hora de mi atención. Después del procesamiento, encuentro miniatura, estado, descripción, resumen y transcripción en un solo lugar.

Mi primera lectura es el resumen, que responde a la decisión más práctica: ¿seguir investigando o dejar el artículo archivado?

### Clasificación por estrellas

Uso estrellas como un simple filtro. No todos los elementos deben convertirse en una referencia permanente. Algunos son para investigaciones específicas; otros merecen ser revisados y relacionados con notas existentes.

Una breve evaluación le permite separar estos casos sin crear un proceso de catalogación engorroso.

### Colecciones temáticas

Las colecciones reúnen elementos por problema o línea de investigación, y no solo por canal, fecha o título. El mismo vídeo puede participar en una colección sobre agentes de IA y otra sobre observabilidad, porque los temas no respetan una sola categoría.

### Búsqueda de transcripciones

Cuando recuerdo un término, tecnología o ejemplo, busco directamente en el texto y veo las marcas de tiempo asociadas. La misma búsqueda también funciona antes de mirar: puedo confirmar si el tema fue realmente discutido o si solo aparece en el título y la descripción.

## La tarjeta bibliográfica acorta el camino a las notas

La tarjeta bibliográfica fue diseñada para entrar en mi sistema de notas. Contiene frontmatter, datos bibliográficos, referencias en formato ABNT, temas, citas y enlaces wiki.

La ventaja no es solo ahorrar unos minutos de formato, sino reducir la distancia entre encontrar una fuente y relacionarla con una decisión arquitectónica, una nota antigua u otra referencia de biblioteca.

Cuando esta distancia es grande, el material interesante vuelve a ser solo un enlace guardado. Cuando el camino es corto, la fuente se convierte en parte del contexto que puedo consultar.

## Lo que queda en cada capa

Traté el proyecto como un producto de datos porque cada tipo de información tiene un ciclo de vida diferente:

| Capa | Responsabilidad |
| --- | --- |
| Almacenamiento compatible con S3 | Archivos originales y artefactos derivados |
| PostgreSQL | Índice, estado, reseñas, colecciones y membresías |
| Sistema de archivos local | Caché y archivos de procesamiento temporal |
| FastAPI | API y coordinación de operaciones |
| SvelteKit | Interfaz de biblioteca |
| CLI | Reprocesamiento, reconciliación y diagnóstico |

Las transcripciones permanecen disponibles como texto y JSON. Los análisis son archivos Markdown. El mapa conceptual es HTML independiente. Los formatos simples permiten consultar el material fuera de la interfaz actual y reducir el riesgo de vincular la colección a una sola aplicación.

## Asíncrono desde el principio

La descarga de contenido, la conversión de audio, la transcripción y las plantillas de llamadas son operaciones que consumen mucho tiempo. El procesamiento asíncrono permite que la interfaz siga siendo útil mientras el elemento se mueve por la cola.

El sistema mantiene estados explícitos de espera, procesamiento, éxito y error, y durante la inicialización reconcilia los trabajos incompletos para que un reinicio no transforme la cola en un estado desconocido.

Esta decisión solo se hizo evidente cuando el proyecto dejó de procesar un elemento. Un script síncrono era suficiente para la primera prueba. Una biblioteca que recibe elementos continuamente debe decirle qué sucedió con cada trabajo y ofrecer una manera de reprocesarlo.

## Observabilidad y publicación

El proyecto cuenta con instrumentación con OpenTelemetry para rastrear la cola, pasos de ingestión, llamadas de análisis, errores y tiempos de procesamiento. Evito incluir transcripciones, títulos o URLs en los atributos de telemetría; estos datos pertenecen al catálogo, no a las trazas.

Tras la implementación, el backend y el frontend se publican en imágenes separadas con la misma revisión y se ejecutan en Nomad. El flujo aplica migraciones, reconcilia el catálogo y valida la aplicación antes de completar la publicación.

Estas decisiones serían exageradas para el script inicial, y se volvieron útiles cuando el sistema comenzó a guardar una parte real de mi investigación y un error de procesamiento dejó de ser solo un inconveniente local.

## Límites que considero parte del producto

Hay cuatro límites que no escondería de nadie que intente construir algo similar.

Primero, la transcripción depende de la calidad de los subtítulos o audio. Los nombres propios, los términos técnicos y las declaraciones superpuestas pueden generar errores. Las marcas de tiempo ayudan con la corrección de pruebas, pero no eliminan la necesidad de verificar la fuente.

En segundo lugar, los análisis semánticos tienen coste y variabilidad, incluso cuando el modelo se ejecuta localmente. El resumen puede ser útil para la selección y aún omitir un matiz importante. La salida debe tratarse como un índice de lectura, no una edición autorizada del contenido.

En tercer lugar, local no significa sin fronteras. El backend envía audio y texto a servicios separados dentro de Homelab, por lo que mantengo estos componentes en una red controlada y evito grabar transcripciones, mensajes o respuestas en telemetría. Si la puerta de enlace estuviera configurada para usar un proveedor externo, tendría que reevaluar la retención de contenido, los términos de uso y la idoneidad antes de enviar material sensible.

Quarto, la descarga y el almacenamiento de medios no resuelven los derechos de autor. La biblioteca es para investigación personal, debe preservar el origen y debe respetar los términos de la plataforma y las reglas aplicables al uso del contenido.

## Lo que cambió en mi proceso

Antes, acumulaba enlaces, ahora acumulo artefactos que puedo consultar.

Esta diferencia ha cambiado la forma en que consumo contenido. No todos los vídeos deben verse de principio a fin. A veces el resumen resuelve el triaje. A veces la búsqueda encuentra un pasaje específico. En otros casos, el análisis indica que vale la pena verlo cuidadosamente, grabar una nota y relacionar la fuente con otras ideas.

El proyecto no fue creado para aumentar el volumen de consumo, sino que reduce el coste de seleccionar, recuperar y preservar lo que sigue siendo relevante.

## Siguientes mediciones

El siguiente paso es reemplazar las impresiones con mediciones simples:

- tiempo entre el envío de una URL y la transcripción de búsqueda;
- tasa de éxito y reprocesamiento por origen;
- muestreo de errores de transcripción en términos técnicos;
- tiempo para encontrar una sección usando la búsqueda, en comparación con la navegación manual;
- número de artículos que se convirtieron en referencias permanentes después de la clasificación.

Estas medidas le ayudan a decidir dónde invertir. Si la ingestión falla, necesito mejorar la cola y los adaptadores. Si la transcripción es correcta pero nadie regresa a los elementos, el problema es probable con la interfaz o los artefactos de detección.

## Conclusión

`video-data-product` comenzó como una API para extraer metadatos y transcripciones. Hoy me ayuda a preservar el contexto de las fuentes que encuentro y decidir cuáles merecen atención continua.

El principio que queda es simple: una biblioteca de investigación necesita registrar más que la dirección de un medio. Debe preservar el contenido consultable, la referencia, las señales de relevancia y el camino de regreso a la fuente original.

Para cualquiera que quiera construir algo similar, comenzaría con una sola fuente, una transcripción con capacidad de búsqueda y un flujo de reprocesamiento explícito. Solo entonces agregaría análisis semánticos, colecciones y mapas conceptuales. La biblioteca se vuelve más útil cuando cada capa resuelve un problema observado en uso, y no cuando la interfaz solo acumula funciones.
