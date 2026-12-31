# Making software just got easier. Maintaining software remains difficult.

Published: 2026-12-09
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/making-software-just-got-easier-maintaining-software-remains-difficult/
Language: en
Portuguese original: https://www.gpupo.com/posts/fazer-software-ficou-facil-manter-software-continua-dificil/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-12-09
Tags: Artificial intelligence, Software engineering, Software maintenance, Governance, Software architecture

---

There is an important difference between software that works and software that a company depends on to function. A recent consulting conversation got me thinking about what happens when that transition begins with an application developed with artificial intelligence by someone outside of software engineering.

A field professional, knowledgeable about a company's operational problems, began developing an application with the help of AI. His initial intention was pragmatic: to solve a daily difficulty.

The initiative grew. The application incorporated functionalities and now has the potential to meet the needs of different departments. Those who lived with the problem daily found a way to try a solution.

I consider this excellent news. But it is precisely at this moment that another job begins: establishing conditions so that the software can be maintained.

It led me to think about the transition that can happen when an initiative like this gains users and responsibilities.

<figure class="editorial-photo">
  <img src="/assets/images/fazer-software-ficou-facil-manter-software-continua-dificil.webp" alt="A hand fits the connector of a module connected to three others on a bench with tools and an open notebook." width="1600" height="900" loading="eager" decoding="async">
  <figcaption>AI-generated editorial illustration for this article.</figcaption>
</figure>

## The rapprochement between the problem and the solution

Building software involves translating the knowledge of those who experience a problem into behaviors that an application can execute. Business analysts, product professionals, and developers participate in this translation, each from a different perspective.

In the situation I met, the field professional started experimenting with the help of AI. He brought to the development the knowledge of those who lived with the problem and was able to incorporate functionalities as the initiative grew.

Domain knowledge gained another form of expression: software.

My interpretation is that this type of initiative can change the timing and nature of experts’ participation. Instead of starting by implementing a demand, we may be called upon to take care of a solution that already exists and already has value for someone.

## The moment an application becomes infrastructure

While an application solves an individual problem, the impact of its unavailability may be limited. This depends on the data and the task involved: even a one-person tool can produce relevant consequences.

When other departments become dependent on it, new commitments arise. Information is stored, processes are modified and decisions begin to use the data produced by the system. People may abandon previous tools because the application took over that function.

Dependence is built through everyday use. There doesn't need to be a meeting in which someone declares that the prototype has become a critical system.

To evaluate this passage, I would start by asking a few questions:

- Who controls the source code, infrastructure, credentials and data?
- Where are architectural decisions and business rules recorded?
- Who is responsible for security and updating the facilities?
- How to recover the system and data after a failure?
- How to check if a change compromised existing functionalities?
- Could someone else take over maintenance and carry out an implementation?
- What permissions and agreements govern use, modification and possible commercial exploitation?

The current operation of the application does not answer these questions. They help distinguish a successful demonstration from an operation that the organization can sustain.

## Artificial intelligence has lowered the barrier to getting started

In the situation reported, AI made it possible to start a project that the professional wanted to build. This does not allow us to conclude how much time or money was saved, nor whether the entire life cycle cost decreased in the same proportion.

The first version can be built with few users, few integrations and little history to preserve. As it is used, it starts to accumulate commitments.

A feature needs to keep working because someone depends on it. A data structure cannot be replaced without considering historical information. An integration needs to be preserved because another system uses it.

Each previous decision starts to influence the following ones. AI can help investigate dependencies, propose changes, and produce tests, but someone still needs to define acceptance criteria and check the results. I explore what happens when these proposals arrive faster than the team can handle them in [Finding problems is no longer the problem](/en/tech/finding-problems-is-no-longer-the-problem/).

It is in this sense that I find it easier to start. After the first version, commitments with those who already use the software enter the account.

## Engineering after creation

I believe that a growing portion of technology work may involve applications built by people who deeply understand a problem, but not necessarily all the consequences of the technical decisions made.

In some cases, engineers' starting point may be an application in use, with accumulated users, expectations and decisions. The first conversation then starts to include what people already do with it and how much they depend on it.

In these cases, I would start by understanding the value that has already been produced and the dependencies that have formed. Then, I would evaluate architecture, data, access, deployment and recovery.

In some projects, it may be necessary to reorganize the code. In others, preserve what works and replace components gradually. Rewriting everything also has a cost: it requires rebuilding behaviors and rules that may only be visible in daily use.

The challenge is to create conditions for evolution without destroying the value of the initiative. I do not consider it reasonable to respond to expanding access to development by trying to reestablish old entry barriers.

## Governance proportional to dependence

Not every application needs to be born with sophisticated architecture, extensive documentation or infrastructure prepared for thousands of users. Requiring this of an experiment can consume resources before we know whether it solves a useful problem.

However, the greater the organization's dependence, the greater the rigor with which the software is treated. An experiment and a system responsible for billing cannot assume the same operating conditions.

My criteria would be the impact of use and the consequences of a failure. I would look to find out what data is involved, how long the process tolerates being stopped and if there is a working alternative. The origin of the code, with or without AI, does not replace this assessment.

[NIST's [Secure Software Development Framework, version 1.1][ssdf] provides a reference for security: defining responsibilities, securing code, verifying software, and responding to vulnerabilities throughout the lifecycle. My proposal is to use these practices according to the context and risk, without transforming each experiment into a large-scale implementation.

When an application begins to support other people's work, I would prioritize making its access recoverable by the organization, identifying someone responsible for the operation, and verifying how to restore data and publish a known version. A backup that has never been verified for restoration leaves an important question open.

## Software needs to outlive its creator

One concern I have when developing systems is the possibility that someone else will need to take over the work. This influences how I organize repositories, document decisions, structure configurations, and establish deployment mechanisms.

The continuity of an organization should not depend exclusively on the availability, memory or disposition of one person.

With AI-assisted development, knowledge can be distributed across conversations with different models, instructions provided during construction, code generated, and decisions never recorded outside of these sessions.

The source code may be available without the knowledge required to operate it being equally available. Therefore, I consider it useful to check whether someone who was not involved in the creation can prepare the environment, understand a business rule and publish a change safely.

I use the same question to evaluate the handover of work between teams. The criteria is what the next person can do with the delivery they received.

## Software requires patience

I often say that making the first version of a software is the easy part. The difficult part is to continue taking care of him.

Maintaining software requires a willingness that goes beyond the enthusiasm of creation: revisiting old decisions, understanding changes in the business, correcting errors, updating dependencies, dealing with limitations and preparing other people to continue the work.

It requires longsuffering. I use the word to describe this willingness to care for a long time, even when the novelty has worn off and the work consists of preserving something that remains useful.

Perhaps this is a skill that we will need to value even more as AI expands access to creating applications.

## The future of software engineering

I don't believe that expanding access to development makes software engineering any less necessary. My hypothesis is that it can change what we expect from engineers.

If more people can build applications that are used, we will have more applications to evaluate, integrate, protect, sustain and evolve. Scarcity can move from the ability to produce code to the ability to take responsibility for it.

For a company faced with this situation, I would start with a concrete question: if the creator of this application was not available tomorrow, who would be able to keep it running?

[ssdf]: https://doi.org/10.6028/NIST.SP.800-218 "NIST SP 800-218 — Secure Software Development Framework, versão 1.1"
