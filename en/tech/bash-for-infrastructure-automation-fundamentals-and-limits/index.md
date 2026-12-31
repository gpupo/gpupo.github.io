# Bash for infrastructure automation: fundamentals and limits

Published: 2023-05-16
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/bash-for-infrastructure-automation-fundamentals-and-limits/
Language: en
Portuguese original: https://www.gpupo.com/lessons/bash-um-interpretador-de-comandos-para-sistemas-operacionais-unix/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Gists, Schedule, Infrastructure

---

Gist ID: `06e0ee5372a9253b93e532cdf34b742c`

Bash is a good choice when the work mainly consists of combining commands, files, processes and redirections available on the system. It can be a poor choice when the logic requires complex data structures, elaborate concurrency, or a large number of business rules.

<figure class="editorial-photo">
  <img src="/assets/images/bash-um-interpretador-de-comandos-para-sistemas-operacionais-unix/computer-terminal.webp" alt="A beige terminal with an integrated keyboard displays text on a dark screen." width="1280" height="1136" loading="lazy" decoding="async">
  <figcaption>The DEC VT100, an early example of a command-line terminal. Gorthmog / <a href="https://commons.wikimedia.org/wiki/File:DEC_VT100_terminal_transparent.png">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Uncropped WebP copy.</figcaption>
</figure>

This material was created for programming classes applied to infrastructure components. The revision corrects some simplifications from the original version and focuses the example into a flow that can be executed and validated.

## Shell, terminal and Bash are different things

The terminal is the interface that receives input and shows output. The shell interprets commands. Bash is a shell implementation as well as a scripting language.

In an interactive session, Bash reads the command, performs expansions, sets up redirects, and executes internal programs or commands. In a script, the same rules continue to apply, but without the person's constant intervention.

The official documentation describes it as the shell of the GNU project and a language with variables, flow control, functions and expansion mechanisms. The current edition of the manual corresponds to Bash 5.3; old environments may have different behaviors or capabilities. ([GNU Bash Reference Manual](https://www.gnu.org/software/bash/manual/bash.html))

Before depending on a feature, check the environment:

```bash
bash --version
```

## When to use Bash

Bash tends to work well for:

- chain system tools;
- prepare files and directories;
- start or check processes;
- perform build and deployment tasks;
- automate small diagnostic routines;
- create a thin layer around existing CLIs.

I would consider another language when the script starts to accumulate complex parsing, data models, hard-to-isolate tests, or distributed error handling across many paths. Migrating is not a size punishment; it's a decision about the cost of continuing to express the problem as shell commands.

## Shell variable is not automatically environment variable

An assignment without spaces creates a variable in the current shell:

```bash
project_dir="/srv/my app"
printf 'Diretório: %s\n' "$project_dir"
```

The child process only receives the variable when it is exported:

```bash
export LOG_LEVEL="info"
env | grep '^LOG_LEVEL='
```

It is also possible to define the variable for just one command:

```bash
LOG_LEVEL="debug" ./start-service.sh
```

The distinction matters because secrets, flags and configurations can leak to child processes if they are exported unnecessarily. The environment section of the manual explains how previous assignments to a command change the environment for that execution. ([runtime environment in the Bash manual](https://www.gnu.org/software/bash/manual/html_node/Environment.html))

## Expansions need quotation marks

For most uses, expand variables like `"$variable"`. Without quotes, the result may be word separation and file name expansion. A path with spaces is no longer a single argument.

```bash
input_file="relatórios/maio 2026.csv"

# Um argumento:
wc -l -- "$input_file"
```

`--` indicates the end of options for commands that offer this convention. Therefore, a name starting with a hyphen is not interpreted as a flag.

To take input without treating backslashes as escape, use `read -r`:

```bash
IFS= read -r line
printf '%s\n' "$line"
```

## Functions group behavior but share the shell

Functions take positional parameters and can declare local variables:

```bash
log_error() {
  local message=$1
  printf 'erro: %s\n' "$message" >&2
}
```

Without `local`, an assignment within the function can change an outer scope variable. The status of the last executed command also becomes the status of the function unless `return` sets another value.

I would use standard output for data that another command might consume and error output for diagnostics. Predictable messages and exit codes make the script easier to combine and test.

## `source` modifies the current session

Running `bash settings.sh` creates another process. Variables and functions defined there cease to exist when the process ends.

These commands execute the file in the current shell:

```bash
source ./settings.sh
# Forma compatível com o shell Bourne:
. ./settings.sh
```

This is useful for loading functions and settings, but also allows the file to change directory, options, variables, and session functions. Make `source` only known content and control paths explicitly. In Bash, `source` is a synonym for `.`. ([Bash built-in commands](https://www.gnu.org/software/bash/manual/html_node/Bash-Builtins.html))

## Execution permission does not replace authorization

A file can be passed directly to Bash even without the execute bit:

```bash
bash ./backup-directory.sh
```

To run it as a program:

```bash
chmod u+x ./backup-directory.sh
./backup-directory.sh /srv/app /var/backups/app
```

`chmod` controls permission bits; `chown` changes owner and `chgrp` changes group. Making a script executable does not guarantee that its operations are secure and does not prevent an authorized user of the file from reading or modifying the contents.

## Example: Backing up a directory

The script below receives source and destination, validates the arguments, creates the file under a temporary name and only publishes the final name when `tar` finishes successfully. It was written for a GNU/Linux environment with Bash, `tar`, `date`, `realpath` and `mktemp`. Other Unix systems may require adjustments to external tools.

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

The temporary file remains at the destination so that the final publication occurs on the same file system. `trap` removes this temporary if a step fails. Suffixing with PID reduces collisions, but does not replace a retention policy or a lock when multiple executions share the target.

The example also does not implement encryption, retention, content verification, or copying to another fault domain. Therefore, it demonstrates creation of a file; does not alone constitute a backup strategy.

## Validate syntax, behavior and recovery

Bash can check the syntax without running the script:

```bash
bash -n ./backup-directory.sh
```

Then, test at least:

- non-existent origin;
- target without write permission;
- paths containing spaces;
- empty file and large file;
- content of `tar` produced;
- interruption before final publication.

[ShellCheck](https://github.com/koalaman/shellcheck) identifies several common error classes in shell scripts, but does not know all the rules of your environment or prove that the flow is correct. Use static analysis along with testing in a disposable environment.

When the script starts to require many states, retries and data formats, record this increase in complexity. The next step may be to split it, change the command interface or move the logic to a language that better represents the problem.
