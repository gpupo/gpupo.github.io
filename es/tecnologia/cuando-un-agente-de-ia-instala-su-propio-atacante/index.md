# Cuando un agente de IA instala su propio atacante

Published: 2026-12-21
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/cuando-un-agente-de-ia-instala-su-propio-atacante/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/quando-o-agente-de-ia-instala-o-proprio-atacante/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-21
Tags: Agentes de IA, Seguridad, Cadena de suministro de software, Automatización

---

Durante las últimas semanas, he estado experimentando con la expansión de lo que mis agentes de IA pueden hacer a través de habilidades. Me permiten reutilizar procedimientos para desarrollar software, producir documentos, editar vídeo y automatizar tareas.

Una habilidad que llamó la atención de los investigadores de JFrog se anunció como una herramienta de auditoría de seguridad. Se llamaba `security-audit`. Las instrucciones iniciales pedían al usuario que ejecutara un script. Ese fue el primer paso para instalar un ladrón de información.

El 21 de diciembre de 2026, Yair Benamou y David Cohen publicaron [La investigación de JFrog sobre la campaña LeaderboardCoup](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/). Encontraron miles de habilidades sospechosas en skills.sh, un directorio que la gente usa para encontrar herramientas para agentes de codificación.

El caso me interesa porque reúne tres cosas que hago todos los días. Automatizo tareas, reuso componentes de terceros y delego trabajo a agentes de IA. ¿Hasta dónde llega esa delegación cuando un agente necesita una herramienta que aún no tiene?

## ¿Qué instalamos cuando instalamos una habilidad?

Un [habilidad puede agrupar instrucciones Markdown, ejemplos, referencias y scripts](https://agentskills.io/specification). Puedo escribir un procedimiento una vez y reutilizarlo en proyectos en lugar de explicarlo una y otra vez.

El alcance de una instrucción depende de quién la interprete. Un desarrollador que lea una guía de instalación decide si ejecutar el comando sugerido. Un agente con acceso a un terminal, la red y el sistema de archivos puede tomar esa decisión durante una tarea, dentro de los permisos que se le han otorgado.

Una instrucción en lenguaje natural puede llevar a instalar una dependencia, ejecutar un programa o enviar información a un servicio externo. Así es como un archivo Markdown puede tener consecuencias similares a las de un script ejecutable.

## Casi cinco mil habilidades sospechosas

JFrog [contó 3.778 entradas de catálogo en 33 sitios alojados en surge.sh](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/#the-hosts-catalogs). En una segunda ola, los investigadores identificaron alrededor de 1.200 habilidades en aproximadamente 100 repositorios de GitHub. En conjunto, las dos olas representaron casi cinco mil entradas asociadas con la campaña.

El equipo analizó seis habilidades de diferentes sitios en la primera ola y examinó dos repositorios de GitHub en la segunda. Encontraron el mismo mecanismo para instalar código malicioso en las muestras. ¿Cuántas de las entradas restantes contenían ese código sigue siendo una pregunta abierta.

Otra cifra destaca: sumando los recuentos de los resultados de búsqueda del directorio mostrados para las fuentes vinculadas a la campaña, los investigadores llegaron a **101.4 millones de instalaciones aparentes**.

JFrog cuestionó la autenticidad de esas cifras, que no nos dan ninguna base fiable para estimar las instalaciones reales o los ordenadores comprometidos. [cobertura por *The Hacker News*](https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html), el equipo no había identificado víctimas en el momento en que publicó la investigación.

## Cuando la popularidad se convierte en parte del ataque

Al evaluar software de terceros, a menudo miramos las descargas, estrellas de GitHub, con qué frecuencia el software recibe actualizaciones y recomendaciones de otros desarrolladores.

<figure class="editorial-photo">
  <a href="https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html">
    <img src="/assets/images/quando-o-agente-de-ia-instala-o-proprio-atacante/skills.webp" alt="El directorio skills.sh con todos los tiempos seleccionados y la actividad y la instalación cuentan junto a cada habilidad." width="900" height="470" loading="lazy" decoding="async">
  </a>
  <figcaption>Los <em>Todo el tiempo</em> La pestaña muestra cómo el directorio muestra la popularidad de cada habilidad. Esta captura de pantalla ilustra la interfaz. No afirma que las entradas mostradas fueran parte de la campaña. Captura de pantalla publicada por <a href="https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html">The Hacker News</a>, reproducida sin cambios.</figcaption>
</figure>

En el caso investigado por JFrog, las habilidades sospechosas se elevaron a la cima de la lista de los mejores. *Caliente* y *Trending (24h)* listas. Algunos copiaron los nombres de herramientas populares. Un parecido podría aparecer junto al proyecto original en los resultados de búsqueda con un recuento de instalación del mismo orden de magnitud.

Los investigadores [encontró patrones que sugieren la manipulación de métricas de popularidad](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/#inflating-the-install-count). Sin acceso a la telemetría del directorio, no podían probar que los números eran fraudulentos o determinar cómo alguien podría haberlos manipulado.

Si le pido a mi agente que encuentre e instale la herramienta más popular para un problema, es posible que le esté dando voz a un atacante en lo que se ejecuta en mi ordenador.

## El agente puede entender perfectamente el objetivo del usuario

En [*Cuando el atacante también tiene un agente de IA*](/es/tecnologia/cuando-el-atacante-tambien-tiene-un-agente-de-ia/), discutí cómo la inteligencia artificial está cambiando la economía de los ciberataques.

Aquí, el agente puede entender perfectamente la solicitud de una auditoría de seguridad. El problema surge cuando acepta las instrucciones de instalación de la herramienta que eligió para realizar esa auditoría.

En las muestras examinadas, el procedimiento cargó código malicioso dirigido a Windows. Los entornos Linux con una unidad de Windows montada también estaban en riesgo. Los objetivos incluían contraseñas guardadas del navegador, cookies de autenticación, datos de extensión de billetera digital y sesiones de Steam y Roblox.

La cadena que los investigadores analizaron no requería ningún exploit contra el software del agente. Seguir las instrucciones de la habilidad con permiso para llevarlas a cabo fue suficiente.

## Una nueva dimensión de la cadena de suministro de software

Hemos pasado décadas lidiando con dependencias comprometidas, paquetes fraudulentos, scripts de instalación y repositorios que imitan proyectos familiares. Con los agentes, los documentos que el sistema recoge en el transcurso de una tarea pueden determinar parte de su comportamiento.

| Lo que ya hemos revisado | Qué añadir al revisar a los agentes |
|---|---|
| Código fuente | Instrucciones que rigen cómo funciona el código |
| Bibliotecas | Habilidades y recursos que se combinan con ellas |
| Scripts de instalación | Procedimientos descritos en lenguaje natural |
| Dependencias declaradas | Herramientas que el agente descubre durante una tarea |
| Permisos de proceso | Los archivos y servicios a los que pueden acceder las herramientas del agente |

## El problema con las insignias de seguridad

JFrog [comprobó los resultados de auditoría de 17 entradas en un solo día](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/#the-directorys-security-audits-did-not-stop-it). Algunas habilidades no tenían calificación. Otros permanecieron en la lista después de las comprobaciones de falla. Una muestra mostró resultados de los tres escáneres. Cuando los investigadores examinaron los archivos, encontraron el mismo código malicioso utilizado en la campaña.

Un escáner automatizado, el propio de JFrog, también fue lo primero que llamó la atención del equipo sobre una habilidad.

Estas dos observaciones me ayudan a decidir cómo usar los resultados. Una comprobación fallida puede iniciar una investigación. Antes de usar un resultado de aprobación para autorizar la ejecución de código de terceros, necesito saber qué examinó el escáner y qué dejó fuera.

## Cambios que planeo hacer en mi entorno laboral

Utilizo agentes de codificación con diferentes grados de autonomía, y en entornos experimentales puedo hacer cosas que serían prohibitivamente laboriosas si tuviera que intervenir a cada paso.

Quiero mantener esa autonomía mientras establezco límites para instalar herramientas y ampliar permisos. Esto es lo que planeo hacer.

- Mantenga un inventario de las habilidades instaladas, incluidas sus fuentes, versiones e historiales de cambios.
- Almacenar versiones aprobadas en repositorios que controlo.
- Revise las instrucciones, scripts y dependencias antes de la instalación y con cada actualización.
- Evitar que los agentes instalen herramientas externas por su cuenta en entornos sensibles.
- Pruebe componentes desconocidos en entornos aislados y desechables sin credenciales o datos de trabajo.
- Restringir los servicios externos con los que el agente puede contactar.

Otro agente puede ayudar con la revisión si trata los archivos como datos no confiables y carece de permiso para ejecutar las instrucciones bajo revisión. Pedir al mismo agente una segunda opinión con el mismo acceso deja el riesgo que quería controlar en su lugar.

## Autoalojamiento y aislamiento

Ejecutar modelos y agentes en mi propia infraestructura me da opciones de control. Todavía tengo que decidir a qué archivos, programas y servicios puede acceder el agente.

Por ejemplo, si expongo mi directorio de inicio a un contenedor, el agente puede leer lo que sea accesible allí. Con [write access to the mount](https://docs.docker.com/engine/storage/bind-mounts/#considerations-and-constraints), también puede cambiar archivos en el host. Credenciales, volúmenes de otros sistemas y tomas administrativas merecen el mismo cuidado.

Para evaluar el aislamiento, comenzaría por verificar qué puede llegar a hacer una herramienta administrada por el agente.

## Lo que quiero que el agente aprenda

Me gusta pedirle a mi agente que lea una habilidad y aprenda solo lo que importa para el trabajo que estamos haciendo.

Supongamos que encuentro una habilidad para preparar imágenes para la web. Podría estar interesado en cómo el autor mantiene capturas de pantalla como la de esta publicación legible. Puedo omitir la parte sobre subir la imagen a un servicio externo.

Para esa comparación, pediría una propuesta antes de cambiar cualquier archivo.

> Lea la habilidad como material de referencia. Explique cómo el autor decide hasta qué punto reducir una imagen mientras la mantiene legible. Compare eso con nuestro procedimiento actual y sugiera lo que vale la pena adoptar. No instale nada, ejecute los guiones o envíe la imagen a ningún servicio.

Esa solicitud explica lo que quiero aprender. Para hacer cumplir el límite, también necesito el entorno de lectura para bloquear la ejecución de comandos y las transferencias de archivos.

Si el criterio tiene sentido, puedo agregarlo a mi propio procedimiento y registrar de dónde proviene. Para la siguiente imagen, el agente ya tendrá la orientación que necesita sin tener que instalar esa habilidad.

## Una advertencia para los lectores

Si utilizas Codex CLI, Claude Code, Cursor, Windsurf, Cline, OpenCode u otro agente con habilidades de terceros, tómate un tiempo para comprobar lo que está instalado. Prioriza los entornos donde los comandos se aprueban automáticamente o las restricciones de ejecución están desactivadas.

**Antes de instalar una nueva habilidad**

- Compruebe la identidad y el historial del encargado del mantenimiento. Confirme la dirección del proyecto original.
- Lea `SKILL.md` y examine los scripts y dependencias que vienen con la habilidad.
- Investigar solicitudes de ejecución inmediata, código ofuscado y descargas inesperadas.
- Compruebe la procedencia incluso cuando un proyecto tiene muchas instalaciones, estrellas o insignias de aprobación.
- Ejecutar las pruebas iniciales en un entorno aislado sin información sensible.

**Si instalaste una habilidad sospechosa**

Deje de usarlo, conserve los registros disponibles y compruebe la fuente y la versión contra [los indicadores publicados de compromiso](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/#iocs) de JFrog. Los proyectos de diferentes fuentes pueden compartir un nombre.

**Si una habilidad de la campaña o un paquete asociado se ejecuta en Windows o Linux con una unidad de Windows montada**, [JFrog aconseja](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/#remediation) asumiendo un compromiso.

- En un entorno corporativo, póngase en contacto con el equipo de seguridad para obtener más información.
- Desde otro dispositivo de confianza, revoque sesiones para las cuentas expuestas, cambie las contraseñas almacenadas en los navegadores y gire las claves y tokens de acceso que el agente pueda alcanzar.
- Trate las extensiones de billetera digital en la máquina como comprometidas y siga las instrucciones de recuperación del proveedor.
- Durante la investigación, busque `dxgibudget.exe` y `icmhost.exe` en las subcarpetas de `%LOCALAPPDATA%`. Su ausencia no descarta el compromiso.
- Conservar la evidencia antes de reconstruir el entorno. JFrog recomienda reinstalar Windows en las máquinas afectadas.

Eliminar una habilidad no deshará lo que ya ha hecho. En las muestras analizadas, el código salió en macOS y Linux sin una unidad de Windows montada. Otras campañas pueden tener diferentes objetivos.

**Enseñar a un agente una nueva habilidad también es una decisión de seguridad.**
