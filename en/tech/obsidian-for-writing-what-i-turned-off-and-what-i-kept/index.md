# Obsidian for Writing: What I Turned Off and What I Kept

Published: 2026-08-24
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/obsidian-for-writing-what-i-turned-off-and-what-i-kept/
Language: en
Portuguese original: https://www.gpupo.com/posts/meu-obsidian-de-escrita-tem-o-grafo-desligado/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Obsidian, Writing, Settings, Productivity

---

My writing Obsidian has the graph turned off. Canvas, daily notes, presentations, audio recorder, word counter and random note are also turned off.

<figure class="editorial-photo">
  <img src="/assets/images/meu-obsidian-de-escrita-tem-o-grafo-desligado/notebook.webp" alt="Three notebooks of different sizes with labels on their covers." width="1280" height="960" loading="lazy" decoding="async">
  <figcaption>Paper notebooks. L.Marie / <a href="https://commons.wikimedia.org/wiki/File:Notebooks.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>. Uncropped WebP copy.</figcaption>
</figure>

This did not come from a theoretical defense of minimalism. It is the state observed in the current vault native plugins file. Next to the deactivated options, the file explorer, search, backlinks, outgoing links, properties, templates, outline and Bases remain connected.

The setup better describes my writing environment than a list of features Obsidian offers.

## The recommendation and configuration

In January 2026, I saved a note about turning Obsidian into a focused writing app. It compiled recommendations for Live Preview, section folding, backlinks, outline, Better Word Count, reading time, word goals, footnote shortcuts and different “zen mode” plugins.

In the current configuration, much of this list does not appear. Better Word Count, Reading Time, Writing Goals, ProZen, Typewriter Scroll, and Stille are not among the enabled community plugins. The native word counter is turned off.

Contrast is useful because it separates a research note from the actually adopted environment. The first said “these options can help”. The current JSON says “these options are on”. They are not the same evidence.

Resources that have become active can be grouped by the work they perform:

| Work | Active Features |
|---|---|
| find file | explorer, global search and quick selector |
| scroll through a long text | outline |
| relate notes | backlinks and outbound links |
| maintain metadata | properties and Bases |
| start a structure | templates and unique identifier |
| edit | Live Preview, Conversion of HTML and Local Markdown Files |

`app.json` creates new notes inside `notes`, sends attachments to `assets`, keeps Live Preview turned on, and uses source mode as the default preview. “Readable” line length is off and so are line numbers.

There are also nine active community plugins, including Dataview, Kanban, Templater, Pandoc, Omnisearch and Excalidraw. Therefore, “graph off” does not mean “pure Obsidian” nor “without plugins”. It just means that the visible surface was chosen by function, and the graph does not occupy a place on that surface today.

Backlinks and graphs start from the same relationships, but answer different questions. A backlinks panel helps you find which notes mention the open file. The graph shows a larger network, which can be useful for exploring connections, but is not necessary for editing a paragraph.

The same goes for daily notes. Turning them off doesn't make writing better. It only removes a time stream that is not active in this vault. Templates remain linked because they reduce repetitive work in creating certain types of notes.

My interpretation is that the current configuration prioritizes local actions: opening, writing, navigating the outline, following a reference, searching and applying metadata.

## Disconnected does not mean rejected

One pitfall when documenting personal configuration is turning state into doctrine. `"graph": false` proves that the feature is currently turned off. It does not prove that graphs are useless, that they have never been used or that no one should activate them.

There are also choices that deserve independent review. `file-recovery` is off, for example. A vault backup can reduce some of the risk, but it does not necessarily replace local recovery of a recent edit.

If I were to rebuild the environment on another machine, I would start with the active resources in the JSON, not the recommendations note. Then I would add a function only when faced with a task that it solves. The value of this inventory is not in teaching the “right” Obsidian setup. It's about remembering that the effective writing application is the set that stays connected, not the set that once seemed interesting in a note.
