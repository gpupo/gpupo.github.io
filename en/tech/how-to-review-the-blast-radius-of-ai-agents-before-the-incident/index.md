# How to review the blast radius of AI agents before the incident

Published: 2026-08-15
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/how-to-review-the-blast-radius-of-ai-agents-before-the-incident/
Language: en
Portuguese original: https://www.gpupo.com/posts/em-2027-nosso-esforco-em-seguranca-vai-aumentar/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Security, Software Architecture, Artificial intelligence, SDLC

---

I don't know how many hours we will dedicate to security in 2027. My hypothesis is that the effort will increase, but this number alone will say little.

<figure class="editorial-photo">
  <img src="/assets/images/em-2027-nosso-esforco-em-seguranca-vai-aumentar/load-balancing-computing.webp" alt="A load balancer connects to three groups of servers and a database." width="1280" height="989" loading="lazy" decoding="async">
  <figcaption>An example of an Elasticsearch cluster. ^demon / <a href="https://commons.wikimedia.org/wiki/File:Elasticsearch_Cluster_August_2014.png">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Uncropped WebP copy.</figcaption>
</figure>

We can spend more time fixing alerts, reviewing permissions after deployment, and responding to incidents. We can also shift some of this work to when we decide which identities, data, and actions each component actually needs to receive.

The difference appeared while I was organizing [Blast Radius Review](https://www.bpstrat.com.br/docs/arquitetura-engenharia/blast-radius-review.html) for BP STRAT. The practice starts with an uncomfortable assumption: choose a component and assume it has been completely compromised.

Then, follow the path.

What credentials were available? What data can be read or changed? Which systems accept connection? What irreversible action can be taken? What's the next leap?

This exercise does not discover how the attack began. It shows how big the incident can get with current permissions.

## Agents change what a component can do

A traditional application can now combine access to banking, storage, queues and internal APIs. An agent can add email, documents, browser, memory and tools capable of performing actions.

These capabilities are the reason to adopt the agent. They are also part of the risk that needs to be modeled.

If an agent must query orders, I would look into why your tool can also cancel them. If you need to prepare an email, I would ask whether it should be sent without approval. If you consult the infrastructure, you would try to keep administrative commands out of your reach.

Boundaries described in the prompt help guide the model, but are not a substitute for authorization, isolation, and validation outside of the model. When an action shouldn't happen, the architecture needs to have a way to deny it.

## More controls in the end might just be more work

My concern about 2027 is not just the increase in the attack surface. It is the possibility of responding to it by accumulating scanners, checklists and approvals at the end of development.

These controls may be necessary. Still, they do not alone answer how far a shared credential can advance, why a reading application uses a writing account or whether automation can cross the border between production and administration.

A review during design can find these decisions before they become operational dependencies. This does not make the work free or guarantee that the failure will be contained. Separating identities, reducing scopes, segmenting networks, and creating approvals also costs time and can introduce friction.

The criteria I would use is concrete: **what possible incident does this control reduce and what evidence will show that the barrier works?**

Without this response, “investing more in security” risks just meaning more activity.

## The question for planning 2027

If agents, automations, and integrations receive new capabilities, it's reasonable to expect additional work to manage them. This is a hypothesis, not a budget or incident forecast.

I wouldn't try to make that effort go away. I would try to choose where it will happen: close to architectural decisions, with small permissions and testable barriers, or after deployment, when revoking access could break a flow that has already become important.

Before approving the next integration, I would start with one component and ask the Blast Radius Review question:

> If it stops being reliable today, where does the incident first meet
> real limit?

If the answer isn't in the diagram, the policy, and a test, perhaps this is the security effort we already need to put into the 2027 plan.
