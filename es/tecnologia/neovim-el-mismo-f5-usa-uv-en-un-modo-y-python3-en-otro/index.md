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
Tags: Neovim, Python, UV, Flotador, Automatización

---

En mi Neovim, `F5` guarda el archivo Python y abre una terminal flotante para ejecutarlo. Es un pequeño acceso directo para editar, ejecutar, leer la salida y volver al ciclo de código.

<figure class="editorial-photo">
  <img src="/assets/images/f5-roda-python-com-uv-menos-no-modo-de-insercao/computer-keyboard.webp" alt="Un teclado negro con cable con una fila de teclas de función a lo largo de la parte superior." width="1280" height="848" loading="lazy" decoding="async">
  <figcaption>Un teclado Lenovo con un teclado numérico. Raysonho @ Programador de cuadrícula abierta / Motor de cuadrícula / <a href="https://commons.wikimedia.org/wiki/File:LenovoKeyboard.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>. Copia WebP sin recortar.</figcaption>
</figure>

Sin embargo, la asignación actual no realiza lo mismo en todos los modos:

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

En el modo normal, ejecuta `uv run %`. En el modo de inserción, salga al modo normal, guarde y ejecute `python3 %`.

Podría limpiar la historia y mostrar el primer caso. La diferencia es precisamente la parte más útil de este disco.

## Lo que resuelve el atajo

Vim expande el símbolo `%` en el archivo actual. [Floaterm](https://github.com/voldikss/vim-floaterm) documenta `FloatermNew` como el comando que abre una instancia de terminal y acepta un comando externo. La opción `--autoclose=0` mantiene la ventana abierta después de que finalice el proceso, preservando la salida y los errores.

El acceso directo solo se crea en el evento `FileType` para Python. Para otros tipos de archivo, `F5` no es compatible con este módulo.

En el camino con uv, [documentación oficial](https://docs.astral.sh/uv/guides/scripts/) explica que `uv se ejecuta
arquivo.py` runs a script in a Python environment and can resolve dependencies declared in the file itself. Within a project, `uv run` utiliza el entorno del proyecto y comprueba que esté actualizado antes de ejecutarse.

Esto hace que el acceso directo sea más interesante que llamar a un intérprete global: el contexto del proyecto o los metadatos del script participan en la ejecución.

## La diferencia entre modos no es cosmética

Si el script depende de paquetes disponibles solo en el entorno uv-managed, al pulsar la misma tecla puede funcionar en modo normal y fallar en modo de inserción con `ModuleNotFoundError`. También puede elegir diferentes versiones de Python o dependencias.

El editor no muestra esta diferencia antes de la ejecución. La clave y la acción visible son las mismas: guardar y ejecutar. El contrato oculto cambia dependiendo del estado modal de Neovim.

No encontré una justificación en la fuente para mantener `python3` como un recurso alternativo. Tal vez fue una etapa anterior de la configuración. Tal vez fue intencional para guiones sin proyecto. Sin un registro, se inventaría cualquier explicación causal.

## Probablemente la solución sea menos que un nuevo plugin

Si la intención actual es respetar siempre uv, ambas asignaciones pueden llamar al mismo comando. Una pequeña función evita que los cambios futuros se desvíen nuevamente:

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

Este extracto es una propuesta, no la configuración aplicada durante este informe. Antes de adoptarlo, comprobaría cómo se comporta `stopinsert()` en la versión Neovim utilizada y si el directorio de trabajo Floaterm coincide con el proyecto esperado.

También hay casos en los que `uv run %` no debería descubrir el proyecto padre. La documentación ofrece `--no-project` para scripts que deben ejecutarse fuera de ese entorno. El acceso directo actual elige autodescubrir, lo que es conveniente para mi flujo pero no universal.

Este F5 no sustituye a tests, lint, CI o un comando documentado en el proyecto. Reduce la fricción de una ejecución local y deja el error visible en un terminal que no se cierra.

También es un buen ejemplo de cómo las pequeñas automatizaciones acumulan contratos. “Ejecutar el archivo” implica guardar, elegir un intérprete, descubrir el entorno, instalar o sincronizar dependencias, definir el directorio y preservar la salida. Dos líneas casi idénticas lograron estar en desacuerdo en uno de estos contratos.

El siguiente ajuste no es añadir otra capa al editor. Es decidir si la diferencia entre `uv` y `python3` todavía tiene un propósito. Si no, la mejor documentación sería hacer que ambos modos realicen exactamente la misma función.
