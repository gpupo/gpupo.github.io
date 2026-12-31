# Enseñar a un agente de IA como a un compañero júnior lleno de energía

Published: 2026-09-20
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/ensenar-a-un-agente-de-ia-como-a-un-companero-junior-lleno-de-energia/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/ensinar-um-agente-e-ser-o-senior-enquanto-ele-e-o-junior-com-muita-energia/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Agentes de IA, Supervisión humana, Documentación, MuseScore, Automatización, Música

---

Un agente de IA puede producir algo en minutos que me llevaría una tarde armar. Lee archivos, organiza carpetas, escribe documentación, genera una puntuación e incluso realiza comprobaciones. Esta energía es útil. Pero la velocidad no es lo mismo que los criterios.

<figure class="editorial-photo">
  <img src="/assets/images/ensinar-um-agente-e-ser-o-senior-enquanto-ele-e-o-junior-com-muita-energia/pair-programming.webp" alt="Dos personas miran el código en la pantalla de un ordenador portátil juntos." width="1280" height="854" loading="lazy" decoding="async">
  <figcaption>Trabajando lado a lado en un ordenador. WOCinTech Chat / <a href="https://commons.wikimedia.org/wiki/File:Wocintech_%28microsoft%29_-_61_%2825926639341%29.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

He organizado una biblioteca personal de partituras y materiales de estudio. Parte del trabajo es técnico: preservar los archivos originales, registrar el origen de cada PDF, identificar versiones repetidas y dejar claro qué imágenes solo servirán como referencia para futuras transcripciones. Parte de ello es musical: decidir cómo debe aparecer esa información a quien esté reproduciendo.

Ya escribí sobre [cómo uso Codex para cuidar mis pestañas](/es/musica/como-uso-codex-para-cuidar-mis-tablaturas/). Mientras continuaba este trabajo, me di cuenta de que la relación con el agente se parecía cada vez más a una dinámica familiar: yo estaba en el papel principal, mientras él trabajaba como junior de alta energía.

No porque el agente sea una persona al principio de su carrera, sino porque la comparación se refiere a la división del trabajo: puede hacer mucho, pero aún depende de alguien que explique el objetivo, las convenciones y los criterios de aprobación.

## Enseñaba convenciones de bibliotecas

Durante todo el proceso, di instrucciones que un colega experimentado daría a alguien que viniera al proyecto.

Les informé que había actualizado el entorno a MuseScore 4. Mostré la continuación de una partitura en una fotografía. Pedí que también se guardaran los materiales que no fueran partituras editables, pero sin forzarlos a la misma categoría. Los folletos y referencias para futuras transcripciones debían permanecer en la biblioteca, con su origen y propósito documentados, sin pretender que eran obras listas para editar.

También establecí reglas para preservar los archivos recibidos, separar las fuentes de los derivados y registrar lo que aún necesitaba revisión. Estas decisiones terminaron en las instrucciones del repositorio y en la documentación para cada trabajo.

No era solo una lista de tareas, estaba haciendo explícitas las convenciones de la biblioteca.

## Una elección plausible no era la elección correcta

Así que pregunté:

> Crear un archivo MuseScore con el *Monje azul* la melodía, pero aplicada a la
> contrabajo.

El agente hizo muchas cosas bien, utilizó la partitura que había proporcionado como referencia, escribió las 12 medidas, colocó la melodía en el registro de sonido bajo, creó una tablatura para cuatro cuerdas y vinculó al personal y la TAB en el mismo archivo.

También registró las elecciones editoriales y probó los resultados. La documentación del trabajo incluye 65 notas en cada personal y 65 correspondencias editables entre la notación tradicional y la tablatura. Después de guardar en MuseScore, una comparación de MusicXML confirmó que los tonos de concierto, ritmos, insultos y posiciones de cuerdas y trastes permanecieron iguales.

Pero el agente tomó una decisión que yo no habría tomado. Eligió una clave de agudos con una indicación de octava porque la melodía era visualmente más limpia. Había una justificación técnica: el registro alto requeriría menos líneas suplementarias.

Una convención importante faltaba en mi contexto. En mi biblioteca, una partitura para contrabajo debe usar una clave de bajo, incluso cuando se registra la melodía hace que la lectura sea visualmente menos compacta.

Mi reseña encaja en una frase.

El agente volvió a poner el pentagrama en clave de bajo indicando la octava de abajo y repitió las comprobaciones, el cambio de representación no alteró la melodía, los ritmos, los insultos o las posiciones de tablatura.

## Enseñar no es reescribir el modelo

Cuando digo que estoy enseñando a un agente, no me refiero a que una solución reescribió permanentemente el modelo o garantizó que repetirán esa opción en cualquier conversación futura.

Estoy haciendo algo más concreto: sacarme un criterio de la cabeza y ponerlo en el lugar de trabajo.

Este criterio puede aparecer en las instrucciones del repositorio, en el README del trabajo, en una plantilla, en una validación automatizada o en el historial de Git. De esta manera, la siguiente tarea no solo depende de la memoria de la conversación. El proyecto ahora lleva parte del contexto necesario para guiar y revisar el trabajo.

En el caso de la clave, la corrección resolvió el trabajo actual. Para convertirse en una convención reutilizable, debe registrarse en el lugar donde el próximo agente, o yo mismo en el futuro, buscará las reglas de la biblioteca.

La enseñanza, en este sentido, es transformar el conocimiento tácito en criterios consultables.

## El senior sigue siendo responsable del resultado

Un colega junior no necesita que el senior dicte cada clic, sino que debe entender el objetivo, conocer las convenciones de diseño y recibir una revisión clara cuando una elección plausible no es la correcta.

El senior, a su vez, no necesita rehacer todo. Necesita reconocer el detalle que importa, explicar por qué importa y aceptar la aprobación del resultado.

Con los agentes, trato de mantener una división similar:

```text
agente
→ investigar e executar
→ organizar e documentar
→ comparar e verificar
→ tornar pendências visíveis

minha parte
→ definir intenção e convenções
→ avaliar escolhas plausíveis
→ revisar o que exige conhecimento do contexto
→ responder pelo resultado
```

La analogía termina ahí. Un profesional junior aprende dentro de una trayectoria, desarrolla su propio juicio y comparte responsabilidades humanas que un agente no tiene. Utilizo la comparación solo para pensar mejor sobre la orientación, la ejecución y la revisión.

La mejor colaboración no es la que no requiere revisión humana. Esto es lo que hace que la revisión sea pequeña, específica y efectiva.

El agente entró con energía para reunir, documentar y comprobar la partitura. Entré con conocimiento del instrumento, mis preferencias y el estándar que quiero mantener. Una frase fue suficiente para corregir la dirección porque el trabajo era legible, y porque pude reconocer los criterios que todavía estaban solo en mi cabeza.
