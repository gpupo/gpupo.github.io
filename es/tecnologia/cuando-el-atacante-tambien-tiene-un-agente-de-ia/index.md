# Cuando el atacante también tiene un agente de IA

Published: 2026-12-04
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/cuando-el-atacante-tambien-tiene-un-agente-de-ia/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/quando-o-atacante-tambem-tem-um-agente-de-ia/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-15
Tags: Agentes de IA, Seguridad, Ingeniería de software, Automatización

---

Estamos discutiendo mucho cómo los agentes de inteligencia artificial pueden aumentar la productividad de los equipos de desarrollo de software.

Aquellos que buscan vulnerabilidades en los sistemas que desarrollamos también están interesados en las mismas capacidades de estas herramientas.

Trabajar continuamente, interpretar resultados, formular hipótesis, usar herramientas y decidir los próximos pasos en una investigación son características útiles tanto para un ingeniero de software como para un atacante.

Un post de Fabio Akita sobre ARTEX me llevó a investigar este escenario y una propuesta presentada por Chainguard en noviembre de 2026. En [Comprobación de la seguridad de sus aplicaciones web con ARTEX](https://akitaonrails.com/2026/12/03/checando-seguranca-de-seus-web-apps-com-artex/), publicado el 3 de diciembre, Akita informa de experimentos en su propio laboratorio.

Las dos fuentes ofrecen perspectivas diferentes: una describe un servicio comercial; la otra presenta pruebas con resultados y dificultades operativas. Lo que me interesa es cómo organizar el trabajo para transformar los descubrimientos en correcciones que lleguen a los sistemas en funcionamiento.

<figure class="editorial-photo">
  <img src="/assets/images/quando-o-atacante-tambem-tem-um-agente-de-ia.webp" alt="Dibujo simple en pluma azul de un cuaderno con tres alertas conectadas, una lupa y tarjetas de revisión con una marca de verificación, junto a un bolígrafo." width="1200" height="800" loading="eager" decoding="async">
  <figcaption>Ilustración generada por IA.</figcaption>
</figure>

## La cambiante economía de los ataques

Las pruebas de penetración implican actividades que requieren conocimientos técnicos, interpretación y toma de decisiones. Las herramientas han estado automatizando partes de este trabajo durante décadas, pero realizar investigaciones aún requiere trabajo humano.

Los agentes de IA están empezando a ocupar precisamente este espacio: utilizan los resultados de un paso para decidir qué investigar a continuación.

Una configuración aparentemente inofensiva puede ganar importancia cuando se analiza junto con otras configuraciones. Investigar estas relaciones lleva tiempo.

[La alerta CERT-EU en ARTEX](https://www.cert.europa.eu/blog/from-penetration-testing-to-cyber-threat-beware-of-artex) destaca esta diferencia: la herramienta puede investigar configuraciones que un profesional notaría pero no tendría tiempo de verificar, además de persistir en largas cadenas de ataque.

Para un profesional que trabaja con recursos limitados, explorar todas estas posibilidades puede no ser económicamente justificable. Para un agente, esta relación de costes es diferente.

Los modelos cometen errores, consumen recursos y pueden insistir en caminos sin resultados. El cambio está en la estructura de costes del trabajo previamente limitada por la disponibilidad humana.

Mi interpretación es que este cambio también requiere revisar la prioridad de los fallos aparentemente pequeños. Un permiso excesivo y un servicio administrativo expuesto pueden tener diferentes consecuencias cuando se puede investigar sistemáticamente las relaciones entre ellos.

Una tecnología no necesita inventar técnicas de ataque para cambiar este equilibrio. Hacer que la aplicación de técnicas existentes sea más barata ahora puede expandir el conjunto de objetivos y caminos que vale la pena investigar.

## Cuando ser pequeño deja de ayudarte a pasar desapercibido

Akita cuestiona la expectativa de que una pequeña empresa tendría poco interés en justificar una investigación en profundidad. Evitaría tratar la baja visibilidad como protección con la que puede contar: los ataques automatizados e indiscriminados ya forman parte de este escenario.

El cambio que se discute aquí es la posibilidad de automatizar también la investigación contextualizada. Una organización puede examinar sus particularidades sin recibir la dedicación continua de un experto.

Mi interpretación es que esto socava una justificación implícita para retrasar las correcciones: la expectativa de que explotar nuestros pequeños descuidos requeriría más trabajo del que valdría la recompensa.

Lo trataría como una premisa para revisar al priorizar la deuda de seguridad, especialmente en aplicaciones propietarias, API y servicios expuestos a Internet.

## ARTEX: el problema ya no es hipotético

ARTEX es un marco de pruebas de intrusión basado en agentes de inteligencia artificial. Combina modelos de lenguaje, herramientas de seguridad y mecanismos de coordinación de investigación. Es una estructura de ejecución de agentes, una estructura de ejecución de agentes y una estructura de ejecución de agentes. *harness de agente*, que utiliza modelos externos.

El 5 de noviembre de 2026, [CERT-EU publicó una alerta](https://www.cert.europa.eu/blog/from-penetration-testing-to-cyber-threat-beware-of-artex) sobre su uso en campañas maliciosas. El documento afirma que el repositorio original se desconectó en octubre, luego de informes de uso indebido, y que las versiones derivadas continuaron estando disponibles.

El 25 de noviembre, [Microsoft publicó un análisis técnico](https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/) que informaba sobre el uso del marco por parte de grupos con motivación financiera y actores patrocinados por el estado. Según el análisis, ARTEX automatiza técnicas y herramientas ya conocidas, sin introducir nuevas técnicas de ataque.

El uso ofensivo de estos agentes ya aparece en las investigaciones de amenazas reales.

Independientemente de la continuidad de ARTEX como proyecto, la arquitectura que representa no depende exclusivamente de ella.

## El trabajo del agente debe sobrevivir a la investigación

En la arquitectura descrita por [Akita](https://akitaonrails.com/2026/12/03/checando-seguranca-de-seus-web-apps-com-artex/), ARTEX utiliza dos gráficos: uno registra los activos del objetivo; el otro, los objetivos, intenciones y hallazgos de la investigación. La planificación consulta este estado para guiar a los agentes de ejecución.

La relación que veo con [El trabajo con agentes necesita sobrevivir a la conversación](/es/tecnologia/el-trabajo-del-agente-necesita-sobrevivir-a-la-conversacion/) es la eliminación de parte del contexto de la ventana del modelo. El conocimiento acumulado puede soportar pasos posteriores, en lugar de confiar únicamente en el historial de una conversación.

Esto no hace que el registro sea automáticamente confiable. Es necesario distinguir las hipótesis de los hechos confirmados, preservar el origen de la evidencia y evitar que una instrucción recibida de un objetivo se incorpore como orientación legítima. Persistir en un error también puede llevarlo a través de varias etapas de la investigación.

## Lo que pasó en el laboratorio de Akita

En su [Informe del 3 de diciembre](https://akitaonrails.com/2026/12/03/checando-seguranca-de-seus-web-apps-com-artex/), La tabla resume los hallazgos según lo informado por él:

| Aplicación y configuración | Resultados reportados |
|---|---|
| Solicitud de boletín en Rails 8.1 | No se han encontrado vulnerabilidades. |
| WordPress 7.1.5, instalación predeterminada con depuración habilitada | Seis hallazgos clasificados como vulnerabilidades: cuatro medias y dos bajas. |
| Vaultwarden 1.37.5 | No se encontraron vulnerabilidades explotables y dos observaciones informativas. |

Se trata de pruebas de aplicaciones y configuraciones específicas, no de una comparación controlada entre frameworks o productos. La clasificación de hallazgos pertenece al informe; no reproduje las pruebas. El contraste sugiere puntos a investigar en las configuraciones, pero no nos permite atribuir los resultados a una sola decisión arquitectónica o declarar una plataforma más segura que otra.

### El presupuesto también limita la cobertura

Akita reporta un consumo de entre 480 mil y 1.09 millones de tokens por objetivo en rondas con Opus 4.8. El límite se alcanzó antes de terminar formalmente todas las repruebas automáticas.

Estos datos ayudan a concretar la discusión económica. La investigación tiene un presupuesto y criterios de interrupción; el informe necesita registrar lo que estaba pendiente cuando se agotaron los recursos.

El número total de tokens por sí solo no informa el coste monetario: esto depende del modelo, los precios y la composición de uso. Tampoco mide la cobertura. Una investigación puede ser muy consumidora, insistir en el mismo camino y dejar a otros sin evaluar.

Yo requeriría que el resultado separara las pruebas realizadas, los hallazgos reproducidos y las hipótesis no verificadas. “No se encontraron vulnerabilidades” describe el resultado de esa investigación, no prueba la ausencia de vulnerabilidades.

## Tres situaciones diferentes, un problema

El 18 de noviembre de 2026, Patrick Donahue, vicepresidente senior de producto de Chainguard, publicó [un artículo sobre el harness](https://www.chainguard.dev/unchained/how-chainguards-frontier-ai-harness-keeps-your-code-safe) de la compañía. Organiza dificultades reportadas en conversaciones con líderes de seguridad e ingeniería en tres situaciones.

Es una presentación comercial, y leí sus declaraciones en ese contexto. La división, sin embargo, ayuda a examinar dónde la capacidad de descubrimiento puede separarse de la capacidad de respuesta.

### Organizaciones que encuentran más problemas de los que pueden resolver

Algunos equipos ya utilizan modelos avanzados para investigar sus aplicaciones y recibir más hallazgos de los que pueden evaluar.

¿Cuáles son realmente explotables? ¿Cuáles son falsos positivos? ¿Quién escribirá las correcciones? ¿Cómo comprobar que no introducen otros problemas?

Donahue reporta organizaciones que contratan a cientos de profesionales para trabajar en este volumen acumulado. Es un reporte del proveedor, sin una medición independiente presentada en el artículo que permita generalizarlo al mercado.

El problema operacional descrito es familiar: aumentar la capacidad de un paso no aumenta automáticamente la capacidad de todo el proceso.

### Organizaciones que utilizan modelos también disponibles para atacantes

Otros equipos utilizan modelos de acceso público, incluidos modelos con pesos abiertos. La preocupación planteada por Chainguard es que los atacantes también pueden usar estas herramientas.

El acceso al mismo modelo, sin embargo, no implica igualdad de capacidad entre ataque y defensa.

Quien mantiene un sistema puede tener código fuente, documentación, conocimiento arquitectónico, telemetría, historia de cambios y entornos reproducibles. Esta información puede ayudar a guiar la investigación y verificar sus resultados.

Mi hipótesis es que hay una ventaja defensiva en la organización y el uso de esta información. Necesita ser construida: documentación obsoleta, registros inaccesibles y entornos que nadie puede reproducir hacen poco para ayudar a un agente o una persona.

### Organizaciones dependientes de herramientas tradicionales

La tercera situación descrita por Chainguard involucra herramientas de análisis de seguridad convencionales.

| Técnica | Enfoque |
|---|---|
| Análisis de la composición del software SCA — | Relaciona las dependencias con vulnerabilidades conocidas. |
| SAST — Pruebas de seguridad de aplicaciones estáticas | Analiza el software sin ejecutarlo para buscar posibles fallas. |
| DAST — Pruebas de seguridad de aplicaciones dinámicas | Prueba la aplicación en ejecución para buscar posibles fallas. |

Estos enfoques cubren diferentes partes del problema. Identificar una dependencia con una vulnerabilidad conocida, por ejemplo, todavía requiere evaluar si la ruta vulnerable es accesible en esa aplicación.

La propuesta de Chainguard es combinar el análisis de código y la investigación de la aplicación en ejecución para buscar fallas explotables, incluidas las combinaciones entre problemas en el código en sí y en dependencias.

Considero esta combinación una posibilidad de hacer un mejor uso de la información disponible. Su utilidad debe ser juzgada por la cobertura, la calidad de la evidencia y el trabajo requerido para llegar a una solución.

## Buscar, reproducir, corregir y verificar

El aspecto de la propuesta de Chainguard que más me interesa es la organización del proceso. Según [descripción publicada por la empresa](https://www.chainguard.dev/unchained/how-chainguards-frontier-ai-harness-keeps-your-code-safe), el harness:

1. Construye la aplicación desde el código fuente y la ejecuta en una microVM aislada, sin credenciales ni salida de red.
2. Utilice modelos de Anthropic, OpenAI y Google para investigar la aplicación en ejecución.
3. Intenta reproducir cada exploit en un nuevo entorno antes de incluirlo en el informe.
4. Produce un parche específico para el código y verifica que el exploit funciona en la versión original y falla en la versión parcheada.
5. Presenta cada hallazgo y corrección para su revisión por un ingeniero.

La compañía también afirma coordinar la divulgación a los mantenedores cuando encuentra un defecto en una dependencia de código abierto.

La reproducción funciona, en esta propuesta, como criterio para aceptar el descubrimiento y evaluar la corrección. El resultado esperado es evidencia verificable acompañada de un cambio que el equipo puede revisar.

Todavía no he probado la efectividad, cobertura o costo-beneficio del producto.

Incluso cuando un exploit deja de funcionar después de un cambio, todavía tenemos que verificar si hay regresiones, revisar el cambio y rastrear su implementación. El bloqueo del caso reproducido es evidencia de lo correcto; no es una garantía sobre todo el comportamiento del sistema.

## El desplazamiento de cuello de botella

En cuanto a la observabilidad, aumentar el número de alertas no significa necesariamente mejorar la capacidad operativa de un sistema. Una alerta que nadie puede evaluar no produce una respuesta operativa.

El mismo problema aparece en la seguridad. Un descubrimiento solo ayuda a reducir el riesgo cuando podemos evaluar su validez y decidir cómo abordarlo.

El flujo que buscaría organizar sería:

**Descubrir → Reproducir → Priorizar → Corregir → Revalidar → Revisar → Implementar → Monitor**

Una revisión puede requerir otra corrección; una regresión puede impedir el despliegue; el monitoreo puede mostrar que la intervención no resolvió el problema.

Si aceleramos exclusivamente el descubrimiento, podemos terminar con más problemas de los que podemos abordar. El cuello de botella pasa a la evaluación de la evidencia, la toma de decisiones y la implementación de las intervenciones.

Esto es especialmente importante en equipos pequeños, donde las mismas personas desarrollan, operan y mantienen sistemas. Un agente que trabaja continuamente no aumenta automáticamente el tiempo disponible para revisar su trabajo.

## Cuando la herramienta de seguridad también se convierte en un objetivo

Un agente ofensivo interactúa con contenido potencialmente hostil. Las páginas, las respuestas de la API y los archivos pueden contener instrucciones destinadas a manipular al investigador.

En el suplemento al artículo, Akita atribuye a Mauro de Paula Assumpção la advertencia sobre este problema. La discusión reúne tres riesgos que deben distinguirse:

- **Cadena de suministro:** instale una versión o imagen comprometida de la herramienta.
- **Inyección rápida indirecta:** tratar el contenido recibido del objetivo como una instrucción autorizada.
- **Herramientas auxiliares:** procesar contenido malicioso en los programas utilizados por el agente.

El proyecto tiene un caso documentado. [la recomendación GHSA-9fqx-7xv3-gj58](https://github.com/BaaRai/ARTEX/security/advisories/GHSA-9fqx-7xv3-gj58), publicada el 1 de diciembre, describe cómo el contenido de un sitio web podría desencadenar la ejecución de comandos en el entorno del agente. La advertencia identifica versiones de la bifurcación BaaRai/ARTEX de hasta 0.7.0 como afectada y 0.7.1 como fija. También informa sobre el acceso a transcripciones de otras tareas y la posibilidad de persistencia en un directorio compartido.

Este caso admite una decisión arquitectónica: separar las ejecuciones, credenciales y datos de diferentes investigaciones. Una corrección para el fallo conocido debe ir acompañada de controles que limiten el alcance de un posible nuevo fallo.

## ¿Quién controla al agente que pone a prueba la seguridad?

Para investigar problemas de autorización, aislamiento y control de acceso, entregamos herramientas potencialmente peligrosas a un sistema cuyo comportamiento no es completamente predecible.

En la alerta de noviembre, [CERT-EU señala esta limitación en la implementación de ARTEX que entonces se describe](https://www.cert.europa.eu/blog/from-penetration-testing-to-cyber-threat-beware-of-artex): la implementación descrita depende de reglas configurables y del propio modelo para respetar el alcance y evitar operaciones destructivas, sin imposición técnica rígida de estos límites. Esta advertencia no debe tomarse como una descripción de todas las versiones posteriores: los controles y las capacidades varían entre las horquillas y las configuraciones.

En [Dar herramientas de IA no es dar autorización](/es/tecnologia/dar-herramientas-a-la-ia-no-equivale-a-autorizar-su-uso/), escribí sobre separar la capacidad de solicitar una operación de la autorización para realizarla. El mismo principio se aplica aquí.

No considero suficiente instruir a un agente para que solo investigue ciertos servidores, prefiero construir un entorno en el que sea técnicamente incapaz de ponerse al día con otros.

Para experimentar con agentes de seguridad ofensivos en sus propios sistemas o con autorización explícita, establecería algunos requisitos:

- Entorno de estadificación aislado representativo de la producción.
- Infraestructura reproducible a través de código.
- Datos sintéticos y credenciales desechables, restringidos al entorno de prueba cuando sea necesario.
- Integraciones sensibles reemplazadas por simuladores o servicios de captura locales.
- Verificación del origen de las herramientas y de las imágenes de contenedores.
- Ejecuciones desechables, sin compartir credenciales y volúmenes entre investigaciones.
- Restricciones de red impuestas externamente al agente.
- Límites en el procesamiento, tiempo y consumo de recursos.
- Registro independiente de las operaciones y preservación de pruebas.
- Mecanismos de interrupción externa.
- Revisión humana de las intervenciones propuestas.

La microVM sin credenciales, sin red descrita por Chainguard ejemplifica un intento de colocar contención en la infraestructura.

Este aislamiento también tiene un coste de cobertura: si una aplicación depende de servicios externos, será necesario representar estas integraciones en el entorno de prueba. De lo contrario, parte de su comportamiento permanecerá fuera de la investigación.

La contención debe pertenecer a la arquitectura. El aviso puede guiar la investigación, pero no debe ser responsable de evitar que vaya más allá de sus límites.

## Modelos locales y dependencia operativa

[Akita también informa](https://akitaonrails.com/2026/12/03/checando-seguranca-de-seus-web-apps-com-artex/) rechazos e interrupciones de modelos comerciales durante la preparación de la prueba. Este informe muestra una dificultad en esa ejecución; no nos permite concluir cómo todos los proveedores responderán a cualquier prueba autorizada.

Para una organización, incluiría las condiciones de uso y acceso del proveedor entre las dependencias a evaluar. Un flujo de seguridad debe funcionar dentro de estas condiciones, con alcance y autorización documentados.

La ejecución local de modelos con pesos abiertos es otra alternativa para evaluar, considerando la capacidad, el hardware, el mantenimiento y los controles de acceso. Puede ayudar a mantener el código y la evidencia en la infraestructura de su organización, siempre que las herramientas, los registros y las integraciones también respeten este límite.

La inferencia de alojamiento no resuelve la autorización, el aislamiento o la supervisión. Transfiere más responsabilidad de la operación al equipo. Compararía las alternativas por el trabajo que pudimos completar y verificar en nuestro entorno, así como la disponibilidad del modelo.

## Preparar la organización antes de instalar la herramienta

Para empezar, me gustaría comprobar que el equipo es consciente de los servicios en funcionamiento y su exposición a Internet. Luego, elegiría una aplicación que pudiera reproducirse en un entorno aislado y cuyo proceso de corrección ya se conociera.

¿Podríamos actualizar sus dependencias, detectar regresiones y distribuir una solución? ¿Quién recibiría los hallazgos y decidiría el tratamiento? Estas capacidades siguen siendo relevantes independientemente de la inteligencia artificial.

La infraestructura como código, los contenedores y los pipelines automatizados pueden facilitar la incorporación de agentes a los procesos existentes. Aun así, hay que comprobar si el entorno de pruebas representa lo que ocurre en producción y si se puede desplegar la corrección con confianza.

Donde predominan las intervenciones manuales, el conocimiento informal y los entornos difíciles de reproducir, un agente puede revelar limitaciones sin ofrecer condiciones para resolverlas.

Para un primer experimento, limitaría el alcance de esta aplicación y rastrearía un descubrimiento hasta su destino: parche desplegado y verificado, falso positivo documentado o riesgo aceptado con responsabilidad y justificación. Esto permitiría evaluar el trabajo completo antes de expandir el descubrimiento.

## El dilema de la automatización

En [Ironías de la automatización](https://doi.org/10.1016/0005-1098(83)90046-8), Lisanne Bainbridge examina cómo la automatización industrial puede dejar tareas difíciles de supervisión e intervención a los operadores al tiempo que reduce la práctica requerida para realizarlas.

Mi enfoque de la seguridad es el siguiente: automatizar la investigación no prepara, en sí mismo, a las personas que necesitarán juzgar su evidencia, reconocer un fallo en la automatización e intervenir. La revisión humana necesita tiempo, contexto y medios para reproducir el resultado; solo agregar una aprobación al final del flujo no garantiza esto.

En seguridad, este cambio ocurre en ambos lados. Los atacantes pueden automatizar las investigaciones. Los defensores pueden automatizar parte del descubrimiento, validación y remediación.

Mi hipótesis es que la capacidad de defensa dependerá cada vez más de la organización del trabajo de ingeniería en torno a estas automatizaciones. El acceso a modelos capaces es parte de esa capacidad.

Seguiría indicadores que muestran dónde se acumula el trabajo:

- **Tiempo de validación:** desde el descubrimiento inicial hasta la confirmación o eliminación con evidencia.
- **Tiempo hasta el despliegue:** desde la confirmación de un fallo hasta la corrección que ingresa a la producción.
- **Edad de los problemas confirmados:** cuánto tiempo han permanecido sin tratamiento, teniendo en cuenta la exposición y el impacto.
- **Límites de investigación:** efectivamente probado alcance, hipótesis pendientes y frecuencia de las interrupciones por presupuesto.
- **Costo por descubrimiento validado:** recursos computacionales y mano de obra humana necesarios para confirmar un problema, sin utilizar este número para devaluar las investigaciones que no encuentran fallas.
- **Resultado después del despliegue:** si la solución alcanza el entorno afectado, bloquee el caso reproducido y conserve la operación esperada.

Estos indicadores deben leerse junto con la gravedad y el contexto. Cerrar muchos problemas simples puede mejorar un promedio mientras que un defecto crítico permanece expuesto.

El atacante también tiene un agente de IA.

La pregunta es si nuestra organización puede corregir sus problemas a la velocidad a la que se descubren.

## Referencias

- Fabio Akita. [*Comprobación de la seguridad de tus aplicaciones web con ARTEX*](https://akitaonrails.com/2026/12/03/checando-seguranca-de-seus-web-apps-com-artex/). AkitaOnRails, 3 de diciembre de 2026.

- Patrick Donahue. [*Cómo el harness de IA de frontera de Chainguard mantiene su código seguro*](https://www.chainguard.dev/unchained/how-chainguards-frontier-ai-harness-keeps-your-code-safe). Chainguard, 18 de noviembre de 2026.
- CERT-EU. [*De las pruebas de penetración a la ciberamenaza: cuidado con ARTEX*](https://www.cert.europa.eu/blog/from-penetration-testing-to-cyber-threat-beware-of-artex). 5 de noviembre de 2026.
- Microsoft Threat Intelligence. [*Lo que los defensores deben saber sobre ARTEX, el abuso del marco de IA agent*](https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/). 25 de noviembre de 2026.

- BaaRai/ARTEX. [*Ejecución remota de código mediante mensaje incrustado en el sitio de destino*](https://github.com/BaaRai/ARTEX/security/advisories/GHSA-9fqx-7xv3-gj58). Aviso de seguridad 1 de diciembre de 2026.
- Lisanne Bainbridge. [*Ironías de la automatización*](https://doi.org/10.1016/0005-1098(83)90046-8). *Automática*, 19(6), p. 775–779, 1983.

## Lectura adicional

- [Dar herramientas de IA no es dar autorización](/es/tecnologia/dar-herramientas-a-la-ia-no-equivale-a-autorizar-su-uso/).
- [El trabajo del agente necesita sobrevivir a la conversación](/es/tecnologia/el-trabajo-del-agente-necesita-sobrevivir-a-la-conversacion/).

- [Contexto de la ventana y la superficie de la mesa de trabajo](/es/tecnologia/la-ventana-de-contexto-y-la-superficie-de-un-escritorio/).
