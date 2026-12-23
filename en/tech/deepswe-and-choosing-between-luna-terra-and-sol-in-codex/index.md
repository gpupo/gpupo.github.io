# DeepSWE and choosing between Luna, Terra, and Sol in Codex

Published: 2026-08-03
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/deepswe-and-choosing-between-luna-terra-and-sol-in-codex/
Language: en
Portuguese original: https://www.gpupo.com/posts/deepswe-escolha-pratica-luna-terra-sol-codex/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: AI, Codex, DeepSWE, Agents, Development, Benchmarks

---

Choosing an AI model for software development shouldn't just depend on marketing, the size of the model, or how it feels after a good response. In everyday work, three factors matter most:

- ability to complete real tasks;
- cost per execution;
- complexity and risk of the project.

[DeepSWE](https://deepswe.datacurve.ai/) provides an external capability signal for software engineering agents. The [benchmark article](https://arxiv.org/abs/2607.07946) and [results panel](https://deepswe.datacurve.ai/) help me combine this signal with the context of each project to choose between the Luna, Terra, and Sol profiles that I use in Codex.

The practical question is not which profile wins in any given situation. It is when the additional capacity of a more expensive profile makes the investment worthwhile.

## What does DeepSWE measure

DeepSWE evaluates agents on tasks that are closer to everyday development: understanding existing repositories, modifying multiple files, correcting behaviors, and implementing features that need to undergo automated checks.

[Benchmark paper](https://arxiv.org/abs/2607.07946) describes 113 original tasks, spread across 91 active repositories and five languages: TypeScript, Go, Python, JavaScript, and Rust. The reference solutions modify, on average, seven files and add approximately 668 lines of code.

Tasks and checkers are available in the [DeepSWE repository](https://github.com/datacurve-ai/deep-swe). This structure makes the benchmark more informative than isolated implementation exercises. The agent needs to navigate the codebase, understand dependencies, decide where to change the system, and complete the task without breaking existing behavior.

The result is still a benchmark measure. It does not replace testing in our own repository, but it helps to avoid making a choice based solely on subjective impression.

## Results observed in Codex profiles

These are the results I'm using to compare the profiles in Codex:

| Profile | Result in DeepSWE | Average cost per task |
| --- | ---: | ---: |
| Sol, `gpt-5.6-sol[max]` | 73% | US$8.39 |
| Terra, `gpt-5.6-terra[max]` | 70% | US$3.96 |
| Luna, `gpt-5.6-luna[max]` | 67% | US$0.61 |

Costs are averages of the execution used in this comparison. They should not be interpreted as a universal price for the model, because reasoning effort, harness, provider and configuration can change the final value.

All results in the table use effort `max`. They compare models under this configuration, not the standard Codex experience. [Official guidance](https://learn.chatgpt.com/docs/models.md) recommends starting with Sol when in doubt and using the least effort that produces the required result. Therefore, the benchmark alone does not determine what the initial model should be in everyday work.

The performance difference is relatively small: six percentage points separate Luna and Sol. The cost changes much more. Sol costs more than 13 times the average value of Luna, while Terra costs less than half of Sol and is just three percentage points behind in the result.

This range suggests a routing policy. The most expensive profile should come in when the task requires its capacity, not by default.

<figure class="editorial-photo">
  <img src="/assets/images/deepswe-score-vs-cost.png" alt="DeepSWE scores against average cost per task." width="1031" height="658" loading="lazy" decoding="async">
  <figcaption>Score versus average cost per task from <a href="https://deepswe.datacurve.ai/">Datacurve’s DeepSWE dashboard</a>.</figcaption>
</figure>

<figure class="editorial-photo">
  <img src="/assets/images/deepswe-score-vs-agent-steps.png" alt="DeepSWE score against average agent steps per task." width="1031" height="658" loading="lazy" decoding="async">
  <figcaption>Score versus average agent steps per task from <a href="https://deepswe.datacurve.ai/">Datacurve’s DeepSWE dashboard</a>.</figcaption>
</figure>

## How I would use each profile

### Luna: speed, volume and exploration

Luna is the lowest cost profile. A result of 67% shows that it can solve a relevant portion of the benchmark tasks, even though it costs US$0.61 per execution in this comparison.

I would start with Luna in activities like:

- explore a code base;
- generate documentation;
- create initial tests;
- perform repetitive changes;
- investigate alternatives;
- prepare a first implementation.

This profile also makes sense in experimental projects or low-risk tasks where multiple attempts help find the solution.

Luna does not have to be the absolute best profile. It needs to be enough to get the job done when cost, speed, and volume of executions matter more than the highest possible success rate in a single attempt.

### Terra: Cost-driven starting point

Terra is the most balanced profile in this comparison. It achieves 70% on DeepSWE, three points below Sol, with an average cost of $3.96 per task.

I would use it as a starting point to:

- implement functionalities;
- fix bugs;
- create integrations;
- modify multiple files;
- work on existing bases;
- carry out refactorings of moderate complexity.

Terra occupies the space between economy and capacity. It tends to be a more appropriate choice for high frequency daily development, when paying the highest cost on every run does not produce a proportional return.

A standard profile does not need to beat all benchmarks. It needs to offer a consistent relationship between result, cost and amount of use.

### Sol: maximum capacity for critical tasks

Sol leads this comparison with 73%, but costs $8.39 per task. I would deliberately trigger it in situations like:

- bugs difficult to reproduce;
- architectural changes;
- major refactorings;
- migrations;
- changes in critical components;
- tasks with high failure costs;
- problems that did not progress with smaller profiles.

A small difference in completion rate can justify the cost when an incorrect implementation requires hours of review, disrupts an operation, or introduces a difficult-to-detect problem.

The risk is in turning this exception into a standard. Using Sol in every simple change increases the cost without necessarily improving the result.

## The benchmark doesn't tell the whole story

The DeepSWE uses a common harness, the `mini-swe-agent`, with standardized tasks and conditions. Agents work primarily with access to Bash, which allows them to compare results on a common basis.

This standardization is an advantage for the benchmark, but it leaves out part of the context of a real project. In my use of Codex, an agent can receive:

- files `AGENTS.md`;
- specific skills;
- instructions per repository;
- auxiliary tools;
- architectural conventions;
- validation commands;
- domain documentation;
- different levels of reasoning.

These elements can greatly change the result. A smaller profile, with well-structured context and available validations, can outperform a larger profile that works without sufficient guidance. Likewise, an advanced profile cannot single-handedly fix a project without testing, documentation, or clear completion criteria.

The benchmark measures relative capacity under a controlled configuration. The project configuration determines how much of this capacity will be used.

## A simple policy of choice

My starting rule, guided by the cost observed in this comparison, is:

> Luna to explore. Terra to execute. Sol to unlock.

A task can start at Luna. If the implementation does not move forward, it may migrate to Terra. If the problem persists or involves a critical decision, Sol becomes a justifiable alternative.

This scaling avoids paying for the highest profile before understanding the problem. It also creates an operational signal: the frequency with which a task needs to be raised shows where the project may be poorly documented, untested, or more complex than estimated.

This is my policy, not the universal standard of Codex. I would treat it as a hypothesis until I compare the models and effort levels on real tasks in the repository itself.

## Turning the choice into an engineering decision

Before starting a task, I would ask these questions:

1. Is the work exploratory or goes directly to production?
2. Does the task involve architecture, migration or multiple components?
3. Does the repository have reliable tests and clear validation commands?
4. What is the cost of incorrect implementation?
5. Will the task be performed many times or just once?
6. Will the agent need to modify a few files or a large part of the system?

The answers guide the starting point:

| Situation | Home profile | Reason |
| --- | --- | --- |
| Exploration, documentation and repetitive tasks | Luna | More low-cost attempts |
| Features, bugs and day-to-day maintenance | Terra | Balance between capacity and cost |
| Architecture, migration and high risk | Sol | Increased chance of completing a critical task |

This policy does not need to be fixed. I would record profile used, cost, validation result and need for review. After a few tasks, this data allows you to adjust the limits based on the project itself.

## Conclusion

DeepSWE alone does not answer which profile we should use. It provides an external reference to compare capacity and cost, while the project context defines how much of that capacity is needed.

With the results observed, Terra is my initial hypothesis for everyday work when cost weighs in the decision. Luna may make more sense for exploration, volume, and low-risk tasks. Sol remains available for complexity, roadblocks, and consequences that justify the additional cost.

If I were starting a project today with this cost policy, I would test Terra as a starting point, forward exploratory tasks to Luna, and scale up to Sol when testing, risk, or complexity shows this is necessary. Another team might start with Sol and reduce model or effort later. The next step would be to measure cost and results in the repository itself, because it is this evidence that transforms the benchmark into a useful decision.
