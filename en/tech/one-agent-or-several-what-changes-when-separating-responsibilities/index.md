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
Tags: AI, Agents, Development, Coding

---

I’ve been following experiments with subagents and trying different ways to divide up software development tasks. I see the value in splitting responsibilities, but I wouldn’t use multiple agents by default.

<figure class="editorial-photo">
  <img src="/assets/images/multiplos-agentes-especializados/orchestra.webp" alt="An orchestra gathers around a conductor on a brightly lit stage." width="1280" height="426" loading="lazy" decoding="async">
  <figcaption>The Cincinnati Symphony Orchestra. Quincena Musical / <a href="https://commons.wikimedia.org/wiki/File:Cincinnati_Symphony_Orchestra_Wikivoyage_FTT.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>. Uncropped WebP copy.</figcaption>
</figure>

Before deciding how many agents to use, I’d work out what I want to review at each stage. I can ask one agent to plan the change, define the tests, implement the code and then review the diff. Where would a second agent help?

## What division solves

When everything happens in a single step, the agent needs to interpret the objective, decide the strategy, edit the files and evaluate the result itself. This focuses many decisions on a difficult-to-audit output.

When I separate the roles, each step produces an artifact that can be inspected. The plan can be fixed before the code. Testing can be discussed before implementation creates a false sense of progress. The review receives a concrete change, not just a promise that the task was completed.

Splitting does not automatically create capacity. It creates control points even when the same agent performs all steps.

## A contract between stages

For the flow to work, I would define an input and output for each role. For example:

| Step | Input | Expected output |
| --- | --- | --- |
| Planning | problem, context and restrictions | plan with files and risks |
| Tests | plan and expected behavior | acceptance cases |
| Implementation | approved plan and testing | a change we can test |
| Review | diff, tests and context | findings and approval decision |

With a single agent, there is less coordination and greater continuity of context, but the review may repeat the same assumptions used in implementation. With multiple agents, you can get a second read or run independent parts in parallel, at the cost of more context, coordination, and consumption.

It is also possible to combine different models. A lower-cost model can explore the repository or prepare a first version. A more capable model can review a critical change. This distribution only makes sense when independence or parallelism compensates for the additional cost.

## Where to keep a person in the loop

I would maintain human approval when the plan changes architecture, touches sensitive data, modifies operations or may generate a relevant cost. The person does not need to review every line, but they must understand the decision and have a way to stop the flow.

It's also important to avoid a flow where all steps share the same wrong assumption. Independent testing, review with clear criteria and execution in a controlled environment remain necessary, with one or several agents.

I would start by separating the artifacts and checkpoints. Then I would decide whether the same agent should go through all the steps or if any of them justifies an independent agent. The choice depends on complexity, the cost of coordination, the need for parallelism, and the risk of a review repeating the same assumptions as the implementation.
