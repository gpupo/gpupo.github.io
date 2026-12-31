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
Tags: Inteligencia artificial, Modelos de lenguaje, Agentes de IA, Mezclador, 3D, Puntos de referencia

---

Mi hijo y yo estábamos viendo qué tal se les daba a los modelos de lenguaje crear objetos en 3D. Como creador de contenido, vi un tema interesante allí. No parecía entusiasta sobre la idea de usar inteligencia artificial para hacer arte 3D.

<figure class="editorial-photo">
  <img src="/assets/images/o-codigo-rodou-mas-a-arte-ficou-ruim-3dcodebench/utah-teapot.webp" alt="Una tetera 3D gris se encuentra sobre una superficie reflectante." width="1280" height="847" loading="lazy" decoding="async">
  <figcaption>La tetera Utah, un modelo de referencia en gráficos por ordenador. Dhatfield / <a href="https://commons.wikimedia.org/wiki/File:Utah_teapot_simple_2.png">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

Así que abrimos [3DCodeBench](https://www.3dcodebench.com/), un benchmark creado por investigadores de Google DeepMind, Google Research y la Universidad del Sur de California. Entre tablas, modelos y métricas, también vimos ejemplos visualmente malos: formas excesivamente simplificadas, partes y objetos desconectados que incluso se parecían a la referencia, pero parecían ensamblados sin entender cómo sus partes deberían ocupar el mismo espacio.

Su cara fea ganó una discusión.

Pero el punto de referencia también ayuda a hacer la conversación más precisa. La pregunta no es solo si una IA puede “hacer arte 3D”. La prueba evalúa si los modelos multimodales pueden escribir código Python para Blender, ejecutar ese código, observar errores y producir una geometría de procedimiento de referencia.

Esto implica programación, percepción visual, razonamiento espacial y uso de herramientas. El arte es una discusión aún más grande.

## Lo que 3DCodeBench realmente mide

En el modelado de procedimientos, el objeto no nace solo de una malla manipulada manualmente, sino que se describe mediante reglas y códigos: dimensiones, proporciones, repeticiones, transformaciones, materiales y relaciones entre partes.

Este enfoque tiene importantes ventajas. El resultado puede ser determinista, editable y reproducible. En lugar de recibir una forma cerrada producida por un generador neural, el artista o desarrollador recibe un programa que puede cambiar y ejecutar de nuevo.

[3DCodeBench paper](https://arxiv.org/abs/2606.01057) utiliza Blender 5.0 como entorno de ejecución. Dado el texto o un conjunto de imágenes de referencia, el modelo necesita generar un script Python que construya el objeto desde cero. El benchmark reúne 212 categorías, incluyendo animales, plantas, muebles, utensilios y fragmentos arquitectónicos.

No se trata solo de cubos apilados. El documento informa de una mediana de 387 líneas por guión de referencia y un promedio de 531. Categorías como aves, cangrejos y libélulas requieren cientos de líneas de código y relaciones geométricas más difíciles que combinar primitivas simples.

El proyecto también proporciona un corpus más grande, 3DCodeData, con 12,720 instancias procedimentales, código Blender, objetos GLB y 52 mil representaciones en múltiples ángulos.El código [benchmark está disponible en GitHub](https://github.com/gaoypeng/3dcodebench), junto con las tareas y métricas utilizadas en la evaluación.

## Ejecutar no es modelar bien

La primera métrica es objetiva: ¿el script se ejecuta en Blender y produce una malla no vacía?

Esta pregunta es necesaria, pero insuficiente: un código puede funcionar perfectamente y producir un pez con partes flotantes, un fregadero estructuralmente extraño o una langosta compuesta de volúmenes que no parecen pertenecer al mismo cuerpo.

Por lo tanto, el benchmark combina diferentes evaluaciones:

- **Execubibilidad:** ¿El código se ejecuta en Blender y produce una malla?
- **Similitud visual:** ¿Las representaciones se parecen a las imágenes de referencia según SigLIP-2 y DINOv3?
- **Similitud geométrica:** ¿La malla está cerca de la referencia según Chaflán Distancia y Uni3D?
- **Preferencia humana:** ¿Qué resultado prefieren las personas al comparar dos alternativas en 3DCodeArena?

Esta separación explica parte del mal arte que vimos: el modelo puede conocer Python, recordar nombres de API de Blender y producir una escena válida sin comprender bien la anatomía, el soporte, la continuidad, el grosor o la alineación estructural.

En otras palabras: pasar el compilador no significa pasar la mirada.

## El ranking muestra diferentes habilidades

En la mesa pública de *de un solo disparo* resultados para texto 3D, consultado el 6 de agosto de 2026, algunos números llamaron la atención:

| Modelo | Ejecución en Blender | Enlace de preferencia humana |
| --- | ---: | ---: |
| GPT-5.5 | 87.3% | 1167 |
| Gemini 3.1 Pro | 69.3% | 1149 |
| Gemini 3.5 Flash | 41.0% | 1112 |
| Claude Opus 4.7 | 88.1% | 1008 |

Elo de la arena es dinámico y puede cambiar con nuevos votos, por lo que esta tabla es un retrato, no una clasificación eterna.

Claude Opus 4.7 tenía una tasa de ejecución ligeramente más alta que GPT-5.5 en este punto de corte, pero estaba muy por debajo de la preferencia humana. Gemini 3.5 Flash ejecutó menos de la mitad de los casos en un solo intento, pero los resultados que llegaron a la arena fueron relativamente bien evaluados.

Las métricas no miden la misma competencia. Una charla sobre la confiabilidad del código. Otro intento de capturar similitud y calidad percibida. Comparar la tasa de ejecución solo recompensaría a los modelos capaces de construir algo, incluso cuando esa cosa es visualmente débil.

También hay una precaución estadística: las comparaciones de calidad suelen considerar casos que se ejecutaron con éxito. Un modelo puede producir pocos objetos, pero tener buenos resultados entre los sobrevivientes. Otro puede realizar casi cualquier cosa y también exponer una cola más grande de geometrías mediocres.

## Los agentes arreglan el código, no necesariamente la forma

El aspecto más útil del estudio es que no se detiene en la generación de un solo disparo.

En uno de los experimentos, cuando el script falla, el modelo recibe el código anterior y el traceback de Blender. Puede reintentar hasta dos veces. Este ciclo aumentó la capacidad de ejecución agregada de aproximadamente 70% a 97%, una ganancia de más de 27 puntos porcentuales.

La mayor parte de la mejora se debió a errores localizados en la API de Blender 5.0. Con acceso a traceback, los modelos pueden intercambiar una llamada incompatible, corregir un parámetro o ajustar un fragmento de código. Es un escenario familiar para aquellos que trabajan con agentes de programación: la herramienta proporciona evidencia objetiva y el modelo utiliza esa evidencia para reparar la implementación.

El benchmark también colocó los modelos dentro de los agentes de código como Codex CLI, Claude Code, Gemini CLI y Antigravety. Con la autonomía para escribir el archivo, ejecutar Blender y editar el resultado, la tasa de éxito estaba cerca del techo.

Pero aquí aparece la diferencia decisiva: entre los scripts que ya se ejecutaron, el agente prácticamente no mejoró la calidad condicional de los formularios. En el documento, el cambio promedio fue de solo -0.010 en similitud visual SigLIP-2, +0.001 en Distancia de Chamfer y -0.003 en similitud Uni3D.

El agente resolvió los errores de software y no llegó a entender mucho mejor el objeto.

Este resultado es una buena vacuna contra las demostraciones superficiales. Ver a un agente abriendo Blender, ejecutando comandos y terminando con una malla en la pantalla es impresionante. Pero la actividad visible de la automatización no prueba que el resultado tenga coherencia geométrica, calidad estética o utilidad profesional.

## Por qué un poco de arte se ve tan mal

Los autores señalan la plausibilidad física como el principal cuello de botella después de la ejecución. En ejemplos cualitativos, los modelos capturan siluetas básicas pero producen partes desconectadas, fragmentos geométricos y primitivas flotantes.

Esto tiene sentido porque un objeto 3D requiere relaciones que una imagen aislada puede ocultar.

Una pierna necesita encontrar el asiento. Un grifo debe estar conectado a la bañera. Las partes de un animal deben trabajar desde varios ángulos, no solo la vista que favorece la ilusión. El grosor, la simetría y el centro de masa deben permanecer coherentes cuando la cámara gira.

El benchmark proporciona hasta cuatro vistas de referencia en algunos experimentos. Aun así, el aumento de una a cuatro imágenes no trajo ganancias consistentes después de las primeras vistas. Más píxeles no resolvieron automáticamente la falta de un modelo interno robusto sobre la estructura tridimensional.

También hay una diferencia entre el reconocimiento y la construcción. Un modelo puede identificar inmediatamente que una imagen muestra una langosta. Construirla por código requiere descomponer el cuerpo en volúmenes, definir juntas, preservar proporciones y escribir operaciones válidas para Blender. El nombre del objeto encaja en una palabra; su geometría no.

## Donde la IA puede ayudar a un artista 3D

Las limitaciones del benchmark no hacen que la tecnología sea inútil, ya que le ayudan a elegir tareas que son compatibles con lo que sabe hacer hoy.

Un sistema de este tipo puede ser útil para:

- crear una primera estructura de procedimiento editable;
- generar variaciones paramétricas de un objeto;
- automatizar elementos repetitivos;
- convertir una descripción en un punto de partida en Blender;
- experimentar con proporciones antes del refinamiento manual;
- producir código que un artista técnico puede revisar;
- acelerar prototipos y objetos secundarios en una escena.

El error comienza cuando el “punto de partida” se convierte en “trabajo completado” solo porque el proceso terminó sin mensajes rojos.

Para un creador, la posibilidad más interesante puede no ser pedir al modelo que reemplace la autoría, sino usar el código generado como material intermedio: algo que se puede inspeccionar, corregir, parametrizar e incorporar en un proceso más grande.

Esto es diferente de presionar un botón y aceptar cualquier malla que aparezca.

## El benchmark no mide obras de arte completas

También sería injusto utilizar 3DCodeBench como una decisión definitiva sobre IA y arte.

La prueba mide la reconstrucción procedimental de categorías específicas en Blender. No mide la intención artística, originalidad, narrativa, estilo, dirección de arte, o la relación de una pieza con el resto de una obra. La arena registra las preferencias humanas sobre las formas generadas, pero no transforma el gusto y el significado a gran escala.

El conjunto de referencia en sí mismo nace de las fábricas de procedimientos de Infinigen y está curado con agentes, herramientas de validación y revisión humana. Es un entorno mucho más controlado que el trabajo abierto de un artista frente a una nueva idea.

Por lo tanto, hay dos malas conclusiones que debemos evitar:

1. Algunos resultados fueron feos, por lo que la IA nunca será útil en 3D
2. Casi todos los guiones se ejecutaron con agentes, por lo que los artistas 3D serán reemplazados.

El benchmark no apoya a ninguno de ellos.

## La cara fea sigue siendo importante

Al final, la reacción de mi hijo me pareció más valiosa que una aceptación automática de la tecnología.

Las herramientas de IA llegan acompañadas de una presión para admirar el proceso: el prompt, los programas de apertura de agentes, el código que aparece, el renderizado listo en unos minutos. Aquellos que primero miran la calidad del objeto pueden parecer resistentes, pero se hacen una pregunta esencial: ¿es bueno?

3DCodeBench muestra que los modelos han progresado significativamente en la parte mensurable de la ingeniería. Escriben scripts complejos, corrigen errores cuando reciben retroalimentación y pueden producir objetos ejecutables en una amplia variedad de categorías.

También muestra que todavía hay una distancia entre dominar la interfaz de una herramienta y comprender la forma, la estructura y la intención.

Para mí, esta es la parte más interesante de la conversación entre la creación y la inteligencia artificial. El código puede ejecutarse. La automatización puede terminar. El punto de referencia puede registrar el éxito.

El arte puede ser malo.

### Referencias

- [Página del proyecto 3DCodeBench — ](https://www.3dcodebench.com/)
- [Paper on arXiv: 3DCodeBench: Benchmarking Procesos de Modelado 3D a través del Código](https://arxiv.org/abs/2606.01057)
- [Código fuente e instrucciones de reproducción](https://github.com/gaoypeng/3dcodebench)
- [3DCodeArena y clasificación](https://www.3dcodebench.com/leaderboard)
