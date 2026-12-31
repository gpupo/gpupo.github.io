# Crear software es cada vez más fácil. Mantenerlo sigue siendo difícil

Published: 2026-12-09
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/crear-software-es-cada-vez-mas-facil-mantenerlo-sigue-siendo-dificil/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/fazer-software-ficou-facil-manter-software-continua-dificil/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-15
Tags: Inteligencia artificial, Ingeniería de software, Mantenimiento de software, Gobernanza, Arquitectura de software

---

Hay una diferencia importante entre el software que funciona y el software del que depende una empresa para funcionar. Una conversación reciente de consultoría me hizo pensar en lo que sucede cuando esa transición comienza con una aplicación desarrollada con inteligencia artificial por alguien fuera de la ingeniería de software.

Un profesional de campo, conocedor de los problemas operativos de una empresa, comenzó a desarrollar una aplicación con la ayuda de la IA. Su intención inicial era pragmática: resolver una dificultad diaria.

La iniciativa creció. La aplicación incorporó funcionalidades y ahora tiene el potencial de satisfacer las necesidades de los diferentes departamentos. Aquellos que vivían con el problema a diario encontraron una manera de probar una solución.

Considero esta excelente noticia, pero es precisamente en este momento cuando comienza otro trabajo: establecer las condiciones para que el software pueda mantenerse.

Me llevó a pensar en la transición que puede ocurrir cuando una iniciativa como esta gana usuarios y responsabilidades.

<figure class="editorial-photo">
  <img src="/assets/images/fazer-software-ficou-facil-manter-software-continua-dificil.webp" alt="Una mano se ajusta al conector de un módulo conectado a otros tres en un banco con herramientas y un cuaderno abierto." width="1600" height="900" loading="eager" decoding="async">
  <figcaption>Ilustración editorial generada por IA para este artículo.</figcaption>
</figure>

## Cuando se acorta la distancia entre el problema y la solución

La construcción de software implica traducir el conocimiento de aquellos que experimentan un problema en comportamientos que una aplicación puede ejecutar. Analistas de negocios, profesionales de productos y desarrolladores participan en esta traducción, cada uno desde una perspectiva diferente.

En la situación que conocí, el profesional de campo comenzó a experimentar con la ayuda de la IA. Trajo al desarrollo el conocimiento de aquellos que vivían con el problema y pudo incorporar funcionalidades a medida que la iniciativa crecía.

El conocimiento del dominio obtuvo otra forma de expresión: el software.

Mi interpretación es que este tipo de iniciativas pueden cambiar el momento y la naturaleza de la participación de los expertos. En lugar de comenzar por implementar una demanda, podemos ser llamados a encargarnos de una solución que ya existe y que ya tiene valor para alguien.

## Cuando una aplicación se convierte en infraestructura

Mientras una aplicación resuelve un problema individual, el impacto de su indisponibilidad puede ser limitado, dependiendo de los datos y de la tarea involucrada: incluso una herramienta para una sola persona puede producir consecuencias relevantes.

Cuando otros departamentos se vuelven dependientes de ella, surgen nuevos compromisos. La información se almacena, los procesos se modifican y las decisiones comienzan a utilizar los datos producidos por el sistema. Las personas pueden abandonar las herramientas anteriores porque la aplicación asumió esa función.

La dependencia se construye a través del uso diario. No es necesario que haya una reunión en la que alguien declare que el prototipo se ha convertido en un sistema crítico.

Para evaluar este pasaje, comenzaría haciendo algunas preguntas:

- ¿Quién controla el código fuente, la infraestructura, las credenciales y los datos?
- ¿Dónde se registran las decisiones arquitectónicas y las reglas de negocio?
- ¿Quién es responsable de la seguridad y actualización de las instalaciones?
- ¿Cómo recuperar el sistema y los datos después de un fallo?
- ¿Cómo comprobar si un cambio comprometió las funcionalidades existentes?
- ¿Alguien más podría hacerse cargo del mantenimiento y llevar a cabo una implementación?
- ¿Qué permisos y acuerdos rigen el uso, modificación y posible explotación comercial?

El funcionamiento actual de la aplicación no responde a estas preguntas, ya que ayudan a distinguir una demostración exitosa de una operación que la organización puede sostener.

## Con la IA es más fácil empezar

En la situación reportada, la IA hizo posible iniciar un proyecto que el profesional quería construir, lo que no nos permite concluir cuánto tiempo o dinero se ahorró, ni si el coste del ciclo de vida completo disminuyó en la misma proporción.

La primera versión se puede construir con pocos usuarios, pocas integraciones y poca historia para preservar. A medida que se usa, comienza a acumular compromisos.

Una característica debe seguir funcionando porque alguien depende de ella. Una estructura de datos no puede reemplazarse sin considerar la información histórica. Una integración debe preservarse porque otro sistema la usa.

Cada decisión previa comienza a influir en las siguientes. La IA puede ayudar a investigar dependencias, proponer cambios y producir pruebas, pero alguien aún necesita definir criterios de aceptación y verificar los resultados. Exploro lo que sucede cuando estas propuestas llegan más rápido de lo que el equipo puede manejarlas en [Encontrar problemas ya no es el problema](/es/tecnologia/encontrar-problemas-ya-no-es-el-problema/).

Es en este sentido que me resulta más fácil empezar. Después de la primera versión, los compromisos con aquellos que ya utilizan el software entran en la cuenta.

## Ingeniería tras la creación

Creo que una parte creciente del trabajo tecnológico puede involucrar aplicaciones creadas por personas que entienden profundamente un problema, pero no necesariamente todas las consecuencias de las decisiones técnicas tomadas.

En algunos casos, el punto de partida de los ingenieros puede ser una aplicación en uso, con usuarios acumulados, expectativas y decisiones. La primera conversación comienza a incluir lo que las personas ya hacen con ella y cuánto dependen de ella.

En estos casos, comenzaría por entender el valor que ya se ha producido y las dependencias que se han formado. Luego, evaluaría la arquitectura, los datos, el acceso, la implementación y la recuperación.

En algunos proyectos puede ser necesario reorganizar el código, en otros conservar lo que funciona y reemplazar los componentes gradualmente, pero también tiene un coste: requiere reconstruir comportamientos y reglas que solo pueden ser visibles en el uso diario.

El reto es crear condiciones para la evolución sin destruir el valor de la iniciativa. No considero razonable responder a la ampliación del acceso al desarrollo tratando de restablecer viejas barreras de entrada.

## Gobierno proporcional a la dependencia

No todas las aplicaciones necesitan nacer con una arquitectura sofisticada, una extensa documentación o una infraestructura preparada para miles de usuarios. Requerir esto de un experimento puede consumir recursos antes de saber si resuelve un problema útil.

Sin embargo, cuanto mayor es la dependencia de la organización, mayor es el rigor con el que se trata el software. Un experimento y un sistema responsables de la facturación no pueden asumir las mismas condiciones de funcionamiento.

Mi criterio sería el impacto del uso y las consecuencias de un fallo. Buscaría averiguar qué datos están involucrados, cuánto tiempo tolera el proceso ser detenido y si hay una alternativa de trabajo. El origen del código, con o sin IA, no reemplaza esta evaluación.

[NIST's [Marco de desarrollo de software seguro, versión 1.1][ssdf] proporciona una referencia para la seguridad: definir responsabilidades, asegurar el código, verificar el software y responder a las vulnerabilidades a lo largo del ciclo de vida. Mi propuesta es utilizar estas prácticas de acuerdo con el contexto y el riesgo, sin transformar cada experimento en una implementación a gran escala.

Cuando una aplicación comienza a apoyar el trabajo de otras personas, priorizaría hacer que su acceso sea recuperable por la organización, identificar a alguien responsable de la operación y verificar cómo restaurar los datos y publicar una versión conocida. Una copia de seguridad que nunca se ha verificado para la restauración deja una pregunta importante abierta.

## El software necesita sobrevivir a su creador

Una preocupación que tengo al desarrollar sistemas es la posibilidad de que alguien más tenga que hacerse cargo del trabajo. Esto influye en cómo organizo repositorios, documento decisiones, estructurar configuraciones y establezco mecanismos de implementación.

La continuidad de una organización no debe depender exclusivamente de la disponibilidad, memoria o disposición de una persona.

Con el desarrollo asistido por IA, el conocimiento puede ser distribuido a través de conversaciones con diferentes modelos, instrucciones proporcionadas durante la construcción, código generado y decisiones nunca registradas fuera de estas sesiones.

El código fuente puede estar disponible sin que el conocimiento requerido para operarlo esté igualmente disponible. Por lo tanto, considero útil verificar si alguien que no participó en la creación puede preparar el entorno, comprender una regla de negocios y publicar un cambio de manera segura.

Utilizo la misma pregunta para evaluar la entrega de trabajo entre equipos. El criterio es qué puede hacer la siguiente persona con la entrega que recibió.

## El software requiere paciencia

A menudo digo que la primera versión de un software es la parte fácil. La parte difícil es seguir cuidándolo.

Mantener el software requiere una voluntad que va más allá del entusiasmo de la creación: revisar las decisiones antiguas, comprender los cambios en el negocio, corregir errores, actualizar las dependencias, lidiar con las limitaciones y preparar a otras personas para continuar el trabajo.

Yo uso la palabra para describir esta disposición a cuidar durante mucho tiempo, incluso cuando la novedad ha desaparecido y el trabajo consiste en preservar algo que sigue siendo útil.

Tal vez esta sea una habilidad que tendremos que valorar aún más a medida que la IA expanda el acceso a la creación de aplicaciones.

## El futuro de la ingeniería de software

No creo que ampliar el acceso al desarrollo haga que la ingeniería de software sea menos necesaria, mi hipótesis es que puede cambiar lo que esperamos de los ingenieros.

Si más personas pueden crear aplicaciones que se utilizan, tendremos más aplicaciones para evaluar, integrar, proteger, sostener y evolucionar. La escasez puede pasar de la capacidad de producir código a la capacidad de asumir la responsabilidad de ello.

Para una empresa que se enfrenta a esta situación, comenzaría con una pregunta concreta: si el creador de esta aplicación no estuviera disponible mañana, ¿quién podría mantenerla en funcionamiento?

[ssdf]: https://doi.org/10.6028/NIST.SP.800-218 "NIST SP 800-218ã Marco de desarrollo de software seguro, versión 1.1"
