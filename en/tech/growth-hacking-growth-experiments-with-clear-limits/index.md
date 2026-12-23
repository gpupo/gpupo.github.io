# Growth hacking: growth experiments with clear limits

Published: 2023-03-08
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/growth-hacking-growth-experiments-with-clear-limits/
Language: en
Portuguese original: https://www.gpupo.com/artigos/growth-hackingh-segredo-para-o-crescimento-exponencial-das-startups-ou-apenas-uma-forma-de-marketing-disfarcada/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Product, Startups, Marketing

---

A team changes the text on the page, creates a referral program, reduces registration steps and buys a new source of traffic. All actions are called growth hacking, although they respond to different problems and almost never share a hypothesis.

<figure class="editorial-photo">
  <img src="/assets/images/growth-hackingh-segredo-para-o-crescimento-exponencial-das-startups-ou-apenas-uma-forma-de-marketing-disfarcada/run-chart.webp" alt="A series of points rises and falls around a horizontal reference line." width="574" height="326" loading="lazy" decoding="async">
  <figcaption>A run chart tracking a measurement over time. Craigkbryant / <a href="https://commons.wikimedia.org/wiki/File:SimpleRunChart.jpg">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:SimpleRunChart.jpg#Licensing">public domain</a>. Uncropped WebP copy.</figcaption>
</figure>

The term became too broad to guide a decision. To make it useful, I would treat it as a process of experimentation on acquisition, activation, retention, revenue, or referral, with metrics and thresholds defined before execution.

## Where did the term come from

Sean Ellis published the text [Find a Growth Hacker for Your Startup][1] in July 2010. The problem presented was specific: startups ready to scale hired traditional marketing profiles without prioritizing responsibility for growth.

The text starts from important conditions. Ellis refers to companies that have already demonstrated *product-market fit* and an efficient conversion and monetization process. The idea was not to apply tricks to compensate for a product that still didn't solve a problem.

This origin is more restricted than the later use of the expression. It also does not prove that every company needs a role called growth hacker. Work can be distributed between product, marketing, engineering, data and operations, as long as responsibility and criteria are clear.

## The experiment begins with the restriction

“Increase users” doesn’t tell you what behavior needs to change or what cost is acceptable. Before proposing a tactic, I would record:

```yaml
objetivo:
etapa_da_jornada:
problema_observado:
hipotese:
mecanismo_esperado:
publico_afetado:
metrica_principal:
metricas_de_diagnostico:
guardrails:
custo:
duracao:
criterio_de_decisao:
```

This format makes the action moot before the outcome is known. It also reduces the temptation to retrospectively pick the metric that improved.

## An indication is not growth by definition

Imagine a product used weekly by small teams. Interviews show that admins would invite colleagues but don't find the invite flow after initial setup.

A possible hypothesis would be:

```text
Se colocarmos o convite no final da primeira configuração,
mais administradores adicionarão a equipe na mesma sessão,
porque a próxima etapa necessária estará visível no momento adequado.
```

The experiment could track:

```yaml
metrica_principal: administradores que enviam ao menos um convite
diagnostico:
  - convites enviados
  - convites aceitos
  - equipes ativas depois de quatro semanas
guardrails:
  - convites denunciados
  - cancelamentos
  - mensagens enviadas sem confirmação
```

If invitations increase and teams do not become active, the intervention has moved an intermediate step without demonstrating lasting value. If complaints increase, the cost may outweigh the gain.

The example contains no results because no real experiments were provided. He shows how to formulate the decision without manufacturing success.

## Acquisition can magnify a retention problem

When people enter and abandon the product quickly, buying more traffic increases the volume that passes through a faulty flow.

Before investing in acquisition, I would seek to understand:

* which action indicates that the user has found value;
* how long it takes to reach this action;
* where and why people give up;
* which groups remain and which leave;
* whether support and operations can absorb growth;
* if the additional revenue covers acquisition and service.

These questions do not produce a universal rule of *product-market fit*. They state the hypothesis that needs to be true to scale.

## Testing fast does not mean testing without design

Changing too many things at once makes it difficult to attribute the outcome. Closing early when the metric rises favors optimistic readings. Choosing only positive segments after seeing the data turns exploration into completion.

For an experiment that supports a decision, I would first define:

1. unit of analysis and population;
2. event that determines exposure;
3. main metrics and guardrails;
4. duration or size required;
5. instrumentation failures that invalidate the test;
6. segment treatment;
7. decision for positive, neutral or negative result.

Not every change needs A/B testing. Small, reversible changes can be published gradually and evaluated with metrics and research. Low-volume products may learn more from interviews, support, and usability testing than from an experiment without the ability to distinguish signal from noise.

## The limit between persuasion and manipulation

Growth becomes problematic when metrics improve because the interface hides information, makes choices difficult or exploits user error.

The [Federal Trade Commission][2] describes manipulative patterns such as hidden costs, hard-to-cancel subscriptions, disguised ads, and visual hierarchy that directs people to an option other than their stated intent.

A team can see an increase in conversion and still harm the product. Therefore, I would add guardrails related to:

* cancellation and refund;
* complaints and support contacts;
* consent and use of data;
* disputed charges;
* account deletion;
* accessibility;
* understanding of terms;
* trust and retention after conversion.

It's not enough to ask whether the tactic is allowed. The team needs to verify that the person understands the decision and can refuse or reverse it without artificial obstacles.

## Product, marketing and engineering share the system

A growth change can span advertising, page, registration, billing, notifications and product behavior. Rigidly separating roles can leave each team responsible only for their local metrics.

I would define a person responsible for the experiment and involve the necessary skills:

* product clarifies problem and priority;
* research helps understand behavior and effects;
* design makes choices understandable;
* engineering implements exposure, reversal and instrumentation;
* data evaluates measurement quality;
* marketing connects message, channel and audience;
* legal and privacy participate when the intervention affects rights or data.

This distribution varies with the size of the team. The criterion is to be able to reconstruct who decided, which hypothesis was tested and which limits were applied.

## Terminating is also part of the experiment

A test queue that never removes features accumulates complexity. In the end, the team had to choose between incorporating, iterating, reverting or abandoning.

I would keep a short record:

```yaml
resultado_observado:
limitacoes:
decisao:
motivo:
efeitos_colaterais:
proxima_pergunta:
```

A neutral result is not an editorial failure to be hidden. It may show that the mechanism was wrong, that the metric was unresponsive to the change, or that the effect was less than necessary to justify maintenance.

Growth hacking is a dispensable name when the team already knows how to formulate hypotheses, measure effects and interrupt bad paths. What needs to remain is discipline: no local gains should be presented as sustainable growth without evidence of retention, cost and impact on people.

[1]: https://www.startup-marketing.com/where-are-all-the-growth-hackers/ "Find a Growth Hacker for Your Startup — Sean Ellis"
[2]: https://www.ftc.gov/system/files/ftc_gov/pdf/P214800%20Dark%20Patterns%20Report%209.14.2022%20-%20FINAL.pdf "Bringing Dark Patterns to Light — Federal Trade Commission"
