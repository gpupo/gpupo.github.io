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

Una biblioteca puede instalar otros paquetes. Esas dependencias transitivas pueden introducir vulnerabilidades aunque sus nombres no figuren en la lista principal de dependencias del proyecto.

<figure class="editorial-photo">
  <img src="/assets/images/seguranca-dependencias-transitivas/chain.webp" alt="Los enlaces metálicos entrelazados corren diagonalmente a través del marco, desapareciendo del foco en ambos extremos." width="800" height="600" loading="lazy" decoding="async">
  <figcaption>Una cadena vista de cerca. Toni Lozano / <a href="https://commons.wikimedia.org/wiki/File:Broad_chain_closeup.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

En una comprobación rutinaria con `uv audit` encontré en producción paquetes de Python vulnerables que no había incluido directamente en `pyproject.toml`.

## Cómo lo corregí sin escribir código nuevo
{: id="la-corrección-no-requiere-nuevo-código"}

Pude dejar intacto el código de la aplicación. Actualicé de forma controlada las versiones del archivo de bloqueo, sincronicé el entorno y repetí las comprobaciones.

El flujo fue:

1. realizar la auditoría e identificar la cadena afectada;
2. actualizar las dependencias transitivas en el archivo de bloqueo;
3. sincronizar el entorno desde este archivo de bloqueo;
4. ejecutar la auditoría de nuevo;
5. ejecutar el conjunto de pruebas;
6. observar el comportamiento de la aplicación antes de desplegar la actualización.

En la ejecución que documenté, la auditoría analizó 53 paquetes y no detectó vulnerabilidades activas. Las 199 pruebas automatizadas pasaron. Estos resultados corresponden a esa ejecución y a ese proyecto.

## El archivo de bloqueo es parte de la operación

Un archivo de bloqueo no es solo un detalle de reproducibilidad. Registra el árbol que se instalará y permite revisar el cambio antes de ponerlo en producción. Si cada entorno resuelve las dependencias de manera diferente, el resultado de la auditoría también es difícil de interpretar.

Trataría la cadena como un componente del sistema:

- auditoría periódica y también en caso de cambios relevantes;
- actualización controlada, con diferencias revisables;
- pruebas de regresión después de la actualización;
- generación de artefactos reproducibles;
- un pipeline que impida desplegar una versión con una vulnerabilidad conocida sin una decisión explícita.

Conviene comprobar en qué condiciones afecta el problema a la aplicación. Si la vulnerabilidad requiere una configuración concreta, documentaría el riesgo antes de decidir cómo proceder con la actualización.

Si solo revisamos los archivos que escribe el equipo, dejamos fuera parte de lo que se ejecuta en producción. Automatizaría la revisión de todo el árbol de dependencias y probaría la aplicación después de cada corrección.
