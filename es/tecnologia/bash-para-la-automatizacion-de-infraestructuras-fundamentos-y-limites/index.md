# Bash para la automatización de infraestructuras: fundamentos y límites

Published: 2023-05-16
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/bash-para-la-automatizacion-de-infraestructuras-fundamentos-y-limites/
Language: es-ES
Portuguese original: https://www.gpupo.com/lessons/bash-um-interpretador-de-comandos-para-sistemas-operacionais-unix/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Gists, Horario, Infraestructura

---

ID de Gist: `06e0ee5372a9253b93e532cdf34b742c`

Bash es una buena opción cuando el trabajo consiste principalmente en combinar comandos, archivos, procesos y redirecciones disponibles en el sistema. Puede ser una mala opción cuando la lógica requiere estructuras de datos complejas, concurrencia elaborada o un gran número de reglas de negocio.

<figure class="editorial-photo">
  <img src="/assets/images/bash-um-interpretador-de-comandos-para-sistemas-operacionais-unix/computer-terminal.webp" alt="Un terminal beige con un teclado integrado muestra texto en una pantalla oscura." width="1280" height="1136" loading="lazy" decoding="async">
  <figcaption>El DEC VT100, un ejemplo temprano de terminal de línea de comandos. Gorthmog / <a href="https://commons.wikimedia.org/wiki/File:DEC_VT100_terminal_transparent.png">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

Este material fue creado para programar clases aplicadas a componentes de infraestructura. La revisión corrige algunas simplificaciones de la versión original y enfoca el ejemplo en un flujo que puede ser ejecutado y validado.

## Shell, terminal y Bash son cosas diferentes

El terminal es la interfaz que recibe la entrada y muestra la salida. El shell interpreta los comandos. Bash es una implementación del shell, así como un lenguaje de scripting.

En una sesión interactiva, Bash lee el comando, realiza expansiones, configura redirecciones y ejecuta programas o comandos internos. En un script, las mismas reglas continúan aplicándose, pero sin la intervención constante de la persona.

La documentación oficial lo describe como el shell del proyecto GNU y un lenguaje con variables, control de flujo, funciones y mecanismos de expansión. La edición actual del manual corresponde a Bash 5.3; los entornos antiguos pueden tener diferentes comportamientos o capacidades. ([Manual de referencia de GNU Bash](https://www.gnu.org/software/bash/manual/bash.html))

Antes de depender de una función, compruebe el entorno:

```bash
bash --version
```

## Cuándo usar Bash

Bash tiende a funcionar bien para:

- herramientas de sistema de cadena;
- preparar archivos y directorios;
- iniciar o verificar procesos;
- realizar tareas de construcción y despliegue;
- automatizar pequeñas rutinas de diagnóstico;
- crear una capa delgada alrededor de CLI existentes.

Consideraría otro lenguaje cuando el script comienza a acumular análisis complejos, modelos de datos, pruebas difíciles de aislar o manejo de errores distribuidos en muchas rutas. Migrar no es un castigo de tamaño; es una decisión sobre el coste de continuar expresando el problema como comandos de shell.

## La variable Shell no es automáticamente una variable de entorno

Una asignación sin espacios crea una variable en el shell actual:

```bash
project_dir="/srv/my app"
printf 'Diretório: %s\n' "$project_dir"
```

El proceso hijo solo recibe la variable cuando se exporta:

```bash
export LOG_LEVEL="info"
env | grep '^LOG_LEVEL='
```

También es posible definir la variable para un solo comando:

```bash
LOG_LEVEL="debug" ./start-service.sh
```

La distinción es importante porque los secretos, las banderas y las configuraciones pueden filtrarse a los procesos secundarios si se exportan innecesariamente. La sección de entorno del manual explica cómo las asignaciones anteriores a un comando cambian el entorno para esa ejecución. ([entorno de tiempo de ejecución en el manual de Bash](https://www.gnu.org/software/bash/manual/html_node/Environment.html))

## Expansiones necesitan comillas

Para la mayoría de los usos, expanda variables como `"$variable"`. Sin comillas, el resultado puede ser la separación de palabras y la expansión de nombres de archivo. Una ruta con espacios ya no es un solo argumento.

```bash
input_file="relatórios/maio 2026.csv"

# Um argumento:
wc -l -- "$input_file"
```

`--` indica el final de las opciones para los comandos que ofrecen esta convención. Por lo tanto, un nombre que comienza con un guion no se interpreta como una bandera.

Para tomar la entrada sin tratar las barras diagonales como escape, use `read -r`:

```bash
IFS= read -r line
printf '%s\n' "$line"
```

## Funciones de comportamiento de grupo pero comparten el shell

Las funciones toman parámetros posicionales y pueden declarar variables locales:

```bash
log_error() {
  local message=$1
  printf 'erro: %s\n' "$message" >&2
}
```

Sin `local`, una asignación dentro de la función puede cambiar una variable de alcance exterior. El estado del último comando ejecutado también se convierte en el estado de la función a menos que `return` establezca otro valor.

Usaría la salida estándar para los datos que otro comando podría consumir y la salida de error para los diagnósticos. Los mensajes predecibles y los códigos de salida hacen que el script sea más fácil de combinar y probar.

## `source` modifica la sesión actual

Ejecutando `bash settings.sh` se crea otro proceso. Las variables y funciones definidas allí dejan de existir cuando el proceso termina.

Estos comandos ejecutan el archivo en el shell actual:

```bash
source ./settings.sh
# Forma compatível com o shell Bourne:
. ./settings.sh
```

Esto es útil para cargar funciones y configuraciones, pero también permite que el archivo cambie directorio, opciones, variables y funciones de sesión. Hacer `source` solo contenido conocido y controlar rutas explícitamente. En Bash, `source` es un sinónimo de `.`. ([Bash comandos integrados](https://www.gnu.org/software/bash/manual/html_node/Bash-Builtins.html))

## El permiso de ejecución no reemplaza la autorización

Un archivo puede pasarse directamente a Bash incluso sin el bit de ejecución:

```bash
bash ./backup-directory.sh
```

Para ejecutarlo como un programa:

```bash
chmod u+x ./backup-directory.sh
./backup-directory.sh /srv/app /var/backups/app
```

`chmod` controla los bits de permiso; `chown` cambia de propietario y `chgrp` cambia de grupo. Hacer un ejecutable de script no garantiza que sus operaciones sean seguras y no impide que un usuario autorizado del archivo lea o modifique el contenido.

## Ejemplo: Copia de seguridad de un directorio

El script que aparece a continuación recibe el origen y el destino, valida los argumentos, crea el archivo con un nombre temporal y solo publica el nombre final cuando `tar` finaliza con éxito. Fue escrito para un entorno GNU/Linux con Bash, `tar`, `date`, `realpath` y `mktemp`. Otros sistemas Unix pueden requerir ajustes en herramientas externas.

```bash
#!/usr/bin/env bash

set -u

usage() {
  printf 'Uso: %s DIRETORIO_ORIGEM DIRETORIO_DESTINO\n' "$0" >&2
}

if (( $# != 2 )); then
  usage
  exit 64
fi

source_dir=$1
destination_dir=$2

if [[ ! -d $source_dir ]]; then
  printf 'erro: origem não é um diretório: %s\n' "$source_dir" >&2
  exit 66
fi

if ! mkdir -p -- "$destination_dir"; then
  printf 'erro: não foi possível preparar o destino: %s\n' "$destination_dir" >&2
  exit 73
fi

if ! source_dir=$(realpath -- "$source_dir") ||
   ! destination_dir=$(realpath -- "$destination_dir"); then
  printf 'erro: não foi possível resolver os caminhos\n' >&2
  exit 66
fi

source_prefix=${source_dir%/}/
destination_prefix=${destination_dir%/}/

if [[ $destination_prefix == "$source_prefix"* ]]; then
  printf 'erro: o destino deve ficar fora da origem\n' >&2
  exit 64
fi

if ! timestamp=$(date -u +'%Y%m%dT%H%M%SZ'); then
  printf 'erro: não foi possível obter o horário atual\n' >&2
  exit 74
fi

source_name=${source_dir%/}
source_name=${source_name##*/}

if [[ -z $source_name ]]; then
  source_name=root
fi

archive_path="${destination_dir%/}/${source_name}-${timestamp}-$$.tar.gz"

if ! temporary_path=$(mktemp "${destination_dir%/}/.backup.XXXXXX"); then
  printf 'erro: não foi possível criar o arquivo temporário\n' >&2
  exit 73
fi

cleanup() {
  rm -f -- "$temporary_path"
}
trap cleanup EXIT

if ! tar -czf "$temporary_path" -C "$source_dir" .; then
  printf 'erro: falha ao criar o arquivo de backup\n' >&2
  exit 74
fi

if ! mv -- "$temporary_path" "$archive_path"; then
  printf 'erro: falha ao publicar o arquivo: %s\n' "$archive_path" >&2
  exit 74
fi

trap - EXIT
printf '%s\n' "$archive_path"
```

El archivo temporal permanece en el destino para que la publicación final se produzca en el mismo sistema de archivos. `trap` elimina este archivo temporal si un paso falla. Sufijo con PID reduce las colisiones, pero no reemplaza una directiva de retención o un bloqueo cuando varias ejecuciones comparten el objetivo.

El ejemplo tampoco implementa cifrado, retención, verificación de contenido o copia a otro dominio de falla. Por lo tanto, demuestra la creación de un archivo; no constituye por sí solo una estrategia de copia de seguridad.

## Validar la sintaxis, el comportamiento y la recuperación

Bash puede comprobar la sintaxis sin ejecutar el script:

```bash
bash -n ./backup-directory.sh
```

Entonces, prueba al menos:

- origen inexistente;
- objetivo sin permiso de escritura;
- caminos que contienen espacios;
- archivo vacío y archivo grande;
- contenido de `tar` producidos;
- interrupción antes de la publicación final.

[ShellCheck](https://github.com/koalaman/shellcheck) identifica varias clases de error comunes en scripts de shell, pero no conoce todas las reglas de su entorno ni demuestra que el flujo es correcto. Utilice análisis estático junto con pruebas en un entorno desechable.

Cuando el script comience a requerir muchos estados, reintentos y formatos de datos, registre este aumento de complejidad. El siguiente paso puede ser dividirlo, cambiar la interfaz de comandos o mover la lógica a un lenguaje que represente mejor el problema.
