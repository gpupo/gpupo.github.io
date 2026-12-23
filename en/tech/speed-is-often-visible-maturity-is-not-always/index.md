# Speed is often visible; maturity is not always

Published: 2026-01-16
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/speed-is-often-visible-maturity-is-not-always/
Language: en
Portuguese original: https://www.gpupo.com/posts/velocidade-e-maturidade-na-engenharia/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Software Engineering, Maturity, Technical Debt, Leadership

---

Speed is easy to notice. A feature was delivered, a deployment took place and the task was removed from the list. Maturity is less visible because it appears in decisions that prevent the next change from becoming more expensive.

<figure class="editorial-photo">
  <img src="/assets/images/velocidade-e-maturidade-na-engenharia/speedometer.webp" alt="A lit dashboard with a circular speedometer in the center." width="1280" height="720" loading="lazy" decoding="async">
  <figcaption>The speedometer of a Toyota Corolla. Kskhh / <a href="https://commons.wikimedia.org/wiki/File:Toyota_Corolla_2016_speedometer.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Uncropped WebP copy.</figcaption>
</figure>

You can speed up by skipping tests, postponing refactorings, accepting couplings, and treating exceptions as a rule. In some contexts, this works for a period of time. The problem appears when the team transforms the exception into a method.

## The question changes

A conversation focused only on the deadline asks: “Can you deliver by Friday?” A more complete analysis also asks: “What makes this delivery more expensive next week, next month or next cycle?”

This question is not used to justify indefinite delays. It serves to make the cost of haste visible.

Some changes can be quick because they are reversible, well isolated and easy to validate. Others deserve more time because they change data, contracts, security, or core parts of the architecture.

## Fragile speed signs

I would observe when:

- a small change requires coordination between many people;
- the team is afraid to deploy because they don't know what could break;
- stabilization takes more time than implementation;
- tests are removed to meet a date;
- knowledge of a critical part is concentrated in one person;
- every urgency becomes a permanent exception.

These signs do not prove that the team is slow. They show that the system is charging interest for previous decisions.

## Choose where to accelerate

Maturity is not about doing everything slowly. It means knowing the limits of the architecture, explaining risks and choosing where speed produces benefits without creating a disproportionate bill for the future.

When regressions, rework, or validation queues limit flow, an analysis of [when quality improves delivery speed](https://www.bpstrat.com.br/post/a-qualidade-como-acelerador/) helps choose the intervention based on the observed bottleneck.

A simple practice is to classify the change before starting: impact, reversibility, dependencies and form of validation. Classification does not need to be bureaucratic. It just needs to prevent a critical change from being treated as a trivial task.

Delivering quickly can be a sign of efficiency. Being mature means knowing when rushing is just moving work to later.
