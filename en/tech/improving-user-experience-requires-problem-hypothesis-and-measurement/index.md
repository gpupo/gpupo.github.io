# Improving user experience requires problem, hypothesis and measurement

Published: 2023-03-15
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/improving-user-experience-requires-problem-hypothesis-and-measurement/
Language: en
Portuguese original: https://www.gpupo.com/artigos/produto-e-a-experiencia-do-usuarioh-estrategias-e-praticas-para-melhorar-a-jornada-do-cliente-e-otimizar-recursos/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Product, UX, Metrics

---

An interface proposal may seem obviously better and still not solve the problem that motivated the work. The button became more visible, the page looks more modern and the flow gained an explanatory step. It remains to be seen whether people complete the task with fewer errors, less effort or more confidence.

<figure class="editorial-photo">
  <img src="/assets/images/produto-e-a-experiencia-do-usuarioh-estrategias-e-praticas-para-melhorar-a-jornada-do-cliente-e-otimizar-recursos/computer-mouse.webp" alt="A gray wired mouse with three buttons against a white background." width="800" height="701" loading="lazy" decoding="async">
  <figcaption>A three-button mouse as an example of a physical interface. Darkone / <a href="https://commons.wikimedia.org/wiki/File:3-Tasten-Maus_Microsoft.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/2.5/">CC BY-SA 2.5</a>. Uncropped WebP copy.</figcaption>
</figure>

Before discussing the solution, I would ask for a verifiable description of the problem.

```yaml
usuario:
tarefa:
problema_observado:
evidencia:
impacto:
hipotese_de_melhoria:
metrica_principal:
limites_e_guardrails:
custo_estimado:
```

This record does not transform UX into an exact account. It prevents preference, hypothesis and result from being treated as the same thing.

## Start with the observed behavior

“The checkout is bad” is an assessment. “People abandon the flow after receiving a generic message when registering their card” describes a point that can be investigated.

Evidence can come from different sources:

* user research sessions;
* support calls;
* errors registered by the application;
* completion rate per stage;
* time to perform a task;
* withdrawals or returns;
* complaints and evaluations;
* observation of face-to-face or telephone service.

No one source needs to answer everything. Analytics show where something happens, but may not explain why. A usability session provides context, but it doesn't alone estimate how many people face the same problem.

The [GOV.UK Service Manual][1] recommends combining performance metrics with research methods, such as usability testing, to evaluate transactions and journeys.

## Turn the solution into a hypothesis

A proposal should link mechanism and expected result:

```text
Se tornarmos o erro de pagamento específico e preservarmos os campos válidos,
esperamos que mais pessoas consigam corrigir a tentativa,
porque saberão qual dado precisa mudar sem preencher o formulário novamente.
```

This formulation may still be wrong. Perhaps the real problem is provider unavailability, fear of fraud or absence of the desired payment method. The hypothesis serves to guide the test and make clear what the team believes will happen.

Without a mechanism, phrases like “improve the journey” and “increase engagement” don’t help you choose an implementation.

## The example of the invented checkout without results

Imagine that the data shows a concentration of abandonment at the payment stage and that research sessions reveal difficulty in interpreting errors.

The team considers three changes:

1. show the message next to the corresponding field;
2. preserve other data after a failure;
3. Explain which payment methods are accepted before shipping.

Before implementing, I would record:

```yaml
metrica_principal: conclusão do pagamento após primeira falha
metricas_de_diagnostico:
  - erros por campo
  - tentativas por sessão
  - tempo entre falha e nova tentativa
guardrails:
  - taxa de pagamentos duplicados
  - falhas do provedor
  - acessibilidade das mensagens
  - exposição de dados sensíveis
```

The first version of this article said that a hypothetical example had increased sales by 15%. There was no experiment or source for this number. The result has been removed.

The case now ends where the evidence ends: there is a testable hypothesis. The effect can only be reported after implementation and measurement.

## Choose metrics from the objective

The [HEART][2] framework, published by Google researchers, proposes categories such as satisfaction, engagement, adoption, retention and task success. The most useful part is not filling in all the categories, but connecting objective, signal and metric.

```yaml
objetivo: permitir correção do pagamento sem reiniciar o checkout
sinal: pessoas identificam o erro e tentam novamente
metrica: proporção de sessões com falha seguida de tentativa válida
```

A metric needs to support a decision. If the team doesn't know what they would do in the face of an increase, decrease or stability, they may be collecting a number that has no operational use.

I would also avoid choosing just the metric closest to revenue. Task completion, errors, support calls, accessibility, reliability, and uptime can better explain the value of the change.

## Cost is not just development

A small change to the screen may require changes to analytics events, texts, support, translation, documentation, testing, monitoring and shared components.

I would consider:

* research and design time;
* implementation and migration;
* instrumentation;
* automated and manual tests;
* impact on support and operation;
* external dependencies;
* possibility of reversal;
* cost of maintaining two variants during an experiment.

The cost of not doing it also comes into the decision. An accessibility problem or a failure that impedes the task may justify work even without direct revenue projection. [WCAG 2.2][3] offers verifiable criteria for web accessibility; Compliance should not depend solely on immediate financial returns.

## Visual change can also have a purpose

Not all redesigns are wasteful. Visual consistency can reduce doubts, facilitate maintenance, and make system states recognizable. An inappropriate identity can undermine understanding or trust.

The problem is approving a change using the adjective “modern” without defining what needs to be improved.

For a visual refresh, I would look for signs like:

* equivalent components behave in different ways;
* contrast and focus do not meet accessibility criteria;
* people do not distinguish between primary and secondary actions;
* each new screen requires decisions that should be shared;
* maintenance duplicates styles and variants.

These issues support a better decision than a preference for a new palette.

## When an A/B test is not enough

A controlled experiment can compare variants when there is sufficient volume, reliable instrumentation, and a metric sensitive to change. It doesn't necessarily explain why one variant won, nor does it reveal the full effects on smaller groups.

Before running I would check:

* which hypothesis is being tested;
* what is the randomization unit;
* how long the experiment needs to run;
* which events invalidate the reading;
* which segments may respond differently;
* which guardrails interrupt the test;
* if maintaining two experiences creates operational or ethical risk.

For low-traffic products, moderate usability testing, task analysis, and gradual deployment can produce more useful evidence than an unpowered A/B.

## The decision may be not to build yet

After organizing problem, evidence, hypothesis, cost and measurement, the team can:

* directly implement a small, reversible adjustment;
* test a prototype before code;
* instrument the flow to confirm the problem;
* conduct additional research;
* perform an experiment;
* reject the proposal due to lack of impact or disproportionate cost.

Not building yet is also a decision, as long as it records the gap that prevented progress.

For the next UX proposal, I would start by requiring a sentence about the observed behavior and another about the expected mechanism of change. If these two sentences are not tenable, discussing components and screens is probably anticipating the solution.

[1]: https://www.gov.uk/service-manual/measuring-success/measuring-the-success-of-your-service "Measuring the success of your service — GOV.UK"
[2]: https://research.google/pubs/measuring-the-user-experience-on-a-large-scale-user-centered-metrics-for-web-applications/ "Measuring the User Experience on a Large Scale — Google Research"
[3]: https://www.w3.org/TR/WCAG22/ "Web Content Accessibility Guidelines 2.2 — W3C"
