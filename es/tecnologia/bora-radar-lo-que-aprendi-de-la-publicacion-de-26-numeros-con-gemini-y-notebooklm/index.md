# Bora Radar: lo que aprendí de la publicación de 26 números con Gemini y NotebookLM

Published: 2026-08-05
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/bora-radar-lo-que-aprendi-de-la-publicacion-de-26-numeros-con-gemini-y-notebooklm/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/bora-radar-experimento-gemini-notebooklm/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-24
Tags: AI, Automatización, Curaduría, Ingeniería rápida, Gemini, NotebookLM

---

Generar texto con inteligencia artificial es fácil. Mantener una publicación recurrente, con identidad, fuentes, fechas, enlaces, guión, audio y algún sentido crítico es otra historia.

En 2025, decidí probar hasta qué punto la IA generativa podría ayudar con este segundo problema.

Quería seguir las principales noticias de tecnología e inteligencia artificial durante unas semanas, pero no quería simplemente acumular enlaces o producir otro boletín genérico. La idea era crear una línea de tiempo: un registro que nos permitiera observar cómo evolucionaron las agendas y qué temas dejaron de ser nuevos y se convirtieron en problemas estructurales.

Al mismo tiempo, quería experimentar con una forma de producción multimedia que requiriera poco esfuerzo operativo. El mismo conjunto de fuentes debería usarse para generar texto, guiones, podcasts y piezas para otros canales.

Así es como [Radar de Bora](https://gpupo.substack.com/podcast) había nacido.

Entre junio y diciembre de 2025, el experimento alcanzó 26 ediciones. Gemini y NotebookLM fueron las principales herramientas utilizadas, pero la experiencia mostró algo importante: automatizar la producción no significa eliminar la autoría. Significa cambiar el lugar donde se aplica el esfuerzo humano.

## La propuesta de Bora Radar

Bora Radar fue creado como un formato conciso y curado para profesionales que siguen la tecnología, el desarrollo de software y la inteligencia artificial.

La misión editorial fue simple:

> Informar sobre las transformaciones en las pilas modernas, sin exageraciones, sin ruido y sin ruidos.
> con el contexto que importa.

Cada edición intenta responder a tres preguntas:

- ¿Qué cambió realmente esa semana?
- ¿A quién le importa ese cambio?
- ¿Cuál fue el impacto práctico para aquellos que trabajan con tecnología?

El objetivo no era competir con los portales de noticias ni publicar todo lo que había sucedido, sino separar el movimiento del ruido.

Por lo tanto, las indicaciones utilizadas en la investigación delimitaron períodos específicos, descartaron actualizaciones menores y pidieron un equilibrio geográfico, evitando la cobertura limitada solo a los Estados Unidos.

Esta delimitación era esencial. Sin ella, la IA tendía a devolver una extensa colección de lanzamientos, anuncios y números. Con reglas editoriales más claras, el resultado comenzó a parecerse a la curaduría.

El panel de control del proyecto le ayuda a ver lo que una edición aislada no muestra: el cambio gradual en el enfoque editorial durante todo el año.

<figure class="editorial-photo">
  <img src="/assets/images/bora-radar-evolucao-2025.svg" alt="Infografía con la evolución de las 26 ediciones de Bora Radar en cuatro actos: señales, agentes, ecosistema y fundamentos." loading="lazy">
  <figcaption>La línea de tiempo va desde las capacidades de los modelos hasta la confiabilidad de los sistemas que los rodean.</figcaption>
</figure>

## Cómo funcionó el proceso

El flujo de producción ganó estructura con cada edición.

Al principio, solo había fuentes, documentos y algunas indicaciones. Con el tiempo, el experimento comenzó a funcionar como una pequeña sala de redacción aumentada por IA:

```text
fontes da semana
  → pesquisa e síntese no Gemini
  → curadoria e revisão
  → roteiro e vozes no NotebookLM
  → texto, podcast, áudio e vídeo
```

El flujo a continuación resume la división del trabajo. IA hizo la investigación, síntesis y adaptación de formatos; la curaduría humana decidió lo que merecía ser incluido en la edición y cómo se debería explicar el tema.

<figure class="editorial-photo">
  <img src="/assets/images/bora-radar-pipeline-editorial.svg" alt="Cinco etapas de la producción de Bora Radar. Las fuentes pasan por Gemini, la selección editorial y NotebookLM antes de convertirse en texto, podcast y vídeo." width="1200" height="560" loading="lazy">
  <figcaption>Una fuente canónica le permitió obtener texto, podcast y vídeo sin reconstruir el contenido cada vez.</figcaption>
</figure>

### 1. Recopilación de fuentes

La materia prima provino de boletines, noticias Hacker, tendencias GitHub, podcasts, canales técnicos, artículos y anuncios oficiales.

Las fuentes se reunieron en un espacio de tiempo correspondiente a la edición, con el objetivo de construir un repertorio suficiente para comparar noticias e identificar temas recurrentes.

### 2. Búsqueda y síntesis con Gemini

Gemini me ayudó sobre todo a buscar, organizar y resumir la información.

Los avisos definían el período, los criterios de relevancia y el tipo de noticias solicitadas, y pedían también evitar pequeñas actualizaciones de productos y buscar desarrollos con un impacto técnico, estratégico o económico más amplio.

Además de las indicaciones de investigación, creé una especie de manual editorial para guiar la redacción. Describió el tono, la estructura de las ediciones, los límites y algunas expresiones que deberían evitarse.

La IA no solo recibió la solicitud de “escribir un boletín informativo”, sino que recibió un contrato de publicación.

### 3. Curación y revisión

Después de la síntesis vino la parte más importante: decidir lo que quedaba.

La noticia más comentada no siempre fue la más relevante. En muchos casos, una versión salpicada compartía espacio con una vulnerabilidad, un cambio arquitectónico o una decisión regulatoria que tendría consecuencias más duraderas.

Esta selección continuó siendo humana.

La IA ayudó a condensar y organizar, pero la identidad de Bora Radar vino del corte, la secuencia de temas y el intento de llevar cada noticia a la realidad de aquellos que trabajan con tecnología.

También era necesario revisar hechos, ajustar declaraciones exageradas y verificar que el texto realmente correspondía a las fuentes. Por lo tanto, las ediciones incluían una advertencia recurrente:

> Este contenido fue creado con el apoyo de la IA generativa y siempre recomendamos
> validación crítica de la información presentada.

No era solo una nota burocrática, era parte del método.

### 4. Guión y voces con NotebookLM

Con el contenido consolidado, NotebookLM ayudó a transformar las fuentes en una conversación narrada en portugués brasileño.

Las indicaciones definieron la apertura, el cierre, la pronunciación, el ritmo y algunas características de la presentación. La intención era producir un episodio fluido, sin vacilaciones excesivas o explicaciones innecesarias.

Así, el mismo contenido que originó la edición de texto también sirvió como base para el podcast. Las voces fueron generadas por NotebookLM. La curaduría permaneció conmigo.

### 5. Publicación multimedia

La base editorial podría ser reutilizada en diferentes formatos:

- boletín de noticias en Substack;
- episodio de podcast;
- archivos de audio;
- vídeos;
- compartir textos;
- llamadas a redes sociales.

La hoja de cálculo del proyecto terminó convirtiéndose en el centro de control de la operación, con los enlaces de numeración, fechas, cobertura, título, resumen, solicitudes, script de apertura, alerta de validación, cierre y publicación.

Más que organizar información, esta estructura impedía que cada edición empezara desde cero.

## Lo que la línea de tiempo reveló

El archivo de 26 números terminó registrando no solo noticias aisladas, sino un cambio gradual en la conversación sobre inteligencia artificial.

En las primeras ediciones, el foco se centró en las capacidades de los modelos y los riesgos más inmediatos, hubo fallas en las aplicaciones generadas por la IA, alucinaciones, disputas sobre el talento, derechos de autor y preocupaciones sobre la revisión del código producido por los modelos.

Luego, la IA comenzó a moverse fuera de la ventana de chat y al flujo de trabajo.

Gemini llegó a la terminal. OpenAI presentó el agente ChatGPT. Las herramientas locales y de código abierto ganaron terreno. Las compañías comenzaron a probar agentes en servicio al cliente, desarrollo de software y automatización de tareas.

En ese momento, la pregunta comenzó a cambiar.

Ya no era solo “¿qué puede responder este modelo?”, sino “¿qué puede hacer este agente con el acceso a mis archivos, sistemas y credenciales?”.

En los meses siguientes, los modelos se transformaron en ecosistemas: Sora, Claude, Gemini, Copilot y MCP comenzaron a competir por navegadores, herramientas de desarrollo, suites corporativas e interfaces de trabajo.

Al mismo tiempo, surgieron dudas sobre la productividad, el retorno de la inversión y la infraestructura, pero los centros de datos, las cadenas de chips, los costes operativos y la integración con los sistemas existentes continuaron imponiendo límites.

A finales de año, el radar volvió a lo básico.

Zero Trust, DevSecOps, microservicios, npm, VS Code, React, Docker y la cadena de suministro comenzaron a ocupar un lugar central en las ediciones. Los agentes más capaces no han reducido la importancia de la ingeniería tradicional. Por el contrario: hicieron que los límites, permisos, observabilidad y seguridad fueran aún más necesarios.

El arco 2025 se puede resumir así:

> La conversación comenzó con la capacidad de los modelos y terminó con la fiabilidad de la
> sistemas alrededor de ellos.

## Lo que aprendí sobre la automatización editorial

### Prompt funciona mejor como contrato

Los mejores resultados no vinieron de los avisos más largos, sino de aquellos que definieron claramente el papel de cada paso.

El tono, la estructura, el período, los criterios de selección, las fuentes, los límites y el formato de salida debían ser explícitos.

Cuando se documentaron estas reglas, la IA dejó de improvisar una publicación diferente cada semana y comenzó a operar dentro de un sistema editorial.

### Una fuente canónica hace que multimedia más fácil

La producción de texto, audio y vídeo por separado genera retrabajo e inconsistencia.

El proceso se hizo más sencillo cuando el resumen, el guion, la apertura, los enlaces y el intercambio de texto comenzaron a convivir. A partir de esta base, los otros formatos se convirtieron en derivaciones del mismo contenido.

Esto también facilita las correcciones. La información revisada en la fuente canónica se puede actualizar antes de generar los siguientes formatos.

### La automatización reduce las operaciones, no la responsabilidad

La IA ahorró tiempo en tareas de investigación, síntesis, estructuración y adaptación de formatos, pero no resolvió automáticamente problemas de veracidad, relevancia o juicio.

En la práctica, el esfuerzo acaba de cambiar la ubicación.

Pasé menos tiempo formateando documentos y más tiempo eligiendo noticias, comparando versiones, corrigiendo interpretaciones y conectando eventos.

La automatización no eliminó al autor, sino que hizo más evidente lo que realmente dependía de él.

### La periodicidad transforma el contenido en un observatorio

Una sola edición ofrece una instantánea de la semana. Varias ediciones consecutivas revelan movimientos que de otra manera serían difíciles de percibir.

Temas que parecían aislados comenzaron a formar patrones: la expansión de los agentes, la presión por el retorno financiero, el crecimiento de las herramientas locales, la disputa por las interfaces y el aumento de los ataques a la cadena de desarrollo.

El archivo tiene ahora un valor diferente al contenido individual, y se convirtió en un recuerdo del período.

### El archivo también debe ser parte de la automatización

Una de las lecciones menos obvias fue darse cuenta de que la publicación es solo la mitad del trabajo.

Las fechas, enlaces, ID, medios, avisos y fuentes deben conservarse de manera consistente. Los errores de numeración pequeños o los períodos diferentes se vuelven difíciles de corregir a medida que crece el historial.

Si tuviera que empezar de nuevo, adoptaría un formato estructurado desde la primera edición y automatizaría la validación de enlaces, fechas y números antes de publicar.

## ¿Qué haría de otra manera?

Una próxima versión de Bora Radar tendría una cartera editorial más explícita:

- cada edición se almacenaría en un formato estructurado y versionado;
- las declaraciones y fuentes se separarían del texto final;
- los enlaces y las fechas se validarían automáticamente;
- las indicaciones usadas se conservarían junto con la edición;
- los formatos derivados solo se generarían después de la aprobación editorial.
- se mediría el tiempo ahorrado y el número de correcciones;
- los cambios entre una edición y otra se pueden comparar.

También mantendría una clara distinción entre investigación, síntesis, opinión y hecho, lo que facilitaría las auditorías y permitiría actualizar una edición sin reconstruir todo el contenido.

## El experimento terminó, pero el radar permaneció

Bora Radar no fue solo un intento de automatizar un boletín informativo.

Fue una prueba de cómo combinar la curaduría humana, los modelos generativos, los documentos estructurados y la producción multimedia en una rutina sostenible.

El aprendizaje principal fue que el valor de la IA no estaba en generar más contenido, sino en reducir la fricción entre una idea editorial y sus diferentes formas de publicación.

La tecnología ayudó a investigar, condensar, narrar y distribuir, pero la diferencia sigue siendo la misma que existía antes de la IA: elegir lo que merece atención, explicar por qué es importante y asumir la responsabilidad de lo que se publica.

Después de 26 ediciones, el radar se convirtió en memoria.

Y quizás este sea el resultado más interesante del experimento: una publicación creada para mantenerse al día con la velocidad de las noticias terminó convirtiéndose en una forma de mirarlo desde una distancia mayor.

El archivo público sigue estando disponible en los canales donde se publicó.
