# Cómo evaluar el alcance de un incidente con agentes de IA antes de que ocurra

Published: 2026-08-15
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/como-evaluar-el-alcance-de-un-incidente-con-agentes-de-ia-antes-de-que-ocurra/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/em-2027-nosso-esforco-em-seguranca-vai-aumentar/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Seguridad, Arquitectura de software, Inteligencia artificial, SDLC

---

No sé cuántas horas dedicaremos a la seguridad en 2027, mi hipótesis es que el esfuerzo aumentará, pero este número por sí solo dirá poco.

<figure class="editorial-photo">
  <img src="/assets/images/em-2027-nosso-esforco-em-seguranca-vai-aumentar/load-balancing-computing.webp" alt="Un balanceador de carga se conecta a tres grupos de servidores y una base de datos." width="1280" height="989" loading="lazy" decoding="async">
  <figcaption>Un ejemplo de un clúster de Elasticsearch. ^demon / <a href="https://commons.wikimedia.org/wiki/File:Elasticsearch_Cluster_August_2014.png">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

Podemos dedicar más tiempo a la fijación de alertas, la revisión de permisos después de la implementación y la respuesta a incidentes. También podemos cambiar parte de este trabajo a cuando decidamos qué identidades, datos y acciones necesita recibir cada componente.

La diferencia apareció mientras estaba organizando [Blast Radius Review](https://www.bpstrat.com.br/docs/arquitetura-engenharia/blast-radius-review.html) para BP STRAT. La práctica comienza con una suposición incómoda: elegir un componente y asumir que se ha comprometido por completo.

Luego, sigue el camino.

¿Qué credenciales estaban disponibles? ¿Qué datos se pueden leer o cambiar? ¿Qué sistemas aceptan la conexión? ¿Qué acción irreversible se puede tomar? ¿Cuál es el siguiente salto?

Este ejercicio no descubre cómo comenzó el ataque, sino que muestra cuán grande puede llegar a ser el incidente con los permisos actuales.

## Los agentes cambian lo que un componente puede hacer

Una aplicación tradicional ahora puede combinar el acceso a la banca, almacenamiento, colas y APIs internas. Un agente puede agregar correo electrónico, documentos, navegador, memoria y herramientas capaces de realizar acciones.

Estas capacidades son la razón para adoptar al agente. También son parte del riesgo que necesita ser modelado.

Si un agente debe consultar órdenes, me gustaría ver por qué su herramienta también puede cancelarlas. Si necesita preparar un correo electrónico, le preguntaría si debe enviarse sin aprobación. Si consulta la infraestructura, intentaría mantener los comandos administrativos fuera de su alcance.

Los límites descritos en la guía de ayuda de prompt guían el modelo, pero no son un sustituto de la autorización, el aislamiento y la validación fuera del modelo. Cuando una acción no debería suceder, la arquitectura debe tener una manera de negarlo.

## Más controles al final podría ser más trabajo

Mi preocupación sobre 2027 no es solo el aumento de la superficie de ataque, sino la posibilidad de responder a ella acumulando escáneres, listas de verificación y aprobaciones al final del desarrollo.

Sin embargo, no solo responden hasta qué punto puede avanzar una credencial compartida, por qué una aplicación de lectura utiliza una cuenta de escritura o si la automatización puede cruzar la frontera entre la producción y la administración.

Una revisión durante el diseño puede encontrar estas decisiones antes de que se conviertan en dependencias operativas. Esto no hace que el trabajo sea libre ni garantiza que el fallo será contenido. Separar identidades, reducir los alcances, segmentar redes y crear aprobaciones también cuesta tiempo y puede introducir fricción.

Los criterios que utilizaría son concretos: **¿Qué incidente posible reduce este control y qué evidencia mostrará que la barrera funciona?**

Sin esta respuesta, “invertir más en seguridad” solo significa más actividad.

## La pregunta para la planificación 2027

Si los agentes, las automatizaciones y las integraciones reciben nuevas capacidades, es razonable esperar trabajo adicional para administrarlas. Esta es una hipótesis, no un presupuesto o un pronóstico de incidentes.

No intentaría que ese esfuerzo se vaya, sino que elegiría dónde va a pasar: cerca de decisiones arquitectónicas, con pequeños permisos y barreras comprobables, o después de la implementación, cuando revocar el acceso podría romper un flujo que ya se ha vuelto importante.

Antes de aprobar la próxima integración, comenzaría con un componente y haría la pregunta de Blast Radius Review:

> Si deja de ser confiable hoy, ¿dónde se encuentra el incidente por primera vez?
> ¿Límite real?

Buscaría la respuesta en el diagrama, la política de acceso y una prueba. Si falta alguna de esas piezas, ya sé por dónde empezar el plan de seguridad de 2027.
