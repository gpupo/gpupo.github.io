# The context window is also a cost variable

Published: 2026-04-25
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/the-context-window-is-also-a-cost-variable/
Language: en
Portuguese original: https://www.gpupo.com/posts/custo-da-janela-de-contexto/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: LLM, AI, Costs, Development, Observability

---

While working with LLMs in production, one thing became clear: the cost of a run doesn't just depend on the chosen model. The size of the context window also changes the account.

<figure class="editorial-photo">
  <img src="/assets/images/custo-da-janela-de-contexto/abacus.webp" alt="A black-and-white drawing of an abacus with numbered rows of beads." width="1280" height="904" loading="lazy" decoding="async">
  <figcaption>Counting with an abacus. Pearson Scott Foresman / <a href="https://commons.wikimedia.org/wiki/File:Abacus_%28PSF%29.png">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:Abacus_%28PSF%29.png#Licensing">public domain</a>. Uncropped WebP copy.</figcaption>
</figure>

A development session can accumulate files, history, instructions, tool outputs, and messages. When the context grows, each new call can carry a larger amount of input, even if the final question is short.

## The limit needs to be visible

In a configuration I used, some models had a price jump when the entry passed a certain threshold, close to 200 thousand tokens. This value should not be treated as a universal rule: prices, models and charging methods change.

The principle remains valid. If the system does not show the actual size of the request, the team only finds out the cost from the invoice.

I added an alert to my encoding agent to warn when the session crosses a configured threshold. The alert does not automatically stop work. It allows you to decide whether it is worth compressing the history, opening a new session or continuing to pay for the accumulated context.

## What to measure

To control cost, I would track:

- entry tokens per call;
- output tokens;
- context accumulated in the session;
- estimated cost per task;
- number of compressions and restarts;
- result obtained after context reduction.

It would also separate necessary context from convenient context. An entire repository may seem useful, but irrelevant statements, old logs, and repeated responses increase the volume without improving the decision.

In addition to volume, [the effective capacity of a long context](https://www.bpstrat.com.br/post/longer-context/) needs to be tested in the actual task: the announced limit does not guarantee that the model will find and use each piece of information with the same quality.

## Compress without losing the task

Compression shouldn't just be about cutting out old messages. I would preserve the objective, restrictions, decisions already made, files changed, tests run and issues still open. The summary needs to be a verifiable artifact, not a new source of ambiguity.

In tasks with a large codebase, the context cost needs to be included in the workflow design. Before putting an automation into production, I would measure the typical size of requests and set a budget per task.

The model is a part of the cost. The context we send to it is also an engineering decision.
