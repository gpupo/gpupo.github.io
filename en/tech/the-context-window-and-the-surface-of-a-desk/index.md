# The context window and the surface of a desk

Published: 2026-11-24
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/the-context-window-and-the-surface-of-a-desk/
Language: en
Portuguese original: https://www.gpupo.com/posts/janela-de-contexto-e-a-superficie-da-mesa-de-trabalho/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-11-24
Tags: Artificial intelligence, AI Agents, Context window

---

The context window limits how much material a model can consider in one run. During a class on AI agents, I used a work table to explain this limit.

<figure class="editorial-photo">
  <img src="/assets/images/janela-de-contexto-e-a-superficie-da-mesa-de-trabalho.webp" alt="Table seen from above with books, documents and a closed notebook on the left, leaving free space for an open notebook and a pen on the right." width="1200" height="800" loading="eager" decoding="async">
  <figcaption>Illustration supplied by Gilmar Pupo.</figcaption>
</figure>

Imagine a small table. You put the notebook down, open a notebook and now you need to look for where to put the rest. On a larger table, you can spread out documents, check references and keep work in progress in sight.

The context window has a similar relationship to this surface. This changes the way I prepare tasks, choose templates, and organize conversations with agents.

## What occupies this table

When I hand an assignment to an agent, the question I just wrote is just part of the material they receive.

Operating instructions, conversation history, excerpts from documents, search results and tool responses may also be on the table. What the agent produced before can return as consultation material in the next stage.

This space is measured in tokens, units in which content is represented for the model. To use the analogy, simply understand that each material occupies a part of the available surface.

And the table needs to accommodate the work that will still be produced. Input and output share the window boundary; in reasoning models, tokens used in this processing can also enter this account. There is also a specific limit for exit. A large table, therefore, does not mean an answer of unlimited size. The OpenAI documentation details this [input, output and reasoning count](https://developers.openai.com/api/docs/guides/conversation-state#managing-the-context-window).

## You need to have space to work

In class, I drew an entrance growing until there was little space for the exit. It's a way of visualizing a concrete limit: if I fill almost the entire window with input material, I reduce the capacity available for continuation.

This doesn't mean that every long question will get a short or bad answer. As long as there is sufficient capacity, extensive input may be just what the task requires. When approaching the limit, the behavior depends on the tool: it can prevent execution, reduce context, compress history, or limit continuation.

On the physical desk, it's the difference between having the necessary documents open and piling up so many papers that there's nowhere to write.

Therefore, before adding another file, I like to ask: **does this material help to perform the current task?**

## The file can remain in the closet

One point in this comparison deserves attention: having a document available and using its content at that moment are different situations.

I can have a folder with hundreds of files and only put three documents on the table. The rest remain saved and can be consulted when necessary.

With an agent that has reading and search tools, I can organize the work in the same way: locate the relevant files, read the necessary excerpts and return to the sources when a question arises.

The existence of the file on the computer does not guarantee that its contents are in context. Likewise, removing your content from the conversation doesn't have to mean deleting the file.

This distinction helps separate what is saved from what is being considered now. [Obsidian's [files organized with Bases](/en/tech/obsidian-bases-for-organizing-notes-and-working-with-ai-agents/) are an example of material that I can keep in files and consult depending on the task.

## A bigger table doesn’t solve everything

When choosing a model, the size of the window is an important characteristic. But it needs to be evaluated along with the ability to perform the task.

A person can have a huge desk and still not know how to analyze the documents they receive. The analogy also has this limit: available space and competence to work are different dimensions.

Therefore, I do not infer window size just from the price, name or position of a model in a family. I also don't treat a configuration of greater reasoning effort as if it increased the table.

I need to observe whether the model contains the necessary material and whether it can produce an adequate result. And I need to review this result.

## Compressing is reorganizing the material

As the conversation progresses, new roles come to the table. Some tools use compression to keep working: they reduce the representation of history and preserve information for the next steps.

In the analogy, it is like replacing part of the battery with continuity plugs. The implementation can go beyond a readable summary, but the practical idea is to free up space by carrying forward the required state. [OpenAI compression](https://developers.openai.com/api/docs/guides/compaction), for example, can produce an opaque item that carries state and reasoning with fewer tokens.

Compression is useful. The care is to check whether what matters for the next task is still available: decisions, restrictions, exceptions and references.

A decision recorded only in the middle of the conversation depends on how this history will be treated. I prefer to turn important decisions into records that I can review and that the agent can refer to again.

## Before cleaning the table, put away your work

In class, my guidance was to clean the table when there is a change of activity.

This requires preparing for continuity. If I spent an hour defining rules with the agent and start another session without recording those rules, I may need to rebuild some of the work.

Before closing a step, I can ask:

> Record the current objective, approved decisions, restrictions, files produced, pending issues and the next step. Indicate where the sources are that we will need to consult again.

I review this record and keep it with the project. In the next session, it serves as a starting point, accompanied by the necessary instructions and documents.

The file only helps if it is loaded or consulted. Keeping it is part of the job; prepare your recovery as well. I detail this care in [The agent's work needs to survive the conversation](/en/tech/the-agent-s-work-needs-to-survive-the-conversation/).

## Organizing the context is part of execution

In the class example, we were creating an agent to support the preparation of meetings for a church cell. There was a stage of research and definition of guidelines, followed by the production of the week's material.

After recording the approved guidelines, the production stage could begin with these rules and the message that would serve as the basis for the meeting. The research documents would continue to be available for consultation.

This is how I try to organize work with agents: define what needs to be on the table now, record what was decided and prepare the next step.

Before looking for a bigger table, it's worth looking at the papers I left lying around.

## Technical references

- [OpenAI — Conversation state](https://developers.openai.com/api/docs/guides/conversation-state): window limits, input, output and reasoning tokens.

- [OpenAI — Compaction](https://developers.openai.com/api/docs/guides/compaction): context reduction and state continuity.
