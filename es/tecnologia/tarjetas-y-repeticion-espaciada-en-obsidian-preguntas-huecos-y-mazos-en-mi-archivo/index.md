# Tarjetas y repetición espaciada en Obsidian, preguntas, huecos y mazos en mi archivo

Published: 2026-09-15
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/tarjetas-y-repeticion-espaciada-en-obsidian-preguntas-huecos-y-mazos-en-mi-archivo/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/usando-flashcards-e-repeticao-espacada-no-obsidian/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-07
Tags: Obsidian, Tarjetas, Repetición espaciada, Aprendizaje, Inglés

---

Las notas son útiles para [grabar y recuperar explicaciones, ejemplos y referencias](/es/tecnologia/por-que-tomar-notas/), pero no necesariamente me hacen practicar la recuperación del contenido. Quería usar parte de este material de otra manera: intente responderlo antes de volver a leer la explicación.

Fue para crear esta segunda experiencia dentro de la misma bóveda que probé el [Espaciado](https://github.com/st3v3nmw/obsidian-spaced-repetition) plugin repetición. Mi objetivo no es convertir todas las notas en tarjetas. Una tarjeta de libro, un registro de clase, o una explicación son todavía útiles como texto. Yo creo una tarjeta flash cuando hay algo lo suficientemente específico que quiero ser capaz de recordar sin volver a leer toda la nota.

Una nota sobre sustantivos contables e incontables muestra esta diferencia. Registra objetivos, reglas y ejemplos: *libro* es contable, *dinero* no es; por eso uso *¿Cuántos* en el primer caso y *cuánto* en el segundo caso.

Junto a él, creé otra nota con preguntas como estas:

```text
Is "book" a countable or uncountable noun?::Countable.

Is "money" a countable or uncountable noun?::Uncountable.
```

La primera nota sirve para entender y consultar. La segunda me obliga a intentar recuperar una respuesta. Los ejemplos y la interfaz que aquí se describen corresponden a la versión 1.13.8 que se conservó en la bóveda, no un inventario de todo lo que ofrecen las versiones posteriores.

## La explicación y la carta juegan diferentes roles

En la nota sobre cuantificadores, la explicación compara *algunos* con *pocos* y *un poco* con *poco*. El contenido necesita contexto porque la presencia de una sola palabra cambia el significado. En las cartas, esta diferencia aparece como una decisión:

```text
"There is ___ sugar left." (positive meaning)
?
A little.

"There is ___ sugar left." (negative meaning)::Little.
```

El primero es una tarjeta multilínea. El segundo encaja en una línea. [Documentación de plugin](https://stephenmwangi.com/obsidian-spaced-repetition/flashcards/q-and-a-cards/) `::` documentos como un separador entre la pregunta y la respuesta y `?` como un separador para el formato multilínea. También hay versiones bidireccionales con `:::` y `??`, pero no aparecen en los ejemplos que encontré en mi bóveda.

Esta separación entre la explicación y la recuperación evita que la tarjeta tenga que llevar una clase entera. Si cometo un error o me doy cuenta de que no entendí la regla, vuelvo a la nota original, que a su vez apunta a *Gramática inglesa en uso*, por Raymond Murphy, y en el contexto de la clase.

No siempre guardo las cartas en un archivo separado. La nota sobre la contracción `I'd`, por ejemplo, primero contiene la explicación y luego dos cartas:

```text
I'd like to do it. (Would/Had)::I’d = would

I'd seen it before. (Would/Had)::I’d = had
```

Ambos arreglos aparecen en la bóveda. La separación es útil cuando el conjunto de cartas crece o se puede revisar de forma independiente. Mantenerlo unido conserva la cercanía cuando la explicación es pequeña. No encontré ninguna razón para imponer una sola forma en todas las notas.

## Los huecos preservan la frase que dio significado a la palabra

Para el vocabulario, mi patrón más recurrente utiliza una oración completa y oculta solo la palabra o frase que necesito recuperar:


```text
The manager is {{nudging}} the team to adopt more collaborative habits during
their weekly meetings. (Dar um empurrãozinho / incentivar)
```


Mi configuración de plugin reconoce el texto entre llaves como un espacio, o *clozina*. En la revisión, la expresión se oculta y la oración permanece como contexto. La pista en portugués reduce la ambigüedad sobre lo que estoy tratando de recordar.

Este formato fue acompañado por tres reglas registradas en la bóveda:

- una tarjeta flash por entrada;
- ejemplos completos en lugar de definiciones abstractas cuando sea posible.
- puntuación consistente.

Las reglas importan más que la elección de las teclas. El plugin también [documenta las brechas](https://stephenmwangi.com/obsidian-spaced-repetition/flashcards/cloze-cards/) con `==assim==` resaltando y permite patrones personalizados. En mi caso, las teclas se ajustan al material que ya estaba produciendo y también podría facilitar una conversión posterior a otra aplicación.

Existe un riesgo con este tipo de tarjeta: la frase puede ofrecer demasiadas pistas. Puedo reconocer la expresión del resto de la oración sin poder usarla en otro contexto. Cuando esto sucede, primero revisaría la tarjeta, no el intervalo de revisión. Puedo cambiar el ejemplo, reducir las pistas o reemplazar la brecha con una pregunta directa.

## Las etiquetas convierten las notas en cubiertas

El plugin necesita saber qué notas contienen tarjetas. En mi material, esto se hace con etiquetas jerárquicas:

```text
#flashcards/grammar
#flashcards/vocabulary
#flashcards/grammar2026
#flashcards/vocabulary2026
```

La raíz `#flashcards` está configurada en el plugin. La sección después de la barra forma un sub-deck. De esta manera puedo revisar la gramática sin mezclarla con todo el vocabulario, pero sigo usando etiquetas Obsidian normales, dentro de los archivos Markdown. [La documentación](https://stephenmwangi.com/obsidian-spaced-repetition/flashcards/decks/) de Deck también le permite usar la estructura de carpetas, pero esta opción está deshabilitada en la configuración que miré.

Esto coincide con mi organización bóveda actual. La carpeta le dice dónde vive la nota; el enlace le dice de dónde viene y qué temas se relaciona con; la etiqueta de tarjetas flash le dice qué cola de revisión que el contenido debe aparecer en. No necesito mover las notas en inglés a un árbol de carpetas creado solo para el plugin.

<figure class="editorial-photo">
  <a href="https://commons.wikimedia.org/wiki/File:Forgetting_curve_and_work_of_Ebbinghaus.png">
    <img src="/assets/images/referencias-wikipedia/repeticao-espacada.png" alt="Gráfico esquemático de retención de información a lo largo del tiempo, con sucesivas revisiones y curvas de olvido punteadas." width="1280" height="835" loading="lazy" decoding="async">
  </a>
  <figcaption>Esquema de revisiones distribuidas a lo largo del tiempo. Curvas e intervalos ilustran el concepto; no son medidas de mi aprendizaje ni una agenda prescrita para el plugin. Autor: Productive.Fish. <a href="https://commons.wikimedia.org/wiki/File:Forgetting_curve_and_work_of_Ebbinghaus.png">Wikimedia Commons</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.en">CC0</a>. Copia optimizada.</figcaption>
</figure>

## El calendario aparece en el propio Markdown

Después de una revisión, el plugin añade un comentario como este:

```html
<!--SR:!2026-01-31,1,230-->
```

Según [documentación de almacenamiento](https://stephenmwangi.com/obsidian-spaced-repetition/data-storage/), este comentario registra la siguiente fecha, intervalo y factor de facilidad de la tarjeta. Como es un comentario HTML, no aparece al leer la nota normalmente, pero permanece visible en el archivo y en el historial de Git.

Este detalle tiene dos consecuencias. La primera es la portabilidad: el texto de la tarjeta y su estado de revisión permanecen en los archivos locales. La segunda es operativa: la revisión de las tarjetas cambia de grado, por lo que puede producir diferencias incluso cuando no he editado el contenido conceptual. No trato estos cambios como errores, pero necesito reconocerlos al revisar una confirmación.

En la interfaz de esta versión, la revisión muestra la pregunta, espera a que intente responderla y luego me permite clasificar la memoria como difícil, buena o fácil. El complemento utiliza estas respuestas para calcular cuándo regresa la tarjeta. El modo de revisión muestra tarjetas nuevas y caducadas; *cram* el modo ignora la programación y muestra a todos. Para continuar el estudio, comenzaría con la cola programada. El *cram* tiene más sentido para una necesidad específica y no prueba que el contenido se conservó por más tiempo.


## Un pequeño y verificable comienzo

Para probar el flujo sin reorganizar una bóveda entera, comenzaría con una nota corta y un tema que ya necesita ser estudiado:

1. Instalar y habilitar **Repetición espaciada** en plugins de comunidad de Obsidian.
2. Compruebe las etiquetas de la cubierta y los separadores de preguntas y espacios en la configuración; las claves utilizadas en mi bóveda no son el estándar documentado.
3. Añade `#flashcards/assunto` a la nota elegida.
4. Escribe algunas preguntas con `::`, o frases con huecos, sin borrar la explicación que las da lugar.
5. Abra la revisión a través de la paleta de comandos e intente responder antes de revelar la parte posterior.
6. Califique el retiro con honestidad y deje que el plugin registre la siguiente revisión.
7. Reescribe cartas que permanezcan ambiguas, fáciles debido a pistas accidentales o demasiado grandes para una respuesta clara.

El plugin también ofrece una revisión de notas enteras con la etiqueta `#review`. Esta posibilidad está oficialmente documentada, pero no encontré evidencia de su uso en mis notas. Para mi material observado, la distinción más útil sigue siendo esta: la nota conserva la explicación y sus relaciones; la tarjeta flash selecciona una pequeña parte que vale la pena tratar de recuperar en el futuro.
