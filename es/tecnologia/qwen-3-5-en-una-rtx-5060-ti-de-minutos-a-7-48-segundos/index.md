# Qwen 3.5 en una RTX 5060 Ti: de minutos a 7,48 segundos

Published: 2026-08-02
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/qwen-3-5-en-una-rtx-5060-ti-de-minutos-a-7-48-segundos/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/qwen-3-5-rtx-5060-ti-7-48-segundos/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-15
Tags: LLMs, IA local, Puntos de referencia, Hardware, AI

---

Quería saber si Qwen 3.5 9B ya respondía lo bastante rápido como para usarlo en local de forma interactiva. En las primeras pruebas, cada ejecución de mi suite `standard` tardaba entre 376 y 1.119 segundos. En la más reciente, con una RTX 5060 Ti, terminó en **7,48 segundos** y superó las tres pruebas con validación automática.

La ronda más reciente utilizó el modelo `qwen/qwen3.5-9b` en un servicio compatible con API OpenAI, identificado en el benchmark **qwen3.5 RTX 5060ti**.

Mi suite `standard` tiene cinco tareas:

- conocimiento general;
- cumplimiento de las instrucciones;
- razonamiento lógico;
- generación de código;
- resumen técnico.

Tres tareas tienen criterios automáticos. Las otras dos se registran para una evaluación cualitativa. En este texto, comparo este resultado con ejecuciones anteriores y otros modelos, sin tratarlo como una comparación controlada de GPUs.

<figure class="editorial-photo">
  <a href="https://commons.wikimedia.org/wiki/File:Nvidia_GeForce_RTX_5060_Ti_16GB,_PNY_Overclocked_Dual_Fan,_front.jpg">
    <img src="/assets/images/referencias-wikipedia/rtx-5060-ti.jpg" alt="Tarjeta gráfica Nvidia GeForce RTX 5060 Ti de PNY, con dos ventiladores y conector PCIe, sobre fondo claro." width="1400" height="933" loading="lazy" decoding="async">
  </a>
  <figcaption>Una copia de la GeForce RTX 5060 Ti de 16 GB, en la versión PNY. Foto de referencia del hardware, no un registro de la máquina utilizada en el benchmark. Autor: FreeMediaKid!. <a href="https://commons.wikimedia.org/wiki/File:Nvidia_GeForce_RTX_5060_Ti_16GB,_PNY_Overclocked_Dual_Fan,_front.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a>. Copia optimizada.</figcaption>
</figure>

## La ejecución de 7,48 segundos

El modelo procesó 271 tokens de entrada y produjo 354 tokens de respuesta.

| Métrica | Resultado |
|---|---:|
| Tiempo total | **7,48 s** |
| Pruebas automáticas superadas | **3 de 3** |
| Pruebas automáticas fallidas | **0** |
| Tokens de entrada | 271 |
| Tokens de respuesta | 354 |

Las respuestas siguieron siendo objetivas. El modelo respondió `SIM` en la prueba de cumplimiento de instrucciones estrictas, resolvió correctamente el problema lógico y produjo una implementación operativa de la secuencia de Fibonacci.

En las dos pruebas sin validación automática, las respuestas sobre Alan Turing y Kubernetes fueron cortas y coherentes.

## Desde varios minutos hasta unos pocos segundos

La primera ejecución de la suite `standard` que registré con Qwen 3.5 9B duró **687,92 segundos**. El modelo superó dos pruebas y falló una. Tras ampliar el tiempo de espera, superó las tres, pero aún tardaba entre **376 y 1.119 segundos** y generaba miles de tokens.

El primer gran cambio llegó al desactivar el modo de razonamiento (`thinking`). El tiempo bajó a **20,73 segundos** y el modelo siguió superando las tres pruebas. En la ejecución con la RTX 5060 Ti bajó a **7,48 segundos**.

| Configuración | Tiempo | Pruebas superadas/fallidas | Tokens de respuesta |
|---|---:|:---:|---:|
| Qwen 3.5 9B — primera ejecución | 687,92 s | 2/1 | 2.325 |
| Qwen 3.5 9B — mejor ejecución anterior con el tiempo de espera ampliado | 376,08 s | 3/0 | 12.293 |
| Qwen 3.5 9B — sin `thinking` | 20,73 s | 3/0 | 442 |
| **Qwen 3.5 9B — RTX 5060 Ti** | **7,48 s** | **3/0** | **354** |

La nueva ejecución fue unas **50 veces más rápida** que la mejor de las anteriores con el tiempo de espera ampliado. Frente a la prueba sin `thinking`, fue unas **2,8 veces más rápida** y generó alrededor de un 20 % menos de tokens de respuesta.

## Comparación con otros modelos

Fue el menor tiempo que registré en el repositorio del benchmark entre las ejecuciones de la suite `standard` que superaron las tres pruebas automáticas.

| Modelo o configuración | Tiempo | Pruebas superadas/fallidas | Tokens de respuesta |
|---|---:|:---:|---:|
| **Qwen 3.5 9B — RTX 5060 Ti** | **7,48 s** | **3/0** | **354** |
| MiMo v2.5 optimizado | 19,62 s | 3/0 | 734 |
| Qwen 3.5 9B sin `thinking` | 20,73 s | 3/0 | 442 |
| Gemma 4 12B — mejor ejecución | 158,21 s | 3/0 | 3.096 |
| Qwen 3.5 4B — mejor ejecución | 190,65 s | 3/0 | 10.005 |

En esta comparación, Qwen en la RTX 5060 Ti fue unas **2,6 veces más rápido** que MiMo v2.5 optimizado y **21 veces más rápido** que en la mejor ejecución de Gemma 4 12B. Solo comparo ejecuciones de la misma suite que superaron las tres pruebas automáticas.

## La ganancia vino del sistema de inferencia completo

Los números reflejan el sistema de inferencia completo, no solo el modelo. La reducción simultánea en tiempo y número de tokens refuerza algo que he observado en las pruebas: la configuración de generación, la plantilla de chat, el modo de razonamiento y el servidor de inferencia pueden ser tan importantes como el hardware.

El aumento del tiempo de espera resolvió la finalización de las primeras rondas, pero no resolvió la eficiencia. El modelo llegó a la respuesta correcta mientras producía cadenas muy largas. El salto posterior vino de respuestas más controladas y una infraestructura capaz de entregarlas con baja latencia.

## Qué puedo concluir de estas mediciones

Cambiaron las fechas, los servicios y las configuraciones entre ejecuciones. El identificador de la última menciona la RTX 5060 Ti, pero para comparar las GPU en condiciones controladas me faltan varios datos que el benchmark todavía no recoge automáticamente.

- controlador y backend de inferencia;
- cuantización;
- consumo de VRAM;
- tokens por segundo;
- latencia del primer token;
- potencia eléctrica;
- estado de caché.

El número de tokens de entrada también varía entre ejecuciones, lo que apunta a diferencias en la plantilla o la tokenización. Puedo comparar cómo respondió cada configuración, pero no aislar el efecto de la GPU.

Para comparar el hardware repetiría la suite con el mismo modelo, cuantización, servidor, plantilla, parámetros de generación y estado de la caché.

## Qué cambia para mi uso

Con un tiempo de **7,48 segundos** y las tres pruebas automáticas superadas, ya puedo plantearme usar Qwen 3.5 9B en tareas interactivas locales.

Antes de elegir entre GPU, también mediría los tokens por segundo, la latencia hasta el primer token, la memoria y el consumo eléctrico.

Por ahora, los **7,48 segundos** me dicen qué puedo esperar de la configuración que probé. Sigue abierta la pregunta de cuánto aportó la RTX 5060 Ti por sí sola.
