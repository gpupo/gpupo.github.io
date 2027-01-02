# How constraints give LLM workflows structure

Published: 2026-04-16
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/the-new-scaffolding-of-llms-is-made-of-restrictions/
Language: en
Portuguese original: https://www.gpupo.com/posts/scaffolding-de-restricoes-para-llms/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: LLM, AI, Development, Engineering, Quality

---

In software development, scaffolding usually means generating the initial structure of an application. When I work with language models, I’m more interested in the structure that sets limits on what the model can change.

<figure class="editorial-photo">
  <img src="/assets/images/scaffolding-de-restricoes-para-llms/scaffolding.webp" alt="Scaffolding covers the facade of a corner building." width="768" height="1024" loading="lazy" decoding="async">
  <figcaption>A three-tier scaffold. Felalo / <a href="https://commons.wikimedia.org/wiki/File:Andamio_de_tres_cuerpos_de_Aneur.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Uncropped WebP copy.</figcaption>
</figure>

There’s a practical reason for that. The freedom to find a new approach can also produce an unexpected change, an unnecessary dependency, or an unsubstantiated claim.

## What the agent needs to know
{: id="restriction-is-not-a-lack-of-capacity"}

A reliable workflow explains:

- which files can be changed;
- what tools are available;
- what format the output needs to have;
- which architectural standards must be preserved;
- which commands verify that the task is complete;
- when the agent should stop and ask for help.

Templates, `AGENTS.md`, schemas, tests and validation commands give the agent a starting point. The model can still reason, but it does not need to rediscover the entire structure of the project with each task.

## The risk of restricting too much

Predictability has value, especially in a corporate environment. But an organization that turns every task into a rigid sequence may miss the possibility of finding a better solution.

I would separate two ways of working. In exploratory mode, the agent can propose alternatives and expose uncertainties. In execution mode, the solution needs to respect contracts, permissions and tests. Mixing the two makes the team demand creativity when they need consistency, or block discovery when they don't yet know the problem.

Over time, a team that accepts every suggestion that fits a template can lose the ability to spot an important exception. People still need to understand why each constraint exists.

## A cycle I would use

1. explore possibilities with clear limits;
2. choose an approach and record the assumptions;
3. transform the decision into a template, test or rule;
4. carry out the task using only the allowed tools;
5. review cases where the standard was not sufficient.

If the agent finds a library that simplifies the task, I want to hear about it. Before adding it as a dependency, I’d want to review the proposal and the tests.
