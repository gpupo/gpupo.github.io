# Simplicity, robustness and cost: three criteria for architecture

Published: 2025-08-04
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/simplicity-robustness-and-cost-three-criteria-for-architecture/
Language: en
Portuguese original: https://www.gpupo.com/posts/simplicidade-robustez-e-custo/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Architecture, Infrastructure, Costs, Operations

---

Microservices, serverless, Big Data and web-scale can be excellent choices. The problem begins when technology becomes a prerequisite for a system to appear important.

<figure class="editorial-photo">
  <img src="/assets/images/simplicidade-robustez-e-custo/truss.webp" alt="Metal beams form a series of triangles along a bridge over a river." width="800" height="400" loading="lazy" decoding="async">
  <figcaption>A truss bridge. Leonard G. / <a href="https://commons.wikimedia.org/wiki/File:RRTrussBridgeSideView.jpg">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:RRTrussBridgeSideView.jpg#Licensing">public domain</a>. Uncropped WebP copy.</figcaption>
</figure>

Before choosing an architecture, I would try to balance three criteria: simplicity, robustness and cost. They don't produce the same answer for every project, but they help make the decision explicit.

## Simplicity reduces the cost of switching

Accidental complexity is complexity that does not belong to the original problem, but was created by the solution. Each service, queue, protocol, and integration adds context that someone will need to understand, test, and operate.

A simple architecture reduces the time for a new person to contribute, makes it easier to diagnose a failure, and reduces the number of places that need to be changed for a small change.

Before adding a technology, the question I would ask is: “does this make the system fundamentally simpler in the long run?” If the answer depends on a promise that is difficult to measure, the cost already deserves to be treated as a risk.

## Robustness is not the absence of flaws

A robust system is not one that never fails. It is one in which failures are understood, detected and contained.

The more components and connections there are, the more fault combinations appear. A well-tested, well-operated monolith on one machine can have more predictable behavior than dozens of distributed services that the team doesn't master.

I would note:

- how an unavailable dependency affects the flow;
- whether an operation can be repeated without duplicating effects;
- how the system returns to a known state;
- who receives the alert and knows how to act;
- which part continues to function during the failure.

## Infrastructure is also a product decision

The cloud is valuable when elasticity, managed services, or usage variability are worth the price. For stable, heavy load, a dedicated server may be more predictable. Colocation or a hybrid architecture may also be alternatives.

It’s not a decision between “cloud” and “self-server” forever. It is a comparison of the total cost, including operation, data transfer, availability, team knowledge and effort to change platforms.

When trade-offs also involve domain, team structure and business objectives, the work of [BP STRAT Software Strategy](https://www.bpstrat.com.br/servicos/software-strategy.html) connects these decisions to the technical evolution of the system.

Simplicity, robustness and cost do not always move in the same direction. Redundancy can increase robustness and cost; a managed service can reduce operational work and increase price or dependency. The architecture I would choose is the one that makes these conflicts explicit to the real context, even when it's not the newest option.
