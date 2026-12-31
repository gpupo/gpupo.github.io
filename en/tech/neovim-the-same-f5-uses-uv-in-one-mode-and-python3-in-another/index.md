# Neovim: the same F5 uses uv in one mode and python3 in another

Published: 2026-08-25
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/neovim-the-same-f5-uses-uv-in-one-mode-and-python3-in-another/
Language: en
Portuguese original: https://www.gpupo.com/posts/f5-roda-python-com-uv-menos-no-modo-de-insercao/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Neovim, Python, uv, Floaterm, Automation

---

On my Neovim, `F5` saves the Python file and opens a floating terminal to run it. It's a small shortcut for the edit, run, read the output and return to the code cycle.

<figure class="editorial-photo">
  <img src="/assets/images/f5-roda-python-com-uv-menos-no-modo-de-insercao/computer-keyboard.webp" alt="A black wired keyboard with a row of function keys along the top." width="1280" height="848" loading="lazy" decoding="async">
  <figcaption>A Lenovo keyboard with a numeric keypad. Raysonho @ Open Grid Scheduler / Grid Engine / <a href="https://commons.wikimedia.org/wiki/File:LenovoKeyboard.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>. Uncropped WebP copy.</figcaption>
</figure>

When I looked at the two mappings, I found a difference.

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

In normal mode, `F5` runs `uv run %`. If I press it while typing, Neovim leaves insert mode, saves the file and runs `python3 %`.

I could have tidied up the story and shown only the first mapping. That would have left out the most useful part of this note.

## What the shortcut solves

The symbol `%` is expanded by Vim into the current file. [Floaterm](https://github.com/voldikss/vim-floaterm) documents `FloatermNew` as the command that opens a terminal instance and accepts an external command. The `--autoclose=0` option keeps the window open after the process ends, preserving output and errors.

The module defines the shortcut only on the Python `FileType` event. It leaves `F5` alone for other file types.

The [uv documentation](https://docs.astral.sh/uv/guides/scripts/) explains how `uv run arquivo.py` runs a script in a Python environment and can resolve dependencies declared in the file itself.
Inside a project, `uv run` uses the project environment and checks that it’s up to date before running the script.

Calling the global interpreter directly bypasses that choice of environment based on the project or the script’s metadata.

## Why a script might fail in insert mode

If a package is installed only in the environment uv manages, the same script can run in normal mode and fail with `ModuleNotFoundError` in insert mode. The two commands can also pick up different versions of Python or its packages.

Nothing on screen warns me about that difference. I press the same key and see the file saved and run. The interpreter depends on which mode I was in.

I couldn’t find a reason in the source for keeping `python3` around. It might be left over from an earlier setup, or I might have wanted it for standalone scripts. I don’t have a record either way.

## One function for both mappings

If I want both modes to use uv, I can have the two mappings call the same function. Then I only have to change the command in one place.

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

This is a proposal. Before adopting it, I’d check how `stopinsert()` behaves in my version of Neovim and whether Floaterm starts in the right project directory.

There are also cases where `uv run %` should not discover the parent project. The documentation offers `--no-project` for scripts that need to be run outside of that environment. The current shortcut chooses autodiscover, which is convenient for my flow but not universal.

This F5 does not replace tests, lint, CI or a command documented in the project. It reduces the friction of a local execution and leaves the error visible in a terminal that does not close.

It's also a good example of how small automations accumulate contracts. “Running the file” involves saving, choosing an interpreter, discovering the environment, installing or synchronizing dependencies, defining the directory and preserving the output. Two almost identical lines managed to disagree on one of these contracts.

I still have to decide whether I want `uv` and `python3` to behave differently here. If I don’t, the clearest way to document that decision would be to have both mappings call the same function.
