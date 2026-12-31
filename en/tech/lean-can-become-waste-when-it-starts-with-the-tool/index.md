# Lean can become waste when it starts with the tool

Published: 2024-04-25
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/lean-can-become-waste-when-it-starts-with-the-tool/
Language: en
Portuguese original: https://www.gpupo.com/artigos/leanh-nem-sempre-tao-enxuto-assim/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Product, Lean

---

A company decides to “implement Lean” and starts with training, frameworks, new rituals and a list of waste. Months later, the operation produces more reports, but customer waiting times remain the same.

<figure class="editorial-photo">
  <img src="/assets/images/leanh-nem-sempre-tao-enxuto-assim/assembly-line.webp" alt="Platforms and machinery surround the fuselage of an aircraft." width="1280" height="960" loading="lazy" decoding="async">
  <figcaption>The final assembly line for an Airbus A321. DearEdward / <a href="https://commons.wikimedia.org/wiki/File:A321_final_assembly_%289351765668%29.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>. Uncropped WebP copy.</figcaption>
</figure>

The problem does not demonstrate that Lean has failed. It shows that the initiative added a management system without proving which obstacle it should remove.

If adoption starts with the tool, the effort to appear Lean can become waste itself.

## Lean is not a stage of maturity

The previous version of this text separated “less advanced” companies, which could use comparison and benchmarking, from “advanced” companies, which would need a dynamic method called Lean. This classification does not have sufficient basis.

Lean is not reserved for organizations that have exhausted simple improvements. The Lean Enterprise Institute defines it as a way of thinking and practice aimed at creating the value needed with fewer resources and waste, through continuous experimentation. The definition starts with the customer problem and the work that produces value. ([Lean Enterprise Institute definition of Lean](https://www.lean.org/explore-lean/what-is-lean/))

This can be useful in poorly structured or mature operations, but the intervention needs to respect the context. A team without reliable data may first need to make their work visible. A regulated operation may require controls that appear to be wait or redundancy but reduce a material risk. A discovery activity should not be optimized as if the demand and solution were already stable.

The starting point is not the supposed level of maturity. It's the observable problem.

## Define value before eliminating waste

Removing steps without understanding who receives the result creates local efficiency and makes the system worse. A service can reduce its duration by transferring difficult cases to another queue. A software team can increase deliveries by leaving testing and incidents to operations. The local indicator improves; the customer expects more.

Before mapping the flow, I would record:

- who receives the product or service;
- which need must be met;
- where the flow begins and ends;
- which quality and safety conditions are mandatory;
- what problem was observed;
- which measure will show improvement and which will avoid adverse effects.

The Lean Enterprise Institute outlines five principles: specify value, identify the value stream, create flow, allow demand to drive work, and pursue continuous improvement. They guide reasoning, but do not determine which tool to use in each situation. ([Lean thinking principles](https://www.lean.org/lexicon-terms/lean-thinking-and-practice/))

## Benchmarking shows difference, does not explain the cause

Comparing units, periods or organizations may reveal a gap. If one team resolves requests in two days and another takes ten, there is a difference that deserves investigation.

We still don't know why.

Volume, complexity, case profile, capacity, rules and data quality may be different. Copying the faster unit's practice assumes that it caused the result and that the context is comparable. The benchmark helps formulate a question; observation and experiment help answer.

I would use the comparison this way:

1. confirm that the metrics have the same definition;
2. segment demand and complexity;
3. observe the work where it happens;
4. locate queue, rework, transfer or lack of capacity;
5. formulate a hypothesis about the cause;
6. test a limited change;
7. compare result and countermeasures.

This is slower than copying a “best practice”, but it reduces the risk of standardizing on the wrong solution.

## Watch the entire flow

A value stream map should make work, waiting, inventory, information and default returns visible. It doesn't need to start out as a complex diagram. A table may be enough:

| Step | Working time | Waiting time | Stock | Error or return |
| --- | --- | --- | --- | --- |
| Receive | measure | measure | count | classify |
| Analyze | measure | measure | count | classify |
| Run | measure | measure | count | classify |
| Validate | measure | measure | count | classify |

“Measuring” does not mean inventing precision. If systems do not record times, start with an identified sample and state the limitation. The initial goal is to discover where an investigation will best produce a decision, not to create a definitive dashboard.

Useful metrics depend on the process, but often include:

- total time between demand and delivery;
- time actually worked;
- items in progress;
- defect, return or reopening rate;
- variation in demand and capacity;
- quality or result perceived by the recipient.

Optimizing utilization alone can increase queues. Reducing inventory can weaken an operation exposed to unstable supply. Each measure needs to be read together with its consequences.

## Just-in-Time does not mean operating without protection

The Toyota Production System is supported by *jidoka* and Just-in-Time. In Toyota's own description, *jidoka* involves detecting abnormalities and interrupting the process to avoid defects; Just-in-Time synchronizes production to do what is needed, at the time and in the quantity needed. The company also describes the objective of making people's jobs easier, reducing waste and shortening lead time. ([Toyota Production System, official source](https://global.toyota/en/company/vision-and-philosophy/production-system/))

This industrial origin does not authorize copying minimum stock, kanban or andon to any environment. Toyota describes a system of practices that work together. Removing protection capacity without improving quality, fault detection and replacement can only make the operation more vulnerable.

In software, for example, limiting work in progress can expose roadblocks. But if priorities change daily and no one resolves dependencies, the board just documents the queue.

## An improvement experiment needs stopping condition

A Lean change can be recorded simply:

```yaml
problema_observado: solicitações aguardam validação por vários dias
hipotese: o lote semanal concentra trabalho e aumenta a espera
mudanca: validar diariamente uma categoria de baixo risco
medida_principal: tempo entre conclusão e validação
contramedidas:
  - erros não detectados
  - interrupções da pessoa validadora
escopo: uma categoria durante um ciclo definido
decisao: ampliar, adaptar ou reverter
```

The example does not report an actual result. It shows how to limit change and make explicit what could invalidate it.

Without a review deadline and stopping criteria, a pilot can become a permanent process due to inertia. Without countermeasures, the team may move the problem to another part of the flow.

## Signs that the initiative is producing more management than improvement

I’d take another look at how we’re using Lean if I saw any of these signs.

- training starts before the team has picked a problem to solve;
- following the prescribed method counts for more than the outcome;
- local metrics improve while the total time from request to delivery increases;
- people hide problems because they’re penalized for stopping the work;
- “eliminate waste” becomes synonymous with cutting capacity without redesigning the work;
- rituals continue even without supporting a decision;
- the team cannot explain which hypothesis they are testing.

Lean requires discipline and may require investment in measurement, training, quality and safety. So it's not automatically cheap or simple. The useful question is not whether the company is mature enough to “deploy Lean,” but whether there is an important problem, a flow that can be observed, and the authority to safely change the system.

If these conditions don't exist, I wouldn't start with a program. I would start with a delimited problem, monitor the actual work and test the smallest change that could improve the flow without transferring the cost to someone else.
