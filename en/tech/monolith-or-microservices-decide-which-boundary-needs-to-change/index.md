# Monolith or microservices: decide which boundary needs to change

Published: 2023-05-15
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/monolith-or-microservices-decide-which-boundary-needs-to-change/
Language: en
Portuguese original: https://www.gpupo.com/artigos/repensando-arquiteturah-monolitos-e-microservices/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-12-07
Tags: Architecture, Software Engineering, Distributed Systems

---

The choice between monolith and microservices is often presented as an identity decision: modern systems would use small services; old systems would remain monolithic. This opposition hides the useful question.

**What system boundary needs to change independently — and what cost are we willing to assume to do so?**

Separating a component into another process can enable independent deployment and scaling. It also introduces network calls, distributed observability, cross-contract compatibility, partial failure handling, and new operational responsibilities.

Joining components reduces part of this cost. This does not guarantee simple code: a single process can remain poorly divided, with circular dependencies and risky changes.

Architecture is an exchange between properties, not a vote between two formats.

## The Prime Video case was smaller than the headline

In 2023, a report from Prime Video's Video Quality Analysis team circulated as evidence that “Amazon abandoned microservices and returned to the monolith.” The original case had a more specific scope.

The team maintained a service to analyze the quality of audio and video streams. The first version used AWS Step Functions, AWS Lambda, and intermediate storage in Amazon S3 to coordinate distributed components. By increasing the number of monitored transmissions, the architecture reached limits and presented a high cost for that load.

The redesign brought together flow steps into a single process that runs on Amazon ECS tasks on EC2 instances. According to [original archived report](https://web.archive.org/web/20230504060528/https://www.primevideotech.com/video-streaming/scaling-up-the-prime-video-audio-video-monitoring-service-and-reducing-costs-by-90), the change reduced the operational cost of the monitoring service by 90%.

This is evidence about a subsystem, a payload, and an initial architecture. It does not demonstrate that:

- all Prime Video migrated to a monolith;
- microservices are always more expensive;
- serverless functions do not work at scale;
- bringing together components will produce the same savings in another system.

The most useful interpretation is local: when components fire together, scale together, and transfer large volumes of data between each other, separating them can create cost without offering relevant independence.

## Three concepts that are not equivalent

### Monolith

A monolithic application is deployed as a unit. This describes your deployment limit, not the quality of your internal structure.

A **modular monolith** maintains clear modules and contracts within that unit. It can have per-module tests, dependency rules, and domain separation without turning each part into a network service.

### Microservices

Microservices are units that can be deployed and operated independently, typically aligned with business capabilities. Independence brings value when teams need to change, scale, or secure parts of the system without coordinating the entire application.

This model requires operational resources. The text [Microservice Prerequisites](https://martinfowler.com/bliki/MicroservicePrerequisites.html), by Martin Fowler, highlights rapid provisioning, technical monitoring, automated deployment, and collaboration between development and operations as important conditions.

### Serverless

Serverless describes an infrastructure execution and operation model. A function can participate in a distributed system; multiple components can also form a single cohesive capability. Using Lambda, containers or virtual machines does not alone define the domain boundary.

Mixing these dimensions leads to bad conclusions. The Prime Video case was not just “microservices versus monolith”: it involved granularity, coordination, data transfer, billing model and scaling pattern.

<figure class="editorial-photo">
  <a href="https://commons.wikimedia.org/wiki/File:Microservices_app_example_v0.4.png">
    <img src="/assets/images/referencias-wikipedia/microsservicos-exemplo.png" alt="Diagram of an application with browser, interface service and separate search, payment and evaluation services." width="982" height="912" loading="lazy" decoding="async">
  </a>
  <figcaption>Generic example of an application divided into interface, search, payment and evaluation services. Arrows show communication between components; This is not the design of the Prime Video system. Author: Igabriel85. <a href="https://commons.wikimedia.org/wiki/File:Microservices_app_example_v0.4.png">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a>. Optimized copy.</figcaption>
</figure>

## When separation can pay its cost

Extracting a service tends to make more sense when there is an observable need for independence, such as:

- frequent deployment of a capability without coordinating the others;
- scale profile very different from the rest of the application;
- specific availability, security or isolation requirement;
- domain with stable border and responsibility;
- team capable of developing and operating the service throughout its life cycle;
- specialized technology that justifies its own operational unit.

Even in these cases, the separation does not need to result in dozens of services. A larger boundary can preserve the necessary independence with less distributed communication.

## When keeping together might be better

A modular monolith is often a reasonable option when:

- the domain is still being discovered;
- the team is small and works in the same delivery cycle;
- components change and scale together;
- local transactions simplify rules that would require distributed coordination;
- the observability and operation infrastructure does not yet support several services;
- there is no evidence that the separation will resolve the current bottleneck.

Starting with a deployment unit doesn't mean giving up on modularity. On the contrary: explicit internal limits make future extraction less risky. The strategy known as [Monolith First](https://martinfowler.com/bliki/MonolithFirst.html) is based on the difficulty of agreeing service boundaries when the domain is still little known.

## A roadmap for making the decision

### 1. Describe the current problem

Avoid “we need to modernize”. Record observable symptoms:

- a simple change requires coordinating four teams;
- the imaging component consumes most of the capacity;
- a billing failure interrupts the catalog;
- implementation time increased;
- a regulatory requirement calls for data isolation.

### 2. Identify the candidate boundary

Map data, calls, responsibilities and changes that cross the border. If two parts need to be changed together most of the time, separation may just replace code dependency with network dependency.

### 3. Compare smaller options

Before extracting a service, verify that the problem can be resolved with:

- internal modularization;
- asynchronous queue at a specific point;
- read replica or cache;
- separation of an intensive task;
- improvement of the deployment pipeline;
- resource isolation without complete domain separation.

### 4. Define how to measure

Choose metrics related to the problem: cost per unit of work, deployment time, joint change frequency, incidents, latency, or recovery time. Include migration and operation costs, not just infrastructure consumption.

### 5. Change reversibly

A gradual extraction allows testing the frontier with limited traffic. The guidance on [monolith decomposition](https://martinfowler.com/articles/break-monolith-into-microservices.html) recommends that each step produces an architectural improvement and prioritizes business capabilities, not just sets of classes.

## The right architecture is contextual and temporary

Monoliths can concentrate coupling; microservices can distribute it without eliminating it. The criterion is not the number of processes, but the relationship between domain limits, change autonomy and operational capacity.

The case of Prime Video is valuable precisely because the team revised a decision in the face of new scale and cost conditions. The lesson is not to copy the final architecture. It means measuring the behavior of the system, delimiting the problem and accepting that an appropriate choice in the prototype may no longer be appropriate in production.
