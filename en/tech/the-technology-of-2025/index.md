# The technology of 2025

Published: 2025-06-12
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/the-technology-of-2025/
Language: en
Portuguese original: https://www.gpupo.com/artigos/a-tecnologia-de-2025/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Technology, AI, Security

---

In March 2023, I wrote a text about the technological trends that were shaping the market at that time. Now, when revisiting those predictions in 2025, the question is more useful than simply counting successes and mistakes: which ideas changed product, architectural or security decisions, and which remained a promise?

<figure class="editorial-photo">
  <img src="/assets/images/a-tecnologia-de-2025/microprocessor.webp" alt="A small integrated circuit with metal pins and the marking C4004." width="800" height="599" loading="lazy" decoding="async">
  <figcaption>The Intel 4004 microprocessor. Peter1912 / <a href="https://commons.wikimedia.org/wiki/File:C4004_two_lines.jpg">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:C4004_two_lines.jpg#Licensing">public domain</a>. Uncropped WebP copy.</figcaption>
</figure>

The main change that I hadn't highlighted was the entry of generative AI into the center of technology. It changed the way of working with software, data and service and also changed the criteria for evaluating other trends: an idea started to be worth more when it managed to reach operation.

## What was confirmed

### Privacy and security gained weight

With the expansion of generative AI, control over data, encryption, and regulatory compliance have received more attention. LGPD and GDPR are no longer just legal references and have entered decisions about products, integrations and storage.

For me, this prediction was confirmed because privacy and security started to directly affect the choice of suppliers, the architecture of applications and the place where data can be processed.

### Natural interfaces have changed format

The forecast got the direction right, but the shape was different from what was imagined. Voice assistants and virtual reality have advanced more slowly, while conversational AI interfaces have spread rapidly.

The natural use of technology started to happen mainly through text and context. This has moved the discussion from gestures and devices to the ability to express an intention and receive a useful response.

### Automation has advanced further than physical robotics

Companies have automated tasks with AI, bots, RPA, and generative models. Physical robotics has also evolved, but the most immediate impact has come from digital automation and tools that help people analyze, decide and produce.

This difference matters because digital automation usually requires less initial investment and can be incorporated into existing processes gradually.

### Sustainability entered technical decisions

Sustainability and environmental impact are no longer subjects restricted to institutional communication. Cloud, hardware, energy and architecture are now also evaluated based on efficiency and consumption.

The movement is still uneven, but the energy efficiency of chips and the way of operating data centers are already part of the technical conversation. The criteria needs to be applied to the actual cost of performing a service, not just its intent.

### Quantum computing has not yet reached widespread operation

Interest in quantum computing has remained high, but large-scale practical adoption has yet to occur. For most teams, it remains an area of research and a long-term possibility, not a technology to solve everyday problems.

### Blockchain outside of cryptocurrencies has not found scale

Blockchain applications in healthcare, logistics and traceability have not seen the widespread adoption that many predictions suggested. There were experiments and specific cases, but the technology did not become a standard layer in these sectors.

The result reinforces a simple criterion: a technology needs to solve an existing problem better than the alternatives already available. Using a distributed structure, in itself, does not create value.

## The forecast that was off center

The massive arrival of generative AI was the most relevant change that did not receive enough emphasis in the 2023 text. The technology left the demonstration space and began to appear in workflows, products, service, data analysis and software development.

The impact didn’t just come from the models’ capabilities. It came from the combination of models, data, tools, interfaces and validation processes. This combination also explains why the same model can produce very different results in projects with different contexts and constraints.

## Forces I would follow in 2025

### Generative AI in production

Language models began to be incorporated into workflows, products and internal systems. The challenge is no longer demonstrating that a model can generate a response, but rather defining where it can act, how its output will be validated and what cost the operation will accept.

I would start with a delimited task, with a measurable result and the possibility of human review. I would increase the scope only after looking at quality, latency, cost and failure rate.

### Private and focused AI

Smaller models, local execution, and training with internal data make sense when privacy, latency, or cost are more important than the overall capacity of the largest available model.

Private gateways, specialized templates, and internal tuning can reduce dependency on public APIs. This choice requires measuring the quality achieved and the cost of maintaining the infrastructure, not just assuming that additional control will be advantageous.

### Observability as traceability

Logs, metrics and tracing are still necessary, but they do not alone explain why an AI-based system made a certain decision. In applications of this type, I would also record the context used, the tools called, the model version, the latency, the cost and the actions performed.

OpenTelemetry, Jaeger and Grafana can be part of this framework. The central point is to be able to reconstruct an execution and identify whether the problem came from the model, the data, the integration or the application itself.

### Event-driven and composable architectures

Modular platforms, event communication, and composable services help separate responsibilities and replace parts of the system. Kafka, NATS, Prefect and Airflow are examples of tools that can support this approach, depending on the type of flow and the team's operational capacity.

The gain in flexibility comes with more points of failure. Contracts, versioning, idempotence, observability and error handling need to be defined before decoupling becomes just distributed complexity.

### Technology with responsibility

Sustainability, social impact and digital ethics need to enter architecture from the beginning. In AI systems, this includes evaluating energy consumption, data quality and origin, auditability, and effects on people affected by the system's decisions.

These criteria do not replace performance and cost. They broaden the assessment so that a technically efficient solution is also operable and defensible in the context in which it will be used.

### Security by default

Zero Trust, MFA, encryption, and protecting sensitive data remain fundamentals. The difference is that AI systems also introduce non-human identities capable of querying databases, opening files, calling APIs and changing records.

I would treat each agent as its own identity, with specific credentials, minimum privileges, action limits, activity registration and supervision at critical points. A configuration or authorization failure must be reversible before it affects the entire operation.

### Invisible interfaces

Conversational and contextual interfaces can disappear within products when the user can express an intention without navigating through many screens. This model works best when actions are predictable, the outcome can be confirmed, and there is a clear alternative to correcting an error.

Therefore, the invisible interface does not eliminate the visual interface. In higher risk operations, the application still needs to show what will be changed, ask for confirmation and allow subsequent auditing.

## What would I take to decisions

The 2023 predictions were useful when they helped identify concrete problems and guide choices. To evaluate a technology in 2025, I would start with five questions:

- which product or operation restriction it reduces;
- how the result will be measured;
- what data and permissions will be required;
- what operating and maintenance costs the team can absorb;
- how to stop or reverse behavior when something goes wrong.

This approach maintains curiosity about new technologies but prevents interest in novelty from overriding assessment of usefulness. For me, a technology enters the roadmap when it reduces an observable constraint, fits within the team's operational capacity and allows the decision to be reviewed with evidence.
