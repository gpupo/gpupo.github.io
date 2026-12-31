# Cómo uso DeepSWE para elegir entre Luna, Terra y Sol en Codex

Published: 2026-08-03
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/deepswe-y-elegir-entre-luna-terra-y-sol-en-codex/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/deepswe-escolha-pratica-luna-terra-sol-codex/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: AI, Codex, DeepSWE, Agentes, Desarrollo, Puntos de referencia

---

Elegir un modelo de IA para el desarrollo de software no solo debe depender del marketing, el tamaño del modelo o cómo se siente después de una buena respuesta. En el trabajo diario, tres factores son los más importantes:

- capacidad para completar tareas reales
- coste por ejecución;
- complejidad y riesgo del proyecto.

[DeepSWE](https://deepswe.datacurve.ai/) proporciona una señal de capacidad externa para los agentes de ingeniería de software. El [artículo de referencia](https://arxiv.org/abs/2607.07946) y [panel de resultados](https://deepswe.datacurve.ai/) me ayudan a combinar esta señal con el contexto de cada proyecto para elegir entre los perfiles Luna, Terra y Sol que uso en Codex.

La cuestión práctica no es qué perfil gana en una situación dada, sino cuándo la capacidad adicional de un perfil más caro hace que valga la pena invertir.

## ¿Qué mide DeepSWE?

DeepSWE evalúa a los agentes en tareas que están más cerca del desarrollo diario: comprender los repositorios existentes, modificar múltiples archivos, corregir comportamientos e implementar características que necesitan someterse a comprobaciones automatizadas.

[El documento de Benchmark](https://arxiv.org/abs/2607.07946) describe 113 tareas originales, repartidas en 91 repositorios activos y cinco idiomas: TypeScript, Go, Python, JavaScript y Rust. Las soluciones de referencia modifican, en promedio, siete archivos y agregan aproximadamente 668 líneas de código.

Las tareas y comprobaciones están disponibles en el [DeepSWE repository](https://github.com/datacurve-ai/deep-swe). Esta estructura hace que el punto de referencia sea más informativo que los ejercicios de implementación aislados. El agente necesita navegar por la base de código, comprender las dependencias, decidir dónde cambiar el sistema y completar la tarea sin romper el comportamiento existente.

El resultado sigue siendo una medida de referencia, no sustituye a las pruebas en nuestro propio repositorio, pero ayuda a evitar tomar una decisión basada únicamente en la impresión subjetiva.

## Resultados observados en los perfiles de Codex

Estos son los resultados que estoy usando para comparar los perfiles en Codex:

| Perfil | Resultados en DeepSWE | Costo promedio por tarea |
| --- | ---: | ---: |
| Sol, `gpt-5.6-sol[max]` | 73% | US$8.39 |
| Terra, `gpt-5.6-terra[max]` | 70% | US$3.96 |
| Luna, `gpt-5.6-luna[max]` | 67% | US$0,61 |

Los costes son promedios de la ejecución utilizada en esta comparación. No deben interpretarse como un precio universal para el modelo, porque el esfuerzo de razonamiento, el harness, el proveedor y la configuración pueden cambiar el valor final.

Todos los resultados de la tabla utilizan el esfuerzo `max`. Comparan modelos bajo esta configuración, no la experiencia estándar del Codex. [La guía oficial](https://learn.chatgpt.com/docs/models.md) recomienda comenzar con Sol cuando se tenga dudas y usar el menor esfuerzo que produzca el resultado requerido. Por lo tanto, el punto de referencia por sí solo no determina cuál debe ser el modelo inicial en el trabajo diario.

La diferencia de rendimiento es relativamente pequeña: seis puntos porcentuales separan Luna y Sol. El coste cambia mucho más. Sol cuesta más de 13 veces el valor promedio de Luna, mientras que Terra cuesta menos de la mitad del Sol y está a solo tres puntos porcentuales por detrás en el resultado.

Este rango sugiere una política de enrutamiento. El perfil más caro debería aparecer cuando la tarea requiere su capacidad, no por defecto.

<figure class="editorial-photo">
  <img src="/assets/images/deepswe-score-vs-cost.png" alt="DeepSWE puntúa contra el coste promedio por tarea." width="1031" height="658" loading="lazy" decoding="async">
  <figcaption>Puntuación versus coste medio por tarea de <a href="https://deepswe.datacurve.ai/">El panel de control DeepSWE de Datacurve</a>.</figcaption>
</figure>

<figure class="editorial-photo">
  <img src="/assets/images/deepswe-score-vs-agent-steps.png" alt="DeepSWE puntúa frente a los pasos promedio de los agentes por tarea." width="1031" height="658" loading="lazy" decoding="async">
  <figcaption>Puntuación versus promedio de pasos de agente por tarea de <a href="https://deepswe.datacurve.ai/">El panel de control DeepSWE de Datacurve</a>.</figcaption>
</figure>

## Cómo usaría cada perfil

### Luna: velocidad, volumen y exploración

Luna es el perfil de menor costo. Un resultado del 67% muestra que puede resolver una parte relevante de las tareas de referencia, a pesar de que cuesta US $ 0.61 por ejecución en esta comparación.

Empiezo con Luna en actividades como:

- explorar una base de código;
- generar documentación;
- crear pruebas iniciales;
- realizar cambios repetitivos;
- investigar alternativas;
- preparar una primera implementación.

Este perfil también tiene sentido en proyectos experimentales o tareas de bajo riesgo donde múltiples intentos ayudan a encontrar la solución.

Luna no tiene que ser el mejor perfil absoluto. Debe ser suficiente para hacer el trabajo cuando el costo, la velocidad y el volumen de ejecuciones importan más que la tasa de éxito más alta posible en un solo intento.

### Terra: Punto de partida orientado a los costos

Terra es el perfil más equilibrado en esta comparación. Logra un 70% en DeepSWE, tres puntos por debajo de Sol, con un coste promedio de $ 3.96 por tarea.

Lo usaría como punto de partida para:

- implementar funcionalidades;
- corregir errores;
- crear integraciones;
- modificar varios archivos;
- trabajar sobre bases existentes;
- realizar refactorizaciones de complejidad moderada.

Terra ocupa el espacio entre economía y capacidad, y tiende a ser una opción más apropiada para el desarrollo diario de alta frecuencia, cuando pagar el coste más alto en cada carrera no produce un rendimiento proporcional.

Un perfil estándar no necesita superar todos los puntos de referencia, sino que debe ofrecer una relación consistente entre el resultado, el coste y la cantidad de uso.

### Sol: capacidad máxima para tareas críticas

Sol lidera esta comparación con el 73%, pero cuesta $8.39 por tarea. Yo deliberadamente lo activaría en situaciones como:

- los insectos son difíciles de reproducir;
- cambios arquitectónicos;
- refactorizaciones importantes;
- migraciones;
- cambios en los componentes críticos;
- tareas con altos costes de falla;
- problemas que no progresaron con perfiles más pequeños.

Una pequeña diferencia en la tasa de finalización puede justificar el coste cuando una implementación incorrecta requiere horas de revisión, interrumpe una operación o introduce un problema difícil de detectar.

El riesgo está en convertir esta excepción en un estándar. Usar Sol en cada cambio simple aumenta el coste sin necesariamente mejorar el resultado.

## El benchmark no cuenta toda la historia

DeepSWE utiliza un harness común, el `mini-swe-agent`, con tareas y condiciones estandarizadas. Los agentes trabajan principalmente con acceso a Bash, lo que les permite comparar resultados de forma común.

Esta estandarización es una ventaja para el benchmark, pero deja fuera parte del contexto de un proyecto real. En mi uso de Codex, un agente puede recibir:

- archivos `AGENTS.md`;
- habilidades específicas;
- instrucciones por repositorio;
- herramientas auxiliares;
- convenciones arquitectónicas;
- comandos de validación;
- documentación de dominio;
- diferentes niveles de razonamiento.

Estos elementos pueden cambiar enormemente el resultado. Un perfil más pequeño, con un contexto bien estructurado y validaciones disponibles, puede superar a un perfil más grande que funciona sin la orientación suficiente. Del mismo modo, un perfil avanzado no puede arreglar un proyecto por sí solo sin pruebas, documentación o criterios de finalización claros.

El benchmark mide la capacidad relativa bajo una configuración controlada. La configuración del proyecto determina qué cantidad de esta capacidad se utilizará.

## Una política simple de elección

Mi regla de partida, guiada por el coste observado en esta comparación, es:

> Luna para explorar. Terra para ejecutar. Sol para desbloquear.

Una tarea puede comenzar en Luna. Si la implementación no avanza, puede migrar a Terra. Si el problema persiste o involucra una decisión crítica, Sol se convierte en una alternativa justificable.

Esta escala evita pagar por el perfil más alto antes de entender el problema. También crea una señal operativa: la frecuencia con la que se debe plantear una tarea muestra dónde el proyecto puede estar mal documentado, no probado o ser más complejo de lo estimado.

Esta es mi política, no el estándar universal de Codex. Yo lo trataría como una hipótesis hasta que compare los modelos y los niveles de esfuerzo con tareas reales en el propio repositorio.

## Convertir la elección en una decisión de ingeniería

Antes de comenzar una tarea, me gustaría hacer estas preguntas:

1. ¿Es el trabajo exploratorio o va directamente a la producción?
2. ¿La tarea implica arquitectura, migración o múltiples componentes?
3. ¿El repositorio tiene pruebas confiables y comandos de validación claros?
4. ¿Cuál es el coste de una implementación incorrecta?
5. ¿La tarea se realizará muchas veces o solo una vez?
6. ¿Necesitará el agente modificar algunos archivos o una gran parte del sistema?

Las respuestas guían el punto de partida:

| Situación | Inicio perfil | Motivo |
| --- | --- | --- |
| Exploración, documentación y tareas repetitivas | Luna | Más intentos de bajo costo |
| Características, errores y mantenimiento diario | Terra | Equilibrio entre capacidad y coste |
| Arquitectura, migración y alto riesgo | Sol | Mayor probabilidad de completar una tarea crítica |

Esta política no necesita ser corregida. Registraría el perfil utilizado, el costo, el resultado de la validación y la necesidad de revisión. Después de algunas tareas, estos datos le permiten ajustar los límites en función del proyecto en sí.

## Conclusión

DeepSWE por sí sola no responde qué perfil debemos usar, sino que proporciona una referencia externa para comparar la capacidad y el costo, mientras que el contexto del proyecto define cuánta de esa capacidad se necesita.

Con los resultados observados, Terra es mi hipótesis inicial para el trabajo diario cuando el coste pesa en la decisión. Luna puede tener más sentido para la exploración, el volumen y las tareas de bajo riesgo. Sol sigue disponible para la complejidad, los obstáculos y las consecuencias que justifican el coste adicional.

Si hoy estuviera comenzando un proyecto con esta política de costos, probaría Terra como punto de partida, enviaría tareas exploratorias a Luna y escalaría a Sol cuando las pruebas, el riesgo o la complejidad muestren que esto es necesario. Otro equipo podría comenzar con Sol y reducir el modelo o el esfuerzo más adelante. El siguiente paso sería medir el coste y los resultados en el repositorio mismo, porque es esta evidencia la que transforma el punto de referencia en una decisión útil.
