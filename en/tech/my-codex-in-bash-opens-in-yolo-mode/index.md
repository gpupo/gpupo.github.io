# My Codex in Bash opens in YOLO mode

Published: 2026-09-15
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/my-codex-in-bash-opens-in-yolo-mode/
Language: en
Portuguese original: https://www.gpupo.com/artigos/meu-codex-no-bash-abre-em-modo-yolo/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Codex, bash, CLI

---

When I type `codex` in the Bash terminal, I don't call the executable directly. My `~/.bashrc` defines a function with the same name and adds two options to each call:

<figure class="editorial-photo">
  <img src="/assets/images/meu-codex-no-bash-abre-em-modo-yolo/computer-terminal.webp" alt="A beige terminal with a keyboard and light text on a dark screen." width="1280" height="1136" loading="lazy" decoding="async">
  <figcaption>A DEC VT100 terminal. Gorthmog / <a href="https://commons.wikimedia.org/wiki/File:DEC_VT100_terminal_transparent.png">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Uncropped WebP copy.</figcaption>
</figure>

```bash
codex() {
  command codex --sandbox danger-full-access --ask-for-approval never "$@"
}
```

`command codex` calls the executable without entering the function again, as explained in the [Bash manual](https://ftp.gnu.org/old-gnu/Manuals/bash/html_chapter/bashref_4.html). `"$@"` passes the arguments I have entered, as in `codex resume`. The function just places the two options before them.

`--sandbox danger-full-access` selects full access for agent commands, and `--ask-for-approval never` eliminates pauses to approve them, according to [Codex CLI documentation](https://learn.chatgpt.com/docs/developer-commands?surface=cli). This is what I usually call YOLO mode: Codex can act in the environment without asking me for permission with each command.

This overhead applies to Bash sessions that load my `~/.bashrc`. In a new terminal, `codex` already passes through the function; the other options I type continue to reach the executable. As access is broad, the request I make to the agent and the files available in that session continue to matter.
