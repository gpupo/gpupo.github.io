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
Tags: Investigación, YouTube, Podcasts, Transcripción, IA local, Obsidian, FastAPI

---

A veces solo me interesan dos minutos de un vídeo de una hora. Días después aún recordaba la idea. ¿En qué vídeo o episodio de podcast la había oído? El enlace que había guardado tampoco me decía qué relación tenía ese pasaje con lo que estaba estudiando.

Empecé `video-data-product` con una API para descargar metadatos y transcripciones. Poco a poco fui creando una biblioteca personal de investigación para responder a tres preguntas.

- ¿El contenido realmente aborda el tema que estoy investigando?
- ¿En qué pasaje aparece la idea relevante?
- ¿Vale la pena convertir este material en una referencia permanente?

La biblioteca debe ayudar con esta clasificación y preservar el contexto de lo que merece permanecer disponible.

## Cómo incorporo vídeos y podcasts a la biblioteca

El proyecto recibe una URL o identificador y realiza un procesamiento asíncrono:

```text
URL o ID
  → metadatos y descripción
  → subtítulos o audio
  → transcripción normalizada
  → resumen y otros artefactos
  → índice, colecciones y referencias
```

Para YouTube, uso `yt-dlp` para recopilar los metadatos y obtener los subtítulos disponibles. La transcripción se normaliza y se almacena en texto, además de una versión estructurada por segmentos y marcas de tiempo.

Los podcasts requieren otra ruta. Cuando no hay transcripción publicada, el sistema resuelve los datos del episodio, descarga temporalmente el audio, normaliza el archivo con `ffmpeg` y lo envía al servicio ASR de mi homelab. Accedo a Whisper a través de LiteLLM con una interfaz compatible con la API de OpenAI. A partir de ahí analizo la transcripción igual que la de un vídeo.

Una vez procesados, el vídeo y el podcast son artículos del mismo catálogo.

<figure class="editorial-photo">
  <img src="/assets/images/video-data-product-pipeline.svg" alt="Los vídeos de YouTube pasan por yt-dlp y los podcasts por ffmpeg y Whisper. Las dos rutas producen una transcripción que Qwen 3.5 analiza en local." width="1200" height="760" loading="lazy">
  <figcaption>A partir de la transcripción uso el mismo pipeline para generar el resumen, la idea principal, la ficha bibliográfica, los hallazgos y el mapa conceptual.</figcaption>
</figure>

## La transcripción es el primer artefacto, no el último

La transcripción hace que el contenido se pueda buscar, pero una transcripción completa puede ser de decenas de miles de palabras. Te ayuda a encontrar un extracto, pero no responde rápidamente si vale la pena invertir tiempo en ese elemento.

Por lo tanto, he añadido artefactos derivados:

- resumen para una primera lectura;
- idea principal, con una oración y un párrafo de contexto;
- ficha bibliográfica para Obsidian;
- ideas que resaltan puntos menos obvios;
- mapa conceptual interactivo;
- segmentos con marcas de tiempo para volver a la fuente original.

Estos artefactos tienen diferentes funciones. El resumen se utiliza para la selección. El registro bibliográfico conserva la referencia. Los segmentos permiten la auditoría. El mapa le ayuda a observar las relaciones entre temas.

No trato el análisis generado por el modelo como la fuente final. Cuando una declaración parece importante, vuelvo a la transcripción y, si es necesario, al vídeo o episodio original. El modelo reduce el tiempo de lectura inicial; la fuente sigue siendo responsable de la evidencia.

## La IA local como parte de la arquitectura

La generación de estos artefactos ocurre con la IA local. La aplicación no llama directamente a una API de modelo público: envía solicitudes a través de HTTP a LiteLLM que mantengo en mi homelab, utilizando una interfaz compatible con la API OpenAI. En la configuración registrada en agosto de 2026, los cinco pasos de análisis se realizan con el modelo `qwen/qwen3.5-9b`.

LiteLLM actúa como intermediario entre el backend de FastAPI y la infraestructura de inferencia. Puedo cambiar el modelo o ajustar el enrutamiento sin reescribir el pipeline. Mantengo junto al código un prompt por tarea para resumir, extraer la idea principal, generar la ficha bibliográfica, identificar hallazgos y crear el mapa conceptual.

Este diseño mantiene las transcripciones y análisis dentro de mi infraestructura y hace posible reprocesar la colección sin convertir cada experimento en el consumo de una API comercial. El coste no desaparece; cambia a capacidad de inferencia, energía, tiempo de cola y operación de homelab. A cambio, obtengo control sobre los modelos, las indicaciones y hacia dónde van los datos.

El mismo principio se aplica a los podcasts sin una transcripción publicada. Whisper se ofrece como otro servicio detrás de la puerta de enlace local. Para la aplicación, el análisis de texto y ASR utilizan contratos conocidos; para mí, siguen siendo componentes que puedo observar, actualizar y reemplazar de forma independiente.

<figure class="editorial-photo">
  <img src="/assets/images/video-data-product-ia-local.svg" alt="FastAPI y el worker envían texto y audio a LiteLLM. En el homelab, LiteLLM dirige el texto a Qwen 3.5 y el audio a Whisper. Los resultados vuelven a la aplicación." width="1200" height="720" loading="lazy">
  <figcaption>LiteLLM me permite cambiar los modelos sin modificar la aplicación. Dentro del homelab, Whisper transcribe el audio y Qwen 3.5 analiza el texto.</figcaption>
</figure>

## La interfaz se convirtió en una herramienta de selección

Hoy uso la aplicación como una combinación de bandeja de entrada, catálogo y herramienta de búsqueda. Envío contenido sin decidir en ese momento si merece una hora de mi atención. Después del procesamiento, encuentro miniatura, estado, descripción, resumen y transcripción en un solo lugar.

Mi primera lectura es el resumen, que responde a la decisión más práctica: ¿seguir investigando o dejar el artículo archivado?

### Clasificación por estrellas

Uso estrellas como un simple filtro. No todos los elementos deben convertirse en una referencia permanente. Algunos son para investigaciones específicas; otros merecen ser revisados y relacionados con notas existentes.

Una breve evaluación le permite separar estos casos sin crear un proceso de catalogación engorroso.

### Colecciones temáticas

Las colecciones reúnen elementos por problema o línea de investigación, y no solo por canal, fecha o título. El mismo vídeo puede participar en una colección sobre agentes de IA y otra sobre observabilidad, porque los temas no respetan una sola categoría.

### Búsqueda de transcripciones

Cuando recuerdo un término, tecnología o ejemplo, busco directamente en el texto y veo las marcas de tiempo asociadas. La misma búsqueda también funciona antes de mirar: puedo confirmar si el tema fue realmente discutido o si solo aparece en el título y la descripción.

## La ficha bibliográfica acorta el camino a las notas

La ficha bibliográfica fue diseñada para entrar en mi sistema de notas. Contiene frontmatter, datos bibliográficos, referencias en formato ABNT, temas, citas y enlaces wiki.

La ventaja no es solo ahorrar unos minutos de formato, sino reducir la distancia entre encontrar una fuente y relacionarla con una decisión arquitectónica, una nota antigua u otra referencia de biblioteca.

Cuando esta distancia es grande, el material interesante vuelve a ser solo un enlace guardado. Cuando el camino es corto, la fuente se convierte en parte del contexto que puedo consultar.

## Lo que queda en cada capa

Traté el proyecto como un producto de datos porque cada tipo de información tiene un ciclo de vida diferente:

| Capa | Responsabilidad |
| --- | --- |
| Almacenamiento compatible con S3 | Archivos originales y artefactos derivados |
| PostgreSQL | Índice, estado, valoraciones, colecciones y asociaciones |
| Sistema de archivos local | Caché y archivos de procesamiento temporal |
| FastAPI | API y coordinación de operaciones |
| SvelteKit | Interfaz de biblioteca |
| CLI | Reprocesamiento, reconciliación y diagnóstico |

Las transcripciones permanecen disponibles como texto y JSON. Los análisis son archivos Markdown. El mapa conceptual es HTML independiente. Los formatos simples permiten consultar el material fuera de la interfaz actual y reducir el riesgo de vincular la colección a una sola aplicación.

## Cuándo dejó de bastarme el script síncrono

Para la primera prueba me bastó un script síncrono. Cuando empecé a añadir material con frecuencia, quería seguir consultando la biblioteca mientras el sistema descargaba y convertía el audio, transcribía la conversación y llamaba a los modelos.

Ahora puedo ver qué tareas están en cola, en curso, terminadas o con errores y volver a procesar cada elemento. Al arrancar, el sistema revisa las tareas pendientes de la sesión anterior.

## Observabilidad y publicación

El proyecto cuenta con instrumentación con OpenTelemetry para rastrear la cola, pasos de ingestión, llamadas de análisis, errores y tiempos de procesamiento. Evito incluir transcripciones, títulos o URLs en los atributos de telemetría; estos datos pertenecen al catálogo, no a las trazas.

Tras la implementación, el backend y el frontend se publican en imágenes separadas con la misma revisión y se ejecutan en Nomad. El flujo aplica migraciones, reconcilia el catálogo y valida la aplicación antes de completar la publicación.

Estas decisiones serían exageradas para el script inicial, y se volvieron útiles cuando el sistema comenzó a guardar una parte real de mi investigación y un error de procesamiento dejó de ser solo un inconveniente local.

## Límites que considero parte del producto

Hay cuatro límites que no escondería de nadie que intente construir algo similar.

Primero, la transcripción depende de la calidad de los subtítulos o audio. Los nombres propios, los términos técnicos y las voces que se solapan pueden generar errores. Las marcas de tiempo ayudan con la revisión, pero no eliminan la necesidad de verificar la fuente.

En segundo lugar, los análisis semánticos tienen coste y variabilidad, incluso cuando el modelo se ejecuta localmente. El resumen puede ser útil para la selección y aún omitir un matiz importante. La salida debe tratarse como un índice de lectura, no una edición autorizada del contenido.

En tercer lugar, incluso los servicios locales necesitan una red controlada. El backend envía audio y texto a servicios separados dentro de mi homelab, por lo que mantengo estos componentes en una red controlada y evito grabar transcripciones, mensajes o respuestas en telemetría. Si la puerta de enlace estuviera configurada para usar un proveedor externo, tendría que reevaluar la retención de contenido, los términos de uso y la idoneidad antes de enviar material sensible.

Cuarto, la descarga y el almacenamiento de medios no resuelven los derechos de autor. La biblioteca es para investigación personal, debe preservar el origen y debe respetar los términos de la plataforma y las reglas aplicables al uso del contenido.

## Lo que aún quiero medir

Ahora empiezo por el resumen o busco una expresión en la transcripción. Todavía quiero medir cuánto tiempo ahorro. Estos son los indicadores que quiero seguir.

- tiempo entre el envío de una URL y el momento en que se puede buscar en la transcripción;
- tasa de éxito y reprocesamiento por origen;
- muestreo de errores de transcripción en términos técnicos;
- tiempo para encontrar una sección usando la búsqueda, en comparación con la navegación manual;
- número de elementos que se convierten en referencias permanentes después de la clasificación.

Si volviera a empezar, elegiría una sola fuente y me aseguraría de poder volver a procesar las transcripciones. Antes de añadir mapas y colecciones haría la prueba que más me interesa. ¿Encuentro esos dos minutos más rápido con la búsqueda y las marcas de tiempo que moviendo la barra de reproducción?
