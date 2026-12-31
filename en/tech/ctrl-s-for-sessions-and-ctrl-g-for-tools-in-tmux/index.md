# Ctrl+s for sessions and Ctrl+g for tools in tmux

Published: 2026-08-29
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/ctrl-s-for-sessions-and-ctrl-g-for-tools-in-tmux/
Language: en
Portuguese original: https://www.gpupo.com/posts/duas-tabelas-de-teclas-no-tmux/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-12-07
Tags: tmux, Terminal, Shortcuts, Settings

---

My tmux configuration has two prefixes of its own besides `Ctrl+b`:

```text
Ctrl+s → sessões
Ctrl+g → ferramentas
```

After `Ctrl+s`, `f` searches for a session, `l` shows the tree, `k` ends the current session, and some letters apply layouts. After `Ctrl+g`, `g` opens LazyGit, `n` opens Neovim, `f` opens Yazi, and `?` shows help.

They are not independent global shortcuts like `Ctrl+Shift+Alt+alguma-coisa`. They are temporary key tables from tmux itself.

<figure class="editorial-photo">
  <a href="https://commons.wikimedia.org/wiki/File:Demo-tmux.png">
    <img src="/assets/images/referencias-wikipedia/tmux-paineis.webp" alt="Terminal Rio with a tmux session, Vim open in two areas and a green status bar at the bottom." width="1000" height="711" loading="lazy" decoding="async">
  </a>
  <figcaption>A tmux session in the Rio terminal, with Vim open. Reference capture; The shortcuts and configuration in this article are not represented. Author: Avelino0. <a href="https://commons.wikimedia.org/wiki/File:Demo-tmux.png">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a>. Optimized copy.</figcaption>
</figure>

## The first key changes what the next key does

The [official tmux documentation](https://github.com/tmux/tmux/wiki/Getting-Started) explains that each binding belongs to a named table. The table `root` receives keys without a prefix; `prefix` receives the keys after the default prefix; other tables can be created for specific modes.

Here’s how I enter session mode:

```tmux
bind -n C-s \
  display-message "SESSIONS" \; \
  switch-client -T session-key-table
```

The following commands belong to `session-key-table`:

```tmux
bind -T session-key-table f display-popup -E -w 80% -h 80% \
  "tms 2>/dev/null || $HOME/.config/tmux/bin/sessionize"

bind -T session-key-table l choose-tree -Zs
bind -T session-key-table k run-shell "$HOME/.config/tmux/bin/kill-session"
```

Tool mode repeats the structure with `tools-key-table`. The first key chooses the domain; the second chooses the action.

## A key can retain its original meaning

`Ctrl+s` and `Ctrl+g` may already have meaning for the program within the panel. Therefore, pressing the same combination twice sends the key to the application:

```tmux
bind -T session-key-table C-s send-keys C-s
bind -T tools-key-table   C-g send-keys C-g
```

It's an explicit escape. Still, it changes the habit: to deliver `Ctrl+s` to the program, I need to type `Ctrl+s Ctrl+s` when tmux intercepts the first occurrence.

On some terminals, XON/XOFF flow control can intercept `Ctrl+s` and pause output before tmux receives the keystroke. My configuration documents no universal workaround. The shortcut depends on the terminal, shell and tmux handling the sequence as expected.

## Tools gain reusable windows

In `Ctrl+g` mode, the script takes a window name, a command and the current pane’s working directory:

```tmux
tool-window.sh LazyGit lazygit "#{pane_current_path}"
tool-window.sh Nvim    nvim    "#{pane_current_path}"
tool-window.sh Yazi    yazi    "#{pane_current_path}"
```

The script searches the session for a window with that name. If it finds one, it selects it. Otherwise, it creates one in the specified directory. Pressing `Ctrl+g g` again usually takes me back to the running instance of LazyGit.

Because the script identifies windows by name, it reuses a single `LazyGit` window per session, even when I want to work in two different directories.

## I have to keep track of the active mode

Two tables reduce the number of combinations I need to memorize, but the next key depends on the previous one. `f` can be text in the shell, sessionizer after `Ctrl+s`, or Yazi after `Ctrl+g`.

When I enter a key table, tmux displays “SESSIONS” or “TOOLS” on the message line for two seconds. I can also open a help file from tools mode. These cues help me remember which mode is active and what each key does.

The configuration expresses two stable categories and avoids occupying a global combination for each action. The design makes sense as long as the categories remain small and distinct.

If submodes, exceptions and keys with three meanings start to appear, the gain is lost. At this point I would prefer to remove little-used actions or leave them in the tmux command palette. A key chart is useful as a short vocabulary; it becomes a private language when it tries to contain everything.
