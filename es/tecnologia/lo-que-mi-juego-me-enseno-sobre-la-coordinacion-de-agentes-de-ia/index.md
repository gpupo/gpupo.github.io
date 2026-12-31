# Lo que mi juego me enseñó sobre la coordinación de agentes de IA

Published: 2026-08-12
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/lo-que-mi-juego-me-enseno-sobre-la-coordinacion-de-agentes-de-ia/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/coordenar-agentes-de-ia-como-rts/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-24
Tags: Agentes de IA, Ingeniería de software, Productividad

---

Ayer jugué tres partidos de *Age of Empires II* con mi amigo Elton. Hemos vencido a la IA en dos de ellos.

AOE2 es nuestro *juego acogedor*. No es relajante en el sentido tradicional: hay una invasión, un asedio, una economía colapsando, un aldeano siendo perseguido por un caballero, y ese momento cuando me doy cuenta de que me olvidé de producir alimentos. Aún así, siempre volvemos. Conocemos las reglas y podemos hablar mientras construimos una civilización y tratamos de no morir.

Mientras administraba mi población, me di cuenta de que parte de mi trabajo actual con agentes de IA produce una sensación similar. Ese sentimiento me ayudó a nombrar un problema que he estado viendo: cuando aumenta la capacidad paralela, la coordinación comienza a comer la ventaja que creó.

<figure class="editorial-photo">
  <img src="/assets/images/age-of-empires-ii-vila-coordenacao.jpg" alt="Ciudad de Age of Empires II rodeada de agua, con una fortaleza, edificios abovedados de color turquesa, caballería, aldeanos y onagers distribuidos por las calles." width="1920" height="1080" loading="lazy" decoding="async">
  <figcaption>Más unidades amplían la capacidad de la ciudad y también el trabajo necesario para mantener la economía, la defensa y el movimiento en la misma dirección.</figcaption>
</figure>

## Más unidades cambian el problema

En una partida estándar de AOE2, cada imperio puede ocupar hasta 200 espacios de población, y la interfaz en sí muestra cuando hay aldeanos inactivos. [Documentación oficial del juego](https://www.ageofempires.com/learn-to-play/control-resources-aoe2/) explica estos dos límites porque afectan directamente la economía del juego.

Alcanzar las 200 unidades parece significar más capacidad. En la práctica, 200 unidades mal gestionadas pueden producir menos resultados que 100 bien organizadas. Hay aldeanos parados, unidades militares cruzando el mapa innecesariamente, madera acumulada mientras falta comida y un grupo de caballería atacando solo debido a una orden antigua.

El problema ya no es la producción, se convirtió en coordinación.

Cuando empecé a usar agentes para el desarrollo, el flujo era casi en serie: entregaba una tarea, esperaba y revisaba el resultado. Hoy puedo tener un agente analizando la arquitectura mientras que otro implementa una funcionalidad, un tercero escribe pruebas y otro investiga un error. Ya he descrito esta elección como [separar responsabilidades sin asumir que siempre necesitamos múltiples agentes](/es/tecnologia/un-agente-o-varios-que-cambia-al-separar-responsabilidades/).

Poner a trabajar a múltiples agentes es fácil. Continuar respondiendo claramente quién está haciendo lo que es más difícil. La capacidad paralela no elimina la coordinación; aumenta su necesidad.

## La actividad no es progreso

El botón encontrar aldeano inactivo existe porque una unidad inactiva es capacidad desperdiciada. Con los agentes, me he encontrado con una versión menos visible del mismo problema: el agente puede estar trabajando y aún no producir progreso.

Podría estar leyendo archivos y cambiando código mientras resuelve un problema que no debería existir. Puede comenzar desde una premisa incorrecta, refactorizar un área que otro agente acaba de modificar o producir un documento que nadie necesita.

Esto es más caro que un agente estacionario. Hay consumo de fichas, cambios que deben entenderse y, a veces, trabajo adicional para deshacer el resultado. Así que comencé a prestar menos atención a la cantidad de actividad y más a la dirección: qué decisión apoya la tarea, qué resultado debe producir y cómo sabré cuándo se termina.

## Los grupos de control organizan las funciones

Después de un cierto tamaño de ejército, la selección de unidad por unidad deja de funcionar. La guía del juego en sí recomienda [grupos de control](https://www.ageofempires.com/learn-to-play/match-goals-aoe2/) para recuperar rápidamente los clústeres.

Con los agentes, no quiero pensar que hay ocho ejecuciones simultáneas. Quiero distinguir funciones:

- un flujo explora el problema;
- otros implementos;
- otros valida;
- otro critica el resultado.

Los roles pueden ser manejados por un solo agente o distribuidos entre varios. La separación sirve para explicar entradas, salidas y criterios, no para crear una multitud de procesos independientes.

La especialización también cambia la elección del modelo. Algunas tareas requieren exploración y contexto del producto; otras requieren la ejecución disciplinada de un contrato pequeño. Algunas justifican un modelo más grande; otras pueden resolverse con un modelo más pequeño, más barato y más rápido. La pregunta ya no es “¿cuál es el mejor modelo?” y se convierte en “¿qué composición cumple esta tarea con un coste y riesgo aceptables?”.

## La economía continúa detrás de las unidades

AOE2 no es solo un juego sobre ejércitos. Antes de la caballería, alguien recogía alimentos y oro. Antes del castillo, alguien traía piedra. La producción militar depende de una economía que continúa funcionando mientras la batalla ocupa la pantalla.

Lo que aparece en la interfaz de un agente es la respuesta del modelo, pero hay una economía que soporta la ejecución: contexto, tokens, herramientas, memoria, documentación, infraestructura, APIs, GPU, tiempo de revisión y atención humana. La [ventana de contexto también participa en este costo](/es/tecnologia/la-ventana-de-contexto-tambien-influye-en-el-coste/).

En mi flujo, la atención es el primer recurso a saturar. Puedo iniciar más ejecuciones casi al instante, pero no aumentar el número de decisiones, cambios y resultados que puedo entender y validar a la misma velocidad.

No concluyo de esto que la atención humana será el cuello de botella universal de cualquier sistema con agentes. Es una limitación observada en mi entorno. Para decidir si más ayuda el paralelismo, compararía el tiempo ahorrado en la ejecución con el tiempo dedicado a revisar, reconciliar y corregir los resultados.

## Las buenas órdenes no arreglan todo, pero reducen la ambigüedad

Si selecciono veinte caballeros y hago clic en el lugar equivocado, ejecutarán el orden equivocado con gran disciplina. Los agentes también pueden producir un cambio coherente a partir de una mala premisa.

Por eso he dado más importancia a lo que existe antes de la ejecución:

- [PRD con criterios de problema, alcance y aceptación](/es/tecnologia/prd-md-como-dar-contexto-de-producto-a-los-agentes-de-ia/);
- ADRs que registran decisiones y consecuencias;
- [DESIGN.md con las reglas visuales del producto](/es/tecnologia/design-md-como-dar-memoria-visual-a-los-agentes-de-ia/);
- convenciones de proyectos;
- pruebas y formas de validación;
- habilidades con límites y criterios de finalización.

Estos artefactos funcionan como *orden de construcción* No garantizan un buen resultado, pero reducen el espacio de interpretación y facilitan la identificación de divergencias.

Una habilidad también se parece a un tipo de unidad. No necesito explicar en cada juego que un arquero ataca desde la distancia. Del mismo modo, no quiero reescribir cada tarea como revisar el código, investigar un incidente o actualizar un PRD. [Una habilidad puede empaquetar este contrato de trabajo](/es/tecnologia/las-habilidades-de-ia-son-flujos-reutilizables-no-agentes/), mientras que la solicitud informa el resultado requerido.

## Establecer un límite de población

Si estoy en 200/200 y necesito unidades de asedio, tal vez hay demasiados aldeanos, una composición inadecuada, o unidades viejas que ocupan espacio sin entregar valor.

Empecé a pensar de la misma manera sobre el trabajo paralelo con los agentes. No sé cuál sería el número ideal, y no asumiría que es lo mismo entre proyectos. El límite útil es cognitivo: ¿cuántos cambios puedo supervisar antes de que el coste de la reconciliación sea mayor que la ganancia en el paralelismo?

Antes de empezar otra carrera, comprobaría:

- quién es responsable del resultado;
- qué criterios objetivos y de cumplimiento se registran;
- qué archivos, datos o entornos puede cambiar el agente;
- cuando habrá un punto de revisión;
- qué condición debe detener el trabajo.

Si esas respuestas no son claras, agregar otro agente solo agrega al trabajo en progreso. A veces la decisión apropiada es no abrir una nueva ejecución. Es terminar algo que ya no tiene sentido.

<figure class="editorial-photo">
  <img src="/assets/images/age-of-empires-ii-batalha-coordenacao.jpg" alt="Los ejércitos azules y verdes luchan alrededor de una ciudad amurallada de la Era de los Imperios II, con caballería, infantería y máquinas de asedio cerca de un puente." width="1920" height="1080" loading="lazy" decoding="async">
  <figcaption>Durante la batalla, la actividad es evidente. Órdenes, grupos y prioridades determinan si se convierte en progreso.</figcaption>
</figure>

## De chatbot a RTS

Hace unos años, trabajar con IA significaba principalmente hablar con un chatbot. Mi entorno actual es más como un pequeño sistema operativo que funciona: hay agentes, herramientas, habilidades, contextos, colas, dependencias y resultados que deben integrarse.

En este escenario, escribir un buen mensaje sigue siendo útil, pero no resuelve la orquestación. También necesito distribuir recursos, notar cuellos de botella, interrumpir el trabajo y evitar el control manual de cada unidad.

Elton y yo probablemente seguiremos volviendo a AOE2, hay algo curioso sobre usar [un juego lanzado originalmente en 1999](https://www.ageofempires.com/news/age-of-empires-ii-definitive-edition-update-99311/) para pensar en un cambio reciente en la forma en que construyo software.

Mi siguiente mejora es no poner a trabajar a otro agente. Es mirar una pantalla llena de actividad y aún así poder responder: ¿quién está haciendo qué, por qué y qué ejecución debe detenerse? Si no puedo responder, la población ya ha superado el límite que puedo manejar.
