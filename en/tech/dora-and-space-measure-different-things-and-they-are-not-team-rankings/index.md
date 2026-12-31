# DORA and SPACE measure different things — and they are not team rankings

Published: 2023-05-19
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/dora-and-space-measure-different-things-and-they-are-not-team-rankings/
Language: en
Portuguese original: https://www.gpupo.com/artigos/dora-e-spaceh-+eficacia-+maturidade-no-desenvolvimento-de-software/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Software Engineering, Productivity, Metrics

---

DORA and SPACE often appear in the same conversation because they both help observe software engineering work. They are not, however, two competing scales of maturity.

<figure class="editorial-photo">
  <img src="/assets/images/dora-e-spaceh-+eficacia-+maturidade-no-desenvolvimento-de-software/tape-measure.webp" alt="A yellow tape extends from a black and orange case." width="1000" height="1000" loading="lazy" decoding="async">
  <figcaption>A retractable tape measure. Klein Tools / <a href="https://commons.wikimedia.org/wiki/File:Tape_Measure_25%27_Klein_Tools.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Uncropped WebP copy.</figcaption>
</figure>

DORA metrics describe results of the software delivery process. SPACE organizes different dimensions of software developer productivity. A team can use both benchmarks, as long as they formulate the question before choosing the metric.

The error begins when the indicator becomes an objective: increase deployments, reduce review time or count contributions without checking the effect on the product, stability and people.

## What DORA metrics look at

DORA is a research program on software delivery and operation performance. Your set of metrics has evolved over time.

The four metrics historically known as the *four keys* were deployment frequency, change delivery time, change failure rate, and recovery time. In 2023, the old restore time was refined to **failed deployment recovery time**, delimiting incidents caused by a change. In 2024, the model started to include the **implementation rework rate**.

The [current DORA guide](https://dora.dev/guides/dora-metrics/) organizes five metrics into two groups.

**Delivery rate:**

- **change delivery time:** from commit to successful deployment in production;
- **implementation frequency:** how many implementations occur in a period;
- **failed deployment recovery time:** how long it takes to recover service after a deployment that requires intervention.

**Delivery instability:**

- **change failure rate:** proportion of deployments that require immediate correction, such as rollback or hotfix;
- **deployment rework rate:** proportion of unplanned deployments performed to fix problems.

This historical change matters because dashboards and articles may use different year names or definitions. Before comparing periods, it is necessary to record which definition was applied.

DORA also recommends measuring in the context of an application or service. Aggregating systems with different risks and processes or transforming the result into competition between teams reduces the usefulness of the data.

## What SPACE means

SPACE does not stand for *Software Performance and Capability Evaluation* and was not created as a process maturity assessment.

The framework was presented in 2021 by Nicole Forsgren, Margaret-Anne Storey, Chandra Maddila, Thomas Zimmermann, Brian Houck and Jenna Butler. The [original article](https://www.microsoft.com/en-us/research/publication/the-space-of-developer-productivity-theres-more-to-it-than-you-think/) is based on a premise: development productivity cannot be represented by a single activity or dimension.

The acronym brings together five dimensions:

- **S — Satisfaction and well-being:** satisfaction with work, tools and culture, in addition to well-being aspects;
- **P — Performance:** result or value produced, observed at the level appropriate to the system;
- **A — Activity:** actions or products countable during work;
- **C — Communication and collaboration:** how people and teams coordinate work and share information;
- **E — Efficiency and flow:** ability to move forward with few interruptions, waits and unnecessary transfers.

Activity is just one of these dimensions. Lines of code, commits, completed tickets, and reviews may describe actions, but they do not alone demonstrate value, quality, or productivity.

SPACE also does not deliver a universal scoreboard. It works as a framework to choose a balanced set of measures according to the objective and the level analyzed: individual, team or system. Some measurements come from telemetry; others depend on people's perception. Neither source is automatically superior.

## DORA and SPACE answer different questions

A practical way to separate references is to start with the question.

| Question | Nearest reference | Measurement example |
|---|---|---|
| How long does a change take to reach production? | DORA | Moving delivery time |
| Are deployments requiring more fixes? | DORA | Failure and rework rate |
| Do interruptions impede periods of concentration? | SPACE | Efficiency and flow |
| Do reviews promote collaboration or create waiting? | SPACE | Communication, collaboration and flow |
| Did the result improve without degrading the team experience? | DORA and SPACE | Delivery, stability, satisfaction and flow |

This approximation does not imply causality. If delivery time dropped after a process change, the data shows a temporal association. To attribute the improvement to the intervention, it is necessary to consider other changes, seasonality, type of demand and quality of collection.

## An example of a measurement plan

Imagine a team that believes it is taking too long to put small fixes into production.

The hypothesis can be written like this:

> Reducing batch sizes and automating a manual approval step will decrease the time between commit and deployment without increasing failures or overloading the team.

The plan could include:

- **main result:** change delivery time;
- **stability countermetrics:** failure rate and recovery time from failed deployment;
- **flow:** waiting time in the review and approval stages;
- **perception:** periodic assessment of interruptions and process clarity;
- **segmentation:** application, type of change and period;
- **evaluation window:** defined before the intervention.

These measures do not need to become a single index. Keeping them separate helps to see tensions: delivery can become faster while rework or dissatisfaction increases.

## What to avoid

### Compare different teams as if they were equivalent

An internal API, a mobile app, and a regulated system have different risk, deployment, and demand profiles. The value is in tracking the same context over time and investigating relevant changes.

### Transform the metric into an individual goal

Holding people to a target number of commits, pull requests or deployments gives them an incentive to split work artificially or game the numbers in other ways. I’d use those metrics to discuss how the system works and keep them out of individual performance ratings.

### Measure speed only

Frequency and delivery time need to be read alongside failures, rework, recovery and product results. Speed without stability can only shift the cost to production.

### Collect everything before asking the question

A sophisticated metrics platform may cost more than the decision it is intended to support. Starting with a hypothesis, few measurements and explicit definitions makes interpretation safer.

### Treat correlation as revenue

References help you observe patterns and restrictions. They do not guarantee that copying another organization's practice will produce the same local effect.

When this investigation needs to cover architecture, safety, quality, operations and productivity, [BP STRAT Technical Maturity Assessment](https://www.bpstrat.com.br/servicos/maturidade-tecnica.html) organizes these dimensions into a structured assessment.

## Metrics should initiate an investigation

DORA helps you observe flow and delivery instability. SPACE prevents productivity from being reduced to an activity count. Together, they can expand the analysis, but they do not replace the problem definition or alone explain why an indicator changed.

A good implementation records definitions, context and limitations; combines technical results and people's experience; and uses the numbers to choose the next problem to investigate. The goal is not to achieve an abstract maturity score. It’s about learning whether a change has made the work system more capable of delivering sustainable results.
