# Don't create an agent who knows the entire company

Published: 2026-10-01
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/don-t-create-an-agent-who-knows-the-entire-company/
Language: en
Portuguese original: https://www.gpupo.com/posts/nao-crie-um-agente-que-saiba-a-empresa-inteira/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: AI Agents, Software architecture, Context management, Orchestration

---

When a company starts working with AI agents, an understandable ambition quickly appears:

<figure class="editorial-photo">
  <img src="/assets/images/nao-crie-um-agente-que-saiba-a-empresa-inteira/organizational-chart.webp" alt="Four vice presidents report to a president in a branching chart." width="644" height="483" loading="lazy" decoding="async">
  <figcaption>How one advertising agency divides responsibilities. S.s.kulkarni9090 / <a href="https://commons.wikimedia.org/wiki/File:Departments_in_advertising_agencies.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Uncropped WebP copy.</figcaption>
</figure>

> **Let's create an agent who knows the entire company.**

Products, customers, processes, documents, commercial, financial, operations, after-sales, contracts and people.

It looks efficient. Instead of deciding which agent should get a task, just ask everything in the same place.

In practice, I wouldn't start like that.

The problem is not allowing one system to query multiple company sources. The problem is assuming that a single agent must keep all these domains, instructions, and exceptions active at the same time and decide alone how to reconcile them.

## The problem is not just size

Templates have a limited context window. Even when the information fits in this window, we still need to decide what deserves to be present in each task.

An OpenAI material on [context engineering](https://developers.openai.com/cookbook/examples/agents_sdk/session_memory) describes the balance: too much context can cause distraction, inefficiency, or failure; Too little context can make the agent lose coherence. The implication I draw from this is not that every additional instruction worsens the outcome. It's just that context needs selection.

The more rules, documents and exceptions we place on the same agent, the more difficult it becomes to know which party interfered in a bad decision. They also increase the cost of execution and the work required to test changes.

That's why, in a recent conversation, I summarized it simply:

> **If I want to make an agent who knows the entire company, it won't work
>right.**

I don't mean to say that there is an absolute inability to consult broad corporate knowledge. The risk lies in trying to transform all this knowledge into the permanent context of a single work unit.

## Access is not active context

An agent can have authorized access to an extensive database without receiving the entire database on every request.

The agent can know which sources are available and consult just the ones the task requires.

```text
solicitação comercial
        ↓
identificar as fontes necessárias
        ↓
consultar CRM + política de preços
        ↓
responder com o contexto recuperado
```

Another task might use different fonts:

```text
revisão de contrato
        ↓
modelo contratual + cláusulas aprovadas
        ↓
análise
```

In both cases, knowledge remains accessible. It just doesn't occupy the context when it's not relevant.

This distinction also helps with permissions. An agent does not need to be given write access to every system just because it might one day perform a task related to them. Tools and sources can be made available according to the responsibility and risk of each flow.

## Think about specialization

A better way to start is to think of the agent as someone who specializes.

An agent can handle a business process. Another can generate documents. Another may support a specific operation.

Each has:

```text
responsabilidade clara
contexto necessário
regras próprias
ferramentas
fontes relevantes
permissões
saídas esperadas
```

This reduces the amount of information that needs to be active at the same time. It also makes it easier to explain what should happen, build test cases, and notice when the result starts to get worse.

Specialization does not immediately require multiple processes or models. We can start with a single agent and separate instructions, sources, tools, and artifacts by responsibility. The logical boundary comes before the decision to execute each part as an independent agent.

## But also don't share too much

There is a trap in the opposite direction.

When we realize that specialization works, the desire to create an agent for each small action arises:

- one to consult the CRM;
- another to write an email;
- another to generate a table;
- another to review the table;
- another to save the file.

Soon we have dozens of agents and no one knows who is responsible for the final result.

At the meeting, when the question came up “the more agents I share, the better?”, my answer was:

**there is a balance point.**

Each separation creates contracts, context transfers, error handling, observability, and maintainability. If these costs are greater than the gain in focus, splitting makes the architecture worse.

## Use the same test you would use with a person

I like to ask a simple question:

> **Would I give these responsibilities to the same person?**

If so, they can probably start with the same agent. If the answer becomes “this already feels like two different jobs”, perhaps there is a natural division.

For example:

```text
consultar informações
+
gerar relatório
```

These responsibilities may belong to the same job. An agent queries known sources, organizes the data, and produces recognizable output.

But, if this flow grows, accumulates incompatible rules or fails repeatedly, we can separate:

```text
agente de análise
        ↓
dados estruturados
        ↓
agente de documentos
```

In this design, the division has a visible contract: the first delivers structured data; the second transforms this data into a document. It will still be necessary to decide who validates the ticket and what happens when the entry is incomplete.

The architecture can evolve when the need arises. We don't need to predict all the borders on day one.

## When to keep responsibilities together

I would start with the same agent when:

- the tasks pursue the same objective;
- use similar fonts and rules;
- a stage directly depends on the reasoning of the previous one;
- there is a final output that a single unit can respond to;
- the cost of transferring context would be greater than the isolation gain.

Separating roles remains useful even in this scenario. Planning, execution, and review can produce distinct artifacts without requiring three agents. This is the difference discussed in [One agent or many? What changes when separating responsibilities](/en/tech/one-agent-or-several-what-changes-when-separating-responsibilities/).

## Organize so you can separate later

Even when we keep responsibilities together, we can organize artifacts so that future division is simpler:

```text
projeto/
├── dados/
├── analises/
├── documentos/
└── output/
```

If tomorrow one of these areas gains enough complexity to justify its own agent, part of the separation will already be prepared.

It also helps to maintain explicit formats between areas. An analysis saved in structured data can be consumed by another process with less ambiguity than a conclusion hidden in the history of a conversation.

This is healthier than drawing dozens of agents before figuring out where the real limits of the work are.

## Share capabilities, not all context

Specialized agents do not need to live in isolation. They can share:

- Skills;
- corporate rules applicable to everyone;
- references to official sources;
- schemas;
- templates;
- knowledge bases.

Sharing a capability does not mean placing all of the company's knowledge within each agent.

A commercial agent can know **how to consult** a certain source without permanently uploading everything that exists in it. A [Skill can package this capability](/en/tech/a-skill-is-much-less-magical-than-it-seems/), while the tool retrieves only the data needed for the task.

Truly universal rules can stay in the common context. Domain knowledge, occasional instructions, and large sets of documents can be uploaded on demand.

## The sign to divide

I wouldn't split an agent just because it looks big. I would observe their behavior in representative tasks.

Some signs:

- recurring failures concentrated in one type of work;
- important instructions being ignored;
- context growing continuously;
- very different tasks competing for the same rules and tools;
- too broad permissions for part of the requests;
- difficulty in clearly explaining the agent's responsibility;
- outputs that already require independent contracts and validations.

An isolated signal does not decide the architecture. Ignored instructions, for example, may indicate a bad prompt or a contradictory rule, not necessarily the need for another agent.

Before splitting, I would record the cases that fail and compare the current flow with a small split. The criteria would be to observe quality, cost, time and coordination work. Without this comparison, we can just exchange one confusing agent for several difficult-to-maintain agents.

## The goal is not to have many agents

It's not about having a few either.

The goal is to have **understandable agents**.

An agent must be specialized enough to maintain focus, but broad enough to perform coherent work from end to end.

So, instead of starting by asking:

> **How many agents does our company need?**

I prefer another question:

> **Which jobs make sense to exist as independent units?**

The architecture appears from there.

Don't try to create an artificial brain that keeps the entire company active at the same time. Create good experts and let them consult only what they need to complete each job.
