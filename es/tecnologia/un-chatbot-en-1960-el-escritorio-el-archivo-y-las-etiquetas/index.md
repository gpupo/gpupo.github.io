# Un chatbot en 1960: el escritorio, el archivo y las etiquetas

Published: 2026-10-28
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/un-chatbot-en-1960-el-escritorio-el-archivo-y-las-etiquetas/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/um-chatbot-em-1960-a-mesa-o-arquivo-e-as-etiquetas/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-11-06
Tags: Inteligencia artificial, Agentes de IA, Memoria, Contexto, Gestión de la información

---

Una conversación con un agente puede cambiar temas y volver a una vieja pregunta sin empezar de nuevo. El cliente espera que el servicio se mantenga al día con este movimiento. Para ver qué necesita ser salvado y recuperado, imagino una oficina en 1960.

Hay un contador sentado a la mesa, un teléfono, papel, lápices y carpetas.

Suena el teléfono. Por otro lado, un cliente pregunta sobre el saldo de sus inversiones. El contador identifica quién está hablando, busca los registros necesarios y los trae a la mesa. Tal vez también consulte una nota de la llamada anterior: qué cuentas se consideraron, qué estaba pendiente, cualquier orientación que dio el cliente.

Recopila el material, lo comprueba y responde.

La mesa es la parte importante de esta imagen. Ella tiene un tamaño. Hay un límite a la cantidad de papel que puedo encajar allí y seguir trabajando correctamente. El archivo puede ocupar una habitación entera; sobre la mesa, necesito elegir lo que será útil en ese servicio.

En el chatbot, esta tabla representa el [contexto disponible para el modelo](/es/tecnologia/la-ventana-de-contexto-tambien-influye-en-el-coste/) para producir la respuesta. El archivo representa la información persistente que se puede consultar. Las últimas notas ayudan a continuar la conversación; los registros más antiguos le permiten volver a visitar lo que sucedió antes.

Almacenar todo y tener todo a mano son cosas diferentes.

<figure class="editorial-photo">
  <img src="/assets/images/um-chatbot-em-1960-mesa-arquivo-etiquetas.webp" alt="Contador en el teléfono en una oficina de 1960 juega una de las tres fotografías de la mesa con diferentes conjuntos de papeles; carpetas etiquetadas ocupan el fondo" width="1672" height="941" loading="lazy" decoding="async">
  <figcaption>Una tabla recibe los documentos elegidos; el archivo guarda el resto y las fotografías le ayudan a volver a una selección anterior. Ilustración creada con IA.</figcaption>
</figure>

Durante la llamada, el cliente puede preguntar sobre el saldo, luego las ventas mensuales y luego la morosidad. La conversación sigue siendo una, pero cambia el material necesario. Algunas informaciones siguen siendo útiles, como la identificación de la empresa. Otras pertenecen al análisis de un tema específico, como el período de ventas o los criterios utilizados para medir los retrasos.

Si el cliente vuelve a la balanza, el contador debe saber lo que consultó. Si dices “ese aumento”, es posible que debas aclarar a qué indicador te refieres. Organizar la atención incluye mantener estos temas disponibles sin mezclar tus criterios.

En la analogía, al terminar una llamada, el contador registra lo que importa, devuelve los documentos al archivo y descarta los borradores que ya no son útiles. Cuando el teléfono suena de nuevo, prepara la tabla para la siguiente llamada.

Es una forma de pensar en el montaje de contexto con cada llamada modelo. Esto no significa rehacer toda la investigación. El estado guardado, los resultados aún válidos y los extractos relevantes de la conversación pueden reutilizarse.

Y fue entonces cuando se me ocurrió otra imagen: una fotografía de la mesa.

Imagine un análisis laborioso. El contador tuvo que buscar a través de varios carpetas, seleccionar documentos y organizar un conjunto de información. Si el cliente regresa al mismo tema poco después, repetir todo este trabajo puede costar tiempo sin agregar nada.

¿Y si fuera posible guardar temporalmente una foto de esa mesa ya organizada?

En software, la idea corresponde a un caché de contexto preparado: un registro reutilizable del material seleccionado y los parámetros de ese análisis. La fotografía es una metáfora de este conjunto, no una imagen literal de los documentos.

Puedo tener algunas de estas fotografías asociadas con el mismo cliente: una para el análisis de ventas, otra para cuentas por cobrar, otra para una consulta específica. Cuando el sujeto regresa, verifico si alguna de ellas aún encaja. Si funciona, reutilizaré el trabajo. Si no funciona, busco el material y preparo otro contexto.

Esta fotografía tiene un término y condiciones de uso. Una corrección del cliente puede hacerla inapropiada. Un cambio de período puede requerir otra consulta. Y el saldo que ingresé ayer no responde automáticamente la pregunta sobre el saldo de hoy.

También hay un límite para el ahorro: la reutilización de la selección de documentos puede reducir las búsquedas y el procesamiento de aplicaciones, pero el contenido aún debe ponerse a disposición del modelo. Es una optimización que debe evaluarse, no una promesa de costes eliminados.

Pero las fotografías crean una pregunta similar a la de los encuadernadores: ¿cómo encontrar el correcto?

Si guardo papeles sin marcar, perderé el tiempo buscándolos más tarde. Si guardo contextos preparados sin saber a qué cliente, tema y período pertenecen, tendré el mismo problema en formato digital.

Tengo que etiquetarlo.

La información puede tener más de una etiqueta. Una conversación sobre ventas aún no recibida puede ser de interés tanto para el análisis comercial como para la facturación. Además del tema, puedo distinguir el tipo de registro: una pregunta, información, una corrección o una decisión. Esto ayuda a preservar el significado de lo que se dijo.

Pienso en esto también cuando intento encontrar algo en mi propio blog. Sé que escribí sobre el tema, pero ¿en qué publicación? Una categoría me acerca. Una etiqueta acorta el camino. El contenido confirma si encontré lo que estaba buscando.

El archivador digital debe ofrecer rutas similares. Las etiquetas ayudan con la recuperación, mientras que la lectura del contenido le permite evaluar la relevancia del registro. Tener la palabra correcta en el formulario no garantiza que sea el documento necesario.

Por eso empezaría por organizar la información. Antes de construir una automatización completa, tomaría una muestra de la historia, propondría categorías y usaría un agente para ayudar a etiquetar. Luego revisaría el resultado: ¿qué etiquetas se repiten con diferentes nombres, que son demasiado amplias, que realmente te ayudan a encontrar una conversación?

Demasiada etiqueta también se convierte en un desastre. La clasificación necesita curación y ejemplos que muestren cómo usarla. Este trabajo puede comenzar fuera del flujo de cumplimiento y guiar la automatización posterior.

Los marcos ofrecen mecanismos para almacenar el estado, recuperar registros y coordinar pasos. La aplicación aún necesita definir cómo representar sujetos, qué información merece persistir y cuándo un contexto preparado ya no es válido.

En un principio, mantener solo los últimos mensajes puede ser suficiente para un uso restringido. En nuestra imagen, está dejando sobre la mesa los documentos recientes. El límite aparece cuando la información necesaria está en una carpeta antigua o cuando la pila reciente comienza a interferir. Estas son situaciones que deben observarse y probarse.

La analogía me ayuda a formular las preguntas antes de elegir la implementación: ¿qué queda sobre la mesa, qué pasa en el archivo, qué merece una fotografía temporal y qué etiquetas me permitirán encontrarlo todo más tarde?

Cuando el cliente dice “volvamos a ese tema”, quiero que el servicio al cliente tenga un camino para recuperar los documentos correctos. Esta continuidad comienza con la forma en que organizamos lo que vale la pena mantener.




<section class="editorial-carousel" data-editorial-carousel data-carousel-separator=" de " aria-roledescription="carrusel" aria-labelledby="um-chatbot-em-1960-a-mesa-o-arquivo-e-as-etiquetas-title">
  <h2 id="um-chatbot-em-1960-a-mesa-o-arquivo-e-as-etiquetas-title">Un chatbot en 1960: el escritorio, el archivo y las etiquetas</h2>
  <p>Cinco diapositivas de collage editorial creados con IA a partir de este ensayo. Las imágenes conservan el texto original en portugués. La transcripción está en español.</p>
  <p class="editorial-carousel__hint">Desliza el dedo para pasar de diapositiva. Con el foco en el carrusel, puedes usar las flechas del teclado.</p>
  <div class="editorial-carousel__viewport" id="um-chatbot-em-1960-a-mesa-o-arquivo-e-as-etiquetas-slides" data-carousel-viewport tabindex="0" role="group" aria-label="Diapositivas del carrusel">
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="diapositiva" aria-label="1 de 5">
      <a href="/assets/images/carousels/um-chatbot-em-1960-a-mesa-o-arquivo-e-as-etiquetas/01.webp" title="Abrir la diapositiva 1 a tamaño original">
        <img src="/assets/images/carousels/um-chatbot-em-1960-a-mesa-o-arquivo-e-as-etiquetas/01.webp" alt="Original en portugués. Un chatbot en 1960. El archivo tiene mucho. ¿Qué hay sobre la mesa? Contador de la década de 1960 trabaja con pocos documentos en su escritorio; un gran archivador ocupa la parte inferior." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Diapositiva 1 de 5 · Un chatbot en 1960 · Ilustración generada por IA.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="diapositiva" aria-label="2 de 5">
      <a href="/assets/images/carousels/um-chatbot-em-1960-a-mesa-o-arquivo-e-as-etiquetas/02.webp" title="Abrir la diapositiva 2 a tamaño original">
        <img src="/assets/images/carousels/um-chatbot-em-1960-a-mesa-o-arquivo-e-as-etiquetas/02.webp" alt="Original tobogán en portugués. La mesa tiene un límite. Solo documentos útiles para responder ahora. Mesa de madera con unos pocos papeles seleccionados frente a una pared de carpetas." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Diapositiva 2 de 5 · La mesa tiene un límite · Ilustración generada por IA.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="diapositiva" aria-label="3 de 5">
      <a href="/assets/images/carousels/um-chatbot-em-1960-a-mesa-o-arquivo-e-as-etiquetas/03.webp" title="Abrir la diapositiva 3 a tamaño original">
        <img src="/assets/images/carousels/um-chatbot-em-1960-a-mesa-o-arquivo-e-as-etiquetas/03.webp" alt="Diapositiva original en portugués. La conversación cambia. Balance, ventas, por defecto: mismo cliente, otros roles. Contador responde al teléfono rotativo, escribe en los papeles y mantiene conjuntos separados de documentos en el escritorio." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Diapositiva 3 de 5 · La conversación cambia · Ilustración generada por IA.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="diapositiva" aria-label="4 de 5">
      <a href="/assets/images/carousels/um-chatbot-em-1960-a-mesa-o-arquivo-e-as-etiquetas/04.webp" title="Abrir la diapositiva 4 a tamaño original">
        <img src="/assets/images/carousels/um-chatbot-em-1960-a-mesa-o-arquivo-e-as-etiquetas/04.webp" alt="Diapositiva original en portugués. La fotografía se reanuda. Reutilizo la selección anterior mientras aún encaja. Hand selecciona una de las tres fotografías impresas de la misma tabla con diferentes arreglos de documentos." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Diapositiva 4 de 5 · Reanudación de fotografía · Ilustración generada por IA.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="diapositiva" aria-label="5 de 5">
      <a href="/assets/images/carousels/um-chatbot-em-1960-a-mesa-o-arquivo-e-as-etiquetas/05.webp" title="Abrir la diapositiva 5 a tamaño original">
        <img src="/assets/images/carousels/um-chatbot-em-1960-a-mesa-o-arquivo-e-as-etiquetas/05.webp" alt="Las etiquetas te ayudan a encontrar. El cliente, el sujeto y el punto señalan el camino. El contenido confirma. Una mano quita una carpeta etiquetada de un cajón de archivos mientras otra comprueba un documento sobre la mesa." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Diapositiva 5 de 5 · Tags te ayudan a encontrar · Ilustración generada por IA.</figcaption>
    </figure>
    
  </div>
  <div class="editorial-carousel__controls" data-carousel-controls hidden>
    <button class="btn" type="button" data-carousel-previous aria-controls="um-chatbot-em-1960-a-mesa-o-arquivo-e-as-etiquetas-slides" aria-label="Diapositiva anterior" disabled><span aria-hidden="true">←</span> Anterior</button>
    <span class="editorial-carousel__status" data-carousel-status role="status" aria-live="polite" aria-atomic="true">1 de 5</span>
    <button class="btn" type="button" data-carousel-next aria-controls="um-chatbot-em-1960-a-mesa-o-arquivo-e-as-etiquetas-slides" aria-label="Diapositiva siguiente">Siguiente <span aria-hidden="true">→</span></button>
  </div>
  <details class="editorial-carousel__transcript">
    <summary>Leer la transcripción</summary>
    <ol>
      <li><p>Un chatbot en 1960<br />
<br />
El archivo tiene mucho. ¿Qué pasa sobre la mesa?<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
      <li><p>La mesa tiene un límite<br />
<br />
Solo documentos útiles para responder ahora.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
      <li><p>La conversación cambia<br />
<br />
Saldo, ventas, por defecto: mismo cliente, otros roles.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
      <li><p>Reanudación de fotografía<br />
<br />
Reutilizo la selección anterior mientras aún encaja.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
      <li><p>Tags te ayudan a encontrar<br />
<br />
Cliente, sujeto y punto señalan el camino. El contenido confirma.<br />
<br />
Lea el texto en gpupo.com.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
    </ol>
  </details>
</section>
<script src="/assets/js/editorial-carousel.js" defer></script>
