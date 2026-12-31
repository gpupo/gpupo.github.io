# The cost of making AI understand your software

Published: 2026-10-29
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/the-cost-of-making-ai-understand-your-software/
Language: en
Portuguese original: https://www.gpupo.com/posts/o-custo-de-fazer-a-ia-entender-seu-software/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-11-06
Tags: AI Agents, Software architecture, Costs, Context, Software engineering

---

Ask an AI agent to make a small change to an application. Maybe change a validation rule, add a field or correct a behavior.

<figure class="editorial-photo">
  <img src="/assets/images/o-custo-de-fazer-a-ia-entender-seu-software/code-review.webp" alt="Two people examine code at the same workstation." width="1280" height="960" loading="lazy" decoding="async">
  <figcaption>Pair programming. Vajrapani666 / <a href="https://commons.wikimedia.org/wiki/File:Pair_Programming_3.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Uncropped WebP copy.</figcaption>
</figure>

The change may require just a few lines of code. Even so, the agent starts by reading files, looking for references, investigating dependencies and trying to figure out how the system works.

Sometimes, after consuming thousands of tokens, you finally find the right place to make the change.

In the next session, faced with another task, part of this work begins again.

It's easy to look at this process and conclude that we are spending too many tokens. But the question that interests me is another: **why did it take so much work to understand such a small change?**

Perhaps we are paying AI to discover relationships that the architecture itself should make evident.

## The code does not explain itself

One of the promises of programming agents is that we can hand over a task and let them probe the repository, find the necessary files, and implement the solution.

This works. But investigating a system has a cost.

Imagine a business rule distributed between the backend, the frontend and some auxiliary processes. For a developer familiar with the project, these relationships may be part of the knowledge accumulated over the months.

For an agent started in a new session, they need to be discovered.

It looks for references, reads implementations and tries to reconstruct dependencies between components. When responsibilities are mixed or rely on undocumented conventions, this investigation grows.

We are not facing a new problem. Developers also spend time understanding systems.

The difference is that a person preserves some of this knowledge between tasks, while an agent often needs to receive or retrieve the context again.

With AI, part of this effort appears as token consumption.

If a change requires less context to understand, this may indicate an architecture that is easier to modify. It's an interesting hypothesis, but I would be careful about turning token consumption into a direct metric of quality.

## Tokens do not measure architecture

Token consumption depends on many things besides the code.

The model chosen, the way you use tools, the conversation history and the number of attempts can greatly change the result.

An agent may consume fewer tokens simply because it has received less information. This does not mean that you have a better understanding of the problem. Maybe you missed an important dependency.

I can also reduce consumption by preventing it from running additional checks. The bill decreases, but the risk may increase.

For me, the most interesting indicator would be the **cost to complete a change correctly**.

This includes investigation, implementation, testing, corrections, and review.

An agent that consumes more tokens because it ran relevant tests may be more cost-effective than one that produced a short answer and left a defect for someone to find later.

Consumption continues to be useful. It just needs to be interpreted along with the result.

## The agent does not need to know the entire company

In my work with agents, I have paid a lot of attention to instruction files, like [`AGENTS.md`](/en/tech/how-agents-md-guides-agents-within-a-repository/), and ways to preserve decisions between sessions.

The idea is not to create an encyclopedia about the project and hand it over to the model.

It's exactly the opposite.

An agent needs to understand what task it should perform, what constraints it should respect, where to look for relevant information and how to check if it has finished.

This requires selecting context.

A `AGENTS.md` file can present the repository organization, test commands, and fundamental development rules. Specific documentation remains separate, available when needed.

The same goes for architectural decisions. If a team decided not to add a certain dependency, there is no need to rebuild the entire discussion with each new session.

**Saving knowledge does not mean putting all knowledge in the context window.**

The information may be in the repository, a knowledge base, or other persistent storage. The important thing is to be able to recover it when it becomes relevant.

This distinction changes the responsibility of those who develop systems with agents.

It's not enough to choose a good model. It is necessary to design the environment in which he works.

## The cost of starting over

A characteristic of agents is that their sessions can be temporary. The context used to solve a problem today may not be available tomorrow.

This behavior led me to value something quite simple: [checkpoints](/en/tech/versioning-means-creating-checkpoints/).

When a task requires multiple steps, some information should survive the conversation.

What was decided? What has already been implemented? What tests were run? What remains to be checked?

This information can be preserved in versioned files, execution plans, or other persistent mechanisms.

In the next session, the agent retrieves the required state and continues from there.

The goal is not to eliminate the investigation, but to prevent it from having to start over again and again.

This also applies to the tools used by the agent.

If a query returns hundreds of pieces of information, but the decision depends on just three, why send it all to the model?

Conventional filters, queries, and transformations can prepare data before handing it to AI.

There is an important difference between **giving access to information and placing all the information within the prompt**.

Less irrelevant data can mean less consumption, but also fewer distractions while running.

## Architecture continues to matter

It's tempting to imagine that increasingly capable models will make some traditional engineering precautions unnecessary.

If AI can understand a complex system, why dedicate so much effort to organizing the code?

Because understanding is not the same thing as safely modifying.

An agent can identify that a rule is spread across multiple components. This does not eliminate dependencies between them.

An architecture with clear responsibilities helps both those who write code manually and those who delegate tasks to agents.

And the gain doesn't simply come from having fewer files or fewer lines.

Sometimes separating responsibilities increases the amount of code but reduces the knowledge required to modify a specific part of the system.

A module with explicit dependencies and its own tests may be easier to understand than a short function that depends on behaviors spread throughout the application.

The same problem appears when a new developer joins the project.

**AI does not eliminate the cost of complexity. In many cases, it just changes the way we pay for it.**

## The cost that really worries me

When I think about using AI in development, I don't just want to know how much a model call costs.

I want to understand how much work it takes to turn an intention into a credible change.

A task may seem cheap because the model generated code quickly. But it may still require an extensive review or several corrections.

Another may consume more tokens and deliver an implementation accompanied by sufficient testing and evidence to facilitate review.

Just comparing the invoice for these tasks would be uninformative.

Nor would I automatically attribute high consumption to architectural problems.

Sometimes the task is difficult. Sometimes the agent is misconfigured. Sometimes tools return too much information. And in other situations, the code is really complicated to change.

Before proposing a refactoring to reduce tokens, I would seek to understand where the effort is being spent.

Is the agent re-reading the same files? Are you repeating previous investigations? Do you need to traverse many modules to perform a localized change?

Each answer points to a different intervention.

Some involve software architecture. Others involve organization of knowledge, tools or the agent's execution environment itself.

The goal is not to produce software that consumes as few tokens as possible.

It's about building systems in which people and agents can work without having to continually rediscover what should already be clear.

**If the AI needs to relearn the design with each change, perhaps the problem is not how much intelligence costs. Whatever the lack of organization of knowledge costs.**
