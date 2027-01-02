# El código funcionaba, pero la figura no convencía. Lo que revela 3DCodeBench

Published: 2026-08-06
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/el-codigo-se-ejecuto-pero-el-arte-era-malo-lo-que-3dcodebench-revela-sobre-ia-y-modelado-3d/
Language: es-ES
Portuguese original: https://www.gpupo.com/artigos/o-codigo-rodou-mas-a-arte-ficou-ruim-3dcodebench/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Inteligencia artificial, Modelos de lenguaje, Agentes de IA, Blender, 3D, Puntos de referencia

---

Mi hijo y yo estábamos viendo los objetos en 3D que habían creado varios modelos de lenguaje. Como creador de contenido, ya veía ahí un tema interesante. Mi hijo frunció el ceño ante la idea de usar IA para hacer arte en 3D.

<figure class="editorial-photo">
  <img src="/assets/images/o-codigo-rodou-mas-a-arte-ficou-ruim-3dcodebench/utah-teapot.webp" alt="Una tetera 3D gris se encuentra sobre una superficie reflectante." width="1280" height="847" loading="lazy" decoding="async">
  <figcaption>La tetera Utah, un modelo de referencia en gráficos por ordenador. Dhatfield / <a href="https://commons.wikimedia.org/wiki/File:Utah_teapot_simple_2.png">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

Abrimos [3DCodeBench](https://www.3dcodebench.com/), una prueba que diseñaron investigadores de Google DeepMind, Google Research y la Universidad del Sur de California. Algunos objetos se parecían a la referencia a primera vista, pero tenían piezas sueltas, como si las hubieran dibujado por separado.

Empezaba a entender el gesto de mi hijo. ¿Qué puntuación recibiría un objeto así?

## Qué mide 3DCodeBench

En el modelado procedural puedo definir en el código la altura del asiento de una silla y usar esa medida para calcular la longitud de las patas. Si cambio la altura y vuelvo a ejecutar el programa, las patas se ajustan al cambio.

En el [estudio de 3DCodeBench](https://arxiv.org/abs/2606.01057), el modelo recibe una descripción o imágenes de referencia y escribe un script de Python para construir el objeto en Blender 5.0. La prueba abarca 212 categorías, desde utensilios hasta animales. La mediana de longitud de los scripts de referencia es de 387 líneas y la media de 531.

El proyecto también ofrece 3DCodeData, con 12.720 instancias, código para Blender, archivos GLB y cuatro vistas renderizadas por instancia. El [repositorio de GitHub](https://github.com/gaoypeng/3dcodebench) reúne el código y las instrucciones para reproducir las pruebas.

Un pez con las aletas separadas del cuerpo puede superar la primera de las cuatro pruebas.

- **Ejecución:** ¿El código se ejecuta en Blender y genera una malla no vacía?
- **Similitud visual:** ¿Las representaciones se parecen a las imágenes de referencia según SigLIP-2 y DINOv3?
- **Similitud geométrica:** ¿Cuánto se parece la malla a la de referencia según Chamfer Distance y Uni3D?
- **Preferencia humana:** ¿Qué resultado prefieren las personas al comparar dos alternativas en 3DCodeArena?

## Qué cambia cuando vota el público

El 6 de agosto de 2026 consulté la clasificación de modelos que generan objetos en 3D a partir de texto en un solo intento. La puntuación Elo cambia con cada nueva ronda de votos.

| Modelo | Ejecución en Blender | Preferencia humana (Elo) |
| --- | ---: | ---: |
| GPT-5.5 | 87,3% | 1167 |
| Gemini 3.1 Pro | 69,3% | 1149 |
| Gemini 3.5 Flash | 41,0% | 1112 |
| Claude Opus 4.7 | 88,1% | 1008 |

Claude Opus 4.7 obtuvo una tasa de ejecución algo mayor que GPT-5.5 y una puntuación Elo menor. Gemini 3.5 Flash superó a Claude en la votación aunque menos de la mitad de sus scripts llegaron a ejecutarse con éxito. Al interpretar esos votos tengo que recordar que el público solo puede comparar los objetos que los programas lograron generar.

## Qué mejoró al volver a intentarlo

En un experimento, cuando fallaba un script, el modelo recibía el código anterior y el traceback de Blender. Con hasta dos intentos adicionales, la tasa de ejecución global pasó del 70,2% al 97,4%, un aumento de 27,2 puntos porcentuales. Muchas correcciones afectaban a llamadas incompatibles con la API de Blender 5.0.

En otro experimento, los investigadores usaron Codex CLI, Claude Code, Gemini CLI y Antigravity para escribir, ejecutar y editar los scripts. ¿Qué ocurrió en los casos en que el código funcionaba tanto con el agente como sin él? Las variaciones medias fueron pequeñas. La similitud visual medida con SigLIP-2 varió −0,010, la distancia de Chamfer, +0,001, y la similitud medida con Uni3D, −0,003.

## En qué me fijaría después de ejecutar el script

Giraría la silla. De frente, una pata puede parecer unida al asiento. De lado, quizá se vea un hueco entre ambas piezas. Los autores muestran ejemplos de piezas sueltas. Al probar hasta cuatro imágenes de referencia, observaron que las mejoras tras las primeras vistas eran irregulares.

Usaría el código generado para probar proporciones y automatizar tareas repetitivas. Antes de incorporar el objeto a una escena, revisaría las uniones desde varios ángulos.

Los objetos de referencia proceden de los generadores procedurales de Infinigen. Reconstruirlos es una tarea bien delimitada. Una votación entre dos formas dice poco sobre la intención artística, el estilo o la función de una pieza en la composición de una escena.

Volví a pensar en el gesto de mi hijo. Yo seguía los pasos del programa. Él ya se fijaba en lo que había quedado en la pantalla. Y el resultado aún podía ser malo.

### Referencias

- [Página del proyecto 3DCodeBench](https://www.3dcodebench.com/)
- [Artículo en arXiv — 3DCodeBench: Benchmarking Agentic Procedural 3D Modeling Via Code](https://arxiv.org/abs/2606.01057)
- [Código fuente e instrucciones de reproducción](https://github.com/gaoypeng/3dcodebench)
- [3DCodeArena y clasificación](https://www.3dcodebench.com/leaderboard)
