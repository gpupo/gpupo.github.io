# Tal vez la interfaz ya no necesita preguntar todo

Published: 2026-09-02
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/tal-vez-la-interfaz-ya-no-necesita-preguntar-todo/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/talvez-a-interface-nao-precise-mais-perguntar-tudo/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Gráfico de competencias personales, Diseño de interfaz, Agentes de IA, Producto, Experiencia de usuario

---

En las últimas semanas he estado trabajando en un proyecto personal llamado **Gráfico de competencias personales**, O PCG.

<figure class="editorial-photo">
  <img src="/assets/images/talvez-a-interface-nao-precise-mais-perguntar-tudo/graphical-user-interface.webp" alt="Una visión general de las ventanas y aplicaciones abiertas en un escritorio gráfico." width="1280" height="800" loading="lazy" decoding="async">
  <figcaption>GNOME Shell. Guilieb (anteriormente Filorinwiki) / <a href="https://commons.wikimedia.org/wiki/File:GNOME_Shell.png">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

La idea comenzó relativamente simple: mantener un mapa de lo que sé, a dónde quiero ir y lo que vale la pena estudiar ahora.

El sistema creció. Llegaron competencias, niveles, objetivos, caminos, autoevaluación, evidencia e integración con mi archivo de Obsidian.

Y, inevitablemente, comenzaron a aparecer pantallas.

Fue entonces cuando me di cuenta de que tal vez estaba diseñando algo nuevo con una cabeza vieja.

## La forma apareció casi automáticamente

Si hay un objetivo, creamos una pantalla para registrar los objetivos.

A continuación, aparecen los campos:

- intención;
- criterios de éxito;
- estrategias de aprendizaje;
- zona;
- habilidades;
- niveles deseados.

Y al final, un botón:

**Guardar.**

Si hay una competencia, creamos otra pantalla. Si hay evidencia, otra forma.

Es casi automático pensar en el software de esta manera.

Durante mucho tiempo construimos sistemas como este porque, en algún lugar, había una tabla en la base de datos que necesitaba recibir esos valores. La interfaz era una forma más fácil de usar para llenar esta tabla.

Por supuesto que estoy simplificando, pero el patrón mental sigue apareciendo: CRUD.

Crear, Leer, Actualizar, Eliminar.

Incluso cuando la pantalla se ve bien, a menudo todavía estamos ofreciendo al usuario una forma sofisticada de alimentar las estructuras internas del software.

## Pero ahora hay un agente en el medio

Mientras miraba la nueva interfaz PCG, comencé a pensar: ¿por qué debería completar todo esto?

Si quiero mejorar mi inglés, probablemente diré algo como:

> Quiero pasar de B1 a B2. Continuaré con mis clases de conversación,
> ejercicios de gramática y lectura de literatura en inglés.

Para mí, esto ya contiene mucha información.

Un agente puede interpretar que hay un objetivo allí. Puede distinguir una intención de una estrategia de aprendizaje. Puede consultar el catálogo de habilidades, mirar lo que ya existe en mi bóveda y comprender que el MCER es una referencia externa, evitando inventar una equivalencia con la escala interna del sistema.

A partir de ahí, puedes preparar una propuesta.

¿Por qué la primera interacción es:

```text
Intenção: ______________________

Critérios de sucesso:
________________________________

Estratégias:
________________________________

Competências:
[ selecionar ]

Nível:
[ selecionar ]
```

Quizá no debería.

## Intención antes de la estructura

Entonces empecé a imaginar la interfaz de otra manera.

En lugar de:

> Nuevo objetivo

pueden aparecer:

> **¿Qué quieres desarrollar?**

Y un campo de texto.

Escribo:

> Quiero mejorar mis matemáticas porque siento una falta de fundamento cuando leo cosas
> sobre probabilidad, estadística y álgebra lineal en IA.

El agente puede responder:

> Entiendo que quieres construir bases matemáticas para entender
> mejorar estos asuntos.
>
> Encontré algunas notas relacionadas en tu bóveda.
>
> No hay dominios de Matemáticas en el catálogo todavía.
>
> Preparé una sugerencia inicial de habilidades, pero primero necesito saber si tu
> el enfoque es la comprensión conceptual o la resolución de ejercicios.

Esto me parece mucho más natural.

No lo soy **registrar un objeto**. Estoy declarando una intención.

El sistema conoce su propio modelo de datos.

## El agente no necesita decidir todo

Esto no significa entregar el sistema a un agente para cambiar todo solo.

De hecho, me empezó a gustar otra idea: la **propuesta de agente**.

El flujo sería algo así:

```text
intenção
   ↓
agente investiga
   ↓
proposta estruturada
   ↓
decisão humana
   ↓
mudança no sistema
```

El agente puede hacer mucho trabajo: leer el catálogo, enumerar habilidades, encontrar notas, comparar requisitos previos y preparar una sugerencia.

Pero cuando llega a una decisión importante, me muestra:

> Eso es lo que entendí. ¿Puedo hacerlo así?

Acepto, ajusto, convierto o descarto.

La interfaz deja de ser principalmente un lugar donde introduzco datos y se convierte en un lugar donde me encuentro con los datos. **entender el estado y tomar decisiones**.

## Esto también cambia la navegación

Otra cosa que empezó a molestarme fue la navegación tradicional.

En PCG tenía cosas como:

**Sinopsis**

**Autoevaluación**

**Objetivos**

**Ruta**

**Proyectos y pruebas**

Todo correcto desde el punto de vista del modelo.

Pero yo, como usuario, me despierto pensando:

> Hoy entraré en la sección de Autoevaluación.

Probablemente no.

Tal vez yo pienso:

> ¿Qué vale la pena estudiar ahora?

O:

> Quiero empezar a estudiar algo nuevo.

O incluso:

> ¿Tengo alguna nota que me pueda ayudar con esto?

Así que empecé a imaginar un hogar basado menos en entidades internas y más en estas intenciones.

Un campo para decir lo que quiero hacer. Mis metas actuales. Lo que merece mi atención en cada una de ellas. Y algunas cosas que los agentes encontraron y necesitan de mi decisión.

## Los agentes pueden trabajar mientras la interfaz está silenciosa

Quizás esta sea la parte que más me interesa.

No quiero convertir todo en una charla.

Una interfaz de agente no tiene que ser un gran cuadro de chat. El agente puede trabajar detrás de escena y aparecer cuando hay algo relevante para mí evaluar.

Por ejemplo:

> Encontré tres notas de tu bóveda relacionadas con tu enfoque actual en la guitarra.

O:

> Tu meta en inglés ya tiene criterios y estrategias, pero aún no tiene
> suficientes habilidades para calcular un camino. Preparé una propuesta.

O:

> “Mejorar mis matemáticas” sigue siendo demasiado amplio. Tengo dos preguntas
> antes de estructurar esto.

El resto puede seguir siendo visual.

Tarjetas. Caminos. Habilidades. Recursos. Relaciones.

La diferencia es que no necesito construir todo manualmente.

## El software comienza a conocer el software en sí

Tal vez haya un cambio interesante allí.

En el software tradicional, el usuario a menudo necesitaba entender parte del modelo interno del producto para poder operarlo.

Si había un cliente, proyecto, categoría y estado, en algún momento necesitaba aprender dónde crear el cliente, dónde elegir la categoría y qué estados existían.

Con los agentes, parte de esta traducción puede ser realizada por la propia aplicación.

El usuario dice:

> Quiero aprender esto.

Y el sistema responde:

> Para el modelo que utilizo internamente, esto parece un objetivo que involucra estos
> habilidades, con estas relaciones y estos recursos.

El modelo sigue existiendo, tal vez sea aún más estricto.

Simplemente no necesita ser expuesto en cada interacción.

## El terminal también puede ser una interfaz

Otra consecuencia interesante para mí es que la interfaz web ya no es necesariamente el centro de todo.

Podría estar trabajando en la terminal y escribiendo a un agente:

> Registra estos cuatro objetivos en el PCG.

Puedo estar en el navegador y escribir:

> Quiero mejorar una nueva habilidad.

Tal vez en el futuro haré una anotación en Obsidian que desencadene el mismo tipo de análisis.

Si todos hablan con el mismo núcleo, la web se convierte en una de las posibles interfaces.

Una interfaz especialmente buena para visualizar mis caminos, mis habilidades, mi enfoque actual, las propuestas de los agentes y los recursos relacionados.

No necesariamente para escribir todo.

## Necesito una interfaz

Nada de esto elimina la UI.

Al contrario.

Una vez que el agente interpreta mi intención, quiero una interfaz realmente agradable para comprobar lo que entiende.

Quiero ver:

> Quieres llegar aquí.
>
> Estas habilidades parecen necesarias.
>
> Estos ya están en el nivel deseado.
>
> Estos merecen atención ahora.
>
> Estos vienen después.
>
> Ya tienes estos materiales en tu bóveda.

El lenguaje natural es muy bueno para **expresar la intención**.

Una interfaz estructurada es mucho mejor para **entender el estado**.

Tal vez esta combinación es una parte importante de este nuevo tipo de software.

## Creo que mi pregunta ha cambiado

Al principio preguntaba:

> ¿Cómo puedo crear una buena pantalla para registrar un objetivo?

Ahora estoy más interesado en:

> **¿Por qué estoy registrando esto manualmente?**

Y eso cambia mucho el diseño.

Tal vez muchas interfaces que estamos produciendo hoy en día siguen siendo sistemas tradicionales con un chatbot colocado al lado.

Estoy empezando a encontrar más interesante venir del otro lado.

El agente recibe la intención. El software conoce su estructura. La interfaz muestra el resultado de esta interpretación y me da el control.

En el caso de PCG, llegué a una frase que está empezando a guiar esta idea:

> **No quiero registrar el mapa, quiero decir a dónde tengo la intención de ir y tener
> me ayudaron a construir y mantener este mapa.**

Todavía estoy experimentando.

Es muy posible que algunas cosas se conviertan en formas nuevamente porque simplemente funcionan mejor de esa manera.

Pero la forma ya no es mi respuesta automática.

Ahora, antes de diseñar los campos, me pregunto qué tendré que comprobar una vez que el agente interprete mi petición.
