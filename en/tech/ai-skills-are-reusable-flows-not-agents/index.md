# AI Skills are reusable flows, not agents

Published: 2026-04-18
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/ai-skills-are-reusable-flows-not-agents/
Language: en
Portuguese original: https://www.gpupo.com/posts/ai-skills-como-capacidades-configuradas/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: AI, Agents, Development, Automation

---

In Codex, a [skill](https://developers.openai.com/plugins/concepts/skills) is not an independent agent. It is a package of instructions, resources and optional scripts that teaches the agent to follow a reusable workflow. The agent remains responsible for interpreting the task, loading the appropriate skill and executing the work.

<figure class="editorial-photo">
  <img src="/assets/images/ai-skills-como-capacidades-configuradas/tool.webp" alt="Wooden-handled carpentry tools lie against a white background." width="1280" height="1051" loading="lazy" decoding="async">
  <figcaption>Tools recovered from the Mary Rose. Peter Crossman / Mary Rose Trust / <a href="https://commons.wikimedia.org/wiki/File:MaryRose-carpentry_tools1.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Uncropped WebP copy.</figcaption>
</figure>

This definition is more useful than treating a skill as a long “knows how to do everything” prompt. A well-defined skill has scope, input, output and criteria for knowing whether the work is finished.

## The contract of a skill

I would describe each skill with at least:

- objective;
- minimum necessary context;
- tools you can use;
- files or systems that you can change;
- output format;
- stopping conditions;
- situations that require escalation.

A skill for reviewing tests should not guide changes to the entire architecture. A skill to consult logs should not authorize the restart of a service. The restriction makes the workflow more predictable.

## Strategy, execution and timing

The operator defines the strategy, and the agent applies the appropriate skills at each stage. This allows you to combine different workflows: exploring a repository, writing a proposal, running tests, reviewing a change, or summarizing an incident.

The moment matters. If the agent loads a review skill before the implementation exists, it will not have the necessary material. A compression skill applied too late can make the context expensive. The flow needs to indicate when each skill enters and what evidence it delivers to the next step.

## How to avoid a confusing skills catalog

I would start with few skills and observe:

1. which tasks each person actually completes;
2. where context is often lacking;
3. which tools produce risk;
4. which outputs need human validation;
5. whether division reduces work or just adds coordination.

It would also record executions. Without history, it is difficult to know whether the skill improved the process or just produced longer responses.

The value of a skill is not in appearing autonomous. It's about making a workflow reusable, limited and observable. With explicit instructions, resources, and completion criteria, the agent moves from relying on a single perfect conversation to performing responsibilities that can be tested.
