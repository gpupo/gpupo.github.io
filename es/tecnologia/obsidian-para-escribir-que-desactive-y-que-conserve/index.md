# Obsidian para escribir, qué desactivé y qué conservé

Published: 2026-08-24
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/obsidian-para-escribir-que-desactive-y-que-conserve/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/meu-obsidian-de-escrita-tem-o-grafo-desligado/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Obsidian, Escritura, Configuración, Productividad

---

Obsidian tiene el gráfico desactivado. Canvas, notas diarias, presentaciones, grabadora de audio, contador de palabras y nota aleatoria también están desactivados.

<figure class="editorial-photo">
  <img src="/assets/images/meu-obsidian-de-escrita-tem-o-grafo-desligado/notebook.webp" alt="Tres cuadernos de diferentes tamaños con etiquetas en sus portadas." width="1280" height="960" loading="lazy" decoding="async">
  <figcaption>Cuadernos de papel. L.Marie / <a href="https://commons.wikimedia.org/wiki/File:Notebooks.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

Esto no viene de una defensa teórica del minimalismo. Es el estado observado en el archivo actual de plugins nativos de bóveda. Junto a las opciones desactivadas, el explorador de archivos, la búsqueda, los vínculos de retroceso, los enlaces salientes, las propiedades, las plantillas, el contorno y las bases permanecen conectados.

La configuración describe mejor mi entorno de escritura que una lista de características que ofrece Obsidian.

## La recomendación y la configuración

En enero de 2026, guardé una nota sobre cómo convertir Obsidian en una aplicación de escritura enfocada. Compiló recomendaciones para Live Preview, plegado de secciones, vínculos de retroceso, contorno, Better Word Count, tiempo de lectura, objetivos de palabras, atajos de notas al pie y diferentes complementos de “modo zen”.

En la configuración actual, gran parte de esta lista no aparece. Mejor conteo de palabras, tiempo de lectura, objetivos de escritura, ProZen, desplazamiento de máquina de escribir y Stille no se encuentran entre los complementos de la comunidad habilitados. El contador de palabras nativo está desactivado.

El contraste es útil porque separa una nota de investigación del entorno realmente adoptado. El primero dijo “estas opciones pueden ayudar”. El actual JSON dice “estas opciones están activadas”. No son la misma evidencia.

Los recursos que se han vuelto activos pueden agruparse por el trabajo que realizan:

| Trabajo | Características activas |
|---|---|
| buscar archivo | explorador, búsqueda global y selector rápido |
| desplazarse por un texto largo | esquema |
| relacionar notas | enlaces de salida y backlinks |
| mantener metadatos | propiedades y Bases |
| iniciar una estructura | plantillas e identificador único |
| editar | Vista previa en vivo, conversión de archivos HTML y locales Markdown |

`app.json` crea nuevas notas dentro de `notes`, envía archivos adjuntos a `assets`, mantiene activada la Vista Previa en Vivo y usa el modo de origen como vista previa predeterminada. La longitud de línea “Leíble” está desactivada y también lo están los números de línea.

También hay nueve plugins activos de la comunidad, incluyendo Dataview, Kanban, Templater, Pandoc, Omnisearch y Excalidraw. Por lo tanto, “graph off” no significa “Obsidian pura” ni “sin plugins”. Solo significa que la superficie visible fue elegida por función, y el gráfico no ocupa un lugar en esa superficie hoy en día.

Los vínculos de retroceso y los gráficos comienzan desde las mismas relaciones, pero responden a diferentes preguntas. Un panel de vínculos de retroceso le ayuda a encontrar qué notas mencionan el archivo abierto. El gráfico muestra una red más grande, que puede ser útil para explorar conexiones, pero no es necesario para editar un párrafo.

Lo mismo ocurre con las notas diarias. Desactivarlas no mejora la escritura. Solo elimina un flujo de tiempo que no está activo en esta bóveda. Las plantillas permanecen vinculadas porque reducen el trabajo repetitivo en la creación de ciertos tipos de notas.

Mi interpretación es que la configuración actual prioriza las acciones locales: abrir, escribir, navegar por el esquema, seguir una referencia, buscar y aplicar metadatos.

## Desconectado no significa rechazado

Una trampa al documentar la configuración personal es convertir el estado en doctrina. `"graph": false` demuestra que la función está desactivada actualmente. No prueba que los gráficos sean inútiles, que nunca se hayan utilizado o que nadie deba activarlos.

También hay opciones que merecen una revisión independiente. `file-recovery` está apagado, por ejemplo. Una copia de seguridad de bóveda puede reducir parte del riesgo, pero no necesariamente reemplaza la recuperación local de una edición reciente.

Si tuviera que reconstruir el entorno en otra máquina, comenzaría con los recursos activos en el JSON, no con la nota de recomendaciones. Luego agregaría una función solo cuando se enfrente a una tarea que resuelve. El valor de este inventario no está en enseñar la configuración “correcta” de Obsidian. Se trata de recordar que la aplicación de escritura efectiva es el conjunto que permanece conectado, no el conjunto que una vez pareció interesante en una nota.
