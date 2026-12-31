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
Tags: Neovim, Python, UV, Floaterm, Automation

---

On my Neovim, `F5` saves the Python file and opens a floating terminal to run it. It's a small shortcut for the edit, run, read the output and return to the code cycle.

<figure class="editorial-photo">
  <img src="/assets/images/f5-roda-python-com-uv-menos-no-modo-de-insercao/computer-keyboard.webp" alt="A black wired keyboard with a row of function keys along the top." width="1280" height="848" loading="lazy" decoding="async">
  <figcaption>A Lenovo keyboard with a numeric keypad. Raysonho @ Open Grid Scheduler / Grid Engine / <a href="https://commons.wikimedia.org/wiki/File:LenovoKeyboard.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>. Uncropped WebP copy.</figcaption>
</figure>

The current mapping, however, does not perform the same thing in all modes:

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

In normal mode, it runs `uv run %`. In insert mode, exit to normal mode, save and run `python3 %`.

I could clean up the story and just show the first case. The difference is precisely the most useful part of this record.

## What the shortcut solves

The symbol `%` is expanded by Vim into the current file. [Floaterm](https://github.com/voldikss/vim-floaterm) documents `FloatermNew` as the command that opens a terminal instance and accepts an external command. The `--autoclose=0` option keeps the window open after the process ends, preserving output and errors.

The shortcut is only created in the `FileType` event for Python. For other file types, `F5` is not supported by this module.

Along the way with uv, [official documentation](https://docs.astral.sh/uv/guides/scripts/) explains that `uv run
arquivo.py` runs a script in a Python environment and can resolve dependencies declared in the file itself. Within a project, `uv run` uses the project environment and checks that it is up to date before running.

This makes the shortcut more interesting than calling a global interpreter: the project context or script metadata participates in the execution.

## The difference between modes is not cosmetic

If the script depends on packages available only in the uv-managed environment, pressing the same key may work in normal mode and fail in insert mode with `ModuleNotFoundError`. You can also choose different versions of Python or dependencies.

The editor does not show this difference before execution. The key and visible action are the same: save and run. The hidden contract changes depending on Neovim's modal state.

I didn't find a justification in the source for keeping `python3` as a fallback. Maybe it was an earlier stage of the setup. Maybe it was intentional for projectless scripts. Without a record, any causal explanation would be invented.

## Likely fix is less than a new plugin

If the current intention is to always respect uv, both mappings can call the same command. A small function prevents future changes from deviating again:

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

This excerpt is a proposal, not the configuration applied during this report. Before adopting it, I would check how `stopinsert()` behaves in the Neovim version used and whether the Floaterm working directory matches the expected project.

There are also cases where `uv run %` should not discover the parent project. The documentation offers `--no-project` for scripts that need to be run outside of that environment. The current shortcut chooses autodiscover, which is convenient for my flow but not universal.

This F5 does not replace tests, lint, CI or a command documented in the project. It reduces the friction of a local execution and leaves the error visible in a terminal that does not close.

It's also a good example of how small automations accumulate contracts. “Running the file” involves saving, choosing an interpreter, discovering the environment, installing or synchronizing dependencies, defining the directory and preserving the output. Two almost identical lines managed to disagree on one of these contracts.

The next adjustment is not to add another layer to the editor. It's deciding whether the difference between `uv` and `python3` still has a purpose. If not, the best documentation would be to make both modes perform exactly the same function.
