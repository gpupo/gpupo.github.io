# Cuando el shell-init de Lowfat choca con un alias grep en Zsh

Published: 2026-08-13
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/cuando-el-shell-init-de-lowfat-choca-con-un-alias-grep-en-zsh/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/lowfat-alias-grep-zsh/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: bajo contenido de grasa, Zsh, Shell, macOS, Agentes de IA

---

El 7 de junio de 2026, estaba probando una forma de usar Lowfat en todo mi entorno de shell. La idea era hacer que los comandos comunes pasaran por el programa antes de que su salida llegue a los agentes de IA con los que trabajo.

<figure class="editorial-photo">
  <img src="/assets/images/lowfat-alias-grep-zsh/unix-shell.webp" alt="Superpuestos los comandos de visualización de las ventanas azules de terminales y su salida." width="1280" height="733" loading="lazy" decoding="async">
  <figcaption>El shell tcsh que se ejecuta en Mac OS X. Msnicki / <a href="https://commons.wikimedia.org/wiki/File:Tcsh_ejecut%C3%A1ndose_en_escritorio_Mac_OSX.png">Wikimedia Commons</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>. Copia WebP sin recortar.</figcaption>
</figure>

[Lowfat](https://github.com/zdk/lowfat) es una herramienta de línea de comandos que filtra salidas como `git`, `docker`, `grep`, `find`, `ls` y `tree`. El objetivo es reducir el volumen de texto enviado al contexto de un agente. Ahora podría llamarlo directamente:

```bash
lowfat git status
lowfat docker ps
lowfat grep termo arquivo.txt
```

Lo que estaba experimentando ese día fue la integración automática con Zsh. El comando documentado por el proyecto genera funciones para los comandos compatibles y entrega el resultado a `eval`:

```bash
eval "$(lowfat shell-init zsh)"
```

Coloqué esta inicialización en el entorno y abrí una nueva sesión. En lugar de los comandos interceptados, obtuve esto:

```text
defining function based on alias `grep'
parse error near `()'
```

Ya había un alias llamado `grep` en mi Zsh. En ese entorno, el script generado intentó crear una función con el mismo nombre y la inicialización se detuvo debido al conflicto.

No investigué una solución en el código de Lowfat y no eliminé todos los alias para adaptar el shell al lanzador. Quería seguir usando los filtros, así que cambié la forma en que los activaba.

Yo creé `~/work/gpupo-skills/scripts/lowfat-init.sh`. La primera parte del archivo comprueba si el binario existe y define una función que lo llama explícitamente:

```bash
if command -v lowfat >/dev/null 2>&1; then

  lowfat() {
    command lowfat "$@"
  }

fi
```

En el mismo archivo, declaré los comandos que quería reenviar:

```bash
alias ls='lowfat ls'
alias ll='lowfat ls'
alias tree='lowfat tree'

alias grep='lowfat grep'
alias find='lowfat find'
```

`.zshrc` comenzó a cargar este script. La lista ya no fue descubierta por `shell-init`: si quería incluir otro comando, tendría que cambiar el archivo. Era la configuración que guardé.

También consideré integrar Lowfat usando ganchos específicos para cada agente. Esto habría separado la configuración de Claude Code, Codex y otras herramientas. En ese momento, quería que los mismos comandos funcionaran en el shell sin depender de qué agente hubiera iniciado la sesión, así que no fui a esa ruta.

El episodio se registró en un ADR con el error, las alternativas y la decisión. No registra mediciones de economía de token, diferencias de rendimiento o una comparación controlada entre integraciones. La prueba solo trató la inicialización de mi Zsh y el conflicto que apareció allí.

Dos meses después, la configuración sigue en uso. El 11 de agosto, el binario instalado respondió como `lowfat 0.8.0`, y al script se le habían dado dos alias más:

```bash
alias git='lowfat git'
alias docker='lowfat docker'
```

La documentación actual del proyecto sigue presentando `shell-init` con `eval` como una de las opciones, junto a hooks, plugins y uso directo. Mi resultado no muestra que esta integración falle en ninguna instalación. Solo muestra lo que sucedió cuando el script generado encontró un alias `grep` que ya existía en mi Zsh.

Hoy el archivo contiene una función, siete alias y la comprobación binaria. Abro el shell, los comandos pasan por Lowfat y el error de análisis no vuelve a aparecer. Es el estado en el que se dejó después de esa prueba.
