# Cómo usar un harness como asistente para tomar notas

Published: 2026-10-02
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/como-usar-un-harness-como-asistente-para-tomar-notas/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/como-usar-um-harness-como-assistente-de-anotacao/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-10-26
Tags: Agentes de IA, Gestión del conocimiento, Markdown, Obsidian, AGENTS.md

---

Durante mucho tiempo, tomar notas significaba elegir dónde almacenar algo.

Abrimos una aplicación, creamos una nota, pensamos en un título, elegimos una carpeta, tal vez agregamos algunas etiquetas, enlazamos a otras notas y seguimos adelante.

Funciona.

Pero hay un coste oculto: además de tener la idea, necesitamos gestionar el sistema que almacena la idea.

Aquí es donde empieza a interesarme el *harness*.

## El modelo por sí solo no es el asistente

En este texto, utilizo *harness* como el nombre del entorno que pone el modelo a trabajar: instrucciones, herramientas, permisos y el flujo que convierte una respuesta en acción.

El término no identifica una sola arquitectura. Dependiendo del producto, este entorno puede tener capacidades y límites muy diferentes.

Cuando hablamos con un modelo de lenguaje en una ventana de chat, puede escribir, resumir, clasificar y sugerir. Esto no significa, en sí mismo, que pueda cuidar de nuestras calificaciones.

Para ello, el sistema debe ofrecer acceso al lugar donde existen y las operaciones necesarias para trabajar allí. Puede incluir herramientas para:

- leer y escribir archivos;
- navegar por directorios;
- ejecutar comandos;
- buscar en la web;
- consultar servicios externos.

El modelo interpreta la solicitud y propone qué hacer. El harness proporciona herramientas, aplica permisos y realiza operaciones autorizadas.

Esta distinción importa. La capacidad no está solo en el modelo. También depende de lo que el entorno le permita leer, cambiar y consultar.

## Basta con pedirle al agente que tome nota

Imagina que nuestras notas son archivos Markdown dentro de un directorio. Obsidian puede abrir esta misma carpeta para navegar y editar, pero también puede entregarla a un agente a través de un harness.

A partir de ahí, en lugar de hacer todo el trabajo manual, podemos decir:

> Escribe esta recomendación de la película.

En un entorno configurado para ello, el agente puede crear la nota, registrar la fecha y la fuente de la indicación y buscar relaciones con personas, directores o sujetos ya presentes en el archivo.

Entonces podemos preguntar:

> ¿Cuál fue la película que grabé hace algún tiempo?

El agente tiene un lugar para mirar.

<figure class="editorial-photo">
  <img src="/assets/images/codex-vault-assistente-anotacao.webp" alt="Terminal con Codex comprobando enlaces Markdown y creando un mapa de contenido en un almacén de notas." width="1361" height="1035" loading="lazy" decoding="async">
  <figcaption>O Codex trabajando directamente en mi bóveda de notas: creando el mapa de contenido del proyecto y comprobando los enlaces Markdown.</figcaption>
</figure>

Esto es diferente de usar un chatbot como bloc de notas. El conocimiento no solo permanece en la conversación. Se persiste en un sistema que permanece disponible para otras sesiones, herramientas y modelos.

## Archivos que siguen siendo nuestros

No es necesario comenzar con una base de datos creada especialmente para IA. Podemos trabajar con elementos simples:

```text
meu-caderno/
├── AGENTS.md
├── inbox/
├── notes/
├── attachments/
└── templates/
```

Las notas pueden permanecer en Markdown. Imágenes, PDFs y otros archivos adjuntos pueden sentarse junto a ellos.

Sin embargo, estar en el directorio no hace que todos los archivos adjuntos se puedan buscar automáticamente. El harness aún necesita herramientas capaces de extraer texto, leer metadatos o aplicar OCR cuando el contenido es solo una imagen.

Si mañana cambiamos el agente, modelo o harness, los archivos seguirán ahí. Obsidian continúa abriendo el directorio. Un editor de texto continúa abriendo las notas. Git continúa pudiendo cambiar versiones.

Sin embargo, esta portabilidad no se realiza automáticamente, sino que se basa en mantener los datos en formatos legibles por humanos, documentar las convenciones y evitar que una parte esencial del sistema exista únicamente dentro de un servicio propietario.

Los archivos planos tampoco resuelven todos los escenarios. Si el volumen crece demasiado, varias personas necesitan editar al mismo tiempo, o las consultas requieren una estructura rígida, puede ser necesario un índice o una base de datos. El punto es que no necesitamos comenzar allí para experimentar el flujo.

La inteligencia puede cambiar. La base de conocimientos no necesita cambiar con ella.

## `AGENTS.md` funciona como un manual de trabajo

Si el agente va a cambiar nuestras calificaciones, necesita saber cómo queremos que se haga.

Ahí es donde un archivo como `AGENTS.md` es útil. Él puede explicar:

- que ese directorio es una bóveda de notas;
- cómo nombrar los archivos;
- cuándo crear una nota y cuándo actualizar una existente;
- cómo representar a personas, empresas, obras y decisiones;
- cómo guardar fuentes y fechas de consulta;
- cómo relacionar temas;
- qué información no puede ser cambiada;
- los cambios requieren revisión humana.

Esta convención no se aplica a todos los harnesses. En concreto, en Codex [documentación oficial sobre `AGENTS.md`](https://learn.chatgpt.com/docs/agent-configuration/agents-md) explica que los archivos se leen al comienzo de la ejecución y se combinan desde el ámbito global hasta el directorio de trabajo. Instrucciones más cercanas al archivo en el que trabaja el agente pueden especializar las reglas más generales.

Esto reduce la necesidad de repetir el mismo contexto cada sesión. Una regla como esta puede estar en el entorno mismo:

```markdown
Quando uma nova nota mencionar uma pessoa, livro ou empresa já existente,
adicione o link correspondente.

Não invente relações apenas porque duas notas usam palavras parecidas.

Registre a origem e a data de consulta de toda informação trazida da web.
```

El agente no necesita recordar la conversación anterior. Necesita poder volver a leer las instrucciones y encontrar los archivos nuevamente.

## La estructura puede crecer con el uso

Tampoco es necesario dibujar toda la taxonomía antes de comenzar.

Existe el riesgo de crear un árbol de directorios grande cuando todavía no hay suficiente material para mostrar qué divisiones serán útiles. Podemos comenzar con una bandeja de entrada y algunas notas:

```text
um livro
uma reunião
um produto em avaliação
uma ideia
uma decisão
uma empresa
```

A medida que el material aparece, comienzan a surgir patrones. Tal vez tenga sentido separar las empresas. Tal vez aparezcan proyectos, equipos, libros, decisiones o investigaciones.

El sistema puede ganar estructura en respuesta al uso real. El harness disminuye el trabajo mecánico de renombrar, mover y actualizar enlaces, pero no debe reorganizar todo en silencio. Los cambios amplios deben ser revisables y, cuando sea posible, versionados.

## Un ejemplo: estoy pensando en comprar algo

Estamos navegando por la web y encontramos un interesante equipo. Copiamos la dirección y decimos:

> Estoy pensando en comprar esto.

El agente puede registrar el producto, la URL, el precio encontrado y la razón del interés. A medida que los precios cambian, también vale la pena preservar la moneda, la tienda y la fecha de la consulta:

```markdown
# Interface de áudio — modelo X

- Estado: considerando
- Fonte: https://exemplo.com/produto
- Preço observado: R$ 999
- Consultado em: 2026-10-02
- Motivo: usar nas gravações em casa
```

Unos días después encontramos a un competidor:

> Compara con el que estaba considerando y registrando.

Ahora puede haber una relación entre los dos. Luego compramos uno de ellos:

> Yo compré esto.

El agente puede actualizar el estado o crear el registro de compra y vincularlo a la búsqueda anterior.

Meses después, esa corta secuencia cuenta una historia:

```text
pesquisa → comparação → decisão → compra
```

No era necesario diseñar una base de datos completa antes de comenzar. La estructura apareció durante el uso.

## Otro ejemplo: una lectura

Mientras lees un libro surge una idea:

> Escribe esta idea y relatélala con el libro.

Más tarde, aparece otra reflexión sobre el mismo tema. El agente puede sugerir una conexión con la primera nota. Luego encontramos otro libro que trata el tema y el sistema comienza a formar una pequeña red de conocimiento.

Meses después, al investigar el tema, podemos redescubrir ideas que ya habían salido de nuestra memoria.

Es la misma posibilidad que me interesa en la historia de [Zettelkasten](/es/tecnologia/zettelkasten-la-larga-historia-de-pensar-con-trozos-de-papel/): el valor no está solo en las notas individuales, sino en los caminos que logramos seguir entre ellas.

El agente puede ayudar a encontrar candidatos de conexión. La decisión de que dos ideas realmente tienen una relación sigue mereciendo juicio. Coincidencia de palabras no es lo mismo que relación de significado.

## El agente también puede buscar

Un harness puede ofrecer herramientas más allá del sistema de archivos. Si hay acceso a la web, podemos pedirle al agente que consulte el sitio web de una empresa, recupere la hoja de datos técnicos de un equipo o busque datos bibliográficos de un libro.

En este punto, deja de ser solo un archivista y comienza a ayudar con la investigación del archivo en sí.

Pero la información externa debe entrar correctamente. Yo mantendría al menos tres distinciones visibles:

```text
o que eu escrevi
o que veio de uma fonte
o que o agente inferiu
```

Sin esta separación, una síntesis producida por el modelo puede parecer una nota personal antigua, y una inferencia puede reaparecer meses después como si fuera un hecho confirmado.

También evitaría permitir que una búsqueda web sobrescriba silenciosamente el contenido original. Es más seguro agregar la fuente, la fecha y el resultado en una sección identificada o proponer un cambio para su revisión.

## Local no significa automáticamente privado

No necesitamos transformar inmediatamente este sistema en un servidor, aplicación o servicio accesible a través del teléfono móvil.

Si el agente tiene acceso a notas personales, archivos y otras herramientas informáticas, exponerlos en Internet aumenta la superficie de riesgo. En muchos escenarios, tiene sentido mantener el harness restringido a la máquina y otorgar solo los permisos necesarios para el trabajo.

Aún así, “local” no garantiza que todos los datos permanezcan en el equipo. Esto depende del modelo utilizado, los servicios conectados, las herramientas y la configuración de la red. Un agente que se ejecuta localmente puede enviar contenido a una API remota.

Antes de darle acceso a mi bóveda personal, comprobaría:

- a qué directorios puede leer y escribir;
- a qué servicios se pueden enviar los contenidos;
- qué operaciones requieren aprobación;
- cómo revisar y revertir los cambios
- donde se encuentran los registros, las copias de seguridad y el historial;
- que las notas contienen datos que no deben ser expuestos.

Durante el día, una alternativa sencilla es escribirlo en papel o en una bandeja de entrada limitada. Luego transferimos lo que vale la pena al sistema. Este paso parece menos conveniente, pero también funciona como proyección: no todo necesita entrar en el archivo permanente.

## Tomar notas deja de ser gestionar archivos

Con un asistente trabajando en el sistema, la preocupación cambia.

Antes de preguntar:

> ¿Dónde debo guardar esto?

Ahora podemos preguntar:

> ¿Vale la pena conservarlo?

La primera pregunta es sobre la gestión de archivos. La segunda es sobre el conocimiento.

Si decidimos grabar algo, podemos delegar parte del trabajo mecánico: crear, nombrar, estructurar, relacionar y, cuando se autorice, enriquecer la nota.

Esto no significa que se registre automáticamente todo lo que sucede, ya que un sistema que lo capture todo puede producir un gran volumen de ruido.

La elección humana sigue siendo esencial:

```text
isto foi interessante
isto foi uma decisão
quero lembrar desta conversa
esta ideia talvez volte a ser útil
esta informação merece sobreviver ao momento
```

El agente no necesita decidir todo lo que importa solo, sino que necesita abaratar la conservación, encontrar y revisar lo que elegimos conservar.

Seguimos haciendo lo que llevamos siglos haciendo: tomar notas para no depender exclusivamente de la memoria.

Pero ahora el cuaderno puede tener un asistente.




<section class="editorial-carousel" data-editorial-carousel data-carousel-separator=" de " aria-roledescription="carrusel" aria-labelledby="harness-assistente-anotacao-title">
  <h2 id="harness-assistente-anotacao-title">Un asistente para el cuaderno</h2>
  <p>Collages editoriales generados con IA de este artículo. Las imágenes conservan el texto original en portugués. La transcripción está en español.</p>
  <p class="editorial-carousel__hint">Desliza el dedo para pasar de diapositiva. Con el foco en el carrusel, puedes usar las flechas del teclado.</p>
  <div class="editorial-carousel__viewport" id="harness-assistente-anotacao-slides" data-carousel-viewport tabindex="0" role="group" aria-label="Diapositivas del carrusel">
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="diapositiva" aria-label="1 de 6">
      <a href="/assets/images/carousels/harness-assistente-anotacao/01.webp" title="Abrir la diapositiva 1 a tamaño original">
        <img src="/assets/images/carousels/harness-assistente-anotacao/01.webp" alt="Original en portugués. El cuaderno puede tener un asistente. Un arnés reúne instrucciones, herramientas y permisos para que el agente trabaje en las notas. Ilustración editorial de collage de papel." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Diapositiva 1 de 6 · El cuaderno puede tener un asistente · Ilustración generada por IA.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="diapositiva" aria-label="2 de 6">
      <a href="/assets/images/carousels/harness-assistente-anotacao/02.webp" title="Abrir la diapositiva 2 a tamaño original">
        <img src="/assets/images/carousels/harness-assistente-anotacao/02.webp" alt="Diapositiva original en portugués. Podemos decir: “Escribir esto abajo.” Con acceso autorizado, el agente puede crear la nota, grabar la fuente y la fecha, y buscar relaciones en el archivo. Ilustración de collage de papel editorial." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Diapositiva 2 de 6 · Podríamos decir: “Escribe esto” · Ilustración generada por IA.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="diapositiva" aria-label="3 de 6">
      <a href="/assets/images/carousels/harness-assistente-anotacao/03.webp" title="Abrir la diapositiva 3 a tamaño original">
        <img src="/assets/images/carousels/harness-assistente-anotacao/03.webp" alt="Diapositiva original en portugués. Las notas permanecen en archivos. Markdown puede ser abierto por otros editores y herramientas. La portabilidad depende de los formatos y convenciones que mantenemos. Ilustración editorial de collage de papel." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Diapositiva 3 de 6 · Las notas permanecen en los archivos · Ilustración generada por IA.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="diapositiva" aria-label="4 de 6">
      <a href="/assets/images/carousels/harness-assistente-anotacao/04.webp" title="Abrir la diapositiva 4 a tamaño original">
        <img src="/assets/images/carousels/harness-assistente-anotacao/04.webp" alt="Diapositiva original en portugués. Reglas para conectar y buscar. AGENTS.md puede guiar el trabajo. Escritura personal separada, fuentes externas e inferencias. Palabras similares no garantizan una relación. Ilustración de collage de papel editorial." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Diapositiva 4 de 6 · Reglas para conectar y buscar · Ilustración generada por IA.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="diapositiva" aria-label="5 de 6">
      <a href="/assets/images/carousels/harness-assistente-anotacao/05.webp" title="Abrir la diapositiva 5 a tamaño original">
        <img src="/assets/images/carousels/harness-assistente-anotacao/05.webp" alt="La ubicación no garantiza la privacidad. Un agente en su máquina puede enviar contenido a servicios remotos. Compruebe el acceso, los destinos de datos y las formas de revertir los cambios. Ilustración editorial de collage de papel." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Diapositiva 5 de 6 · La ubicación no garantiza privacidad · Ilustración generada por IA.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="diapositiva" aria-label="6 de 6">
      <a href="/assets/images/carousels/harness-assistente-anotacao/06.webp" title="Abrir la diapositiva 6 a tamaño original">
        <img src="/assets/images/carousels/harness-assistente-anotacao/06.webp" alt="Original diapositiva en portugués. ¿Vale la pena mantener esto? El agente puede reducir el trabajo de creación, organización y recuperación de notas. La elección de lo que merece permanecer sigue siendo nuestra. Ilustración de collage de papel editorial." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Diapositiva 6 de 6 · ¿Vale la pena conservarlo? · Ilustración generada por IA.</figcaption>
    </figure>
    
  </div>
  <div class="editorial-carousel__controls" data-carousel-controls hidden>
    <button class="btn" type="button" data-carousel-previous aria-controls="harness-assistente-anotacao-slides" aria-label="Diapositiva anterior" disabled><span aria-hidden="true">←</span> Anterior</button>
    <span class="editorial-carousel__status" data-carousel-status role="status" aria-live="polite" aria-atomic="true">1 de 6</span>
    <button class="btn" type="button" data-carousel-next aria-controls="harness-assistente-anotacao-slides" aria-label="Diapositiva siguiente">Siguiente <span aria-hidden="true">→</span></button>
  </div>
  <details class="editorial-carousel__transcript">
    <summary>Leer la transcripción</summary>
    <ol>
      <li><p>El cuaderno puede tener un asistente<br />
<br />
Un arnés reúne instrucciones, herramientas y permisos para que el agente trabaje en las notas.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
      <li><p>Podríamos decir: “Escribe esto”<br />
<br />
Con acceso autorizado, el agente puede crear la nota, registrar la fuente y la fecha, y buscar relaciones en el archivo.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
      <li><p>Las notas permanecen en los archivos<br />
<br />
Markdown puede ser abierto por otros editores y herramientas.<br />
La portabilidad depende de los formatos y convenciones que mantengamos.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
      <li><p>Reglas para conectar y buscar<br />
<br />
AGENTS.md puede guiar el trabajo.<br />
La escritura personal separada, las fuentes externas y las inferencias. Palabras similares no garantizan una relación.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
      <li><p>La ubicación no garantiza privacidad<br />
<br />
Un agente en su máquina puede enviar contenido a servicios remotos.<br />
Compruebe el acceso, los destinos de los datos y las formas de revertir los cambios.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
      <li><p>¿Vale la pena conservarlo?<br />
<br />
El agente puede reducir el trabajo de crear, organizar y recuperar notas.<br />
La elección de lo que merece permanecer sigue siendo nuestra.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
    </ol>
  </details>
</section>
<script src="/assets/js/editorial-carousel.js" defer></script>
