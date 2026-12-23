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
Source updated: 2026-10-21
Tags: AI Agents, Software architecture, Orchestration, Flow, Crew

---

In [the first text in this series](/en/tech/agent-decides-crew-collaborates-and-flow-orchestrates-systems-with-ai/), I proposed a separation:

**Agent is autonomy. Crew is collaboration. Flow is orchestration.**

This distinction comes in handy when a seemingly simple question starts to mix up responsibilities.

Consider:

> How much do I have outstanding and not yet due?

To respond, the system may need to interpret the meaning of “not due,” define the period, query the records, calculate the total, validate the data, and compose the response.

It is possible to put everything inside an Agent. Possibility, however, does not decide whether this is a good frontier.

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

## Simple question: Agent solo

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

There is no automatic reason to create a Crew. The Agent can interpret the request and ask the Tool for the necessary data. Flow still maintains the check and decides what to do if it fails.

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

## Solution recommendation: Crew

Crew appears when the investigation changes depending on the contributions of experts.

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

Here there is a concrete reason for Crew: dynamic delegation. An expert can choose a combination of performers and use the result of one analysis to guide the next.

In the proposal that motivated this series, this was the clearest case of collaboration. The design had not yet been applied to production; therefore, I do not present speed or quality gains as a measured result. The proposal only separates the place where Crew appears necessary from the paths that can be coordinated by Flow.

## Qualitative audit and factual verification

The same care applies to an Agent auditor.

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

A factual discrepancy should not be treated as an invitation to draw a new number. It needs a new consultation, an independent calculation or an interruption.

## The risk that Flow introduces

Separating paths also creates a new point of failure: the intent classifier. If he sends a combined question to a solo Agent, the answer may appear complete and leave a domain out.

I would test this boundary before claiming that the new design improved the system. A small set helps: phrasing variations for the same question, accounts with different volumes and cases that require pagination. The criterion would not just be a correct answer; It would also be directing each case to the path that can answer it completely.

Flow on the outside is not a defense against Agents. It's a way of reserving autonomy for decisions that require it and keeping the process observable when the pieces begin to interact.

In [third text](/en/tech/llms-and-calculations-the-model-interprets-the-software-adds/), I deal with the most concrete boundary of this architecture: the LLM can decide which calculation should happen, but it shouldn't be the calculator.
