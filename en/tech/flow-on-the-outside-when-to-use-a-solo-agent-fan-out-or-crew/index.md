# Flow on the outside: when to use a solo Agent, fan-out, or Crew

Published: 2026-08-20
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/flow-on-the-outside-when-to-use-a-solo-agent-fan-out-or-crew/
Language: en
Portuguese original: https://www.gpupo.com/posts/flow-por-fora-agents-onde-autonomia-agrega/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-12-15
Tags: AI Agents, Software architecture, Orchestration, Flow, Crew

---

In [the first text in this series](/en/tech/agent-decides-crew-collaborates-and-flow-orchestrates-systems-with-ai/), I proposed a separation:

**Agent is autonomy. Crew is collaboration. Flow is orchestration.**

This distinction comes in handy when a seemingly simple question starts to mix up responsibilities.

Consider:

> What’s the total outstanding amount that isn’t overdue?

To respond, the system may need to interpret the meaning of “not overdue,” define the period, query the records, calculate the total, validate the data, and compose the response.

I could put all of that in one Agent. How much of it do I actually want the Agent to decide?

## Flow controls the path

I would start by describing the process without choosing a library:

```text
Flow

├── interpretar intenção
├── validar parâmetros
├── consultar dados
├── calcular
├── validar
├── analisar contexto
└── comunicar
```

Then I would assign an implementation to each step:

```text
interpretar_intencao  → LLM ou Agent
validar_parametros    → código
consultar_dados       → Tool / API
calcular              → código
validar               → código
analisar_contexto     → Agent ou Crew
comunicar             → LLM
```

Flow is not “the deterministic part”. It is the place where order, dependencies, exceptions and stopping rules are visible. Within it there may be probabilistic and deterministic stages.

## One Agent for a simple question

If the question clearly belongs to a single domain, I would call the expert directly:

```text
Flow
  ↓
Agent especializado
  ↓
verificação
  ↓
resposta
```

The Agent can interpret the request and ask the Tool for the data. Flow checks the result and decides what to do if the check fails. So far, I see no need for a Crew.

This route also reduces the cost of an unnecessary decision: a manager does not need to choose between experts who have no relation to the question.

## Combined question: fan-out and fan-in

Now imagine:

> How do my upcoming payments relate to the cash forecast for the period?

There are at least two domains. A Crew could be an option, but I would ask first if the Agents need to talk or delegate to each other.

If each analysis can be done independently, Flow can coordinate the work:

```text
                         Flow
                          │
                  ┌───────┴───────┐
                  ↓               ↓
             Agent Caixa     Agent Pagamentos
                  │               │
                  └───────┬───────┘
                          ↓
                         merge
                          ↓
                       análise
```

I would call this design fan-out/fan-in: the process distributes the parts, waits for the results and brings them together. Agents work in parallel, but do not need to be presented as a team if there is no collaboration between them.

`merge` also needs a contract. Flow must know which fields each Agent needs to return, how to represent missing data and what to do when one of the analyzes fails.

## When I’d use a Crew to recommend a solution

I’d consider a Crew when one specialist’s findings change the direction of the investigation.

Consider:

> What alternatives do we have to reduce the financial pressure of the coming weeks?

An Agent responsible for solutions can decide which alternatives to evaluate:

```text
Crew Soluções

        Manager
           │
     decide e delega
     ┌─────┼─────┐
     ↓     ↓     ↓
  Agent A Agent B Agent C
```

Dynamic delegation gives me a reason to use a Crew here. A specialist can choose which agents to involve and use the results of one analysis to guide the next.

This was the clearest case for collaboration in the proposal behind this series. The design hadn’t been deployed to production yet. It separated this case from the paths Flow could coordinate on its own.

## Qualitative audit and factual verification

I use the same distinction when I ask an agent to review a result.

An auditor may assess:

- whether the conclusion is consistent with the data presented;
- whether the recommendation respects the restrictions;
- if any premise was ignored;
- if there is a contradiction or communication problem.

This is different from checking:

```text
40 registros somam 985626.84?
```

For this question I would use:

```text
sum(records) == reported_total
```

My recommendation is to leave the qualitative audit in the Agent and the computable verification in the code. A second LLM may produce a useful critique, but is not an independent source for the sum that the first LLM made.

## Stopping rules also belong to Flow

When an answer is challenged, “try again” shouldn’t be the entire policy:

```text
novo resultado
    ↓
nova contestação
    ↓
outro resultado
```

Flow can turn the case into an explicit rule:

```text
resultado divergiu?
       ↓
recalcular por caminho determinístico
       ↓
continua divergindo?
   ┌───────┴───────┐
  não             sim
   ↓               ↓
seguir        interromper
                  ↓
            revisão humana
```

If the numbers disagree, I need to query the data again, run an independent calculation or stop. Asking the model for another number won’t settle the discrepancy.

## The risk that Flow introduces

Splitting the work across routes creates another point of failure. If the intent classifier sends a question spanning two domains to a single specialist, the answer may look complete even though it leaves one domain out.

Before claiming that the design improved the system, I’d test several ways of asking the same question, accounts with different volumes of data and requests that require pagination. I’d check both the answer and whether the classifier chose a route that could handle the whole question.

With Flow coordinating the work, I can follow what happens as the components interact and reserve autonomy for decisions that need it.

In [the third article in this series](/en/tech/llms-and-calculations-the-model-interprets-the-software-adds/), I deal with the most concrete boundary of this architecture: the LLM can decide which calculation should happen, but it shouldn't be the calculator.
