# Neovim: el mismo F5 usa uv en un modo y python3 en otro

Published: 2026-08-25
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/neovim-el-mismo-f5-usa-uv-en-un-modo-y-python3-en-otro/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/f5-roda-python-com-uv-menos-no-modo-de-insercao/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Neovim, Python, uv, Floaterm, Automatización

---

En mi Neovim, `F5` guarda el archivo de Python y abre una terminal flotante para ejecutarlo. Así puedo editar, ejecutar el script, leer la salida y volver al código sin salir del editor.

<figure class="editorial-photo">
  <img src="/assets/images/f5-roda-python-com-uv-menos-no-modo-de-insercao/computer-keyboard.webp" alt="Un teclado negro con cable con una fila de teclas de función a lo largo de la parte superior." width="1280" height="848" loading="lazy" decoding="async">
  <figcaption>Un teclado Lenovo con un teclado numérico. Raysonho @ Programador de cuadrícula abierta / Motor de cuadrícula / <a href="https://commons.wikimedia.org/wiki/File:LenovoKeyboard.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>. Copia WebP sin recortar.</figcaption>
</figure>

Al revisar la configuración me di cuenta de que las dos asignaciones de la tecla hacen cosas distintas.

```lua
vim.api.nvim_set_keymap(
  'n',
  '<F5>',
  ':w<CR>:FloatermNew --autoclose=0 uv run %<CR>',
  { noremap = true, silent = true }
)

vim.api.nvim_set_keymap(
  'i',
  '<F5>',
  '<ESC>:w<CR>:FloatermNew --autoclose=0 python3 %<CR>',
  { noremap = true, silent = true }
)
```

En modo normal, `F5` ejecuta `uv run %`. Si pulso la tecla mientras escribo, Neovim sale del modo de inserción, guarda el archivo y ejecuta `python3 %`.

Podría haber mostrado solo la primera asignación. Me habría dejado fuera lo más interesante de esta nota.

## Lo que resuelve el atajo

Vim sustituye `%` por el nombre del archivo actual. Según la documentación de [Floaterm](https://github.com/voldikss/vim-floaterm), `FloatermNew` abre una terminal y acepta un comando externo. Con `--autoclose=0`, la ventana sigue abierta cuando termina el proceso y puedo leer tanto la salida como los errores.

Este módulo solo define el atajo al recibir el evento `FileType` para Python. En los demás tipos de archivo deja `F5` sin tocar.

La [documentación de uv](https://docs.astral.sh/uv/guides/scripts/) explica que `uv run arquivo.py` ejecuta el script en un entorno de Python y puede resolver las dependencias declaradas en el propio archivo.
Dentro de un proyecto, `uv run` usa el entorno del proyecto y comprueba que esté al día antes de ejecutar el script.

Al invocar directamente el intérprete global pierdo esa selección del entorno a partir del proyecto o de los metadatos del script.

## Por qué el mismo script puede fallar en modo de inserción

Si un paquete solo está instalado en el entorno que gestiona uv, el script puede funcionar en modo normal y fallar con `ModuleNotFoundError` en modo de inserción. También pueden cambiar la versión de Python o las versiones de las dependencias.

Antes de pulsar la tecla no hay ninguna pista en pantalla. En ambos casos veo que el archivo se guarda y se ejecuta. Lo que cambia es el intérprete que lo ejecuta.

No encontré en el código una explicación de por qué conservé `python3`. Quizá sea un resto de una configuración anterior. Quizá quisiera usarlo para scripts sin proyecto. No tengo un registro que me permita elegir entre esas dos explicaciones.

## Una función para los dos modos

Si quiero que ambos modos usen uv, puedo hacer que las dos asignaciones llamen a la misma función. Así evito que vuelvan a divergir al cambiar el comando.

```lua
local function run_python_file()
  vim.cmd.write()
  vim.cmd('FloatermNew --autoclose=0 uv run %')
end

vim.keymap.set('n', '<F5>', run_python_file, { silent = true })
vim.keymap.set('i', '<F5>', function()
  vim.cmd.stopinsert()
  run_python_file()
end, { silent = true })
```

Este código es una propuesta. Antes de adoptarla, comprobaría cómo se comporta `stopinsert()` en mi versión de Neovim y si el directorio de trabajo de Floaterm coincide con el proyecto que quiero ejecutar.

A veces prefiero que `uv run %` ignore el proyecto del directorio superior. Para esos scripts existe `--no-project`. A mí me resulta cómoda la detección automática que usa ahora el atajo.

Sigo necesitando las pruebas, el linter, la integración continua y un comando documentado en el proyecto. Lo que me ahorra `F5` son pasos para ejecutar el archivo en local y leer el error antes de que se cierre la terminal.

Hasta un atajo tan pequeño toma varias decisiones. Guarda el archivo, elige un intérprete, localiza el entorno, instala o sincroniza las dependencias, fija el directorio de trabajo y conserva la salida. Dos líneas casi idénticas acabaron tomando decisiones distintas.

Me queda decidir si aún necesito esa diferencia entre `uv` y `python3`. Si no encuentro un motivo para mantenerla, haré que ambos modos llamen a la misma función.
