# Mis complementos de Obsidian en 2026, cuáles conservo y cuáles desactivo

Published: 2026-11-06
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/mis-complementos-de-obsidian-en-2026-cuales-conservo-y-cuales-desactivo/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/plugins-obsidian-uso-desativo-2026/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-15
Tags: Obsidian, Configuración, Gestión del conocimiento

---

<figure class="editorial-photo">
  <img src="/assets/images/plugins-obsidian-2026.webp" alt="Libreta abierta con notas interconectadas y módulos de búsqueda, plantillas, tarjetas de dibujo y tarjetas iluminadas; otros módulos están desconectados en la mesa." width="1536" height="1024" loading="eager" decoding="async">
  <figcaption>Ilustración conceptual generada por IA: módulos activos y desactivados en un portátil.</figcaption>
</figure>

Mi bóveda de Obsidian reúne notas de estudio, referencias, textos e inventarios. Para trabajar con este material, mantengo recursos nativos de búsqueda, navegación y propiedades, así como extensiones para plantillas, dibujos, exportación y estudio.

A partir del 6 de noviembre de 2026, la configuración ha **siete plugins de la comunidad habilitados y ocho instalados pero desactivados**. En el archivo nativo, hay 13 entradas activadas y 18 desactivadas.

Este inventario hace referencia cruzada a la configuración con los archivos de la bóveda. Estar habilitado no mide la frecuencia de uso, y la desactivación no explica por sí sola el motivo de la elección. Incluso hay consultas y accesos directos que permanecieron después de que sus plugins se apagaron.

## Los siete miembros de la comunidad que mantengo calificados

Las versiones siguientes son las que están instaladas en mi bóveda. Los nombres y roles provienen de manifiestos locales; los enlaces conducen a los proyectos correspondientes.

| Plugins | Versión instalada | Función |
|---|---|---|
| [Kanban](https://github.com/obsidian-community/obsidian-kanban) | 2.0.51 | Crear tablas basadas en archivos Markdown. |
| [Plantilla](https://github.com/silentvoid13/Templater) | 2.18.1 | Crear y usar plantillas. |
| [Plugin de Pandoc](https://github.com/oliverbalfour/obsidian-pandoc) | 0.4.1 | Ofrece comandos de exportación para formatos como DOCX, ePub y PDF. |
| [Imágenes locales más](https://github.com/sergei-korneev/obsidian-local-images-plus) | 0.16.4 | Descargue medios externos y ajuste los enlaces de notas a archivos locales. |
| [Omnisearch](https://github.com/scambier/obsidian-omnisearch) | 1.28.2 | Añadir un motor de búsqueda a la bóveda. |
| [Excalidraw](https://github.com/zsviczian/obsidian-excalidraw-plugin) | 2.20.6 | Editar y ver dibujos de Excalidraw. |
| [Repetición espaciada](https://github.com/st3v3nmw/obsidian-spaced-repetition) | 1.13.8 | Revise las tarjetas y notas con repetición espaciada. |

### Plantillas, búsqueda y exportación

La plantilla apunta a la carpeta `Templates` y está configurada para activar la creación de archivos. Hay un acceso directo asociado con la plantilla de nota efímera y un archivo con sintaxis de Templater en esta carpeta. La función de plantillas nativas también está activada y utiliza el mismo directorio.

Al buscar, Omnisearch tiene el acceso directo `Mod+Shift+F`. En este archivo de configuración, `Mod` representa `Ctrl` en Linux y `Cmd` en macOS, según [API definition](https://github.com/obsidianmd/obsidian-api/blob/master/obsidian.d.ts). La búsqueda nativa permanece habilitada, pero su comando de apertura no tiene un acceso directo personalizado. Los dos mecanismos coexisten.

Pandoc tiene un acceso directo para la exportación de PDF. Es una ruta preparada para la exportación, aunque esta encuesta no probó la ejecución de Pandoc o sus dependencias externas.

### Imágenes, dibujos, tarjetas y marcos

Local Images Plus está configurado para procesar archivos creados, con la actualización en tiempo real desactivada. Obsidian envía nuevos archivos adjuntos a `assets`. Estos son ajustes consistentes con mantener los medios junto con las notas, sin permitir que el complemento asigne el origen de cada imagen almacenada.

En la carpeta `notes`, tres archivos contienen la propiedad `excalidraw-plugin`, que identifica el material en el formato Excalidraw.

La repetición espaciada deja un registro más específico: cinco archivos en esta carpeta contienen comentarios de programación de revisión ``. La configuración reconoce `#flashcards`, utiliza `#review` para la revisión de notas y permite espacios reforzados. Ya describí este arreglo en la publicación sobre [flashcards y repetición espaciada](/es/tecnologia/tarjetas-y-repeticion-espaciada-en-obsidian-preguntas-huecos-y-mazos-en-mi-archivo/).

Kanban también tiene material en la bóveda: cuatro archivos, fuera de `notes`, tienen la propiedad `kanban-plugin: board`. Buscar solo en la carpeta de notas principales habría dejado estos marcos fuera de la encuesta.

## Las ocho comunidades instaladas que están desconectadas

| Plugins | Versión instalada | Función |
|---|---|---|
| Renombrar automáticamente desde ID | 0.1.0 | Renombrar notas al guardar, desde la propiedad `id`. |
| [Balas BuJo](https://github.com/frankolson/obsidian-bujo-bullets) | 1.2.1 | Añadir tipos de casilla de verificación para los marcadores Bullet Journal. |
| [Dataview](https://github.com/blacksmithgu/obsidian-dataview) | 0.5.68 | Crear consultas y visualizaciones de datos. |
| [Resaltado](https://github.com/chetachiezikeuzor/Highlightr-Plugin) | 1.2.2 | Ofrece un menú de marcado con colores configurables. |
| [Herramientas de sirena](https://github.com/dartungar/obsidian-mermaid) | 1.3.0 | Añadir herramientas visuales a los diagramas de Sirena. |
| [Comandos Shell](https://github.com/taitava/obsidian-shellcommands) | 0.23.0 | Defina comandos del sistema y asócielos con atajos o automatizaciones. |
| [Eliminar Newlines](https://github.com/handcartcactus/obsidian-remove-newlines) | 1.0.7 | Quita saltos de línea o líneas vacías del texto seleccionado o pegado. |
| [Tipografía](https://github.com/coignard/obsidian-typographer) | 1.0.1 | Aplicar ajustes tipográficos, sustituciones y emparejamientos de caracteres. |

Dataview es el caso que más llama la atención. En [August retrate](/es/tecnologia/obsidian-para-escribir-que-desactive-y-que-conserve/), apareció entre los calificados. Ahora está desactivado, pero 103 archivos Markdown directamente en `notes` aún contienen la apertura del bloque `dataview`.

Las consultas permanecen guardadas, aunque el plugin que las ejecuta está desactivado. Bases está activada y hay 19 archivos `.base` fuera de la papelera de reciclaje de bóveda. La coexistencia de estos archivos no demuestra una migración completa de Dataview a Bases.

También hay atajos para Highlightr, BuJo Bullets y Remove Newlines. En el móvil, la barra de herramientas todavía hace referencia a un comando BuJo Bullets. Por lo tanto, la lista de atajos por sí sola no sirve como un inventario de complementos activos.

Todavía hay 19 archivos directamente en `notes` con bloques `mermaid`, aunque Mermaid Tools está desactivado. Deshabilitar una extensión no elimina el material asociado a ella.

## Plugins nativos que se mantienen conectados

[Los plugins nativos](https://obsidian.md/help/plugins) son las características incluidas en Obsidian. En mi `core-plugins.json`, las entradas habilitadas son estas:

| Grupo | Entradas conectadas |
|---|---|
| Buscar y abrir archivos | Explorador de archivos, búsqueda y selector rápido. |
| Explorar relaciones | Panel de backlinks, enlaces salientes y etiquetas. |
| Consultar metadatos | Propiedades y bases. |
| Crear notas | Plantillas de notas únicas y creador. |
| Acceder a comandos y supervisar la edición | Paleta de comandos, estado del editor y resumen (Esquema). |

El creador de notas individuales apunta a `notes`, utiliza una plantilla predeterminada y tiene el formato `0.YYYYMMDD.HHmm`. `app.json` también dirige nuevas notas a `notes` y archivos adjuntos a `assets`.

Mi lectura de este conjunto es que el entorno favorece la apertura de archivos, la escritura, el seguimiento de las relaciones y el trabajo con las propiedades.

## Los nativos que dejo apagados

La lista completa de entradas deshabilitadas es:

| Grupo | Entradas desconectadas |
|---|---|
| Exploración y organización visual | Gráficos, Canvas, favoritos y espacios de trabajo. |
| Captura y rutina | Notas diarias, nota aleatoria y grabadora de audio. |
| Soporte de edición y lectura | Panel de notas, vista previa de la página, compositor de notas, comandos con `/` y contador de palabras. |
| Presentación y navegación web | Diapositivas y visor web. |
| Servicios y recuperación | Publicar, Sincronizar y recuperar archivos. |
| Otra entrada de archivo | `markdown-importer`. |

Los recuentos en este post corresponden a entradas guardadas en JSON. Mantuve el identificador técnico `markdown-importer` para registrar exactamente lo que hay en el archivo.

Las notas diarias siguen teniendo accesos directos registrados, a pesar de que la función está desactivada. El gráfico y Canvas también permanecen deshabilitados, como en el post de agosto. Aún así, hay una herramienta de dibujo habilitada: Excalidraw.

La recuperación de archivos merece una revisión por separado. [La documentación de características](https://obsidian.md/help/plugins/file-recovery) describe la recuperación por instantáneas periódicas, copias del contenido de la nota. Dado que esta opción está desactivada aquí, no debe contarse como protección activa para esta bóveda. Publicar y sincronizar también están deshabilitados; Este estado no le indica qué procesos de publicación o sincronización existen fuera de la aplicación.
