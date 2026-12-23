# One agent or several? What changes when separating responsibilities

Published: 2026-06-12
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/one-agent-or-several-what-changes-when-separating-responsibilities/
Language: en
Portuguese original: https://www.gpupo.com/posts/multiplos-agentes-especializados/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: AI, Agents, Development, Codification

---

I have been following experiences with subagents and testing ways to separate work into development flows with AI. I see value in sharing responsibilities, but I still don't think multiple agents should be the default choice.

<figure class="editorial-photo">
  <img src="/assets/images/multiplos-agentes-especializados/orchestra.webp" alt="An orchestra gathers around a conductor on a brightly lit stage." width="1280" height="426" loading="lazy" decoding="async">
  <figcaption>The Cincinnati Symphony Orchestra. Quincena Musical / <a href="https://commons.wikimedia.org/wiki/File:Cincinnati_Symphony_Orchestra_Wikivoyage_FTT.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>. Uncropped WebP copy.</figcaption>
</figure>

The most useful distinction, for me, is between doing everything in one step and separating the work into papers that can be inspected. These roles can be assumed by a single agent at different times or distributed among several agents.

A possible flow separates:

- planning;
- definition of tests;
- implementation;
- revision.

First comes the plan. Then the acceptance criteria, implementation and review of the diff. Separation does not determine how many agents must participate; it only makes explicit what needs to be produced and verified at each moment.

## What division solves

When everything happens in a single step, the agent needs to interpret the objective, decide the strategy, edit the files and evaluate the result itself. This focuses many decisions on a difficult-to-audit output.

When the papers are separated, each step produces an artifact that can be inspected. The plan can be fixed before the code. Testing can be discussed before implementation creates a false sense of progress. The review receives a concrete change, not just a promise that the task was completed.

Splitting does not automatically create capacity. It creates control points even when the same agent performs all steps.

## A contract between stages

For the flow to work, I would define an input and output for each role. For example:

| Step | Entrance | Expected output |
| --- | --- | --- |
| Planning | problem, context and restrictions | plan with files and risks |
| Tests | plan and expected behavior | acceptance cases |
| Implementation | approved plan and testing | diff executable |
| Review | diff, tests and context | findings and approval decision |

With a single agent, there is less coordination and greater continuity of context, but the review may repeat the same assumptions used in implementation. With multiple agents, you can get a second read or run independent parts in parallel, at the cost of more context, coordination, and consumption.

It is also possible to combine different models. An economic model can explore the repository or prepare a first version. A more capable model can review a critical change. This distribution only makes sense when independence or parallelism compensates for the additional cost.

## Where to keep a person in the loop

I would maintain human approval when the plan changes architecture, touches sensitive data, modifies operations or may generate a relevant cost. The person does not need to review every line, but they must understand the decision and have a way to stop the flow.

It's also important to avoid a flow where all steps share the same wrong assumption. Independent testing, review with clear criteria and execution in a controlled environment remain necessary, with one or several agents.

I would start by separating the artifacts and checkpoints. Then I would decide whether the same agent should go through all the steps or if any of them justifies an independent agent. The choice depends on complexity, the cost of coordination, the need for parallelism, and the risk of a review repeating the same assumptions as the implementation.
