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

No son accesos directos globales independientes como `Ctrl+Shift+Alt+alguma-coisa`. Son tablas clave temporales de tmux.

<figure class="editorial-photo">
  <a href="https://commons.wikimedia.org/wiki/File:Demo-tmux.png">
    <img src="/assets/images/referencias-wikipedia/tmux-paineis.webp" alt="Terminal Rio con una sesión tmux, Vim abierto en dos áreas y una barra de estado verde en la parte inferior." width="1000" height="711" loading="lazy" decoding="async">
  </a>
  <figcaption>Una sesión tmux en la terminal de Río, con Vim abierto. Captura de referencia; Los accesos directos y la configuración de este artículo no están representados. Autor: Avelino0. <a href="https://commons.wikimedia.org/wiki/File:Demo-tmux.png">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a>. Copia optimizada.</figcaption>
</figure>

## Cambios de vocabulario por una tecla

La [documentación tmux oficial](https://github.com/tmux/tmux/wiki/Getting-Started) explica que cada enlace pertenece a una tabla con nombre. La tabla `root` recibe claves sin prefijo; `prefix` recibe las claves después del prefijo predeterminado; se pueden crear otras tablas para modos específicos.

Mi entrada de modo de sesiones es:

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

El modo de herramienta repite la estructura con `tools-key-table`. La primera tecla elige el dominio; la segunda elige la acción.

## Una clave puede conservar su significado original

`Ctrl+s` y `Ctrl+g` pueden tener ya significado para el programa dentro del panel. Por lo tanto, presionando la misma combinación dos veces envía la llave a la aplicación:

```tmux
bind -T session-key-table C-s send-keys C-s
bind -T tools-key-table   C-g send-keys C-g
```

Es un escape explícito. Aún así, cambia el hábito: para entregar `Ctrl+s` al programa, necesito escribir `Ctrl+s Ctrl+s` cuando tmux intercepta la primera ocurrencia.

Hay otra ventaja histórica. En algunos puntos finales, `Ctrl+s` participa en el control de flujo XON/XOFF y puede pausar la salida antes de que tmux la reciba. La configuración no documenta una defensa para todos los entornos. El acceso directo solo es portátil cuando terminal, shell y tmux entregan la cadena como se esperaba.

## Herramientas obtienen ventanas reutilizables

El modo `Ctrl+g` llama a un script con el nombre de la ventana del panel actual, comando y directorio:

```tmux
tool-window.sh LazyGit lazygit "#{pane_current_path}"
tool-window.sh Nvim    nvim    "#{pane_current_path}"
tool-window.sh Yazi    yazi    "#{pane_current_path}"
```

El script busca una ventana con ese nombre en la sesión. Si se encuentra, seleccione; si no, cree en el directorio recibido. Por lo tanto, repetir `Ctrl+g g` tiende a caer de nuevo a la LazyGit ya abierta en lugar de crear otra instancia.

Esta identidad por nombre tiene una consecuencia. Una sesión solo tiene una ventana llamada `LazyGit` bajo este contrato, aunque quiero herramientas en dos directorios diferentes. Agrupar favorece la reutilización, no la multiplicidad.

## El coste es agregar el estado

Dos tablas reducen el número de combinaciones que necesito memorizar, pero la siguiente clave depende de la anterior. `f` puede ser texto en la shell, sessionizer después de `Ctrl+s`, o Yazi después de `Ctrl+g`.

La configuración muestra “SESIONES” o “HERRAMIENTAS” en la línea de mensajes durante dos segundos al entrar en cada tabla. También hay un archivo de ayuda accesible desde el modo de herramientas en sí. Estas pistas son importantes porque la agrupación no elimina la complejidad; él lo organiza en estados temporales.

La configuración expresa dos categorías estables y evita ocupar una combinación global para cada acción. El diseño tiene sentido siempre y cuando las categorías sigan siendo pequeñas y distintas.

Si aparecen submodos, excepciones y teclas con tres significados, la ganancia se pierde. En este punto preferiría eliminar acciones poco utilizadas o dejarlas en la paleta de comandos tmux. Un diagrama de teclas es útil como un vocabulario corto; se convierte en un lenguaje privado cuando intenta contener todo.
