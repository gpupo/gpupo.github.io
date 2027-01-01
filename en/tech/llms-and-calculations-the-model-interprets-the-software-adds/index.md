# LLMs and calculations: the model interprets, the software adds

Published: 2026-08-20
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/llms-and-calculations-the-model-interprets-the-software-adds/
Language: en
Portuguese original: https://www.gpupo.com/posts/o-llm-pode-decidir-o-calculo-nao-deveria-ser-a-calculadora/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: AI Agents, LLM, Software engineering, Reliability, Orchestration

---

In the first two articles, I described the architecture in terms of three roles.

**The Agent decides.**

**The Crew collaborates.**

**The Flow controls execution.**

That leaves one responsibility implicit.

**The software enforces the rules.**

I came to that conclusion while reviewing a financial agent. A tool returned dozens of rows and the model tried to add up the amounts in free text. The same question about the same account produced six different totals in six runs. All six were wrong.

What counts as “not overdue”? Does today count? What happens when the tool reaches the page limit? The data and execution layers need explicit rules for all three. Adding more Agents to the Crew wouldn’t settle any of them.

## When the data is right and the conclusion is wrong

Imagine a Tool that retrieves exactly the financial records requested, without dropping a row.

Then the Agent receives:

```text
10
20
30
```

Now the Agent has to answer the user. If the model adds up the numbers in free text, one run might produce `60`, another `50` and a third `70`.

The example is purposely small. The point is not the difficulty of the sum. This is the expected property:

**same input, same output.**

That's a `Deterministic Step`.

A sum, a count, a comparison, an ordering and a date rule don't need creativity. They need an implementation that can be run, tested, and audited.

## Retry is not verification

It's tempting to correct a wrong answer with:

> try again.

But a new generation is another inference. It may produce another number without creating any reliable relationship with the previous result.

It’s also not enough to add a sentence:

```text
LLM calcula
    ↓
LLM confere
    ↓
✓ validado
```

The second LLM may criticize the explanation, but it remains without an independent source to prove the arithmetic. The seal has changed; the nature of the process does not.

## The model can decide what needs to be calculated

This does not mean removing the LLM from the process. The question:

> What’s the total outstanding amount that isn’t overdue?

can be turned into a structured intention:

```json
{
  "status": "open",
  "due_date": {"greater_than_or_equal": "today"},
  "operation": "sum",
  "field": "original_amount"
}
```

Interpret variations such as “what still remains to be paid?” or “what is my exposure until the end of the month?” it is a semantic part of the problem. The model can propose the filter, period, field and operation.

But this result is still a proposal. Before executing, the software needs to validate the schema, limit allowed fields and operations and apply the business rule for dates. The LLM should not decide alone whether “today” enters the set of items that aren’t overdue.

After that, the runtime executes:

```text
SUM(original_amount)
```

and returns a structured result for LLM to explain.

## How one Tool can answer many questions

A composable interface can maintain flexibility without delegating arithmetic to the model:

```text
aggregate(
    dataset="payments",
    filters={
        status: "open",
        due_date: >= today
    },
    group_by=["due_date"],
    metrics=[
        count(),
        sum("original_amount")
    ]
)
```

The Agent decides the parameters that match the intent. The Tool validates and executes. The result may include count, total, groupings, date range, truncation indication, and identifiers for the sources used.

This division allows you to answer many questions without creating a special function for each user phrase.

## Which rules belong in the Tool contract?

The case that prompted this series made me look beyond database access. The Tool also needs to tell its caller exactly what the returned data represents.

I would at least check:

- how the Tool defines “open,” “overdue” and “not overdue”;
- which time zone and server date determine `today`;
- whether or not the current day is included in each filter;
- which monetary field can be aggregated;
- whether a page limit cut the result short;
- how the caller knows there are more rows to fetch;
- which deterministic summary accompanies the returned rows.

If the Tool limit is silently exceeded, the calculation may be correct for the rows received and wrong for the set the user asked for. The model shouldn't have to deduce this by looking at a partial list.

## When the question goes beyond aggregation

Some questions ask for more open transformations:

> Remove the three largest payments, compare the two fortnights and calculate how the concentration changes.

There is no need to create a function for this specific phrase. An alternative is to let LLM define a bounded transformation and run the code in a sandbox:

```text
LLM define transformação
        ↓
validação de schema e permissões
        ↓
sandbox executa código
        ↓
resultado estruturado
        ↓
LLM explica
```

Sandboxing does not automatically transform generated code into trusted code. It needs resource limits, restricted data access, allowed operations, maximum time and execution recording. The choice depends on the impact of the operation and the environment in which it runs.

## Enforcing a guardrail in code

Consider the instruction:

> if there is disagreement, do not continue.

I can put that instruction in the prompt. I can also enforce it in the Flow with code.

```text
if result != deterministic_result:
    stop()
```

They are different mechanisms. The first is guidance that the model can interpret. The second is a system condition.

The greater the impact of an operation, the more I prefer the important rule to be enforceable: value limit, authorization, idempotency, consistency, retry, stopping, and escalation.

## When to involve a human reviewer

Automation does not have to mean that every exception will be resolved by the model.

If a validation fails, two sources diverge, a change has high impact, or the result cannot be explained with available data, Flow may abort:

```text
situação normal
      ↓
automação

situação excepcional
      ↓
revisão humana
```

This is not a flaw in the architecture. It is the consequence of recognizing that the process has states in which the evidence does not support an automatic decision.

## The complete drawing

After this series, the mental model I'm using is:

```text
                    FLOW
             controla o processo
                    │
       ┌────────────┼────────────┐
       ↓            ↓            ↓
     AGENT        CÓDIGO        CREW
     decide       garante      colabora
       │                           │
       ↓                           ↓
     SKILLS                     AGENTS
       │                           │
       ↓                           ↓
     TOOLS                      TOOLS
```

Surrounding all of this are permissions, observability, limits and human intervention. There is no single piece responsible for securing the entire system.

When I design the next Agent, I try to respond first:

1. which part of the input is ambiguous;
2. which decision needs judgment;
3. which operation needs to be repeatable;
4. what evidence validates the output;
5. who or what interrupts the process when this evidence does not appear.

I’d let the model interpret the question and choose the parameters. To check the answer, I want to rerun the calculation with the same data and rules without asking the LLM again.
