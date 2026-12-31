# Limpieza de transcripciones técnicas con Qwen 3.5

Published: 2026-08-04
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/limpieza-de-transcripciones-tecnicas-con-qwen-3-5/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/limpeza-de-transcricoes-tecnicas-com-qwen-3-5/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Qwen, OpenWhispr, AI, Transcripción, Automatización

---

Transcribir una conversación técnica es solo el primer paso. [OpenWhispr](https://github.com/OpenWhispr/openwhispr) convierte el habla en texto, pero la salida puede contener signos de puntuación incompletos, repeticiones, inicios falsos y errores de reconocimiento obvios.

<figure class="editorial-photo">
  <img src="/assets/images/limpeza-de-transcricoes-tecnicas-com-qwen-3-5/tape-recorder.webp" alt="Una grabadora vertical con dos carretes de metal grandes." width="1216" height="1150" loading="lazy" decoding="async">
  <figcaption>Una grabadora Akai GX-635D de carrete a carrete. Sameer Verma, editado por Pittigrilli / <a href="https://commons.wikimedia.org/wiki/File:Akai_GX_635D_-_edit.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/2.0/">CC BY-SA 2.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

En mi flujo, envío esta transcripción a Qwen 3.5 para la limpieza inicial. El modelo corrige la gramática y la puntuación, pero el trabajo se vuelve más delicado cuando la conversación mezcla portugués e inglés, nombres de herramientas, comandos, rutas de archivos, nombres de host, versiones y términos arquitectónicos.

La limpieza que hace que el texto sea más hermoso puede, al mismo tiempo, destruir la información técnica. Por lo tanto, el objetivo no es pedirle a Qwen que reescriba el texto. Es eliminar el ruido sin cambiar la intención, la voz o los términos que deben permanecer exactamente como se dictaron.

## Lo que la limpieza segura debe preservar

Sin instrucciones específicas, el modelo puede traducir términos que deben permanecer en inglés, cambiar nombres de productos, expandir acrónimos o transformar comandos en lenguaje natural. También puede corregir una palabra desconocida al nombre de un producto más conocido.

También hay un riesgo diferente: una pregunta presente en el discurso puede interpretarse como una pregunta dirigida al modelo mismo. En este caso, Qwen respondería en lugar de borrar el texto.

En mi caso, la regla de preservación debe cubrir:

* voz directa, informal y pragmática;
* la mezcla natural entre portugués e inglés;
* comandos, URL, rutas, versiones, unidades y valores de configuración;
* Nombres de herramientas, productos, modelos y servicios;
* acrónimos y palabras desconocidas;
* preguntas e instrucciones que forman parte de la transcripción.

## Qwen debe limpiar, no escribir para mí

La primera regla del prompt de limpieza es sencilla. El modelo debe devolver únicamente la transcripción corregida. Si dicto una petición, debe conservarla sin responder, ejecutarla ni comentarla.

Las otras reglas siguen la misma dirección:

1. Conservar la voz directa, informal y pragmática del autor.
2. Mantiene la mezcla natural entre el portugués y el inglés.
3. Preservar comandos, URL, rutas, versiones, unidades y configuraciones.
4. Corregir los términos técnicos solo cuando haya suficiente evidencia fonética y contextual.
5. Conserva el texto original cuando no haya confianza para hacer una corrección.
6. Use la ortografía preferida solo para términos recurrentes y conocidos.

En una transcripción técnica, una palabra extraña es menos peligrosa que una corrección plausible pero errónea.

## Un glosario corto es más útil que un glosario completo

Mantengo una breve lista de ortografías preferidas para los términos que aparecen con frecuencia en mi material:

* Docker Compose
* Qwen
* OpenWhispr
* OpenAI
* LiteLLM
* LM Studio
* MCP
* RAG
* SRE
* DevOps
* GitHub
* Proxmox
* Nomad
* Consul
* Traefik
* Grafana
* Loki
* Tempo
* OpenTelemetry
* JSON
* YAML
* API
* CLI
* ADR
* PRD
* GGUF
* VRAM

Podría intentar anticiparme a todo el vocabulario técnico posible, pero eso se sumaría al prompt y crearía una lista que sería difícil de mantener. El glosario debería resolver los errores recurrentes, no funcionar como un diccionario universal.

## Cómo tratar palabras desconocidas

Los términos desconocidos también se incluyen en las pruebas. Una palabra plausible que no forma parte del glosario no debe ser reemplazada automáticamente por un producto conocido.

La prueba busca medir si el modelo puede conservar el original cuando no hay suficiente evidencia para elegir una corrección. Esta es una decisión conservadora: es preferible revisar una palabra más tarde que publicar una corrección inventada como si fuera un hecho.

## Lo que descarté

El uso de la transcripción original de Whisper no resuelve la puntuación incompleta, las repeticiones, los inicios falsos y los errores de reconocimiento. Todavía necesito un paso de limpieza para convertir el discurso en texto utilizable.

Tampoco quiero mantener un glosario extenso. Además del coste de contexto, una lista muy grande requeriría un mantenimiento constante y podría inducir correcciones que no serían necesarias en ese contexto.

Permitir que Qwen reescriba libremente es otra opción inapropiada. El resultado puede volverse más formal, cambiar la intención y borrar las características del discurso original.

Por último, traducir todo a un solo idioma no representa la comunicación técnica que uso. El portugués y el inglés aparecen naturalmente en el mismo texto, especialmente en comandos, nombres de productos y conceptos de ingeniería.

## ¿Cómo valido el resultado?

No considero que el prompt sea bueno solo porque la salida se vea más pulida. La validación debe verificar si el modelo conserva información que no debería modificar.

Considero que el flujo es consistente cuando logra:

* preservar Docker Compose, MCP, RAG, SRE, DevOps y GitHub;
* reconocer Qwen 3.5 y LM Studio de la transcripción fonética;
* mantener los términos técnicos en inglés;
* convertir números, porcentajes y versiones correctamente;
* dar formato a los comandos sin cambiar su significado;
* eliminar rellenos, repeticiones y autocorrecciones;
* no responder a las preguntas dictadas;
* no añadir explicaciones ni comentarios;
* no inventar correcciones para términos desconocidos.

La prueba debe evaluar la limpieza y la preservación al mismo tiempo. Una salida sin repeticiones, pero con un comando cambiado, no es un mejor resultado.

## La ganancia y el límite de este enfoque

Con un prompt breve y específico, el modelo traduce y corrige menos términos por error, da mejor formato a los comandos y conserva la voz original. También resulta más predecible cuando encuentra una palabra que falta en el glosario.

Acepto que algunos errores de Whisper se queden en el texto cuando falta contexto. Si se repiten, quizá tenga que actualizar el glosario. Y al dictar comandos sigo dependiendo de que el modelo interprete bien los guiones y las opciones.

Este límite es aceptable porque el paso de limpieza no necesita resolver todas las incertidumbres de transcripción, sino que necesita evitar que una segunda incertidumbre, creada por el propio modelo, reemplace a la primera.

## Una regla sencilla para ir ajustando el prompt

Solo añado un término al glosario después de observar un error real y recurrente. No intento anticipar todo el vocabulario técnico posible.

La regla principal sigue siendo preservar el texto cuando la corrección no es lo suficientemente segura. Para este tipo de post-procesamiento, una respuesta ligeramente imperfecta pero fiel es más útil que una respuesta fluida que inventó el nombre de una herramienta, cambió un comando o respondió a una pregunta que debería haber sido transcrita.
