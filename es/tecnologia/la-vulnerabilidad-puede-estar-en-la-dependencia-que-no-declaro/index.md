# La vulnerabilidad puede estar en una dependencia que no declaraste

Published: 2026-06-11
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/la-vulnerabilidad-puede-estar-en-la-dependencia-que-no-declaro/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/seguranca-dependencias-transitivas/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Seguridad, Python, Dependencias, DevOps, CI/CD

---

La seguridad del software no termina en el código que escribimos, a menudo el riesgo está en una dependencia transitiva: un paquete que no aparece en el archivo principal, sino que entra en la aplicación a través de otra biblioteca.

<figure class="editorial-photo">
  <img src="/assets/images/seguranca-dependencias-transitivas/chain.webp" alt="Los enlaces metálicos entrelazados corren diagonalmente a través del marco, desapareciendo del foco en ambos extremos." width="800" height="600" loading="lazy" decoding="async">
  <figcaption>Una cadena vista de cerca. Toni Lozano / <a href="https://commons.wikimedia.org/wiki/File:Broad_chain_closeup.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

En una auditoría rutinaria con `uv audit`, encontré vulnerabilidades en el ecosistema Python. Estaban presentes en el entorno de producción, aunque no se agregaron directamente a `pyproject.toml`.

## La corrección no requiere nuevo código

El primer impulso podría ser cambiar la aplicación. No era necesario. El ajuste era actualizar, de manera controlada, las versiones resueltas en el archivo de bloqueo, sincronizar el entorno y ejecutar las comprobaciones nuevamente.

El flujo fue:

1. realizar la auditoría e identificar la cadena afectada;
2. actualizar las dependencias transitivas en el archivo de bloqueo;
3. sincronizar el entorno desde este archivo de bloqueo;
4. ejecutar la auditoría de nuevo;
5. ejecutar el conjunto de pruebas;
6. observar el comportamiento de la aplicación antes de realizar el cambio.

En la ejecución que grabé, se analizaron 53 paquetes, la auditoría terminó sin vulnerabilidades activas, y 199 pruebas automatizadas pasaron. Estos números describen ese proyecto y esa ejecución, no una garantía para ninguna aplicación de Python.

## El archivo de bloqueo es parte de la operación

Un archivo de bloqueo no es solo un detalle de reproducibilidad. Registra el árbol que se instalará y le permite revisar el cambio antes de ponerlo en producción. Si cada entorno resuelve las dependencias de manera diferente, el resultado de la auditoría también es difícil de interpretar.

Trataría la cadena como un componente del sistema:

- auditoría periódica y también en caso de cambios relevantes;
- actualización controlada, con diferencias revisables;
- pruebas de regresión después de la actualización;
- generación de artefactos reproducibles;
- que evita la promoción de una vulnerabilidad conocida sin una decisión explícita.

También vale la pena observar el contexto de la alerta. Una vulnerabilidad en una biblioteca puede requerir que una configuración específica sea explotable, pero eso no es razón para ignorar la actualización. Es una razón para documentar el riesgo y decidir con evidencia.

Las dependencias transitivas no son invisibles para el sistema. Solo son invisibles para aquellos que solo miran los archivos escritos directamente por el equipo. La seguridad continua requiere mirar todo el árbol, automatizar la verificación y validar la aplicación después de la remediación.
