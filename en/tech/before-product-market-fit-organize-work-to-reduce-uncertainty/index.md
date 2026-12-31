# Before product-market fit: organize work to reduce uncertainty

Published: 2023-05-05
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/before-product-market-fit-organize-work-to-reduce-uncertainty/
Language: en
Portuguese original: https://www.gpupo.com/artigos/startups-antes-do-product-market-fit-(pmf)/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Product, Startups

---

Before product-market fit (PMF), a startup is still trying to discover whether there is consistent demand for a solution and whether it can meet it in a viable way. Even so, it is easy to organize work as if the main challenge was already executing a known plan.

<figure class="editorial-photo">
  <img src="/assets/images/startups-antes-do-product-market-fit-(pmf)/prototype.webp" alt="Wires connect components on breadboards next to a computer." width="1280" height="960" loading="lazy" decoding="async">
  <figcaption>An electronic circuit prototype. Watty62 / <a href="https://commons.wikimedia.org/wiki/File:Prototype_circuit.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Uncropped WebP copy.</figcaption>
</figure>

The result usually appears in two extremes. In one, the team creates detailed roadmaps, processes, and specializations too early. In the other, he uses uncertainty as a justification for launching anything without hypothesis, measurement or record of what he has learned.

Both extremes waste time. Before PMF, I would treat product management as a system to **reduce uncertainties that could invalidate the business**.

## PMF is an observed condition, not a declared step

There is no universal metric that certifies product-market fit for every type of product. A subscription software, a marketplace and a hardware product have different cycles, revenues and usage signals.

Michael Seibel describes PMF as a situation where demand and usage put pressure on the startup's capacity. The useful point is the warning: capture, team size and number of features do not prove that the product has found its market. ([“The Real Product Market Fit”, Y Combinator](https://www.ycombinator.com/blog/the-real-product-market-fit/))

I would look for a coherent set of signals:

- people in the defined segment face the problem with relevant frequency or intensity;
- they start using the product without relying on exceptional explanations;
- some of them return, renew, pay or extend their use, depending on the model;
- the loss of customers has understandable causes, and not just a sequence of exceptions;
- acquisition and fulfillment show some repeatable path;
- the cost to deliver the solution does not destroy the viability of the business.

These signs increase confidence but do not make the conclusion permanent. A market can change; a channel may stop working; initial retention may only represent a small niche. The statement “we have PMF” should always be accompanied by a segment, period and evidence.

## Swap the feature roadmap for a risk map

Before the PMF, a long roadmap tends to accumulate decisions made with little evidence. This doesn't mean that planning is useless or that three months is a magic limit. The appropriate horizon depends on the cost and reversibility of decisions.

A software startup can test a change in days. A regulated or hardware product needs to make longer commitments. In both cases, the plan should show what still needs to be true for the business to function.

I would separate the hypotheses into four groups:

| Risk | Question |
| --- | --- |
| Problem | Does the segment really face this problem and prioritize it? |
| Solution | Does the proposal change the expected behavior or result? |
| Distribution | Can we reach and convert these people? |
| Feasibility | Can revenue, costs and operations form a sustainable business? |

The next work should attack a high-impact hypothesis with little evidence. Strategyzer recommends making precise, testable, and separate hypotheses before choosing the experiment. This structure helps, but does not guarantee that the chosen test will produce strong evidence. ([hypothesis formulation for business testing](https://www.strategyzer.com/library/mastering-business-testing-formulating-strong-hypotheses))

A work item can be recorded like this:

```yaml
hipotese: profissionais autônomos abandonam o controle em planilhas por causa da conciliação manual
risco: problema
evidencia_atual: entrevistas com o segmento, ainda sem observação de uso
teste: acompanhar a conciliação real e oferecer um protótipo operado manualmente
sinal_esperado: uso recorrente sem lembretes e solicitação para continuar
prazo_de_revisao: duas semanas após o primeiro uso
decisao: continuar, alterar o segmento ou interromper
```

The values above are an example structure, not data from a real case.

## Delivering quickly only helps when it shortens learning

Delivery speed is a means. If the team publishes ten changes without knowing which hypothesis each one tests, it has produced activity, not necessarily learning.

A small delivery is useful when:

- reaches people capable of producing the necessary evidence;
- records relevant behavior;
- limits the cost if the hypothesis is wrong;
- allows a decision after the test.

Not every hypothesis requires code. To investigate a problem, observing work or analyzing existing data may be more appropriate. To test willingness to pay, a sales conversation or an actual commitment provides different evidence than a survey. To test retention, it will be necessary to monitor usage throughout the product's natural cycle.

Steve Blank's Customer Development method differentiates the search for a business model from the execution of a known model. It's a useful distinction for understanding why detailed forecasts lose reliability at this stage. Still, calling a company a “startup” doesn’t eliminate the need for budget, security, or regulatory obligations. ([search and execution in Customer Development](https://steveblank.com/2012/03/05/))

## Research, documentation and quality are not the enemy

User stories, epics, surveys, and strategic documents were treated in the previous version of this post as practices that should be avoided. The generalization does not hold water.

A document is waste when it costs more than the coordination and memory it offers. A user story is bad when it hides the problem or becomes a scope contract. A search delays when it does not respond to a decision. But any of these artifacts can be useful in a distributed team, in a complex domain, or when a choice needs to be auditable.

I would use the smallest record capable of preserving:

1. the hypothesis;
2. the available evidence;
3. the person responsible for the decision;
4. the expected result;
5. the date on which the decision will be reviewed.

Quality also needs to be contextual. A disposable prototype doesn't require the same engineering as a system that processes payments or health data. “Launch quickly” does not authorize exposing users to risks that the experiment could avoid.

## Chatting with users is not counting orders

Frequent contact with users can reveal language, context and alternatives that the team is not familiar with. But the quantity of conversations alone does not measure the quality of the discovery.

Feature requests are inputs. The decision remains with the team, which needs to distinguish:

- the observed problem;
- the solution suggested by the person;
- the frequency of this problem in the segment;
- behavior that confirms or contradicts the report;
- the cost of solving and maintaining the solution.

There is also selection bias: the most available or vocal users may not represent the intended market. Therefore I would combine qualitative evidence with usage, retention, conversion, revenue or another measure appropriate to the model.

## A simple cadence for the search phase

Instead of adopting a universal list of things to do and avoid, I would use a decision cycle:

1. record the hypotheses that support the business;
2. prioritize the riskiest among those that still have little evidence;
3. choose the lowest cost test that generates sufficient evidence;
4. Define the signal and decision before executing;
5. collect results and also contrary evidence;
6. update the hypothesis, product or segment;
7. increase investment only when confidence warrants it.

If the team cannot say which uncertainty the next delivery reduces, the risk is that it is using speed to avoid the most difficult decision. If you succeed, the roadmap stops being a distant promise and starts recording the sequence of learning that the business needs.
