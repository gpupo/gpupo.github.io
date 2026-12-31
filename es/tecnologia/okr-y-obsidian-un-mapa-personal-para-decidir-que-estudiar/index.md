# OKR y Obsidian: un mapa personal para decidir qué estudiar

Published: 2026-08-27
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/okr-y-obsidian-un-mapa-personal-para-decidir-que-estudiar/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/okr-obsidian-mapa-pessoal-decidir-o-que-estudar/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Gráfico de competencias personales, Obsidian, OKR, Zettelkasten, Aprendizaje, Gestión del conocimiento

---

El otro día, en una conversación con un amigo, resumí lo que estoy tratando de hacer de esta manera:

<figure class="editorial-photo">
  <img src="/assets/images/okr-obsidian-mapa-pessoal-decidir-o-que-estudar/road-map.webp" alt="Las líneas de colores conectan las ciudades a través de un mapa de África." width="832" height="832" loading="lazy" decoding="async">
  <figcaption>La red de autopistas transafricanas. Rex Parry (Rexparry sydney) / <a href="https://commons.wikimedia.org/wiki/File:Map_of_Trans-African_Highways.PNG">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

> Estoy tratando de combinar OKR y Zettelkasten.

Su respuesta fue más o menos: suena como una buena aventura. ¿Cómo estás?

Mi respuesta también fue simple:

**Un poco perdido, pero sin prisas.**

La frase describe bien la etapa actual. No estoy tratando de construir una metodología de aprendizaje personal definitiva. Estoy combinando herramientas que ya uso y probando donde cada uno ayuda mientras sigo estudiando realmente.

Es fácil pasar meses perfeccionando un sistema para aprender y olvidarse de aprender algo en el camino.

Este texto describe el modelo de Gráfico de Competencia Personal (PCG) consolidado en PRD 1.4.1, cuyo estado es una visión del producto y una base conceptual para el piloto. Hay decisiones apoyadas por material real de mi bóveda, pero el puente de Obsidian y parte de los cuatro casos de validación aún están planeados. Por lo tanto, este es un registro de la dirección y las hipótesis del producto, no un informe de resultados ya medidos.

## El punto de partida es mi bóveda

He estado usando Obsidian el tiempo suficiente para que ya no sea solo una aplicación de notas.

Mi bóveda almacena clases, referencias, ADRs, lecturas, ideas, notas pequeñas, MOCs, Bases, áreas de interés y una cantidad considerable de conocimiento acumulado. Funciona bien como memoria externa.

Una biblioteca personal responde a preguntas como:

- ¿Dónde escribí eso?
- ¿Qué tengo relacionado con este tema?
- ¿Qué referencias he encontrado?
- ¿Qué decisiones he tomado?

Pero otro responde peor:

> **¿Qué vale la pena estudiar ahora?**

Tener una gran cantidad de material disponible no produce automáticamente la dirección. Fue de este problema que nació el Gráfico de Competencia Personal.

## El gráfico es el modelo; el Camino es el producto

Al principio, la tentación era tratar el gráfico como la interfaz principal.

Dominios, grupos de habilidades, competencias, dependencias, niveles y evidencias. Todo conectado.

El modelo es interesante para organizar relaciones. Para decidir qué estudiar en un martes, cincuenta nodos en la pantalla pueden agregar más trabajo que dirección.

La idea se hizo más clara cuando empecé a usar esta regla:

> **El gráfico es el modelo; el Camino es el producto.**

En el modelo actual, el PCG combina:

- **Autoevaluación:** donde creo que estoy;
- **Objetivo:** a donde quiero llegar;
- **relaciones entre competencias:** qué depende de qué y qué brechas importan para ese objetivo.

La salida debe ser simple:

```text
já no nível necessário → merece atenção agora → vem depois
```

Este es el camino personal.

No quiero abrir una pantalla para admirar mi mapa de habilidades. Quiero entender, en unos segundos:

> Voy a ir aquí, ahora mismo, estas pocas cosas merecen más atención.

Y volvamos a estudiar.

## La música expone la primera trampa

Uno de los primeros casos utiliza algo que ya estoy haciendo: reanudar la guitarra con un enfoque en el blues y el jazz.

Una clase real en la bóveda contiene elementos concretos como pentatónica, metrónomo, blues de 12 compases, jazz blues, cambios y orientación armónica. La nota sigue siendo un recurso de estudio dentro de Obsidian.

El puente mínimo planificado no reorganiza esta nota ni la transforma en un artefacto del PCG. Conserva la identidad, la ruta y los enlaces y agrega referencias opcionales a las competencias canónicas. En el piloto, la idea es probar algo como esto:

```yaml
id: 3.20260821.aula-guitarra
pcg_skills:
  - MUSIC-001
  - MUSIC-006
  - MUSIC-016
```

El objetivo musical era así:

> **Recuperen la fluidez en la guitarra para el blues y el jazz, tocando por alrededor de
> 50 minutos con comodidad, tiempo y claridad.**

Esto describe el destino. Mi estrategia diaria puede seguir siendo una práctica sostenible de aproximadamente veinte minutos.

En una versión anterior del dibujo, comencé a transformar esta práctica en una `Mission`:

- comenzar la práctica;
- realizar cuatro bloques de cinco minutos;
- conclusión;
- fatiga récord;
- enviar para revisión;
- generar evidencia.

Fue entonces cuando me di cuenta de que estaba construyendo el producto equivocado. No quiero otro administrador de tareas o una aplicación que cobre por la práctica diaria de guitarra.

La práctica se lleva a cabo fuera del PCG. El producto debe poder decir algo como:

> Su enfoque actual es la estabilidad del tempo, el conocimiento de las notas en el diapasón
> y resistencia a la carrera.

Y quizás sugiera:

> Un ciclo corto con pentatonic, metrónomo, blues y trabajos de la vuelta en éstos
> habilidades.

Este descubrimiento se convirtió en una regla de producto:

> **El PCG guía la práctica; no maneja la práctica.**

El calendario, la lista de tareas, el rastreador de hábitos, el cronómetro, la racha y el diario de sesión detallado están explícitamente fuera del alcance actual.

## La bóveda no necesita convertirse en un Zettelkasten puro

Fue entonces cuando me di cuenta de que tal vez no estaba tratando de unir a OKR y Zettelkasten.

Mi bóveda no es Zettelkasten puro. Mezcla notas atómicas con áreas, MOC, Bases, clases, ADR y otros artefactos. El término más preciso para lo que existe hoy es **conocimiento personal**.

Obsidian sigue siendo responsable del conocimiento:

- una nota sobre pentatónica sigue siendo una nota sobre pentatónica;
- una clase de inglés sigue siendo una clase de inglés;
- un ADR sigue siendo un ADR.

El PCG no necesita importar todo o crear una segunda organización. Necesita saber que algunos recursos existentes están relacionados con las competencias actuales de Focus:

```text
Objetivo
   ↓
Caminho
   ↓
Foco atual
   ↓
Competências
   ↓
recursos relevantes que já existem no vault
```

Los backlinks responden:

> ¿Qué está relacionado con esta nota?

El PCG intenta responder a otra pregunta:

> **Entre todo lo que ya he acumulado, lo que es relevante para donde estoy tratando
> ¿Llegar ahora?**

La diferencia es pequeña en la descripción, pero cambia los criterios de selección de material.

## Inglés trajo OKR a la conversación

Otro caso real es mi inglés. El objetivo es:

> **Avance de B1 a B2 funcional.**

B1 y B2 provienen de [Marco Común Europeo de Referencia para las Lenguas (MCER)](https://www.coe.int/en/web/common-european-framework-reference-languages/table-1-cefr-3.3-common-reference-levels-global-scale). El PCG no debe convertir automáticamente esta referencia a su escala de competencia interna.

Quiero seguir utilizando estrategias que ya forman parte de mi estudio:

- clases semanales de conversación;
- ejercicios de gramática;
- leer literatura en `en-US`.

Estas actividades no son resultados. Puedo tomar clases durante meses sin alcanzar el nivel funcional deseado. Puedo resolver muchos ejercicios de gramática sin mejorar mi conversación en la misma proporción.

Esto me llevó de nuevo a OKR. El objetivo puede ser avanzar de B1 funcional a B2. Los criterios de éxito aún no se han operacionalizado, pero pueden incluir:

- una verificación externa compatible con B2;
- la evaluación de un profesor de mi conversación;
- ser capaz de leer y discutir una obra en inglés con la autonomía definida para el objetivo.

“Tomar clases todas las semanas” y “leer literatura” siguen siendo estrategias de aprendizaje, no resultados clave.

El modelo que estoy probando conserva esta diferencia:

```yaml
goal:
  intent: avancar de B1 para B2 funcional

  success_criteria:
    - verificacao externa compativel com B2
    - avaliacao do professor sobre conversacao
    - leitura e discussao autonoma de uma obra

  learning_strategies:
    - aula semanal de conversacao
    - exercicios de gramatica
    - literatura em en-US
```

Cuando esta vista es útil:

```text
intent            → Objective
success_criteria  → Key Results
```

OKR sigue siendo una vista opcional del objetivo. No crea un módulo paralelo, una puntuación corporativa, un check-in semanal o tareas derivadas de KR.

Este límite evita transformar un sistema de aprendizaje personal en una imitación del software de gestión de objetivos corporativos.

## La evidencia es una capa secundaria

Otro riesgo era crear burocracia para aprender.

Una grabación puede apoyar una evaluación musical. Un proyecto real puede mostrar competencia arquitectónica. Una evaluación externa puede ayudar a observar el inglés. Pero esto no significa que cada sesión, lectura o ejercicio necesite producir Evidencia.

El modelo mantiene dos piezas separadas de información:

```text
Autoavaliação                  Evidência aceita
onde acredito estar           o que um resultado sustenta
```

Primero, registro dónde creo estar y dónde quiero ir. A partir de esto, el PCG puede diseñar un Camino inicial. Cuando surge un resultado significativo, puedo promoverlo explícitamente a Evidence.

Posibles ejemplos:

- una grabación que vale la pena evaluar;
- una presentación;
- una opinión del profesor;
- un proyecto real;
- un importante ADR.

El requisito P0 es deliberado: el Path debe funcionar con cero evidencia registrada. La ausencia de esta capa no puede bloquear el Focus o las sugerencias de estudio actuales.

## Cuatro casos para probar el modelo en 2026

Para no seguir perfeccionando conceptos sin compararlos con la práctica, elegí cuatro casos de validación.

### Música

Pon a prueba tus habilidades prácticas, los requisitos previos, el progreso no lineal y el puente con una clase de bóveda real. Es el primer piloto planificado.

### Español B1 → B2

Prueba un punto de referencia de competencia externa, un objetivo multidimensional, estrategias recurrentes y la visualización opcional como OKR.

### Matemáticas

Es un caso futuro. La hipótesis es que las dependencias y el orden de aprendizaje tendrán más peso. No quiero crear el catálogo antes de que haya un objetivo matemático real y material para guiar el corte.

### Distribución y descubrimiento de contenido

También es un caso futuro, pero ya tiene material de partida en la bóveda. El resultado deseado no es una habilidad aislada. Quiero ver distribución, descubrimiento, audiencia incremental, visitas calificadas, respuestas, ahorros y relaciones, sin usar “alcance” como sinónimo automático de éxito.

En este caso, la cadena comienza con el resultado externo:

```text
resultado que quero
        ↓
critérios de sucesso
        ↓
competências que podem influenciá-lo
        ↓
Caminho
```

En este cuarto caso, el OKR es quizás más natural, y aún debe ser probado.

## Cada herramienta tiene una responsabilidad

La interpretación que tiene más sentido en esta etapa es:

- la bóveda conserva la memoria y los recursos;
- el catálogo de habilidades describe el territorio;
- Marcas de autoevaluación donde creo que estoy;
- el Objetivo marca a dónde quiero llegar;
- el PCG diseña el Camino;
- El enfoque actual muestra la sección que merece atención;
- los recursos de bóveda le ayudan a estudiar esta sección;
- OKR puede hacer que algunos objetivos y criterios de éxito sean más legibles;
- La evidencia aumenta la confianza cuando hay algo significativo para evaluar.

No necesito fusionar todo en una sola metodología, la integración puede estar en mantener las responsabilidades separadas y construir un pequeño puente entre ellas.

El siguiente incremento es concreto: vincular una nota de lección de guitarra real con habilidades canónicas y ver si reaparece como un recurso útil cuando esas habilidades ingresan al Enfoque actual. Si este puente no te ayuda a decidir qué estudiar y volver a practicar rápidamente, el modelo ha fallado la prueba que más importa.

Música, inglés, matemáticas y distribución ya proporcionan suficiente variación para el resto de 2026.

Todavía estoy un poco perdido, pero sin prisa, siempre y cuando el sistema no tome el lugar del estudio que debería guiar.
