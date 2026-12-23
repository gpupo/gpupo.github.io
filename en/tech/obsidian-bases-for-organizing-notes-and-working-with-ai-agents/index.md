# Obsidian Bases for organizing notes and working with AI agents

Published: 2026-11-24
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/obsidian-bases-for-organizing-notes-and-working-with-ai-agents/
Language: en
Portuguese original: https://www.gpupo.com/posts/bases-obsidian-organizar-notas-agentes-ia/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-11-24
Tags: Obsidian, Knowledge management, Artificial intelligence

---

I have a collection of music software that I have acquired over the years. Some came with equipment, others were offered at no cost, but required registering the purchase to obtain a license.

<figure class="editorial-photo">
  <img src="/assets/images/bases-obsidian-organizar-notas-agentes-ia/card-catalog.webp" alt="Banks of wooden drawers line both sides of a lit passageway." width="1150" height="1150" loading="lazy" decoding="async">
  <figcaption>Yale University’s card catalog. Attributed to Ragesoss / <a href="https://commons.wikimedia.org/wiki/File:Yale_card_catalog.jpg">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:Yale_card_catalog.jpg#Licensing">public domain</a>. Uncropped WebP copy.</figcaption>
</figure>

I saved this information in a spreadsheet. Over time, my difficulty became remembering what each software was for. The name alone didn't always help.

After I started working with AI agents, I asked them to organize this collection into individual files. Each software now has its own note. Obsidian's Bases gave me a way to consult the set: view the records, filter categories and open the file when I need the details.

This arrangement interests me because it combines an organized view of the collection with files that I can read, review, and hand over to an agent.

## A line in the table and a complete note

[Bases is a native feature of Obsidian](https://obsidian.md/help/bases) that allows you to create views about files and their properties. In a table view, each row represents a file and the columns show properties.

I can look at a list of software, find what I'm looking for, and open the corresponding note. In the form, I have space for description, references and observations that would be uncomfortable in a cell.

In my collection, I also asked for miniatures to help with visual identification. I organized category columns and showed, during a class, how I could search for reverb software.

The table resolves the set query. The note allows you to delve deeper into a specific record.

## Where is the data

Note data remains in Markdown files and their properties. The [Base configuration](https://obsidian.md/help/bases/syntax) — such as visualizations, filters and formulas — can be in a file with the extension `.base`.

This separation is important to understand how it works. The Base defines how to present and consult the records; each record preserves its contents.

A software note could start like this, in a fictional example:

```markdown
---
tipo: software
fabricante: Fabricante Exemplo
categoria:
  - reverb
situacao: adquirido
---

# Reverb Exemplo

## Para que serve

Reverberação para uso em produção musical.

## Referências

Links para documentação e informações de instalação.

## Observações

Anotações de uso e avaliação.
```

The header properties allow you to organize the query. The body of the note contains more extensive explanations and observations.

If I want to filter by category, I need to register it as a property. Writing “this software is a reverb” in a paragraph is not equivalent to filling in the field used by the filter.

## The same records can answer different questions

A Base can have [several views](https://obsidian.md/help/bases/views), each with its own display configuration, ordering and filters.

For a software catalog, I could organize queries like these:

| View | Question I want to answer |
| - | - |
| All Software | What have I registered? |
| Reverb | Which registers are classified as reverb? |
| By manufacturer | What software do I have from a certain manufacturer? |
| Incomplete registration | Which cards are still uncategorized? |

These views query the same records. I don't need to keep a copy of the file for each way of browsing the collection.

Choosing properties starts with the questions I want to ask. If information needs to serve as a filter, it is worth defining how it will be filled out.

## The agent organizes the files and I review the set

An agent with authorized access to files can help create files, fill in properties, and organize scattered content. For this to work well, I need to define the record pattern.

In class, we used a fictitious register of members of a church cell. First, I asked for a form for each person. Then, I requested a Base to consult the set.

The example made visible a practical possibility: receiving information in a text and distributing it among the corresponding records. The agent could help with this filling, while I would use Obsidian to check the result.

There is a difference between explaining how to complete a registration and actually updating your files. This flow allows the agent to perform the update and leave a delivery that I can inspect.

To start a software catalogue, a guide could be:

> Create a Markdown note for each software from the provided material. Use the type, manufacturer, category and situation properties. Preserve references and record uncertain information as pending issues. Don't invent missing data. Create a Base with a table of records and a view for uncategorized records.

Then, I would open the Base to review the organization and consult the notes to check the details.

## Consistency needs to enter the instruction

If each listing uses a different name for the same property, the query becomes difficult to maintain. `categoria`, `categorias` and `tipo_de_efeito` could end up representing the same thing in different registers.

Therefore, I try to define a few fields, with stable names and filling examples.

I also need to separate absence of information from a conclusion. An empty field may indicate that I have not yet researched that data. The agent should not fill in a category just to make the table complete.

Visualization helps you locate gaps. Verification depends on going back to the record and sources.

In the case of people's records, I also consider what information is needed and who will have access to the files. The ease of creating fields is no reason to accumulate personal data.

## The form also serves as context for other work

One of the possibilities I mentioned in class was to use an already organized note as a starting point for a conversation with a specialized agent.

If I want to study a software, I can provide its file, indicate references and ask for help with a specific task. The record gathers information that I would have to look for again.

This connects the organization of the collection to the use of AI: the agent helps structure the files, I review them, and the files start to support further work.

I still need to indicate which files to consult. The existence of the note in the safe does not guarantee that its contents will be available to the agent in that session. This difference appears in the [analogy between the context window and the work table](/en/tech/the-context-window-and-the-surface-of-a-desk/). To resume the project in another session, I also need to [preserve decisions and prepare for continuity](/en/tech/the-agent-s-work-needs-to-survive-the-conversation/).

## Start with a consultation that is needed

To experiment with Bases, I would start with a small set of records and a concrete question.

In my case, it was understanding what the software I already had was for. In other projects, it could be locating machine components, consulting a product catalog or tracking commercial opportunities.

From this question, I define the necessary properties, organize some files and create the first visualization. Then I observe what really helps in the consultation.

What attracts me to this combination is being able to work in two scales: going through the set through the Base and opening each note to understand its details. With the files organized, I also have clearer material to guide the agent's next work.

## References

- [Introduction to Bases — Obsidian documentation](https://obsidian.md/help/bases)

- [Previews — Obsidian documentation](https://obsidian.md/help/bases/views)

- [Bases syntax — Obsidian documentation](https://obsidian.md/help/bases/syntax)
