# Las herramientas de UX no reemplazan el método: elige lo que necesitas aprender

Published: 2023-03-15
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/las-herramientas-de-ux-no-reemplazan-el-metodo-elige-lo-que-necesitas-aprender/
Language: es-ES
Portuguese original: https://www.gpupo.com/artigos/otimizando-a-experiencia-do-usuarioh-taticas-avancadas-e-ferramentas-essenciais-para-quem-esta-comecando/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Producto, UX, Investigación de usuarios

---

Una lista de herramientas de UX se hace vieja rápidamente. Los productos cambian de precio, pierden funcionalidad, se suspenden o ya no cumplen con las reglas de seguridad de una empresa. El problema que el equipo necesita entender generalmente dura más que la herramienta.

<figure class="editorial-photo">
  <img src="/assets/images/otimizando-a-experiencia-do-usuarioh-taticas-avancadas-e-ferramentas-essenciais-para-quem-esta-comecando/eye-tracking.webp" alt="Una cinta para la cabeza sostiene una pequeña cámara frente al ojo de una persona." width="300" height="292" loading="lazy" decoding="async">
  <figcaption>Equipo de seguimiento ocular. Joabro17 de Wikipedia en inglés / <a href="https://commons.wikimedia.org/wiki/File:Eyetracker1.jpg">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:Eyetracker1.jpg#Licensing">dominio público</a>. Copia WebP sin recortar.</figcaption>
</figure>

Por lo tanto, no comenzaría eligiendo entre Figma, una plataforma de análisis, grabación de sesiones o pruebas remotas. Comenzaría con la decisión que debe tomarse y la evidencia que falta.

```text
decisão → pergunta → método → evidência → ferramenta
```

Revertir esta secuencia crea una investigación guiada por lo que el software puede hacer, no por lo que el producto necesita aprender.

## Descubre el problema

Cuando el equipo aún no entiende cómo sucede una tarea, las entrevistas y la observación contextual pueden revelar pasos, restricciones y soluciones improvisadas por las personas.

Preguntas útiles en esta etapa:

* ¿Qué es lo que la persona está tratando de concluir?
* ¿Dónde comienza y termina la tarea fuera de la pantalla?
* ¿Qué herramientas, documentos y personas participan?
* ¿Qué pasa cuando algo falla?
* ¿Qué usuarios no aparecen en los datos actuales?

El resultado esperado no es una colección de opiniones, sino evidencia organizada sobre comportamientos y necesidades. Una hoja de cálculo y un documento compartido pueden ser suficientes para comenzar.

El [GOV.UK Service Manual][1] recomienda elegir las actividades de investigación según la pregunta, fase del servicio, tiempo, costo y acceso a los participantes. Para equipos con poca experiencia, los métodos simples y comprensibles, como entrevistas y pruebas de usabilidad, tienden a ser un punto de partida más operable.

## Prueba una idea antes de programar

Cuando el problema es más claro, un prototipo ayuda a verificar el flujo, el contenido y la jerarquía antes de invertir en la implementación completa.

La fidelidad debe acompañar a la pregunta:

| Pregunta | Suficiente artefacto |
| --- | --- |
| ¿Tiene sentido la secuencia? | Flujo de papel o estructura metálica |
| ¿Entienden las etiquetas? | Prototipo navegable simple |
| ¿Funciona la interacción con un teclado? | Prototipo en código |
| ¿El tiempo de respuesta cambia la tarea? | Implementación cercana al entorno real |

Un prototipo visual de alta fidelidad no responde bien a las preguntas sobre el rendimiento, la integración, el lector de pantalla o el comportamiento de los datos reales. Elegir una alta fidelidad demasiado pronto puede aumentar el coste sin aumentar la evidencia.

## Observar a las personas que realizan tareas

En una prueba de usabilidad moderada, los participantes intentan completar tareas mientras el equipo observa lo que hacen y dónde encuentran dificultades. El objetivo no es preguntar si les gustó la pantalla, sino ver si pueden usarla.

Los [Guía de pruebas moderadas GOV.UK][2] recomienda predefinir las preguntas de investigación, los perfiles de los participantes y las partes del servicio que se evaluarán.

Yo registraría cada sesión de una manera comparable:

```yaml
tarefa:
concluiu: sim | com_ajuda | nao
tempo_aproximado:
erros_observados:
trechos_que_geraram_duvida:
intervencoes_do_moderador:
observacoes:
```

El número de participantes depende del método, la diversidad de la audiencia y la confianza requerida. Repetir automáticamente “cinco usuarios son suficientes” ignora diferentes segmentos, tareas y riesgos.

## Mida el producto en uso

Analytics ayuda a observar el comportamiento agregado: inicio y finalización de tareas, errores, retorno, abandono y tiempo entre pasos. Las grabaciones de sesiones pueden proporcionar más detalles sobre las interacciones, pero también aumentan el riesgo de capturar datos personales o confidenciales.

Antes de instalar una herramienta, definiría:

* qué eventos responden a la pregunta del producto;
* qué campos no deben ser recogidos;
* cómo se tratará el consentimiento y la transparencia;
* quién accederá a los datos;
* ¿Cuánto tiempo se mantendrán?
* cómo se excluirán los entornos interiores y los robots;
* cómo se probará la instrumentación.

Un panel de control completo no compensa los eventos ambiguos. “Haga clic en el botón” dice poco si el equipo no puede vincular el evento a una tarea, estado o resultado.

## Evaluar la accesibilidad desde el principio

Los validadores automáticos encuentran parte de los problemas, como la falta de atributos o algunas combinaciones de contraste. No pueden determinar por sí mismos si un servicio es asequible.

Los [Iniciativa de Accesibilidad Web del W3C][3] Las pruebas con teclados, lectores de pantalla, ampliación, diferentes dispositivos y personas con discapacidades agregan evidencia de que un escaneo automático no produce resultados.

La accesibilidad también cambia la elección de la herramienta de creación de prototipos y de investigación. Si el prototipo no funciona con la tecnología de asistencia utilizada por el participante, la prueba está evaluando el límite del prototipo, no necesariamente la solución propuesta.

## Elige la herramienta después del método

Con la pregunta y el método definidos, compararía las herramientas por criterios operativos:

| Criterio | Pregunta de decisión |
| --- | --- |
| Acceso | ¿Pueden los participantes y el personal usarlo sin barreras? |
| Privacidad | ¿Qué datos recopila, procesa y retiene la herramienta? |
| Integración | ¿Funciona con artefactos y entornos existentes? |
| Exportar | ¿Se pueden extraer los datos en un formato utilizable? |
| Permisos | ¿Es posible separar a quienes investigan, observan y administran? |
| Coste total | ¿Se ajustan a la ley las licencias, el reclutamiento, la capacitación y las operaciones? |
| Accesibilidad | ¿La herramienta le permite incluir personas relevantes y tecnologías de asistencia? |
| Continuidad | ¿Puede el equipo migrar si el producto cambia o está cerrado? |

Esta tabla explica por qué no existe una herramienta “esencial” para cada equipo. Una plataforma completa puede ser adecuada para la investigación continua en múltiples países y excesiva para validar el flujo de un producto nacional.

## Un pequeño flujo para comenzar

Para un equipo que aún no tiene práctica de UX, comenzaría con un ciclo corto:

1. Elige una pregunta que bloquee la decisión de un producto.
2. Identifica qué personas están experimentando esa situación.
3. Seleccione el método más simple capaz de producir evidencia.
4. Preparar el guión, la tarea o el prototipo.
5. Registrar el consentimiento y proteger los datos recopilados.
6. Realizar investigaciones y separar la observación de la interpretación.
7. Decidir qué cambios y qué preguntas permanecen abiertas.

El artefacto final podría ser una decisión de no construir, un cambio de contenido, un nuevo evento de análisis u otra ronda de investigación. Producir muchas pantallas no es una medida de avance.

## Lo que salió de la versión anterior

La primera versión de este artículo enumera veinte herramientas y atribuye el éxito de Spotify, Netflix, Slack, Airbnb y Nubank a prácticas de UX sin presentar fuentes ni aislar otros factores. Estos ejemplos han sido eliminados.

Los casos de negocios pueden ser útiles cuando presentan contexto, decisión, métricas y limitaciones. Solo los nombres conocidos otorgan autoridad al argumento.

Para la siguiente pregunta de UX, escribiría primero la decisión y la evidencia faltante. Si una herramienta no mejora la capacidad de responder esa pregunta, no es esencial para ese trabajo.

[1]: https://www.gov.uk/service-manual/user-research/plan-user-research-for-your-service "Planee la investigación del usuario para su servicio — GOV.UK"
[2]: https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing "Usando pruebas de usabilidad moderadas — GOV.UK"
[3]: https://www.w3.org/WAI/test-evaluate/ "Evaluación de la accesibilidad web - W3C"
