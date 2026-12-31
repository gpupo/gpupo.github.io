# When Lowfat's shell-init collides with a grep alias in Zsh

Published: 2026-08-13
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/when-lowfat-s-shell-init-collides-with-a-grep-alias-in-zsh/
Language: en
Portuguese original: https://www.gpupo.com/posts/lowfat-alias-grep-zsh/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: lowfat, Zsh, Shell, macOS, AI Agents

---

On June 7, 2026, I was testing a way to use Lowfat throughout my shell environment. The idea was to make common commands pass through the program before their output reaches the AI agents I work with.

<figure class="editorial-photo">
  <img src="/assets/images/lowfat-alias-grep-zsh/unix-shell.webp" alt="Overlapping blue terminal windows display commands and their output." width="1280" height="733" loading="lazy" decoding="async">
  <figcaption>The tcsh shell running on Mac OS X. Msnicki / <a href="https://commons.wikimedia.org/wiki/File:Tcsh_ejecut%C3%A1ndose_en_escritorio_Mac_OSX.png">Wikimedia Commons</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>. Uncropped WebP copy.</figcaption>
</figure>

[Lowfat](https://github.com/zdk/lowfat) is a command-line tool that filters outputs such as `git`, `docker`, `grep`, `find`, `ls`, and `tree`. The goal is to reduce the volume of text sent to an agent's context. I could now call it directly:

```bash
lowfat git status
lowfat docker ps
lowfat grep termo arquivo.txt
```

What I was experiencing that day was automatic integration with Zsh. The command documented by the project generates functions for the supported commands and delivers the result to `eval`:

```bash
eval "$(lowfat shell-init zsh)"
```

I placed this initialization in the environment and opened a new session. Instead of the intercepted commands, I got this:

```text
defining function based on alias `grep'
parse error near `()'
```

There was already an alias called `grep` in my Zsh. In that environment, the generated script tried to create a function with the same name and initialization stopped due to the conflict.

I didn't investigate a fix in the code for Lowfat and I didn't remove all the aliases to adapt the shell to the launcher. I wanted to keep using the filters, so I changed the way I activated them.

I created `~/work/gpupo-skills/scripts/lowfat-init.sh`. The first part of the file checks if the binary exists and defines a function that explicitly calls it:

```bash
if command -v lowfat >/dev/null 2>&1; then

  lowfat() {
    command lowfat "$@"
  }

fi
```

In the same file, I declared the commands I wanted to forward:

```bash
alias ls='lowfat ls'
alias ll='lowfat ls'
alias tree='lowfat tree'

alias grep='lowfat grep'
alias find='lowfat find'
```

`.zshrc` started loading this script. The list was no longer discovered by `shell-init`: if I wanted to include another command, I would have to change the file. It was the configuration I kept.

I also considered integrating Lowfat using specific hooks for each agent. This would have separated the configuration of Claude Code, Codex, and other tools. At that time, I wanted the same commands to work in the shell without depending on which agent had started the session, so I didn't go that route.

The episode was recorded in an ADR with the error, the alternatives and the decision. It does not record token economy measurements, performance differences, or a controlled comparison between integrations. The test only dealt with the initialization of my Zsh and the conflict that appeared there.

Two months later, the configuration is still in use. On August 11, the installed binary responded as `lowfat 0.8.0`, and the script had been given two more aliases:

```bash
alias git='lowfat git'
alias docker='lowfat docker'
```

The current project documentation still presents `shell-init` with `eval` as one of the options, alongside hooks, plugins and direct use. My result does not show that this integration fails on any installation. It only shows what happened when the generated script found an alias `grep` that already existed in my Zsh.

Today the file contains one function, seven aliases and a check that the binary is available. When I open the shell, the commands run through Lowfat and the parse error no longer appears. That’s how I left the setup after the test.
