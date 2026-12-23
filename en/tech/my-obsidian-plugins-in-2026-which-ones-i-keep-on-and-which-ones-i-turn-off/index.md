# My Obsidian plugins in 2026: which ones I keep on and which ones I turn off

Published: 2026-11-06
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/my-obsidian-plugins-in-2026-which-ones-i-keep-on-and-which-ones-i-turn-off/
Language: en
Portuguese original: https://www.gpupo.com/posts/plugins-obsidian-uso-desativo-2026/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-11-06
Tags: Obsidian, Settings, Knowledge management

---

<figure class="editorial-photo">
  <img src="/assets/images/plugins-obsidian-2026.webp" alt="Open notebook with interconnected notes and search modules, templates, drawing and illuminated cards; other modules are disconnected on the table." width="1536" height="1024" loading="eager" decoding="async">
  <figcaption>AI-generated conceptual illustration: active and deactivated modules in a notebook.</figcaption>
</figure>

My Obsidian vault brings together study notes, references, texts, and inventories. To work with this material, I maintain native search, navigation and properties resources, as well as extensions for templates, drawings, export and study.

As of November 6, 2026, the configuration has **seven community plugins enabled and eight installed but turned off**. In the natives file, there are 13 on and 18 off entries.

This inventory cross-references the configuration with the vault files. Being enabled does not measure frequency of use, and deactivation does not alone explain the reason for the choice. There are even queries and shortcuts that remained after your plugins were turned off.

## The seven community members that I keep qualified

The versions below are the ones installed in my vault. The names and roles come from local manifests; the links lead to the corresponding projects.

| Plugins | Installed version | Function |
|---|---|---|
| [Kanban](https://github.com/obsidian-community/obsidian-kanban) | 2.0.51 | Create tables based on Markdown files. |
| [Template](https://github.com/silentvoid13/Templater) | 2.18.1 | Create and use templates. |
| [Pandoc Plugin](https://github.com/oliverbalfour/obsidian-pandoc) | 0.4.1 | Offer export commands for formats such as DOCX, ePub and PDF. |
| [Local Images Plus](https://github.com/sergei-korneev/obsidian-local-images-plus) | 0.16.4 | Download external media and adjust note links to local files. |
| [Omnisearch](https://github.com/scambier/obsidian-omnisearch) | 1.28.2 | Add a search engine to the vault. |
| [Excalidraw](https://github.com/zsviczian/obsidian-excalidraw-plugin) | 2.20.6 | Edit and view Excalidraw drawings. |
| [Spaced Repetition](https://github.com/st3v3nmw/obsidian-spaced-repetition) | 1.13.8 | Review flashcards and notes with spaced repetition. |

### Templates, search and export

The Template points to the `Templates` folder and is configured to trigger file creation. There is a shortcut associated with the ephemeral note template and a file with Templater syntax in this folder. The native templates feature is also turned on and uses the same directory.

When searching, Omnisearch has the shortcut `Mod+Shift+F`. In this configuration file, `Mod` represents `Ctrl` on Linux and `Cmd` on macOS, as per [API definition](https://github.com/obsidianmd/obsidian-api/blob/master/obsidian.d.ts). The native search remains enabled, but its opening command does not have a custom shortcut. The two mechanisms coexist.

Pandoc has a shortcut for PDF export. It is a prepared path for export, although this survey did not test the execution of Pandoc or its external dependencies.

### Images, drawings, cards and frames

Local Images Plus is configured to process created files, with real-time updating turned off. Obsidian itself sends new attachments to `assets`. These are settings consistent with keeping media together with notes, without allowing the plugin to assign the origin of each stored image.

In the `notes` folder, three files contain the `excalidraw-plugin` property, which identifies material in the Excalidraw format.

Spaced Repetition leaves a more specific record: five files in this folder contain review schedule comments ``. The setup recognizes `#flashcards`, uses `#review` for note review, and allows braced gaps. I already described this arrangement in the post about [flashcards and spaced repetition](/en/tech/flashcards-and-spaced-repetition-in-obsidian-questions-cloze-deletions-and-decks-in-my-vault/).

Kanban also has material in the vault: four files, outside of `notes`, have the property `kanban-plugin: board`. Searching only in the main notes folder would have left these frames out of the survey.

## The eight installed communities that are disconnected

| Plugins | Installed version | Function |
|---|---|---|
| Auto Rename from ID | 0.1.0 | Rename notes when saving, from property `id`. |
| [BuJo Bullets](https://github.com/frankolson/obsidian-bujo-bullets) | 1.2.1 | Add checkbox types for Bullet Journal markers. |
| [Dataview](https://github.com/blacksmithgu/obsidian-dataview) | 0.5.68 | Create queries and data visualizations. |
| [Highlightr](https://github.com/chetachiezikeuzor/Highlightr-Plugin) | 1.2.2 | Offer a marking menu with configurable colors. |
| [Mermaid Tools](https://github.com/dartungar/obsidian-mermaid) | 1.3.0 | Add visual tools to Mermaid diagrams. |
| [Shell commands](https://github.com/taitava/obsidian-shellcommands) | 0.23.0 | Define system commands and associate them with shortcuts or automations. |
| [Remove Newlines](https://github.com/handcartcactus/obsidian-remove-newlines) | 1.0.7 | Remove line breaks or empty lines from selected or pasted text. |
| [Typographer](https://github.com/coignard/obsidian-typographer) | 1.0.1 | Apply typographic adjustments, substitutions and character pairings. |

Dataview is the case that draws the most attention. In [August portrait](/en/tech/obsidian-for-writing-what-i-turned-off-and-what-i-kept/), he appeared among those qualified. It is now turned off, but 103 Markdown files directly in `notes` still contain the block opening `dataview`.

The queries remain saved, although the plugin that runs them is deactivated. Bases is turned on and there are 19 `.base` files outside the vault recycle bin. The coexistence of these files does not prove a complete migration from Dataview to Bases.

There are also shortcuts for Highlightr, BuJo Bullets and Remove Newlines. On mobile, the toolbar still references a BuJo Bullets command. Therefore, the list of shortcuts alone does not serve as an inventory of active plugins.

There are still 19 files directly in `notes` with `mermaid` blocks, even though Mermaid Tools is turned off. Disabling an extension does not delete material associated with it.

## Native plugins that stay connected

[Native plugins](https://obsidian.md/help/plugins) are the features included in Obsidian. On my `core-plugins.json`, the enabled inputs are these:

| Group | Connected inputs |
|---|---|
| Find and open files | File explorer, search and quick selector. |
| Browse relationships | Backlinks, outbound links and tags panel. |
| Consult metadata | Properties and Bases. |
| Create notes | Unique note templates and creator. |
| Access commands and monitor editing | Command palette, editor status and summary (Outline). |

The single note creator points to `notes`, uses a default template, and has the format `0.YYYYMMDD.HHmm`. `app.json` also directs new notes to `notes` and attachments to `assets`.

My reading of this set is that the environment favors opening files, writing, following relationships and working with properties.

## The natives I leave turned off

The full list of disabled entries is:

| Group | Inputs disconnected |
|---|---|
| Visual exploration and organization | Graph, Canvas, favorites and workspaces. |
| Capture and routine | Daily notes, random note and audio recorder. |
| Editing and reading support | Footnote panel, page preview, note composer, commands with `/` and word counter. |
| Presentation and web navigation | Slides and web viewer. |
| Services and recovery | Publish, Sync and recover files. |
| Another file entry | `markdown-importer`. |

The counts in this post correspond to entries saved in JSON. I kept the technical identifier `markdown-importer` to record exactly what is in the file.

Daily notes continue to have registered shortcuts, despite the feature being turned off. The graph and Canvas also remain disabled, as in the August post. Still, there is a drawing tool enabled: Excalidraw.

File recovery deserves a separate review. [Feature documentation](https://obsidian.md/help/plugins/file-recovery) describes recovery by periodic snapshots, copies of note contents. Since this option is turned off here, it should not be counted as active protection for this vault. Publish and Sync are also disabled; This state doesn't tell you what publishing or syncing processes exist outside of the application.
