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

## Simplicity reduces the cost of change
{: id="simplicity-reduces-the-cost-of-switching"}

The solution can introduce complexity that the original problem never had. Every service, queue, protocol and integration adds something the team has to understand, test and operate.

With a simpler design, new team members can contribute sooner, failures are easier to diagnose and a small change touches fewer parts of the system.

Before adding a technology, the question I would ask is: “does this make the system fundamentally simpler in the long run?” If the answer depends on a promise that is difficult to measure, the cost already deserves to be treated as a risk.

## Robustness is not the absence of failures
{: id="robustness-is-not-the-absence-of-flaws"}

I’d judge robustness by how well the team understands, detects and contains failures.

The more components and connections there are, the more fault combinations appear. A well-tested, well-operated monolith on one machine can have more predictable behavior than dozens of distributed services that the team struggles to operate.

I’d check the following.

- how an unavailable dependency affects the flow;
- whether an operation can be repeated without duplicating effects;
- how the system returns to a known state;
- who receives the alert and knows how to act;
- which part continues to function during the failure.

## Infrastructure is also a product decision

The cloud is valuable when elasticity, managed services, or usage variability are worth the price. For a steady, heavy workload, a dedicated server may be more predictable. Colocation or a hybrid architecture may also be alternatives.

I’d compare the total cost of cloud and self-hosted options, including operations, data transfer, availability, team expertise and the effort required to switch platforms. The choice can change over time.

When trade-offs also involve domain, team structure and business objectives, the work of [BP STRAT Software Strategy](https://www.bpstrat.com.br/servicos/software-strategy.html) connects these decisions to the technical evolution of the system.

Redundancy can make a system more resilient and more expensive. A managed service may save the team work while raising the bill or making it harder to switch providers. I’d choose the design that makes those trade-offs clear for this project, even if it uses older technology.
