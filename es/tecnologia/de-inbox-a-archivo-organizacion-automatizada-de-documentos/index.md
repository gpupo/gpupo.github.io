# De INBOX a archivo: organización automatizada de documentos

Published: 2026-06-08
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/de-inbox-a-archivo-organizacion-automatizada-de-documentos/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/automacao-de-documentos-no-inbox/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Automatización, AI, OCR, Documentos, Homelab

---

Una carpeta de entrada llena de archivos PDF e imágenes convierte tareas simples en trabajo recurrente: abrir el archivo, averiguar qué es, elegir un nombre, decidir el destino e intentar recordar si ya ha sido procesado.

<figure class="editorial-photo">
  <img src="/assets/images/automacao-de-documentos-no-inbox/filing-cabinet.webp" alt="Dos armarios metálicos altos tienen cajones con portaetiquetas." width="242" height="322" loading="lazy" decoding="async">
  <figcaption>Archivo de documentos. Atribuido a Verloren Hoop~commonswiki / <a href="https://commons.wikimedia.org/wiki/File:Metal_File_Cabinet.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

Monté un pequeño flujo para automatizar esa rutina. Extrae el contenido, identifica el tipo de documento, propone un nombre con los datos relevantes y mueve el archivo a su destino. También genera una versión en Markdown para poder buscar en el texto y consultar el historial.

## Cómo proceso cada documento

El archivo pasa por estas etapas.

```text
entrada → enriquecimiento → clasificación → nombre → destino → historial
```

Cada paso tiene una responsabilidad diferente:

- el OCR convierte la imagen en texto;
- los conversores extraen el contenido de los PDF;
- las reglas tratan con formatos conocidos y archivos protegidos por contraseña;
- un modelo local interpreta el contenido y propone metadatos;
- el sistema mueve el original al destino;
- Markdown conserva una copia que se puede buscar para la auditoría.

En un PDF grande se puede limitar el número de páginas procesadas para reducir el coste y la probabilidad de fallo. Las órdenes de pago brasileñas (boletos), los justificantes, las facturas, las pólizas y los extractos siguen el mismo recorrido, aunque las reglas de clasificación pueden variar.

## Qué puede comprobar el código antes de recurrir a la IA

Puedo comprobar por código la extensión del archivo, su tamaño, la suma de comprobación, los patrones conocidos y el estado del procesamiento. Reservaría el modelo para las decisiones que requieren interpretar el contenido.

Por ejemplo, usaría la IA para reconocer una factura, extraer una fecha o sugerir un nombre comprensible. Aun así, guardaría el texto original, la propuesta del modelo y la decisión final.

Los documentos pueden contener información financiera, personal y contractual, por lo que el uso de un modelo local reduce la exposición, pero no elimina la necesidad de control de acceso, retención y limpieza de archivos temporales.

## Qué dejaría para revisión humana

Si hay poca confianza en el nombre propuesto, evitaría cambiarlo sin avisar. Dejaría los casos dudosos en una cola de revisión con el documento original, el texto extraído y la sugerencia juntos.

Para saber si la automatización funciona, me haría dos preguntas. ¿Tomo menos decisiones repetitivas? ¿Puedo reconstruir lo que pasó con cada documento?
