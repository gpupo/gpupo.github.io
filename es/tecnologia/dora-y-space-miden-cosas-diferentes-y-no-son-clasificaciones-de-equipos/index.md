# DORA y SPACE miden cosas diferentes, y no son clasificaciones de equipos

Published: 2023-05-19
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/dora-y-space-miden-cosas-diferentes-y-no-son-clasificaciones-de-equipos/
Language: es-ES
Portuguese original: https://www.gpupo.com/artigos/dora-e-spaceh-+eficacia-+maturidade-no-desenvolvimento-de-software/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Ingeniería de software, Productividad, Métricas

---

DORA y SPACE suelen aparecer en la misma conversación porque ambos ayudan a observar el trabajo de ingeniería de software. Sin embargo, no son dos escalas de madurez que compiten.

<figure class="editorial-photo">
  <img src="/assets/images/dora-e-spaceh-+eficacia-+maturidade-no-desenvolvimento-de-software/tape-measure.webp" alt="Una cinta amarilla se extiende desde una caja negra y naranja." width="1000" height="1000" loading="lazy" decoding="async">
  <figcaption>Una cinta métrica retráctil. Klein Herramientas / <a href="https://commons.wikimedia.org/wiki/File:Tape_Measure_25%27_Klein_Tools.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

Las métricas DORA describen los resultados del proceso de entrega de software. SPACE organiza diferentes dimensiones de la productividad del desarrollador de software. Un equipo puede usar ambos puntos de referencia, siempre y cuando formulen la pregunta antes de elegir la métrica.

El error comienza cuando el indicador se convierte en un objetivo: aumentar las implementaciones, reducir el tiempo de revisión o contar las contribuciones sin verificar el efecto en el producto, la estabilidad y las personas.

## Qué miran las métricas de DORA

DORA es un programa de investigación sobre la entrega de software y el rendimiento de la operación. Su conjunto de métricas ha evolucionado con el tiempo.

Las cuatro métricas históricamente conocidas como *cuatro llaves* En 2023, el tiempo de restauración antiguo se refinó para incluir la frecuencia de implementación, el tiempo de entrega de cambios, la tasa de fallas de cambios y el tiempo de recuperación. **tiempo de recuperación de implementación fallido**, En 2024, el modelo comenzó a incluir el código de identificación de la empresa. **tasa de retrabajo de implementación**.

Los [guía DORA actual](https://dora.dev/guides/dora-metrics/) organiza cinco métricas en dos grupos.

**Tarifa de entrega:**

- **tiempo de entrega:** desde el compromiso hasta el despliegue exitoso en la producción;
- **frecuencia de implementación:** cuántas implementaciones se producen en un período;
- **tiempo de recuperación de implementación fallido:** cuánto tiempo se tarda en recuperar el servicio después de una implementación que requiere intervención.

**Inestabilidad de entrega:**

- **tasa de fracaso del cambio:** proporción de implementaciones que requieren corrección inmediata, como reversión o revisión;
- **tasa de retrabajo de implementación:** proporción de implementaciones no planificadas realizadas para solucionar problemas.

Este cambio histórico es importante porque los paneles y los artículos pueden usar diferentes nombres de año o definiciones. Antes de comparar períodos, es necesario registrar qué definición se aplicó.

DORA también recomienda medir en el contexto de una aplicación o servicio. La agregación de sistemas con diferentes riesgos y procesos o la transformación del resultado en competencia entre equipos reduce la utilidad de los datos.

## Qué significa ESPACIO

El espacio no significa *Evaluación del rendimiento y capacidad del software* y no fue creado como una evaluación de madurez del proceso.

El marco fue presentado en 2021 por Nicole Forsgren, Margaret-Anne Storey, Chandra Maddila, Thomas Zimmermann, Brian Houck y Jenna Butler. El [artículo original](https://www.microsoft.com/en-us/research/publication/the-space-of-developer-productivity-theres-more-to-it-than-you-think/) se basa en una premisa: la productividad del desarrollo no puede representarse por una sola actividad o dimensión.

El acrónimo reúne cinco dimensiones:

- **S. Satisfacción y bienestar:** satisfacción con el trabajo, las herramientas y la cultura, además de los aspectos de bienestar;
- **P — Rendimiento:** resultado o valor producido, observado al nivel apropiado para el sistema;
- **A — Actividad:** acciones o productos contables durante el trabajo;
- **C. Comunicación y colaboración:** cómo las personas y los equipos coordinan el trabajo y comparten información;
- **E  — Eficiencia y flujo:** capacidad de avanzar con pocas interrupciones, esperas y transferencias innecesarias.

La actividad es solo una de estas dimensiones: las líneas de código, los commits, los tickets completados y las revisiones pueden describir acciones, pero no solo demuestran valor, calidad o productividad.

SPACE tampoco ofrece un marcador universal. Funciona como un marco para elegir un conjunto equilibrado de medidas según el objetivo y el nivel analizado: individuo, equipo o sistema. Algunas mediciones provienen de la telemetría; otras dependen de la percepción de las personas. Ninguna fuente es automáticamente superior.

## DORA y SPACE responden a diferentes preguntas

Una forma práctica de separar las referencias es comenzar con la pregunta.

| Pregunta | Referencia más cercana | Ejemplo de medición |
|---|---|---|
| ¿Cuánto tiempo tarda un cambio en llegar a la producción? | DORA | Tiempo de entrega en movimiento |
| ¿Las implementaciones requieren más correcciones? | DORA | Fracaso y tasa de retrabajo |
| ¿Las interrupciones impiden períodos de concentración? | SPACE | Eficiencia y flujo |
| ¿Las reseñas promueven la colaboración o crean espera? | SPACE | Comunicación, colaboración y flujo |
| ¿Mejoró el resultado sin degradar la experiencia del equipo? | DORA y ESPACIO | Entrega, estabilidad, satisfacción y flujo |

Esta aproximación no implica causalidad. Si el tiempo de entrega se redujo después de un cambio de proceso, los datos muestran una asociación temporal. Para atribuir la mejora a la intervención, es necesario considerar otros cambios, estacionalidad, tipo de demanda y calidad de la recolección.

## Un ejemplo de un plan de medición

Imaginemos un equipo que cree que está tardando demasiado en poner pequeñas soluciones en producción.

La hipótesis puede escribirse así:

> Reducir el tamaño de los lotes y automatizar un paso de aprobación manual disminuirá el tiempo entre el compromiso y la implementación sin aumentar las fallas o sobrecargar al equipo.

El plan podría incluir:

- **resultado principal:** cambiar el tiempo de entrega;
- **contramétricas de estabilidad:** tasa de fallos y tiempo de recuperación de la implementación fallida;
- **flujo:** tiempo de espera en las fases de revisión y aprobación;
- **percepción:** evaluación periódica de las interrupciones y claridad del proceso;
- **segmentación:** aplicación, tipo de cambio y período;
- **ventana de evaluación:** definidos antes de la intervención.

Estas medidas no necesitan convertirse en un único índice, pero mantenerlas separadas ayuda a ver las tensiones: la entrega puede ser más rápida mientras aumenta la reelaboración o la insatisfacción.

## Qué evitar

### Compara diferentes equipos como si fueran equivalentes

Una API interna, una aplicación móvil y un sistema regulado tienen diferentes perfiles de riesgo, implementación y demanda. El valor está en rastrear el mismo contexto a lo largo del tiempo e investigar cambios relevantes.

### Transformar la métrica en un objetivo individual

Cargar el número de confirmaciones, solicitudes de extracción o implementaciones fomenta la división artificial del trabajo y otras formas de manipulación. Las métricas del sistema deben guiar las conversaciones sobre el sistema, no servir como una calificación en el rendimiento de una persona.

### Medir solo la velocidad

La frecuencia y el tiempo de entrega deben leerse junto con los fallos, el retrabajo, la recuperación y los resultados del producto. La velocidad sin estabilidad solo puede trasladar el coste a la producción.

### Recopilar todo antes de hacer la pregunta

Una plataforma de métricas sofisticada puede costar más de lo que se pretende soportar. Comenzando con una hipótesis, pocas mediciones y definiciones explícitas hacen que la interpretación sea más segura.

### Tratar la correlación como ingresos

Las referencias ayudan a observar patrones y restricciones, pero no garantizan que copiar la práctica de otra organización produzca el mismo efecto local.

Cuando esta investigación necesita cubrir la arquitectura, la seguridad, la calidad, las operaciones y la productividad, [BP STRAT Technical Maturity Assessment](https://www.bpstrat.com.br/servicos/maturidade-tecnica.html) organiza estas dimensiones en una evaluación estructurada.

## Las métricas deben iniciar una investigación

DORA le ayuda a observar la inestabilidad del flujo y la entrega. SPACE evita que la productividad se reduzca a un recuento de actividades. Juntos, pueden ampliar el análisis, pero no reemplazan la definición del problema ni explican por qué cambió un indicador.

Una buena implementación registra definiciones, contexto y limitaciones; combina resultados técnicos y experiencia de las personas; y utiliza los números para elegir el próximo problema a investigar. El objetivo no es lograr una puntuación de madurez abstracta. Se trata de aprender si un cambio ha hecho que el sistema de trabajo sea más capaz de ofrecer resultados sostenibles.
