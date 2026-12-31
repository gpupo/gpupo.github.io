# ¿Un agente o varios? ¿Qué cambia al separar responsabilidades?

Published: 2026-06-12
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/un-agente-o-varios-que-cambia-al-separar-responsabilidades/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/multiplos-agentes-especializados/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: AI, Agentes, Desarrollo, Codificación

---

He estado siguiendo experiencias con subagentes y probando formas de separar el trabajo en flujos de desarrollo con IA. Veo valor en compartir responsabilidades, pero aún no creo que múltiples agentes deban ser la opción predeterminada.

<figure class="editorial-photo">
  <img src="/assets/images/multiplos-agentes-especializados/orchestra.webp" alt="Una orquesta se reúne alrededor de un director en un escenario iluminado." width="1280" height="426" loading="lazy" decoding="async">
  <figcaption>La Orquesta Sinfónica de Cincinnati. Quincena Musical / <a href="https://commons.wikimedia.org/wiki/File:Cincinnati_Symphony_Orchestra_Wikivoyage_FTT.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

La distinción más útil, para mí, es entre hacer todo en un solo paso y separar el trabajo en papeles que pueden ser inspeccionados. Estos roles pueden ser asumidos por un solo agente en diferentes momentos o distribuidos entre varios agentes.

Un posible flujo separa:

- planificación;
- definición de los ensayos;
- aplicación;
- revisión.

Primero viene el plan. Luego los criterios de aceptación, implementación y revisión de la diferencia. La separación no determina cuántos agentes deben participar; solo hace explícito lo que debe producirse y verificarse en cada momento.

## Lo que la división resuelve

Cuando todo sucede en un solo paso, el agente debe interpretar el objetivo, decidir la estrategia, editar los archivos y evaluar el resultado en sí, lo que centra muchas decisiones en una salida difícil de auditar.

Cuando se separan los papeles, cada paso produce un artefacto que puede ser inspeccionado. El plan puede ser fijado antes del código. La prueba puede ser discutida antes de que la implementación cree una falsa sensación de progreso. La revisión recibe un cambio concreto, no solo una promesa de que la tarea se completó.

La división no crea automáticamente capacidad, sino que crea puntos de control incluso cuando el mismo agente realiza todos los pasos.

## Un contrato entre etapas

Para que el flujo funcione, definiría una entrada y una salida para cada rol. Por ejemplo:

| Paso | Entrada | Producto previsto |
| --- | --- | --- |
| Planificación | problema, contexto y restricciones | plan con archivos y riesgos |
| Ensayos | plan y comportamiento esperado | casos de aceptación |
| Aplicación | plan y pruebas aprobados | diff ejecutable |
| Revisión | diff, pruebas y contexto | conclusiones y decisión de aprobación |

Con un solo agente, hay menos coordinación y mayor continuidad de contexto, pero la revisión puede repetir los mismos supuestos utilizados en la implementación. Con múltiples agentes, puede obtener una segunda lectura o ejecutar partes independientes en paralelo, a costa de más contexto, coordinación y consumo.

También es posible combinar diferentes modelos. Un modelo económico puede explorar el repositorio o preparar una primera versión. Un modelo más capaz puede revisar un cambio crítico. Esta distribución solo tiene sentido cuando la independencia o el paralelismo compensan el coste adicional.

## Dónde mantener a una persona en el bucle

Mantendría la aprobación humana cuando el plan cambia la arquitectura, toca datos confidenciales, modifica las operaciones o puede generar un coste relevante. La persona no necesita revisar cada línea, pero debe comprender la decisión y tener una manera de detener el flujo.

También es importante evitar un flujo donde todos los pasos comparten la misma suposición errónea. Sigue siendo necesario realizar pruebas independientes, revisar con criterios claros y ejecutarlas en un entorno controlado, con uno o varios agentes.

Primero separaría los artefactos y los puntos de control, luego decidiría si el mismo agente debe pasar por todos los pasos o si alguno de ellos justifica a un agente independiente. La elección depende de la complejidad, el coste de la coordinación, la necesidad de paralelismo y el riesgo de que una revisión repita los mismos supuestos que la implementación.
