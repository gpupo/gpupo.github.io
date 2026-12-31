# Cómo dan estructura las restricciones al trabajo con modelos de lenguaje

Published: 2026-04-16
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/el-nuevo-andamio-de-llm-esta-hecho-de-restricciones/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/scaffolding-de-restricoes-para-llms/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: LLM, AI, Desarrollo, Ingeniería, Calidad

---

En el desarrollo tradicional, el andamiaje suele significar crear la estructura inicial de una aplicación. En los flujos de trabajo con LLM, la estructura que más importa puede ser diferente: limitar el espacio de solución para que el modelo no invente más de lo necesario.

<figure class="editorial-photo">
  <img src="/assets/images/scaffolding-de-restricoes-para-llms/scaffolding.webp" alt="El andamio cubre la fachada de un edificio de esquina." width="768" height="1024" loading="lazy" decoding="async">
  <figcaption>Un andamio de tres niveles. Felalo / <a href="https://commons.wikimedia.org/wiki/File:Andamio_de_tres_cuerpos_de_Aneur.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

Este cambio nació de un problema práctico, la misma habilidad que permite al modelo encontrar un nuevo enfoque también puede producir un cambio inesperado, una dependencia innecesaria o una afirmación sin fundamento.

## La restricción no es una falta de capacidad

Un flujo de trabajo fiable explica:

- qué archivos se pueden cambiar;
- qué herramientas están disponibles;
- qué formato debe tener el resultado;
- qué estándares arquitectónicos deben preservarse;
- que los comandos validan la conclusión;
- cuando el agente debe parar y pedir ayuda.

Plantillas, `AGENTS.md`, esquemas, pruebas y comandos de validación forman una especie de rastro. El modelo todavía puede razonar, pero no necesita redescubrir toda la estructura del proyecto con cada tarea.

## El riesgo de restringir demasiado

La previsibilidad tiene valor, especialmente en un entorno corporativo. Pero una organización que convierte cada tarea en una secuencia rígida puede perder la posibilidad de encontrar una mejor solución.

Separaría dos formas de trabajar. En modo exploratorio, el agente puede proponer alternativas y exponer incertidumbres. En modo de ejecución, la solución debe respetar contratos, permisos y pruebas. Mezclar los dos hace que el equipo exija creatividad cuando necesitan consistencia, o bloquee el descubrimiento cuando aún no conocen el problema.

También hay un riesgo a largo plazo: si el equipo acepta todas las sugerencias filtradas por plantillas sin entender el motivo de las restricciones, pierden el repertorio para reconocer una excepción importante. La automatización ayuda a estandarizar, pero no reemplaza la capacitación técnica.

## Un ciclo que usaría

1. explorar las posibilidades con límites claros;
2. elegir un enfoque y registrar las suposiciones;
3. transformar la decisión en una plantilla, prueba o regla;
4. realizar con herramientas limitadas;
5. revisar los casos en que el estándar no era suficiente.

El objetivo no es eliminar todo lo nuevo. Es decidir dónde se desea y dónde representa un riesgo. Para este tipo de flujo, las restricciones bien diseñadas pueden reducir la repetición, mientras que un espacio exploratorio permite cuestionar el patrón cuando el problema aún no está bien definido.
