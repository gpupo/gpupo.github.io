# Ctrl+s para sesiones y Ctrl+g para herramientas en tmux

Published: 2026-08-29
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/ctrl-s-para-sesiones-y-ctrl-g-para-herramientas-en-tmux/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/duas-tabelas-de-teclas-no-tmux/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-15
Tags: tmux, Terminal, Atajos, Configuración

---

Mi configuración tmux tiene dos prefijos propios además de `Ctrl+b`:

```text
Ctrl+s → sessões
Ctrl+g → ferramentas
```

Después de `Ctrl+s`, `f` busca una sesión, `l` muestra el árbol, `k` termina la sesión actual y algunas letras aplican diseños. Después de `Ctrl+g`, `g` abre LazyGit, `n` abre Neovim, `f` abre Yazi y `?` muestra ayuda.

En tmux uso tablas de teclas temporales para evitar combinaciones globales como `Ctrl+Shift+Alt+alguma-coisa`.

<figure class="editorial-photo">
  <a href="https://commons.wikimedia.org/wiki/File:Demo-tmux.png">
    <img src="/assets/images/referencias-wikipedia/tmux-paineis.webp" alt="Terminal Rio con una sesión tmux, Vim abierto en dos áreas y una barra de estado verde en la parte inferior." width="1000" height="711" loading="lazy" decoding="async">
  </a>
  <figcaption>Una sesión tmux en la terminal de Río, con Vim abierto. Captura de referencia; Los accesos directos y la configuración de este artículo no están representados. Autor: Avelino0. <a href="https://commons.wikimedia.org/wiki/File:Demo-tmux.png">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a>. Copia optimizada.</figcaption>
</figure>

## La primera tecla cambia la función de la siguiente

La [documentación oficial de tmux](https://github.com/tmux/tmux/wiki/Getting-Started) explica que cada atajo pertenece a una tabla con nombre. La tabla `root` recibe las teclas sin prefijo y `prefix` recibe las que se pulsan después del prefijo predeterminado. También se pueden crear tablas para modos específicos.

Así activo el modo de sesiones:

```tmux
bind -n C-s \
  display-message "SESSIONS" \; \
  switch-client -T session-key-table
```

Los siguientes comandos pertenecen a `session-key-table`:

```tmux
bind -T session-key-table f display-popup -E -w 80% -h 80% \
  "tms 2>/dev/null || $HOME/.config/tmux/bin/sessionize"

bind -T session-key-table l choose-tree -Zs
bind -T session-key-table k run-shell "$HOME/.config/tmux/bin/kill-session"
```

El modo de herramientas sigue el mismo esquema con `tools-key-table`. La primera tecla selecciona la categoría y la segunda elige la acción.

## Una tecla puede conservar su función original

`Ctrl+s` y `Ctrl+g` pueden tener ya significado para el programa dentro del panel. Por lo tanto, presionando la misma combinación dos veces envía la llave a la aplicación:

```tmux
bind -T session-key-table C-s send-keys C-s
bind -T tools-key-table   C-g send-keys C-g
```

Cuando tmux intercepta la primera pulsación, tengo que pulsar `Ctrl+s Ctrl+s` para enviar `Ctrl+s` al programa. Esta secuencia de escape requiere cambiar un hábito.

En algunos terminales, el control de flujo XON/XOFF puede interceptar `Ctrl+s` y pausar la salida antes de que tmux reciba la combinación. Mi configuración no documenta una solución universal. El atajo solo funciona si el terminal, el shell y tmux procesan la secuencia como se espera.

## Cómo reutilizo las ventanas de las herramientas

En el modo `Ctrl+g`, el script recibe el nombre de la ventana, el comando y el directorio del panel actual:

```tmux
tool-window.sh LazyGit lazygit "#{pane_current_path}"
tool-window.sh Nvim    nvim    "#{pane_current_path}"
tool-window.sh Yazi    yazi    "#{pane_current_path}"
```

El script busca en la sesión una ventana con ese nombre. Si la encuentra, la selecciona. Si no, crea una en el directorio indicado. Por eso, al repetir `Ctrl+g g` suelo volver a la instancia de LazyGit que ya estaba abierta.

Al identificar las ventanas por su nombre, el script reutiliza la misma ventana `LazyGit` en cada sesión, incluso cuando quiero trabajar en dos directorios distintos.

## Ahora tengo que recordar el modo activo

Con dos tablas memorizo menos combinaciones, pero la función de cada tecla depende de la anterior. `f` escribe una letra en el shell, activa sessionizer después de `Ctrl+s` y abre Yazi después de `Ctrl+g`.

Al entrar en cada tabla, tmux muestra “SESSIONS” o “TOOLS” durante dos segundos en la línea de mensajes. También puedo consultar un archivo de ayuda desde el modo de herramientas. Estas pistas me ayudan a recordar qué modo está activo y qué hace cada tecla.

La configuración expresa dos categorías estables y evita ocupar una combinación global para cada acción. El diseño tiene sentido siempre y cuando las categorías sigan siendo pequeñas y distintas.

Si aparecen submodos, excepciones y teclas con tres significados, la ganancia se pierde. En este punto preferiría eliminar acciones poco utilizadas o dejarlas en la paleta de comandos tmux. Un diagrama de teclas es útil como un vocabulario corto; se convierte en un lenguaje privado cuando intenta contener todo.
