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
Tags: LLMs, Local AI, Puntos de referencia, Hardware, AI

---

Quería saber si Qwen 3.5 9B podría pasar de ser solo un experimento a ser utilizable para la interacción local. `standard` En la última ronda, con una RTX 5060 Ti, el modelo terminó en un segundo. **7.48 segundos** y pasó las tres pruebas con validación automática.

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

## Segunda ronda de 7.48

El modelo procesó 271 tokens de entrada y produjo 354 tokens de respuesta.

| Métrica | Resultado |
|---|---:|
| Tiempo total | **7.48 s** |
| Pruebas con criterios aprobados | **3 de 3** |
| Pruebas con criterios fallidos | **0** |
| Tokens rápidos | 271 |
| Tokens de respuesta | 354 |

Las respuestas siguieron siendo objetivas. El modelo respondió `SIM` en la prueba de cumplimiento de instrucciones estrictas, resolvió correctamente el problema lógico y produjo una implementación operativa de la secuencia de Fibonacci.

En las dos pruebas sin validación automática, las respuestas sobre Alan Turing y Kubernetes fueron cortas y coherentes.

## Desde varios minutos hasta unos pocos segundos

El primero `standard` punto de referencia que registré para Qwen 3.5 9B tomó **687.92 segundos**, Luego, aumentando el tiempo de espera, el modelo pasó los tres criterios, pero aún así tomó entre **376 y 1.119 segundos** y produjo miles de fichas.

Deshabilitar el modo de razonamiento (`thinking`) fue el primer gran salto: **20.73 segundos**, Correr en la RTX 5060 Ti dejó caer el tiempo de nuevo, ahora a la derecha. **7.48 segundos**.

| Configuración | Clima | Approved/failed | Tokens de respuesta |
|---|---:|:---:|---:|
| Qwen 3.5 9B first primera ronda | 687.92 s | 2/1 | 2,325 |
| Qwen 3.5 9B best mejor ronda anterior con tiempo de espera | 376.08 s | 3/0 | 12,293 |
| Qwen 3.5 9B — sin `thinking` | 20.73 s | 3/0 | 442 |
| **Qwen 3.5 9B — RTX 5060 Ti** | **7.48 s** | **3/0** | **354** |

En comparación con la mejor ejecución anterior de Qwen 9B con tiempo de espera, la nueva ejecución fue aproximadamente igual a la anterior. **50 veces más rápido**. Incluso contra la configuración sin `thinking`, Lo que ya era mucho más eficiente, se trataba de **2.8 veces más rápido** y produjo aproximadamente un 20% menos de tokens de respuesta.

## Comparación con otros modelos

Este fue también el tiempo más corto entre `standard` se ejecuta con tres pases registrados en el repositorio de referencia.

| Modelo o configuración | Clima | Approved/failed | Tokens de respuesta |
|---|---:|:---:|---:|
| **Qwen 3.5 9B — RTX 5060 Ti** | **7.48 s** | **3/0** | **354** |
| MiMo v2.5 optimizado | 19.62 s | 3/0 | 734 |
| Qwen 3.5 9B sin `thinking` | 20.73 s | 3/0 | 442 |
| Gemma 4 12B best mejor ronda | 158.21s | 3/0 | 3,096 |
| Qwen 3.5 4B best mejor ronda | 190.65 s | 3/0 | 10,005 |

En este corte, Qwen en la RTX 5060 Ti era aproximadamente **2,6 veces más rápido** miMo v2.5 optimizado y **21 veces más rápido** que la mejor carrera registrada de la Gemma 4 12B. Solo estoy comparando carreras de la misma suite que pasan los tres criterios automáticos.

## La ganancia vino del sistema de inferencia completo

Los números reflejan el sistema de inferencia completo, no solo el modelo. La reducción simultánea en tiempo y número de tokens refuerza algo que he observado en las pruebas: la configuración de generación, la plantilla de chat, el modo de razonamiento y el servidor de inferencia pueden ser tan importantes como el hardware.

El aumento del tiempo de espera resolvió la finalización de las primeras rondas, pero no resolvió la eficiencia. El modelo llegó a la respuesta correcta mientras producía cadenas muy largas. El salto posterior vino de respuestas más controladas y una infraestructura capaz de entregarlas con baja latencia.

## Lo que esta prueba no prueba

Esto no es un punto de referencia de GPU controlado. Las rondas tuvieron lugar en diferentes fechas, servicios y configuraciones. El ID de ejecución registra el RTX 5060 Ti, pero el punto de referencia aún no lo recopila automáticamente:

- conductor y backend de inferencia;
- cuantificación;
- Consumo de VRAM;
- fichas por segundo;
- latencia del primer token;
- energía eléctrica;
- estado de caché.

El número total de tokens de solicitud también varía entre algunas rondas, lo que indica diferencias en la plantilla o la tokenización. Puedo comparar la experiencia observada en cada configuración, pero no atribuir toda la ganancia únicamente a la GPU.

Una comparación rigurosa de hardware debe repetir cada ronda con el mismo modelo, cuantificación, servidor, plantilla, parámetros de generación y estado de caché. También necesita registrar el rendimiento, la primera latencia de token, la memoria y el consumo de energía.

## Lo que queda de este experimento

Para mi uso, completar la suite en **7.48 segundos**, pasando las tres pruebas de criterios, hace que Qwen 3.5 9B sea viable para tareas locales e interactivas.

Antes de comparar GPUs, repetiría la suite manteniendo constante el modelo, la cuantificación, el servidor, la plantilla, los parámetros de generación y el estado de caché. También registraría tokens por segundo, la primera latencia de token, la memoria y el consumo de energía.

Por ahora, trato el **7.48 segundos** como resultado operativo: muestra que esta configuración hizo que el Qwen 3.5 9B fuera adecuado para la interacción local, pero no prueba que el RTX 5060 Ti solo explique toda la ganancia.
