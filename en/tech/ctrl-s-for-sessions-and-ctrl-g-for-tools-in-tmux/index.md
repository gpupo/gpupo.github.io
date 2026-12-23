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

## Vocabulary changes by one key

The [official tmux documentation](https://github.com/tmux/tmux/wiki/Getting-Started) explains that each binding belongs to a named table. The table `root` receives keys without a prefix; `prefix` receives the keys after the default prefix; other tables can be created for specific modes.

My sessions mode input is:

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

There is another historical edge. On some endpoints, `Ctrl+s` participates in XON/XOFF flow control and may pause the output before tmux receives it. The configuration does not document a defense for all environments. The shortcut is only portable when terminal, shell and tmux deliver the string as expected.

## Tools gain reusable windows

`Ctrl+g` mode calls a script with the current panel's window name, command, and directory:

```tmux
tool-window.sh LazyGit lazygit "#{pane_current_path}"
tool-window.sh Nvim    nvim    "#{pane_current_path}"
tool-window.sh Yazi    yazi    "#{pane_current_path}"
```

The script looks for a window with that name in the session. If found, select; if not, create it in the received directory. So repeating `Ctrl+g g` tends to fall back to the already open LazyGit rather than creating another instance.

This identity by name has a consequence. A session only holds one window called `LazyGit` under this contract, even though I want tools in two different directories. Grouping favors reuse, not multiplicity.

## The cost is to add state

Two tables reduce the number of combinations I need to memorize, but the next key depends on the previous one. `f` can be text in the shell, sessionizer after `Ctrl+s`, or Yazi after `Ctrl+g`.

The configuration shows “SESSIONS” or “TOOLS” in the message line for two seconds when entering each table. There is also a help file accessible from the tools mode itself. These clues are important because grouping does not remove complexity; he organizes it into temporary states.

The configuration expresses two stable categories and avoids occupying a global combination for each action. The design makes sense as long as the categories remain small and distinct.

If submodes, exceptions and keys with three meanings start to appear, the gain is lost. At this point I would prefer to remove little-used actions or leave them in the tmux command palette. A key chart is useful as a short vocabulary; it becomes a private language when it tries to contain everything.
