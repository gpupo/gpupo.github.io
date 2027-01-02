# Los LLM en la caverna de Platón y la hipótesis de Sergey Levine

Published: 2025-06-22
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/llm-en-la-cueva-de-platon-una-hipotesis-no-un-mecanismo-probado/
Language: es-ES
Portuguese original: https://www.gpupo.com/artigos/ia-caverna-platao/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: AI, Filosofía

---

¿Por qué los modelos entrenados para predecir texto aprendieron a programar, resolver problemas matemáticos y redactar, mientras que la predicción de vídeo no dio lugar a un sistema tan versátil?

<figure class="editorial-photo">
  <img src="/assets/images/ia-caverna-platao/busto-de-platao.webp" alt="Una cabeza de piedra pálida con barba espesa y cabello ondulado sobre un fondo azul." width="1000" height="1500" loading="lazy" decoding="async">
  <figcaption>Un busto de Platón en los Museos Capitolinos de Roma. Marie-Lan Nguyen / <a href="https://commons.wikimedia.org/wiki/File:Plato_Silanion_Musei_Capitolini_MC1377.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/2.5/deed.en">CC BY 2.5</a>. Copia WebP sin recortar.</figcaption>
</figure>

Sergey Levine explora esta pregunta en el ensayo [*Language Models in Plato’s Cave*](https://sergeylevine.substack.com/p/language-models-in-platos-cave), publicado el 8 de junio de 2025. Según Levine, los modelos de lenguaje podrían aprender ciertos patrones del pensamiento humano a partir de lo que escribimos, sin tener que conocer el mundo del mismo modo que nosotros.

En la primera versión de este artículo presenté la hipótesis de Levine como una explicación de cómo funcionan los LLM. Fui más allá de lo que permite concluir el ensayo.

## La hipótesis presentada en el ensayo

Los vídeos muestran cómo cambia el mundo físico. Los textos recogen el resultado de actividades humanas. Explicamos decisiones, escribimos programas, elaboramos demostraciones, contamos historias y describimos problemas. Según Levine, al predecir texto, el modelo podría aprender patrones a partir de esos resultados sin pasar por las experiencias que les dieron origen.

En esta lectura de la alegoría de Platón, el mundo y nuestras experiencias quedan fuera de la caverna. Los textos que publicamos proyectan sombras en la pared. El modelo solo ve las sombras.

Así intenta explicar Levine por qué los modelos pueden imitar algunas habilidades que plasmamos por escrito y, aun así, tienen dificultades para adquirir otras al interactuar con el mundo físico. El ensayo no presenta ningún experimento que permita distinguir esta explicación de otras posibles.

## La metáfora no describe el mecanismo interno

Decir que un modelo «hace ingeniería inversa de la cognición humana» es una imagen sugerente. Queda por averiguar qué codifican sus parámetros y si hay alguna equivalencia con los procesos mentales humanos.

El comportamiento observado tampoco es suficiente para responder a esta pregunta. Si un modelo resuelve un problema escrito, podemos evaluar la respuesta, el coste y los errores. No podemos concluir solo de este resultado que usó la misma representación o el mismo proceso que una persona.

La comparación con el vídeo también necesita atención. Las categorías «modelo de lenguaje» y «modelo de vídeo» abarcan diferentes arquitecturas, datos, objetivos y evaluaciones. El rendimiento de productos específicos no prueba que el texto sea una ruta superior para cada forma de aprendizaje.

Además, una aplicación puede combinar texto, imagen, audio, herramientas, memoria y entornos externos. El límite entre observar texto e interactuar con el mundo no es fijo. El argumento sigue siendo útil como pregunta de investigación, pero no debe convertirse en una ley sobre lo que cualquier sistema podrá aprender.

## Qué compruebo antes de delegar una tarea

Me interesan dos preguntas. ¿Qué hemos documentado que pueda orientar la respuesta del modelo? ¿Cómo me daría cuenta de que se ha equivocado?

El código, la documentación y el registro de decisiones pueden ayudar al modelo a proponer un cambio. Para comprobar si respeta las restricciones del proyecto, puedo recurrir a las pruebas, los tipos, las políticas y la revisión del código.

Un robot que intenta coger un objeto desconocido necesita observar qué ocurre tras cada movimiento. Y por muchas descripciones de productos que haya leído un modelo, para afirmar que una pieza sirve para un equipo concreto seguiría necesitando los datos de compatibilidad.

## Criterio para la evaluación de proyectos

Antes de delegar una tarea a un modelo, me haría cuatro preguntas:

1. **Representación:** ¿Se registran el problema y sus limitaciones en texto, datos o ejemplos accesibles?
2. **Verificación:** ¿Existe una prueba, medida o persona capaz de evaluar el resultado?
3. **Interacción:** ¿La tarea requiere observar los cambios en el entorno después de cada acción?
4. **Novedad:** ¿El sistema está recombinando soluciones conocidas o necesita descubrir una habilidad que no aparece en las fuentes disponibles?

Cuanto menos documentada esté la tarea y más dependa de lo que ocurra después de cada acción, menos confiaría en la generación de texto por sí sola. Según el riesgo, añadiría herramientas, sensores, simuladores o la aprobación de una persona.

En la metáfora de Levine, el peligro está en confundir una descripción convincente de la sombra con una prueba de lo que existe fuera de la caverna.
