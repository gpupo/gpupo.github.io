# The new scaffolding of LLMs is made of restrictions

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

In traditional development, scaffolding usually means creating the initial structure of an application. In workflows with LLMs, the structure that matters most may be different: limiting the solution space so that the model does not invent more than necessary.

<figure class="editorial-photo">
  <img src="/assets/images/scaffolding-de-restricoes-para-llms/scaffolding.webp" alt="Scaffolding covers the facade of a corner building." width="768" height="1024" loading="lazy" decoding="async">
  <figcaption>A three-tier scaffold. Felalo / <a href="https://commons.wikimedia.org/wiki/File:Andamio_de_tres_cuerpos_de_Aneur.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Uncropped WebP copy.</figcaption>
</figure>

This change was born from a practical problem. The same ability that allows the model to find a new approach can also produce an unexpected change, an unnecessary dependency, or an unsubstantiated claim.

## Restriction is not a lack of capacity

A reliable workflow explains:

- which files can be changed;
- what tools are available;
- what format the output needs to have;
- which architectural standards must be preserved;
- which commands validate the conclusion;
- when the agent should stop and ask for help.

Templates, `AGENTS.md`, schemas, tests and validation commands form a kind of trail. The model can still reason, but it does not need to rediscover the entire structure of the project with each task.

## The risk of restricting too much

Predictability has value, especially in a corporate environment. But an organization that turns every task into a rigid sequence may miss the possibility of finding a better solution.

I would separate two ways of working. In exploratory mode, the agent can propose alternatives and expose uncertainties. In execution mode, the solution needs to respect contracts, permissions and tests. Mixing the two makes the team demand creativity when they need consistency, or block discovery when they don't yet know the problem.

There is also a long-term risk: if the team accepts all the suggestions filtered by templates without understanding the reason for the restrictions, they lose the repertoire to recognize an important exception. Automation helps standardize, but does not replace technical training.

## A cycle I would use

1. explore possibilities with clear limits;
2. choose an approach and record the assumptions;
3. transform the decision into a template, test or rule;
4. perform with limited tools;
5. review cases where the standard was not sufficient.

The goal is not to remove everything new. It's deciding where it is desired and where it represents a risk. For this type of flow, well-designed constraints can reduce rework, while an exploratory space allows questioning the pattern when the problem is not yet well defined.
