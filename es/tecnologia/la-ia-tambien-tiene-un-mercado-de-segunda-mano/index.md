# La IA también tiene un mercado de segunda mano

Published: 2026-08-13
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/la-ia-tambien-tiene-un-mercado-de-segunda-mano/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/ia-tambem-tem-seu-mercado-de-usados/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-24
Tags: Inteligencia artificial, Modelos de lenguaje, Ingeniería de software, Agentes de IA, Arquitectura de software

---

En el mercado de segunda mano, veo anuncios para **4a generación Core i7** como si fueran tecnología recién lanzada.

“i7 procesador.” “Máquina profesional.” “Alto rendimiento”

Técnicamente, no hay mentiras. Sigue siendo un i7. El problema es el contexto que ha desaparecido.

Ese procesador pertenece a otra generación de hardware, otra expectativa de rendimiento, otro consumo, otra plataforma. Mientras tanto, Intel cambió generaciones, arquitecturas e incluso la forma en que nombra a sus procesadores.

Cuando miro mi línea de tiempo sobre la inteligencia artificial, a veces tengo exactamente la misma sensación.

<figure class="editorial-photo">
  <img src="/assets/images/ia-mercado-de-usados.png" alt="Ordenador antiguo con etiqueta Core i7 de cuarta generación, procesador Intel y portátil con arquitectura AI junto a una línea de tiempo de 2018 a 2026" width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>Una técnica puede seguir siendo válida incluso cuando la capa de solución en la que vive cambia.</figcaption>
</figure>

Veo posts anunciando como nuevas técnicas que ya han pasado por varias generaciones de uso:

> “Descubrí que necesitas darle contexto a la IA”

Sí.

> “El secreto es dividir el problema en pasos”

También.

> “Se pueden crear agentes especializados”

Claro.

> “Es mejor dar ejemplos del resultado esperado”

Pocas indicaciones han estado discutiendo esto durante años.

> “Necesitas evaluar la producción del modelo, no solo confiar en él”.

Bienvenido a la ingeniería de software.

El problema no es que alguien descubra algo que ya existía. **El redescubrimiento es parte del aprendizaje.**

El problema comienza cuando una técnica antigua se presenta sin una línea de tiempo, sin contexto y sin explicar. **en qué generación tecnológica tenía sentido**.

Es el equivalente a vender un i7 de cuarta generación destacando solo la etiqueta “Core i7”.

## En la IA, el nombre de la técnica envejece más lentamente que la tecnología.

Esto crea una confusión interesante: un concepto puede seguir siendo válido mientras su implementación cambia por completo.

RAG sigue siendo útil.

Pero el 2023 RAG no es necesariamente la arquitectura que elegiría en 2026.

La ingeniería rápida sigue existiendo.

Pero pasar horas buscando una frase mágica para forzar al modelo a seguir una instrucción perdió importancia relativa en comparación con trabajar con:

* contexto estructurado;
* archivos de instrucciones;
*herramientas;
*MCP;
* memoria;
* validación automática;
* evals;
* productos estructurados;
* agentes que ejecutan el código;
* bucles de ensayo;
* modelos con contextos mucho más amplios.

El concepto sobrevive.

**Lo que cambia es la proporción de la solución que ocupa.**

Cuando alguien dice:

> “Necesitas aprender ingeniería rápida”

Mi primera pregunta hoy sería:

**¿Qué ingeniería es rápida?**

¿El de tratar de comprimir toda la inteligencia de la aplicación en un solo aviso gigante?

¿O para construir un entorno en el que el modelo reciba contexto, herramientas, restricciones, retroalimentación y criterios de validación?

Son cosas muy diferentes.

## La unidad de trabajo ha cambiado

Quizás este sea uno de los mayores cambios que ha ocurrido en silencio.

Al comienzo de la popularización de los LLM, la unidad de interacción era prácticamente:

**humano → prompt → modelo → respuesta**

Luego se convirtió en:

**aplicación → contexto → modelo → respuesta estructurada**

Hoy, en muchos de mis proyectos, pienso más en:

**objetivo → agente → herramientas → ejecución → observación → corrección → resultado**

El aviso sigue ahí.

Pero ya no es todo el producto.

El código fuente sigue siendo importante, pero nadie describe un sistema moderno con solo mirar una función aislada.

Hay bases de datos, infraestructura, observabilidad, pruebas, colas, API, configuración, seguridad y operaciones.

Con los agentes, lo mismo comienza a suceder.

## Algunas discusiones envejecen muy rápidamente

Esta velocidad crea un fenómeno extraño.

Una publicación técnicamente correcta publicada hace dos años puede enseñar hoy una arquitectura con la que no recomendaría comenzar.

No porque fuera incorrecto.

Porque era correcto **para esa generación de modelos y herramientas**.

Las ventanas de contexto eran más pequeñas. Las llamadas a herramientas eran más limitadas. Los modelos eran peores en seguir instrucciones. Las salidas estructuradas eran menos confiables. Los modelos locales tenían capacidades más pequeñas. La infraestructura alrededor de los modelos también era menos madura.

Las soluciones compensaban naturalmente estas limitaciones.

Por lo tanto, soy cada vez más cuidadoso cuando encuentro artículos con títulos como:

**“La arquitectura definitiva para los agentes de IA”**

La primera pregunta ya no es “¿Funciona?”

Es:

**¿Cuándo fue escrito esto?**

En IA, la fecha se ha convertido en parte de la arquitectura.

## Las técnicas no son inútiles, cambian de capa.

Quizás este es el punto que más me interesa.

No creo que las viejas técnicas simplemente mueran.

Bajan capas.

Lo que ayer requería un artículo entero hoy puede convertirse en una línea de configuración.

Lo que requiere su propio código puede convertirse en funcionalidad del modelo.

Una ventana de contexto más amplia puede sustituir a un pipeline complejo.

Algo que dependiera de un mensaje puede migrar a una herramienta.

Y algo que dependiera del modelo puede migrar a la validación determinista.

Es una evolución similar a la de otras áreas de la informática. Ya hemos implementado manualmente muchas cosas que más tarde se convirtieron en bibliotecas, frameworks, runtimes, sistemas operativos o hardware.

La abstracción se eleva.

El conocimiento previo sigue siendo útil, especialmente para entender **por qué existe esa abstracción**.

## El riesgo es optimizar para limitaciones que ya han desaparecido

Aquí es donde la arquitectura antigua comienza a costarte.

Imagine diseñar un sistema completo hoy en día asumiendo que el modelo solo puede funcionar con unos pocos miles de tokens.

O construir una capa de análisis enorme porque suponemos que el modelo no puede devolver JSON de manera confiable.

O crear cinco agentes solo porque un modelo antiguo no podía mantener el contexto suficiente para realizar toda la tarea.

Tal vez todavía hay buenas razones para hacer todo esto.

Pero estas opciones deben volver a ser **decisiones, no dogmas**.

Una técnica puede seguir siendo válida y, al mismo tiempo, ya no ser necesaria para el problema que tiene.

## El punto de referencia debe venir antes que el marco

He estado tratando de revertir el orden.

Antes de preguntar:

> “¿Qué arquitectura de agente debería usar?”

Prefiero preguntar:

> ¿Puede el modelo actual resolver este problema solo?

Empiezo con el caso más simple posible.

Modelo.

Contexto.

Herramientas mínimas.

Prueba de conjunto de datos.

Métrica.

Si funciona, me detendré allí.

Si no funciona, agrego una capa: RAG, memoria, agente especializado, flujo de trabajo, validación, otro modelo, ajuste.

Sólo añado complejidad cuando puedo señalar **que la complejidad está corrigiendo**.

Parece obvio, pero gran parte del contenido sobre la IA hace lo contrario.

Comience con el marco.

Luego busque un problema que justifique la arquitectura.

## La complejidad heredada también existe en la IA

En ingeniería de software, estamos acostumbrados a hablar de legado.

Código heredado.

Arquitectura Legacy.

Infraestructura heredada.

También estoy empezando a ver una especie de **legado conceptual de la IA**.

Estas son soluciones llenas de decisiones tomadas para superar las limitaciones de los modelos anteriores:

Prompts gigantescos, pipelines enormes, fragmentación excesiva, demasiados agentes, RAG aplicado por defecto, frameworks superpuestos y capas de abstracción que ya nadie sabe para qué sirven.

Todo sigue funcionando.

Así que nadie se mueve.

Hasta que alguien se encuentra con el mismo problema con un modelo actual, 200 líneas de código y dos herramientas y pregunta:

> ¿Por qué tenemos todo esto?”

Es el equivalente a abrir un viejo servidor y descubrir un enorme Xeon haciendo el trabajo que haría una pequeña ordenador moderna mientras consume una fracción de la energía.

## El contexto histórico se ha convertido en parte de la competencia técnica.

Por lo tanto, creo que trabajar con IA hoy en día requiere una habilidad que no siempre aparece en las listas de habilidades:

**saber cómo colocar una técnica en la línea de tiempo.**

No es suficiente preguntar si la técnica funciona.

También necesito entender **¿Qué problema resolvió, qué limitación existía cuando apareció y si esta limitación todavía existe?**.

Necesito saber si el modelo actual ya ha absorbido parte de esa responsabilidad y si el coste de la arquitectura sigue estando justificado.

Este ejercicio evita dos errores opuestos.

Una es vender la tecnología antigua como nueva.

La otra es pensar que, como es viejo, ya no tiene valor.

## No quiero la técnica más nueva

Tampoco quiero simplemente perseguir la nueva cosa.

Mi objetivo no es utilizar la arquitectura de agentes más sofisticada de 2026.

Se trata de encontrar **la arquitectura más pequeña capaz de resolver el problema con calidad medible.**.

A veces será un modelo único con buen contexto.

A veces, Rag.

A veces una herramienta determinista.

A veces múltiples agentes.

A veces un pequeño modelo que se ejecuta localmente.

A veces ni siquiera hay una razón para usar la IA.

La madurez no consiste en conocer más técnicas.

Se trata de poder decir:

> **“Sé que esta técnica existe, sé por qué fue creada y sé por qué no la necesito aquí”.**

## Siempre mire el año del procesador

Cuando veo un ordenador usado anunciado simplemente como “Core i7”, inmediatamente busco la generación.

Estoy empezando a hacer lo mismo con el contenido sobre IA.

Cuando alguien presenta una arquitectura, técnica o “nuevo paradigma”, busco mentalmente la etiqueta que no aparece en el anuncio:

**¿De qué generación de modelos estamos hablando?**

Porque “usa agentes”, “usa RAG”, “usa cadena de pensamiento” o “usa ingeniería rápida” dice cada vez menos cuando aparece solo.

Como si fuera un i7”.

Podría ser una gran solución.

Incluso podría ser exactamente lo que necesito.

Pero antes de comprar, quiero saber **¿Qué generación es**.
