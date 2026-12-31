# ChatGPT y Claude al final del post: sugerencias para compartir el artículo

Published: 2026-08-21
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/chatgpt-y-claude-al-final-del-post-sugerencias-para-compartir-el-articulo/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/depois-do-tldr-ia-ajuda-a-compartilhar-o-post/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Inteligencia artificial, ChatGPT, Claude, Jekyll, UX

---

En el post anterior, **[“Un favorito para pedir ChatGPT para el TL;DR de cualquier página”](/es/tecnologia/un-bookmarklet-para-pedirle-a-chatgpt-un-resumen-de-cualquier-pagina/)**, mostré una pequeña conveniencia que empecé a usar en mis sitios: en lugar de obligar al lector a decidir entre leer todo o abandonar la página, ofrezco una tercera forma.

<figure class="editorial-photo">
  <img src="/assets/images/depois-do-tldr-ia-ajuda-a-compartilhar-o-post/social-network.webp" alt="Las líneas de colores forman una densa red sobre un fondo oscuro." width="1150" height="1150" loading="lazy" decoding="async">
  <figcaption>Visualización de Internet por parte del Proyecto Opte. El Proyecto Opte / <a href="https://commons.wikimedia.org/wiki/File:Internet_map_1024.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/2.5/">CC BY 2.5</a>. Copia WebP sin recortar.</figcaption>
</figure>

Puede pedir a ChatGPT o Claude que lean el artículo y preparen un TL;DR.

La implementación es casi banal. El sitio toma la URL de la publicación, configura un mensaje, hace la codificación de la URL y abre una nueva conversación en el modelo elegido.

Pero me gustó la idea por otra razón: **el enlace no utiliza IA para producir el contenido de mi sitio web. Utiliza IA para ayudar al lector a interactuar con el contenido.**

Y ahora decidí llevar esta idea al otro extremo de la lectura.

## Antes de leer, resuma. Después de leer, comparta.

El primer bloque aparece al principio de mis posts:

> Si prefiere comenzar con un resumen, pida a ChatGPT o Claude un TL;DR.

La lógica es simple.

Tal vez llegaste al artículo sin saber si vale la pena los próximos cinco o diez minutos. En lugar de que yo escriba un resumen tratando de convencerte, le doy la URL al modelo y te dejo hablar con él sobre el texto.

Ahora he añadido otro bloque en el **fin** de los puestos:

> **¿Te gustó? Comparte tus propias palabras con un poco de ayuda de IA.**
>
> Pide a ChatGPT o Claude tres sugerencias de texto listas para compartir este post en tus redes.

Ambos enlaces abren la plantilla elegida con un mensaje pidiendo tres variaciones:

1. una directa;
2. uno más personal y conversacional;
3. uno que provoca la reflexión.

Todos deben incluir la URL original del artículo.

## No es un botón de compartir

Podría simplemente poner los botones tradicionales:

**LinkedIn · Hilos · Bluesky · X · Facebook**

Pero sólo resuelven parte del problema.

El navegador sabe **donde** que quieres compartir.

No sabe **lo que quieres decir sobre lo que acabas de leer**.

Y ese pequeño espacio entre hacer clic en “compartir” y escribir algo es quizás precisamente donde un modelo de lenguaje es más útil.

No decidir si te gustó.

No fingir su opinión.

Pero para ofrecer algunos puntos de partida.

Usted lee tres versiones, descarta dos, mezcla partes, cambia una oración o simplemente se da cuenta de que prefiere escribir desde cero.

Aún así, la página te ayudó a pasar de la lectura a la expresión.

## El mensaje es parte de la interfaz

He estado pensando en esto cada vez más.

Durante mucho tiempo, cuando hablábamos de interfaces web, pensábamos en enlaces, formularios, botones, menús y APIs.

Ahora hay otro posible elemento:

**un enlace que lleva el contexto para una conversación.**

En este caso, el botón no realiza una función sofisticada en mi servidor.

Básicamente dice:

“Abra este artículo, comprenda lo que hay aquí y ayude a esta persona a hacer lo siguiente”.

En TL;DR, lo siguiente fue **rápidamente entender**.

En el nuevo bloque, es **compartir**.

La arquitectura sigue siendo simple. No hay llamada a la API en mi sitio web, no hay token que sea consumido por el servidor, y no hay respuesta de plantilla almacenada por mí.

El navegador solo abre ChatGPT o Claude con un mensaje y la URL pública del artículo, el mismo enfoque que describí en la publicación anterior.

El límite sigue siendo el mismo que TL;DR: abrir el mensaje no garantiza que el artículo haya sido leído. El resultado depende de si el modelo puede acceder a la URL pública; Si la página bloquea el acceso automatizado, es posible que la respuesta no refleje el contenido real.

## Tres opciones, no una respuesta definitiva

También he elegido pedir **tres textos** A propósito.

Una sola sugerencia se siente fácilmente como una respuesta.

Tres sugerencias hacen que sea más explícito que se trata de materia prima.

Quiero que uno sea objetivo, otro que parezca una conversación con alguien que conozco y otro que se base en una reflexión provocada por el artículo.

Mi hipótesis es que pedir variaciones ayuda a reducir un comportamiento de IA que me molesta particularmente en las redes: docenas de personas que comparten diferentes contenidos con textos que parecen estar escritos por la misma persona.

La intención no es automatizar la personalidad.

Es para reducir la fricción de la página en blanco.

## Un pequeño ciclo alrededor del contenido

Con ambos componentes, mis posts ahora tienen un ciclo que me pareció interesante.

**Antes de leer:**

`artigo → IA → resumo → decisão de continuar`

**Después de leer:**

`artigo → leitor → IA → sugestões → compartilhamento`

El artículo sigue siendo el centro.

Aparece en los bordes.

Ayuda a alguien a entrar en el contenido y luego ayuda a alguien a salir de él moviendo una idea hacia adelante.

Tal vez esta es una forma interesante de pensar sobre la IA en los sitios web.

No necesariamente como un chatbot flotando en la esquina inferior derecha.

No necesariamente como una gran característica llamada **IA** en el menú.

A veces puede ser solo una pequeña transición entre una acción humana y la siguiente.

## Y esto abre otras posibilidades

Después de colocar los dos bloques en el sitio web, naturalmente comencé a ver otras variaciones.

Al final de un artículo técnico:

**“Pídale al modelo que convierta esta publicación en una lista de verificación para su proyecto”.**

En un texto conceptual:

**“Discutir con el modelo los argumentos en contra de esta idea.”**

En un tutorial:

**“Pídale al modelo que adapte este ejemplo a su pila”**

En un texto largo:

**“Transforma los conceptos de este artículo en preguntas para estudiarlas más adelante”.**

No quiero llenar todas las páginas con botones para modelos de idiomas.

Pero me gusta la idea de identificar algunos lugares en los que el lector suele pensar:

**¿Ahora qué?**

Puede haber espacio para un buen aviso allí.

## El sitio web comienza a señalar conversaciones

El primer experimento nació de un bookmarklet para resumir las páginas.

Luego se convirtió en un componente de mis sitios web.

Ahora tiene su complemento al final de los posts.

Es un pequeño cambio de código.

Pero me gusta mucho el principio que hay detrás.

Durante muchos años hemos colocado enlaces en sitios web para llevar a la gente a **otras páginas**.

Ahora también podemos colocar enlaces que llevan a las personas a **conversaciones sobre la página en la que estaban**.

Y quizás algunos de los usos más interesantes de la IA en la web no son enormes sistemas generativos ocultos detrás de la interfaz.

Quizás solo sean estas pequeñas invitaciones:

**lee esto, piensa en ello, habla sobre ello, y luego dile a alguien lo que te quedó.**
