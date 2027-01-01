# Generar arquitectura como código con IA es solo el comienzo

Published: 2026-08-14
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/generar-arquitectura-como-codigo-con-ia-es-solo-el-comienzo/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/o-que-acontece-depois-que-a-ia-produz-alguma-coisa/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-24
Tags: La arquitectura como código, Arquitectura, Gobernanza, Inteligencia artificial, CI/CD, C4

---

Esta semana escribí sobre [una pregunta que surgió en un almuerzo con CEOs y CTOs](/es/tecnologia/una-empresa-puede-tener-multiples-etapas-de-madurez-de-la-ia-al-mismo-tiempo/):

**¿En qué etapa se encuentran los proyectos de inteligencia artificial de tu empresa?**

Las respuestas mostraron empresas en situaciones muy diferentes. Algunos todavía estaban buscando casos de uso. Otros estaban experimentando. Algunos ya estaban poniendo flujos en producción. Pocos trataron la IA como una parte estructural del producto u operación.

Entonces empecé a pensar que hay otra manera de observar esta madurez.

En lugar de mirar **lo que la empresa está haciendo con la IA**, podemos mirar **¿Qué sucede cuando lo que produce la IA necesita entrar en operación real?**.

La arquitectura como código es un buen ejemplo.

<figure class="editorial-photo">
  <img src="/assets/images/architecture-as-code-ia-governanca.png" alt="Flujo de Architecture as Code en el que la IA interpreta código y configuraciones, un arquitecto revisa el modelo y el pipeline aplica las políticas antes del despliegue." width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>IA para interpretar, software para verificar y personas para decidir.</figcaption>
</figure>

## El experimento es la parte fácil

Imagine un flujo relativamente simple.

Un modelo analiza:

- código fuente;
- Infraestructura como archivos de código;
- Especificaciones de OpenAPI;
- configuraciones de despliegue;
- dependencias entre servicios.

A partir de ahí, produce una primera versión de la arquitectura utilizando C4 y Structurizr DSL.

Esto ya es perfectamente plausible y bastante útil.

He estado usando variaciones de este proceso durante algún tiempo, pero con una regla importante:

**lo que la IA produce es un buen primer borrador, no necesariamente la verdad arquitectónica.**

El modelo encuentra servicios, dependencias y relaciones que serían laboriosos de mapear manualmente.

Pero también interpreta, y cuando interpretas, puedes cometer errores.

Puede inferir una dependencia inexistente, perder una integración indirecta, asignar demasiada responsabilidad a un componente o simplemente no tener suficiente contexto.

Mientras estamos dibujando un diagrama, esto es manejable.

El problema se vuelve más interesante cuando este modelo deja de servir como documentación y comienza a participar en el gobierno.

## Cuando el diseño entra en el pipeline

Suponga que la arquitectura está almacenada en Git.

A partir de ahí, podemos comenzar a verificar automáticamente cosas como:

> ¿Puede este servicio acceder directamente a esta base de datos?

> ¿Puede este componente depender de ese dominio?

> ¿Puede un sistema clasificado como interno ser expuesto públicamente?

> ¿Puede una aplicación agregar una dependencia externa sin revisión?

> Algunos componentes críticos se están cambiando sin actualizar la documentación
> ¿Arquitectónico?

Lo que antes era un diagrama ahora tiene una función ejecutable.

El pull request cambia el código. El pipeline analiza el cambio. La arquitectura se actualiza. Las políticas están marcadas.

Algunos cambios se realizan automáticamente. Otros piden una revisión. En casos realmente importantes, la canalización puede evitar la implementación.

En este punto, la arquitectura como código entra en el mismo ciclo operativo de código, infraestructura, seguridad y pruebas.

Y esto crea una conexión interesante con la madurez de la IA.

## La madurez comienza cuando la IA deja de trabajar sola

Una empresa en fase experimental puede usar IA para generar el diagrama.

Una empresa más avanzada podría utilizarla para comparar el diagrama con el sistema real o explicar una violación arquitectónica.

Pero sería muy cuidadoso antes de dejar que un LLM decida por su cuenta si debería ocurrir un despliegue.

Para mí, hay una separación importante.

La IA puede ser excelente para:

- descubrir;
- resumir;
- clasificar;
- sugiere;
- explicar;
- generar un primer modelo;
- encontrar posibles inconsistencias.

La decisión operativa debería, siempre que sea posible, terminar en algo más determinista:

- AST;
- normas estructurales;
- dependencias reales;
- consultas con el modelo arquitectónico;
- políticas definidas explícitamente;
- ensayos;
- esquemas.

En otras palabras:

**LLM para interpretar. Software para comprobar.**

Esta distinción parece pequeña, pero cambia la confiabilidad del sistema.

## La gobernabilidad no puede significar bloquear todo

Una reacción común cuando hablamos de poner la arquitectura en CI/CD es:

> «¿Así que ahora el arquitecto va a aprobar todas las pull requests?»

Espero que no.

Si Architecture as Code crea otra cola de aprobación manual, probablemente hayamos automatizado la parte incorrecta.

Un buen control debería distinguir al menos tres situaciones.

Claramente se permiten cambios que pasan automáticamente.

Hay cambios claramente prohibidos que no proporcionan una explicación objetiva.

Y hay cambios que son ambiguos o que tienen un impacto arquitectónico relevante, que merecen una revisión humana.

Esto cambia el papel del arquitecto.

En lugar de revisar repetidamente si cada equipo está obedeciendo las mismas reglas, puede enfocar su trabajo en definir esas reglas y las excepciones que realmente importan.

La arquitectura comienza a depender menos de la vigilancia humana, sin eliminar el juicio humano donde es necesario.

## ¿Y el diagrama?

Quizás este sea uno de los cambios más interesantes.

Durante mucho tiempo tratamos el diagrama como el producto final de la obra arquitectónica.

Alguien abre una herramienta, dibuja cajas y flechas, la publica en un wiki, y unos meses después el sistema cambia y el diseño se queda atrás.

Cuando la arquitectura comienza a nacer a partir de modelos de código, configuración, telemetría y versiones, el diagrama cambia su función.

Se convierte en un **vista**: una proyección de un modelo más grande.

Podemos generar una visión para el desarrollo, otra para la seguridad, otra para las operaciones y otra para un ejecutivo que intenta entender qué sistemas soportan una capacidad de negocio determinada.

Esto también ayuda con otro problema al adoptar la Arquitectura como Código: no todos quieren, o deberían necesitar, leer DSL.

El hecho de que la arquitectura de origen sea código no significa que su interfaz también deba serlo.

## La empresa probablemente estará en varias etapas al mismo tiempo.

Aquí vuelvo a almorzar.

Una empresa puede usar copilotos para prácticamente todo el desarrollo mientras sus agentes internos aún están en POC.

Su arquitectura puede continuar en diagramas manuales. El servicio puede tener automatización de IA en producción. Y tal vez ninguna de estas iniciativas esté vinculada a la gobernanza técnica.

¿Cuál es la etapa de esta empresa?

Es difícil responder con un solo número.

La arquitectura como código expone bien este problema porque cruza varias dimensiones de madurez.

**IA**, porque podemos usar modelos para descubrir e interpretar el sistema.

**Ingeniería**, La arquitectura se convierte en parte del ciclo de desarrollo.

**Gobernanza**, Las decisiones arquitectónicas pueden convertirse en políticas verificables.

**Funcionamiento**, porque el modelo necesita representar lo que realmente está funcionando.

**Cultura**, Porque los arquitectos, desarrolladores, seguridad, producto y negocio necesitan compartir representaciones del mismo sistema.

Una empresa puede ser avanzada en una de estas dimensiones y bastante inmadura en otra.

## Tal vez la pregunta es diferente

En lugar de preguntar:

**“¿Ya usas IA?”**

o:

**“¿En qué etapa están los proyectos de IA?”**

Tal vez vale la pena preguntar:

**¿Qué sucede después de que la IA produce algo?**

¿Quién valida? ¿Contra qué fuente de verdad?

¿Hay una política? ¿Observabilidad? ¿Reversión?

¿Quién es responsable de la decisión?

¿El resultado se produce automáticamente o es solo una sugerencia?

Estas preguntas dicen mucho sobre la madurez real de una iniciativa.

Generar un diagrama de arquitectura con IA es interesante.

Mantener vivo un modelo arquitectónico es mejor. Compararlo automáticamente con el sistema real aumenta su valor. Convertir algunas decisiones arquitectónicas en barandas ejecutables cierra el bucle.

Pero el salto más importante no ocurre cuando ponemos más IA en el proceso.

Esto sucede cuando podemos combinar **IA para lidiar con la ambigüedad, software para verificar los hechos y personas para asumir la responsabilidad de las decisiones**.

Para mí, la prueba llega cuando alguien vuelve a modificar el diagrama. Si el cambio infringe una regla, ¿quién lo detecta y qué ocurre después?
