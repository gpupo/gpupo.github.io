# La escritura de IA tiene patrones más profundos que las palabras y la puntuación

Published: 2026-08-06
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/la-escritura-de-ia-tiene-patrones-mas-profundos-que-las-palabras-y-la-puntuacion/
Language: es-ES
Portuguese original: https://www.gpupo.com/artigos/a-escrita-por-ia-tem-padroes-mais-profundos-do-que-palavras-e-pontuacao/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16

---

Cuando un texto producido por la inteligencia artificial parece artificial, la corrección generalmente comienza en la superficie.

<figure class="editorial-photo">
  <img src="/assets/images/a-escrita-por-ia-tem-padroes-mais-profundos-do-que-palavras-e-pontuacao/typewriter.webp" alt="Una máquina de escribir negra con teclas redondas y pálidas." width="1206" height="1150" loading="lazy" decoding="async">
  <figcaption>Una máquina de escribir mecánica. GodeNehler / <a href="https://commons.wikimedia.org/wiki/File:MEK_II-371.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

Eliminamos guiones, reducimos adjetivos, cambiamos expresiones genéricas, rompemos párrafos y pedimos al modelo que “escriba de una manera más humana”. El resultado puede ser más agradable, pero a menudo sigue siendo predecible.

El estudio **StoryScope: Investigando las idiosincrasias en la ficción de IA** Los autores no solo analizaron el vocabulario, la sintaxis o la puntuación, sino que observaron las decisiones narrativas tomadas por los modelos: cómo se organizan los conflictos, cuándo se revela la información, cuántos temas se explican, cómo actúan los personajes y cómo terminan las historias.[arXiv][1])

Aunque la investigación trata de ficción, mi lectura es que trae una implicación importante para aquellos que usan agentes en la producción de artículos técnicos: un texto puede escapar de los clichés de IA más visibles y continuar siguiendo la misma arquitectura de razonamiento predecible.

## Lo que StoryScope analizó

Los investigadores comenzaron con 10.272 historias escritas por humanos. A partir de ellas, se reconstruyeron indicaciones con premisas similares, utilizadas para generar nuevas historias con Claude, DeepSeek, Gemini, GPT y Kimi.

El corpus final reunió 61.608 historias, con aproximadamente 5 mil palabras cada una. Para cada texto, el conducto extrajo 304 características distribuidas en diez dimensiones narrativas, incluidos personajes, trama, entorno, perspectiva y estructura temporal.[arXiv][1])

El proceso tuvo cuatro pasos principales.

Primero, cada historia se convirtió en una representación estructurada. Luego, se compararon las versiones humanas y artificiales producidas a partir de premisas equivalentes. Estas comparaciones sirvieron para descubrir características discriminativas, que luego se aplicaron al corpus completo. Finalmente, los vectores resultantes se utilizaron para entrenar clasificadores.

El resultado llama la atención: utilizando solo características narrativas, sin depender de las señales estilísticas más conocidas, el modelo pudo distinguir las historias humanas de las generadas por la IA con la ayuda de la inteligencia artificial. **93,2% macro-F1**.

Un conjunto reducido de solo 30 características aún logró 84.8%. Cuando se combinaron estilo y narrativa, el resultado aumentó a 96%. ([arXiv][1])

Esto sugiere que los patrones más persistentes de la escritura artificial no se limitan a las palabras elegidas, sino que también aparecen en la forma en que el modelo organiza la experiencia.

## La IA tiende a explicar demasiado

Una de las diferencias más claras está en la explicación de los temas.

En el 77% de las historias generadas por IA, el narrador explicó explícitamente el tema o la lección de la historia. Entre los textos humanos, esto sucedió en el 52% de los casos.

Los diálogos utilizados para los debates filosóficos aparecieron en el 59% de las historias artificiales y en el 34% de las humanas. Las referencias culturales de los modelos también eran más vagas: la IA recurría con mayor frecuencia a alusiones genéricas, mientras que los autores humanos nombraron obras y autores más específicamente. ([arXiv][1])

El modelo parece tener dificultades para confiar en la inferencia del lector, presenta el conflicto, desarrolla la situación y luego explica lo que significa todo.

Este patrón también aparece en artículos técnicos.

El texto introduce una idea, explica la idea, la convierte en una lista, resume la lista y termina repitiendo la idea como una “lección clave”. Cada parte puede ser correcta, pero el todo se vuelve más grande de lo que requiere el argumento.

En un agente editorial, la instrucción “ser claro” puede exacerbar este comportamiento. El modelo interpreta la claridad como repetición y cierre completo.

Una mejor política editorial debe dejar claro que la claridad no requiere volver a explicar algo que ya se ha demostrado. La conclusión tampoco tiene que existir cuando la última sección ya lleva al lector a una decisión.

## La IA organiza la experiencia mejor de lo que realmente sucedió

Las historias artificiales presentaban cadenas causales más continuas, menos subtramas y una mayor participación directa del protagonista en la resolución.

En el 69% de las historias de IA, la resolución dependía de la elección del protagonista, en comparación con el 46% de las historias humanas. En el 79% de los textos artificiales no hubo subtramas, mientras que esta ausencia ocurrió en el 57% de los textos humanos. Los modelos también prefirieron finales basados en la comprensión interna o la aceptación. ([arXiv][1])

Los autores humanos, por otro lado, utilizaron más saltos de tiempo, flashbacks, revelaciones retrasadas y cadenas causales menos lineales, y dejaron más conflictos parcialmente abiertos.

Esta diferencia es especialmente relevante para textos basados en experiencias técnicas.

Los proyectos reales rara vez ocurren en la secuencia limpia que aparece en el artículo final. Una configuración falla. Una hipótesis parece correcta y luego se descarta. El equipo cambia de dirección. Una limitación descubierta tarde altera el significado de los resultados.

Cuando se le da notas fragmentadas, el modelo tiende a reconstruir todo como una trayectoria coherente:

```text
problema → análise → decisão → implementação → sucesso
```

El artículo es fácil de seguir, pero puede no representar lo que sucedió.

Una buena revisión editorial no debe eliminar automáticamente los intentos fallidos, los cambios de opinión, las decisiones provisionales o los resultados contradictorios. En muchos casos, estos elementos explican la decisión mejor que la solución final.

No se trata de confundir el texto a propósito, el objetivo no es fabricar una linealidad que la evidencia no apoye.

## El modelo también realiza la profundidad

Otro patrón encontrado por StoryScope fue la representación corporal de las emociones.

En el 81% de los casos, las historias artificiales expresaban emociones a través de sensaciones físicas o metáforas corporales, frente al 38% en textos humanos, y en los modelos se utilizaban descripciones más olfativas y el entorno como reflejo del estado psicológico de los personajes.[arXiv][1])

Esta característica funciona bien cuando se usa con propósito. El problema aparece en la repetición. Lo que parece sofisticado en una historia se convierte en una firma cuando se usa sistemáticamente en miles de textos.

En la escritura técnica, hay un equivalente: el lenguaje que desempeña importancia.

El agente agrega frases sobre transformación, impacto estratégico, cambio de paradigma, ventaja competitiva y el futuro de las organizaciones. El vocabulario sugiere profundidad, pero no agrega información a la decisión presentada.

Un artículo es más sólido cuando reemplaza este tipo de abstracción con detalles verificables:

> La nueva GPU aumentó la generación de aproximadamente 33 a 60 tokens por segundo.

es más útil que:

> La actualización aumentó significativamente la capacidad de innovación de la infraestructura de IA.

La primera oración permite discutir el costo, el contexto, la capacidad y las limitaciones. La segunda simplemente indica que algo importante ha sucedido.

## Los humanos ocupan un espacio narrativo más disperso

Al representar cada historia como un vector de decisiones narrativas, los investigadores encontraron que los cinco modelos de IA se agrupaban en una región relativamente cercana.

La rareza promedio de las combinaciones narrativas humanas fue de 0,71, en comparación con 0,49 para las historias artificiales. El estudio también encontró referencias más nombradas, complejidad temporal, subtramas y protagonistas moralmente ambivalentes en los textos humanos. ([arXiv][1])

La medida utilizada por el estudio describe diferencias estadísticas en el corpus, no una escala universal de calidad.

El resultado muestra, sin embargo, que los modelos convergen a un conjunto relativamente estrecho de decisiones seguras.

En la producción editorial, esta convergencia aparece cuando varios artículos adoptan la misma forma:

* una abertura con un dolor conocido;
* una secuencia organizada de principios;
* un marco;
* Una conclusión que transforma el argumento en una recomendación.

Cada artículo puede ser correcto de forma aislada. Después de unos pocos mensajes, la repetición se hace visible.

Por lo tanto, el cambio de palabras no resuelve el problema. El agente necesita variar la estructura cuando el material requiere otra estructura.

Un experimento puede ser presentado como una pregunta, configuración, observaciones y limitaciones. Un incidente puede seguir los síntomas, la investigación, las hipótesis descartadas y la respuesta adoptada. Una decisión arquitectónica puede presentar contexto, restricciones, alternativas y consecuencias.

El formato debe provenir del problema, no de la plantilla preferida por el modelo.

## Qué cambia en una guía editorial para agentes

Una guía tradicional describe la voz, el tono y el lenguaje, lo que sigue siendo necesario, pero insuficiente para controlar los patrones identificados por el estudio.

En 2026, me parece más útil tratar la guía editorial como una política operativa.

Antes de escribir, el agente debe identificar:

```yaml
problema:
evidencias_observadas:
fatos_externos:
interpretacoes:
decisoes:
alternativas:
restricoes:
resultados:
limitacoes:
tentativas_que_falharam:
questoes_em_aberto:
```

Estos campos no sirven para hacer el proceso más burocrático, sino que impiden que el modelo llene los vacíos con una narrativa convincente.

También es importante separar los tipos de declaraciones.

Una nota debe estar sobre el material proporcionado. Un hecho externo necesita una fuente. Una interpretación debe aparecer como una interpretación. Una recomendación debe indicar dónde se aplica, qué criterios lo respaldan y bajo qué condiciones otra elección podría tener más sentido.

Esta separación reduce dos problemas frecuentes: transformar la correlación en causalidad y presentar una experiencia localizada como una regla universal.

## El agente de escritura no debe revisar solo

StoryScope utiliza una representación estructurada para transformar características subjetivas en variables comparables. Esta idea se puede aplicar a la revisión editorial.

En lugar de preguntar “¿es bueno el texto?”, un segundo agente puede evaluar dimensiones específicas:

```json
{
  "clareza_do_problema": 0.0,
  "preservacao_da_intencao": 0.0,
  "densidade_de_evidencias": 0.0,
  "aplicabilidade": 0.0,
  "contexto_e_limitacoes": 0.0,
  "fidelidade_de_voz": 0.0,
  "risco_de_afirmacoes_sem_base": 0.0,
  "risco_de_explicacao_excessiva": 0.0,
  "risco_de_fechamento_artificial": 0.0,
  "risco_de_repeticao_estrutural": 0.0
}
```

El revisor no necesita reescribir todo, sino que debe indicar la sección problemática y por qué.

Si la introducción repite el título, revise la introducción. Si una recomendación no cumple con los criterios, revise esa recomendación. Si la conclusión crea certeza de que no existía en la evidencia, elimine o reduzca la conclusión.

Las revisiones localizadas preservan mejor la voz y evitan que cada nuevo paso a través de la plantilla haga que el artículo sea más genérico.

## Los límites de la comparación

El estudio analiza la ficción de larga duración, no los artículos técnicos, la documentación o las publicaciones de LinkedIn. La aplicación de estos resultados a la escritura profesional es una inferencia, no una conclusión directamente probada por los autores.

El diseño del corpus también es importante. Las indicaciones fueron reconstruidas a partir de historias humanas y utilizadas para producir versiones artificiales comparables. Las historias eran miles de palabras, lo que nos permite analizar estructuras que podrían no aparecer de la misma manera en textos cortos. ([arXiv][1])

Los autores realizaron controles adicionales, incluida una evaluación con textos de longitud equivalente. El clasificador basado en la narrativa mantuvo 93,2% macro-F1 después de este ajuste, lo que indica que el resultado principal no se explicó únicamente por la diferencia de tamaño entre historias humanas y artificiales. ([arXiv][1])

Aún así, el documento no ofrece una receta para el contenido “humanizante”, ya que tratar de agregar ambigüedades, referencias culturales, defectos o cambios temporales al azar solo crearía otro patrón artificial.

Al revisar un relato, buscaría las dudas, los intentos fallidos y los cambios de opinión que ya estaban en el original. Quiero que el agente los conserve, aunque compliquen la historia.

[1]: https://arxiv.org/pdf/2604.03136 "StoryScope: Investigando las idiosincrasias en la ficción de IA"
