# Un número correcto todavía puede contar la historia equivocada en tecnología

Published: 2026-08-13
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/un-numero-correcto-todavia-puede-contar-la-historia-equivocada-en-tecnologia/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/numeros-nao-mentem/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Métricas, Observabilidad, Ingeniería de software, Inteligencia artificial, Análisis de datos

---

Hoy leo **“Los números no mienten”** en la camiseta de alguien en la calle.

<figure class="editorial-photo">
  <img src="/assets/images/numeros-nao-mentem/histogram.webp" alt="Las barras negras de diferentes alturas muestran la distribución de una variable etiquetada como X." width="300" height="350" loading="lazy" decoding="async">
  <figcaption>Histograma de muestra. Visnut / <a href="https://commons.wikimedia.org/wiki/File:Example_histogram.png">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

Seguí caminando, pero la frase se quedó conmigo.

Porque no es así.

Tal vez los números no mientan solos **la forma en que elegimos, cortamos, agrupamos y presentamos números puede contar historias completamente diferentes.**.

En tecnología, esto sucede todo el tiempo.

“Hemos reducido los incidentes en un 40%”

Excelente. ¿Pero ha mejorado el sistema o hemos cambiado lo que clasificamos como un incidente?

“La disponibilidad fue del 99.9%”

Se ve excelente. ¿Pero el 99.9% de qué? ¿De la API? ¿De la página de inicio? ¿El flujo que realmente genera ingresos? ¿Durante qué período?

“La nueva versión es un 30% más rápida”

¿En qué escenario? ¿Con qué volumen de datos? ¿Percentil medio o 95? ¿En el portátil del desarrollador o en producción?

“Nuestro agente de IA obtuvo el 92% de los casos correctos”

Este es uno de mis favoritos actualmente.

¿El 92% de qué conjunto de datos? ¿Cuántos ejemplos había? ¿Se incluyeron casos difíciles? ¿Se filtró el conjunto de evaluación para capacitación? ¿Qué significa “hacerlo bien”?

Y, principalmente: **¿Qué pasó en el otro 8%?**

## El número puede ser correcto y la conclusión incorrecta

Este es el punto más peligroso.

No necesitamos falsificar una métrica para engañar a alguien. Podemos presentar un número completamente verdadero y aún así llevar a la conclusión equivocada.

Imagina dos equipos.

El primero cierra 100 entradas por semana. El segundo cierra 40.

Si nos fijamos en el número de entradas, la primera parece mucho más productiva.

Hasta que descubrimos que funciona principalmente con ajustes simples, mientras que el segundo es eliminar fallas estructurales que generaron cientos de tickets.

El número era correcto.

La interpretación fue incompleta.

## Las métricas se convierten en un problema cuando se convierten en un objetivo

Hay otro fenómeno común en la ingeniería.

Creamos una métrica para representar algo importante, y luego comenzamos a perseguir la métrica en sí.

La cobertura de las pruebas es un ejemplo clásico.

“Necesitamos alcanzar el 90% de cobertura”

De repente, aparecen pruebas que ejecutan líneas de código sin validar comportamientos relevantes.

La cobertura sube.

Confianza en el sistema, no necesariamente.

Número de confirmaciones, entrega de puntos de historia, solicitudes de extracción, tickets cerrados, líneas de código, tiempo medio de resolución: todos estos pueden ser indicadores útiles.

Y todos ellos pueden convertirse en malas métricas cuando dejan de serlo **instrumentos de observación** y se convierten **objetivos aislados**.

Esta es la idea de la Ley de Goodhart:

> Cuando una medida se convierte en un objetivo, tiende a dejar de ser una buena medida.

## Los tableros también cuentan historias

Cualquiera que trabaje con observabilidad aprende esto rápidamente.

Un tablero no es la realidad, es una proyección de ella.

Elegir el promedio en lugar de p95 cambia la historia.

Elegir un período de 24 horas en lugar de 30 días cambia la historia.

Eliminar ciertos errores cambia la historia.

Las regiones de agrupación cambian la historia.

Incluso la escala de un gráfico puede hacer que un problema parezca gigantesco o irrelevante.

Por lo tanto, me gusta pensar que los paneles no son solo herramientas de visualización.

**Estos son argumentos.**

Alguien eligió qué signos mostrar y cómo presentarlos, otros quedaron fuera, incluso cuando no había intención de manipularlos.

## Con la IA esto se ha vuelto aún más importante

Estamos en una etapa en la que prácticamente todos los productos de IA van acompañados de algún número.

95% de precisión”

“10 veces más productividad”

80% menos tiempo”

“30% mejor modelo”

El número da una apariencia de objetividad, pero sin contexto, puede decir muy poco.

Un punto de referencia puede indicar que un modelo es mejor en una evaluación dada. Eso no significa que sea mejor para su problema.

Un agente puede resolver 95 de 100 tareas de un conjunto controlado, pero quizás los cinco que fallan son precisamente los que son capaces de cancelar un cargo, borrar datos o enviar un mensaje equivocado a un cliente.

En este caso, el 95% puede ser excelente.

O completamente inaceptable.

Depende del sistema y, principalmente, del coste de los errores.

## El número más importante está a menudo en el lado

Una práctica que trato de aplicar es nunca mirar solo una métrica importante.

La disponibilidad tiene impacto.

Latencia, distribución.

Productividad, calidad.

Velocidad de entrega y retrabajo.

Precisión, de falsos positivos y falsos negativos.

coste del valor producido.

Las métricas aisladas crean comodidad.

Las métricas relacionadas crean contexto.

## ¿Los números mienten?

Tal vez la cita en la camiseta sigue siendo técnicamente correcta.

Los números no tienen intención, no mienten.

**Podemos mentir con números.**

A veces deliberadamente, la mayoría de las veces, ni siquiera eso.

Simplemente simplificamos demasiado.

Elegimos una métrica porque se ajusta al tablero. Ponemos un porcentaje en la diapositiva porque parece objetivo. Comparamos valores que no representan exactamente lo mismo.

Y, poco a poco, una aproximación empieza a ser tratada como realidad.

En tecnología, quizás las dos preguntas más útiles cuando se enfrentan a cualquier número son:

**“¿Qué es exactamente la medición de este número?”**

**¿Qué es lo que no está mostrando?**

Sin estas preguntas, 99.9%, 92%, 30% o 10x podría significar casi cualquier cosa.
