# ¿El trabajo con agentes de IA se está moviendo de la ejecución al diseño de sistemas?

Published: 2026-08-17
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/el-trabajo-con-agentes-de-ia-se-esta-moviendo-de-la-ejecucion-al-diseno-de-sistemas/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/e-se-o-trabalho-estiver-subindo-de-nivel-de-abstracao/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-24
Tags: Agentes de IA, Ingeniería de software, Inteligencia artificial, Automatización, Gobernanza

---

He estado leyendo afirmaciones muy diferentes sobre el futuro de trabajar con IA.

De un lado:

**“La IA eliminará una gran cantidad de empleos”**

Por otro lado:

**“La IA no reemplazará a las personas; las personas que usan IA reemplazarán a las personas que no la usan”.**

También hay una tercera versión:

**“Seguiremos trabajando, pero mucho más productivos”**

Y otro más:

**“Las nuevas funciones parecerán compensar las que desaparecen”.**

Todos parecen plausibles.

Probablemente todos simplifican demasiado algo.

Y creo que este es un buen punto de partida para discutir el tema:

**todavía no sabemos exactamente qué pasará.**

Estamos tratando de interpretar una transformación a medida que sucede.

<figure class="editorial-photo">
  <img src="/assets/images/trabalho-nivel-abstracao-agentes.png" alt="Transforma documentos, código y herramientas dispersos en un sistema organizado alrededor de un agente de IA." width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>Una hipótesis para observar el cambio: parte del trabajo sale de la ejecución de cada paso y va al diseño del sistema.</figcaption>
</figure>

## Lo que puedo observar en mi propio trabajo

En los últimos meses he notado un cambio interesante en la forma en que trabajo con el software.

Al principio, la IA parecía principalmente una herramienta para hacer lo que ya estaba haciendo más rápido.

Escribe el código.

Crea pruebas.

Documentar una API.

Investigar un error.

Configurar una configuración.

Generar una consulta SQL.

Es fácil interpretar esto como productividad.

**Una tarea que tomó una hora puede, en ciertas situaciones, tomar quince minutos.**

Pero cuanto más trabajo con agentes, menos seguro estoy de que la productividad sea la única transformación relevante.

Porque algunas tareas comienzan a cambiar su naturaleza.

En lugar de ejecutar cada paso, empiezo a definir el contexto, las reglas y los criterios para que un sistema ejecute parte de ellos.

Esto me hace pensar que tal vez estamos subiendo otro nivel de abstracción.

## Hemos hecho esto antes

Me gusta ver la historia de la computación de esta manera.

Ahora estamos mucho más cerca del hardware.

Luego vinieron los idiomas de nivel superior.

Bibliotecas.

Marcos.

Nube.

La infraestructura como código.

Plataformas.

Ninguna de estas transiciones simplemente eliminó todo el conocimiento previo.

Tampoco conservó intacta la forma anterior de trabajar.

Ellos cambiaron **donde el trabajo humano fue**.

Los agentes de IA están produciendo algo similar.

Tal vez no.

Todavía es demasiado pronto para saber el alcance de este cambio.

Pero es una hipótesis que me parece cada vez más interesante.

## ¿De ejecutar a especificar?

Imagine una tarea de mantenimiento relativamente común.

Podemos representar el flujo tradicional así:

```text
ticket
↓
investigar
↓
alterar código
↓
criar testes
↓
abrir PR
↓
revisar
↓
merge
```

Ahora empiezo a experimentar con diferentes flujos:

```text
problema
↓
coletar contexto
↓
propor diagnóstico
↓
implementar
↓
testar
↓
avaliar
↓
revisão humana
```

La diferencia importante no es simplemente poner “IA” en el segundo dibujo.

Es la comprensión donde el ser humano comienza a actuar.

Alguien tiene que decidir:

- qué contexto está disponible;
- qué herramientas se pueden utilizar
- qué archivos se pueden modificar;
- qué pruebas deben pasar;
- qué políticas deben respetarse;
- las acciones que requieren aprobación;
- cómo evaluar el resultado;
- cuándo detener la ejecución
- cómo recuperar una operación problemática.

Tal vez parte del trabajo se está moviendo de **realizar tareas** a **diseño de sistemas que realizan tareas**.

No sé hasta dónde llegará este cambio.

Pero ya lo veo a pequeña escala.

## Esto no significa que escribir código ya no importe

Esta es otra conclusión demasiado fácil.

Si los agentes escriben código, uno podría concluir que la programación de aprendizaje se ha vuelto menos importante.

No lo veo así.

Cuanto más delego la ejecución, más me doy cuenta del valor de entender lo que estoy delegando.

Si un agente produce un mal cambio arquitectónico, alguien necesita reconocerlo.

Si escribes una prueba inútil, alguien debe darse cuenta.

Si crea una vulnerabilidad, alguien necesita entender el riesgo.

Si encuentras una solución elegante al problema equivocado, alguien necesita identificarlo.

Quizás escribir cada línea es menos importante en algunos contextos.

**Entender los sistemas probablemente no será así.**

## Y tal vez el producto del ingeniero también cambie

He estado experimentando con otra idea.

Tal vez parte del trabajo de ingeniería implicará producir menos código directamente y más. **entornos en los que el código puede ser producido de forma segura**.

Esto incluye cosas como:

```text
AGENTS.md
PRD.md
DESIGN.md
ADRs
testes
políticas
datasets
evals
observabilidade
guardrails
pipelines
```

Nada de esto elimina el código.

De hecho, puede hacer que la disciplina de ingeniería sea aún más necesaria.

Porque generar código se volvió muy barato.

Generación **software confiable** sigue siendo otra historia.

## Aquí comienzan las contradicciones

Es precisamente en este punto que creo que es peligroso hacer predicciones demasiado seguras.

Podemos imaginar al menos dos futuros.

En el primero, cada profesional se vuelve mucho más productivo.

Un equipo de diez personas produce ahora lo que antes requería cincuenta.

En este escenario, las empresas pueden necesitar menos personas.

Pero hay otro futuro posible.

Si el coste de construir software cae lo suficiente, comenzaremos a construir cosas que antes no eran económicamente viables.

Una empresa que anteriormente mantenía diez sistemas ahora puede mantener cien.

En este escenario, la productividad crece, pero la demanda de trabajo también puede crecer.

Ambas cosas pueden suceder al mismo tiempo.

En diferentes sectores.

En diferentes empresas.

En diferentes momentos.

Por eso tengo dificultades con predicciones como:

> “El mayor despido de la historia sucederá”

Puede suceder.

Pero tampoco puede suceder de esa manera.

Lo que parece más seguro decir es que **la composición de la obra probablemente cambiará mucho**.

## Algunas actividades pueden desaparecer

Tampoco creo que sea útil pretender que toda transformación tecnológica es indolora.

Si una actividad puede ser realizada por software de manera barata, rápida y confiable, es razonable imaginar que habrá presión para automatizarla.

Algunas funciones pueden reducirse.

Otros pueden cambiar.

Pueden aparecer nuevos.

Pero no hay garantía de que la persona cuya actividad desapareció automáticamente sea la que llene el nuevo rol.

Esta transición es quizás una de las partes más difíciles del cambio.

## Al mismo tiempo, aparecen nuevos problemas

Cuanto más autonomía damos a estos sistemas, más preguntas surgen.

¿Quién define la arquitectura del agente?

¿Quién construye evaluaciones?

¿Quién decide los límites de la autonomía?

¿Quién controla los costos?

¿Quién investiga el comportamiento inesperado?

¿Quién observa estos sistemas en la producción?

¿Quién decide cuándo un humano necesita entrar en el bucle?

¿Quién es responsable de una decisión equivocada?

Nada de esto demuestra que estas serán las grandes profesiones del futuro.

Pero estos son problemas que ya estoy empezando a encontrar en la actualidad.

Y eso es suficiente para guiarme hacia dónde estoy poniendo algo de mi atención.

## ¿Cómo nos preparamos para un futuro que no conocemos?

Esta es quizás la pregunta más útil.

No creo que sea posible adivinar exactamente qué herramientas usaremos en cinco años.

Tal vez ni siquiera en dos años.

Por lo tanto, mi apuesta no es una herramienta específica.

Es en habilidades que parecen útiles en varios futuros posibles.

Entender los sistemas.

Definir problemas.

Especifique los resultados.

Construir buenos criterios de evaluación.

Entender la arquitectura.

Observa el comportamiento.

Entender los riesgos.

Límites de diseño.

Saber cuándo confiar en la automatización y cuándo exigir la intervención humana.

Si la IA termina funcionando principalmente como un importante multiplicador de productividad, estas habilidades siguen siendo útiles.

Si elimina una parte importante de la ejecución manual, se vuelven aún más importantes.

Si creamos mucho más software porque es barato de producir, lo necesitaremos también.

## No sé cuál será el futuro del trabajo

Y tal vez esa es precisamente la posición más sensata en este momento.

No sé si tendremos muchos menos ingenieros.

No sé si tendremos mucho más software.

No sé si los equipos pequeños reemplazarán a organizaciones enteras.

No sé si las nuevas categorías profesionales crecerán lo suficientemente rápido como para absorber las viejas.

Tengo una oportunidad.

Tengo señales.

Tengo experiencias prácticas.

Pero no puedo hacer que eso sea una certeza.

Lo que sí puedo observar es un cambio más pequeño y concreto:

**Cada vez puedo elegir entre realizar una tarea y diseñar un sistema para realizarla.**

Y esa elección cambia la forma en que pienso sobre mi propio trabajo.

Tal vez nos estamos volviendo más productivos.

Quizás estamos comenzando una transformación mucho mayor.

Probablemente lo averiguaremos en el camino.

Mientras tanto, prefiero aprender a operar en ambos mundos:

**comprender profundamente el trabajo y, al mismo tiempo, aprender a construir sistemas capaces de llevarlo a cabo.**
