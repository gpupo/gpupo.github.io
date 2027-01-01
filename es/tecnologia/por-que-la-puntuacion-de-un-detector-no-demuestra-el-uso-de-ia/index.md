# Por qué la puntuación de un detector no demuestra el uso de IA

Published: 2026-08-25
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/por-que-la-puntuacion-de-un-detector-no-demuestra-el-uso-de-ia/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/ai-checker-nao-funciona-pelo-menos-nao-como-prova/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-07
Tags: Inteligencia artificial, Detección de IA, Integridad académica, Educación, LLM

---

En los últimos días he leído varios informes sobre Threads de personas que hacen un experimento simple: tomar un texto antiguo, escrito mucho antes de que existiera ChatGPT, y jugarlo en una de estas herramientas que prometen detectar contenido producido por inteligencia artificial.

Un TCC escrito y aprobado en 2008 apareció como un texto de IA.

También una tesis del 2007.

Otra persona subió un texto de 2008 y recibió algo así como un 30% de contenido producido por IA.

Alguien incluso comentó que buscarían un trabajo de 1999 para hacer la misma prueba.

Estos informes no forman una muestra controlada, sino que sirven aquí como punto de partida, no como una medida de la precisión de estas herramientas.

Es gracioso hasta que recuerdas que alguien podría estar usando exactamente este tipo de herramienta para decidir si alguien más engañó en un documento académico.

Y luego deja de ser gracioso.

## El problema comienza con el nombre

El “comprobador de IA” transmite una sensación de certeza que la tecnología simplemente no ofrece.

No hay ninguna máquina del tiempo tratando de averiguar quién escribió el texto.

El detector recibe el texto terminado y busca las características estadísticas que considera más compatibles con textos humanos o textos producidos por ciertos modelos.

Es un **clasificación probabilística**.

Esto es muy diferente de probar el origen del texto.

Si tomo un documento que escribí en 2008 y un detector dice que “parece que fue escrito por IA”, tenemos información interesante sobre **el detector**.

No sobre quién escribió mi documento.

## Y el comprobador de IA no es un detector de plagio

Otra confusión apareció varias veces en las discusiones que leí.

La generación de plagio y IA no son lo mismo.

Un detector de similitud puede encontrar fragmentos de texto que aparecen en otras fuentes y presentar estas coincidencias para su análisis.

Un detector de IA, por otro lado, intenta inferir algo sobre **cómo se habría producido ese texto**.

Son problemas completamente diferentes.

Un texto escrito por IA puede ser original y no contener plagio.

Un texto escrito por una persona puede contener plagio.

Y un texto completamente original, escrito por una persona en 2007, puede ser perfectamente clasificado por un detector como “probablemente producido por IA”.

La puntuación no transforma una hipótesis en evidencia.

## Esto no es solo la historia de Threads

Lo interesante es que las propias empresas involucradas reconocen el problema.

[OpenAI incluso lanzó su propio clasificador de texto en 2023](https://openai.com/index/new-ai-classifier-for-indicating-ai-written-text/). En las pruebas publicadas por la compañía, identificó solo **26% de los textos producidos por IA** como “probablemente escrito por IA” y clasificado incorrectamente **9% de los textos humanos** como se produce.

El 20 de julio de 2023, OpenAI desconectó la herramienta precisamente debido a la baja precisión.

También hay investigaciones académicas que prueban estas herramientas.

A [el estudio publicado en el *Revista Internacional para la Integridad Educativa*](https://doi.org/10.1007/s40979-023-00146-z) La conclusión de los investigadores fue bastante sencilla: las herramientas que probaron no eran lo suficientemente precisas ni confiables como para ser utilizadas como evidencia de mala conducta académica.

Otro papel, [publicado en *Patrones* revista de investigadores de Stanford](https://doi.org/10.1016/j.patter.2023.100779), encontró un problema aún más preocupante.

Al probar siete detectores en textos de personas que no hablaban inglés como su lengua materna, los investigadores encontraron una tasa promedio de falsos positivos de **61.3%** Los textos perfectamente humanos se estaban clasificando como IA simplemente porque ciertas características lingüísticas también parecían “predecibles” para los detectores.

En otras palabras: además de cometer errores, el detector puede cometer errores desiguales dependiendo de la forma en que alguien escribe.

## Incluso aquellos que venden la herramienta piden precaución

Quizás este sea el detalle más importante.

[La propia Turnitin dice actualmente en su documentación](https://guides.turnitin.com/hc/en-us/articles/22774058814093-Using-the-AI-Writing-Report) que su modelo **puede clasificar incorrectamente tanto textos humanos como textos producidos por IA.** y que el resultado no debe ser utilizado de forma aislada para tomar medidas contra un estudiante.

La compañía incluso dejó de mostrar porcentajes entre el 1% y el 19% precisamente para reducir los problemas relacionados con los falsos positivos.

En [otras orientaciones](https://guides.turnitin.com/hc/en-us/articles/27139000787853-How-should-I-review-the-AI-Writing-report), Turnitin es aún más claro: la puntuación debe ser tratada como **datos dentro de una investigación**, No como una respuesta definitiva.

Esto cambia mucho la conversación.

Porque hay una gran diferencia entre:

> “Esta herramienta encontró una señal que puede justificar una investigación”

y:

> “El detector mostró que usted usó IA”

La segunda frase simplemente no se sigue de la primera.

## El falso positivo es el problema más peligroso

Podemos discutir durante horas cuántos textos de IA pasan desapercibidos para los detectores.

Este es un interesante problema técnico.

Pero en entornos educativos y profesionales, considero que los falsos positivos son mucho más graves.

Porque ahora tenemos una persona real que necesita demostrar que escribieron lo que escribieron.

<figure class="editorial-photo">
  <a href="https://commons.wikimedia.org/wiki/File:Confusion_Matrix_Metrics.png">
    <img src="/assets/images/referencias-wikipedia/matriz-confusao.png" alt="Cuatro matrices de confusión distinguen los valores reales y predichos y resaltan la precisión, precisión, recuerdo y especificidad." width="481" height="483" loading="lazy" decoding="async">
  </a>
  <figcaption>La matriz de confusión separa la clase real de la clase predicha. FP identifica un falso positivo: el sistema predice la clase positiva cuando es falsa. Los cuatro gráficos resaltan diferentes métricas, sin presentar resultados de un detector específico. Autor: Hssiqueira. <a href="https://commons.wikimedia.org/wiki/File:Confusion_Matrix_Metrics.png">Wikimedia Commons</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.en">CC0</a>. Copia optimizada.</figcaption>
</figure>

Imagine a alguien presentando una disertación, artículo, informe o TCC y audiencia:

“Nuestro sistema indicaba un 78% de IA”

¿Cómo demuestra esto lo contrario?

¿Mostrar confirmaciones?

¿Los borradores?

¿El historial de ediciones?

¿Las fuentes?

¿Versiones anteriores?

¿El documento de 2008?

Curiosamente, todas estas cosas son mucho mejor evidencia de autoría que el porcentaje presentado por el detector.

## Tal vez estamos tratando de resolver el problema equivocado

La pregunta interesante puede no ser:

**“¿Cómo saber si este texto fue escrito por IA?”**

Pero:

**“¿Cómo puedo verificar el proceso por el cual se produjo este trabajo?”**

Son preguntas diferentes.

En educación, esto puede significar el seguimiento de versiones, referencias, razonamiento, discusión oral, borradores y la capacidad del estudiante para explicar lo que han entregado.

En las empresas, puede significar revisión, trazabilidad, responsabilidad por el contenido y validación de reclamos.

Y esto sigue funcionando incluso cuando la IA participa en el proceso.

Porque esta es otra complicación de 2026: entre “escrito por un humano” y “escrito por una IA” hay un territorio enorme.

Una persona puede escribir y pedir una reseña.

Puedes buscar con IA.

Puedes pedir sugerencias.

Puedes reescribir un párrafo.

Puedes traducir.

Puedes usar autocompletar.

Puede producir un primer borrador con IA y reemplazar la mitad de él.

¿Qué porcentaje de esto convierte el documento en “texto de IA”?

La pregunta en sí comienza a perder significado.

## ¿Entonces el verificador de IA no funciona?

Depende de lo que signifique “función”.

Si eso significa **producir una señal estadística que pueda servir como punto de partida para un análisis**, Algunas herramientas pueden hacerlo.

Si significa:

**“Pon el texto aquí y averigua si una persona usó IA”**,

no.

Y mucho menos:

**“Usar este número como evidencia para acusar a alguien”**

Los informes que encontré sobre Threads son interesantes precisamente porque hacen que el problema sea absurdamente concreto.

Un documento de 2008 no podría haber sido escrito por ChatGPT.

Si el detector dice que lo fue, no hemos descubierto una conspiración que involucre viajes en el tiempo e inteligencia artificial.

Descubrimos un **falso positivo**.

Y quizás la lección más importante es esta:

**una puntuación de detector de IA es una opinión estadística de otro modelo.**

No es autoría.

No es de procedencia.

No es plagio.

Una puntuación por sí sola no demuestra quién escribió el texto.
