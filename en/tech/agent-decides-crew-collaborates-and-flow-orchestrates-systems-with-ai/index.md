# Agent decides, Crew collaborates and Flow orchestrates systems with AI

Published: 2026-08-20
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/agent-decides-crew-collaborates-and-flow-orchestrates-systems-with-ai/
Language: en
Portuguese original: https://www.gpupo.com/posts/agent-crew-flow-nao-sao-a-mesma-coisa/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: AI Agents, Software architecture, Orchestration, Crew, Flow

---

I ran into two different problems while reviewing a financial agent.

Simple questions took too long to answer. In one documented case, asking the same question about the same account six times produced six different numbers. All six were wrong.

A single hierarchical `Crew` of 12 members received one generic task. It was tempting to blame orchestration for both problems. Routing might have been expensive and imprecise, but checking the arithmetic required a source independent of the model.

I wouldn’t use this case as a benchmark. I was looking at one configuration and a proposal still under discussion. What changed was how I described each component’s responsibilities.

<figure class="editorial-photo">
  <img src="/assets/images/agent-crew-flow-orchestration.png" alt="Sketch-style diagram showing agents and tools distributed around a flow with execution and validation steps" width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>A visual reading of the composition: agents interpret and decide, the flow coordinates steps and the software executes and verifies concrete operations.</figcaption>
</figure>

## What an Agent decides

In my working definition, an `Agent` gets a goal, interprets the available context and chooses how to proceed. It can use tools along the way.

The value is in freedom over the path. An agent can investigate a situation, choose a source, compare alternatives, or decide which expert to consult.

This does not mean that every interpretive task needs an independent agent. A single Agent can perform multiple investigation steps when they belong to the same objective and do not require coordination between roles.

The limit appears when the task already has a known sequence and an exact output rule. To calculate a sum or verify an equality, autonomy does not add useful judgment. It can only introduce variation.

## When a Crew makes sense

A `Crew` is a team of Agents. But a list of Agents does not automatically form a team.

I would use this abstraction when there is real collaboration, for example:

- one agent delegates part of the problem to another;
- the result of one expert changes the investigation of the next;
- participants share context and depend on each other;
- someone needs to dynamically choose which experts to involve.

In the system I reviewed, the solutions group accounted for most of the dynamic delegation. It could choose among four executors. Other specialists handled their own domains, produced an analysis or simply translated a result. Putting them in the same `Crew` didn’t make them collaborators.

A Crew starts to make sense when cooperation is part of the work, not when we want the diagram to look more sophisticated.

## What Flow controls

There is a different responsibility: deciding the order and conditions of execution.

`Flow` can determine:

- which path a request will follow;
- which steps run in parallel;
- when the results will be consolidated;
- which errors allow for a new attempt;
- when a validation interrupts the process;
- when human approval is required.

My definition looked like this:

**Agent is the unit of autonomy.**

**Crew is the collaboration unit.**

**Flow is the orchestration unit.**

Flow does not mean that everything inside it is deterministic. It can call an LLM to interpret a question, run code to calculate a value, query an API, and ask for human review. What defines it is making the process explicit and controllable.

## When everything becomes a Crew

A drawing like this might look complete:

```text
Crew

├── Agent de classificação
├── Agent especialista
├── Agent calculador
├── Agent auditor
└── Agent redator
```

The diagram mixes several kinds of work.

- classification and interpretation can justify a call to model;
- calculation must follow an executable rule;
- factual validation needs to compare values or invariants;
- an LLM can draft the response once the facts have been checked;
- routing, retry and stopping belong to the process.

Calling every box an `Agent` risks introducing variability into tasks I could test with well-defined inputs and outputs.

## How I choose an implementation

Before creating an Agent, I would classify the responsibility:

| Responsibility | What I’d try first | Key question |
| --- | --- | --- |
| Interpret ambiguous language | LLM or Agent | Is there context or judgment to explore? |
| Query an external system | Tool | Is there an entry and exit contract? |
| Add, count or compare | Code | Should the same input produce the same output? |
| Choose the next path | Flow | Does the routing rule need to be observable? |
| Delegate work among specialists | Crew | Does one specialist’s result change what the next one does? |
| Explain the result | LLM | Have the facts already been calculated and validated? |

This table is a filter to prevent the first decision from being “which Agent are we going to create?”. The previous question is “what kind of responsibility is there here?”

## Fewer Agents can concentrate autonomy

Moving calculations, retries, permissions and stopping rules out of an agent doesn’t necessarily mean using less AI. I can concentrate autonomy where it helps with ambiguity, investigation and judgment.

The Agent can operate within structures that guarantee limits, state and repeatability. It does not need to replace code that already knows how to perform these functions.

When I design a new architecture, I start with a list of responsibilities. Only then do I decide which ones will be Agent, Crew, Flow, Tool or code.

In [the next text in the series](/en/tech/flow-on-the-outside-when-to-use-a-solo-agent-fan-out-or-crew/), I apply this separation to a chatbot that queries financial information.
