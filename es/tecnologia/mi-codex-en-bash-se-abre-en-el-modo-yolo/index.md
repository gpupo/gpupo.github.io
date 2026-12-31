# Mi Codex en Bash se abre en el modo YOLO

Published: 2026-09-15
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/mi-codex-en-bash-se-abre-en-el-modo-yolo/
Language: es-ES
Portuguese original: https://www.gpupo.com/artigos/meu-codex-no-bash-abre-em-modo-yolo/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Codex, bash, CLI

---

Cuando escribo `codex` en el terminal Bash, no llamo directamente al ejecutable. Mi `~/.bashrc` define una función con el mismo nombre y agrega dos opciones a cada llamada:

<figure class="editorial-photo">
  <img src="/assets/images/meu-codex-no-bash-abre-em-modo-yolo/computer-terminal.webp" alt="Un terminal beige con un teclado y texto claro en una pantalla oscura." width="1280" height="1136" loading="lazy" decoding="async">
  <figcaption>Un terminal DEC VT100. Gorthmog / <a href="https://commons.wikimedia.org/wiki/File:DEC_VT100_terminal_transparent.png">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

```bash
codex() {
  command codex --sandbox danger-full-access --ask-for-approval never "$@"
}
```

`command codex` llama al ejecutable sin volver a introducir la función, como se explica en el [Manual de la batería](https://ftp.gnu.org/old-gnu/Manuals/bash/html_chapter/bashref_4.html). `"$@"` pasa los argumentos que he introducido, como en `codex resume`. La función solo coloca las dos opciones delante de ellos.

`--sandbox danger-full-access` selecciona el acceso completo para los comandos de agente, y `--ask-for-approval never` elimina las pausas para aprobarlos, de acuerdo con [Documentación](https://learn.chatgpt.com/docs/developer-commands?surface=cli) de la CLI del Codex: Esto es lo que normalmente llamo modo YOLO: Codex puede actuar en el entorno sin pedirme permiso con cada comando.

Esta sobrecarga se aplica a las sesiones Bash que cargan mi `~/.bashrc`. En un nuevo terminal, `codex` ya pasa por la función; las otras opciones que escribo continúan llegando al ejecutable. Como el acceso es amplio, la solicitud que hago al agente y los archivos disponibles en esa sesión continúan importando.
