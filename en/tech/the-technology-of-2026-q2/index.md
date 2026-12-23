# The technology of 2026 Q2

Published: 2026-08-02
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/the-technology-of-2026-q2/
Language: en
Portuguese original: https://www.gpupo.com/posts/a-tecnologia-de-2026q2/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Technology, AI, Agents, Security, Architecture, Observability

---

The problem in the second quarter of 2026 is no longer deciding whether a model can respond. It's deciding when a system can act: query data, call tools and change the state of an operation without becoming impossible to explain or reverse.

<figure class="editorial-photo">
  <img src="/assets/images/a-tecnologia-de-2026q2/printed-circuit-board.webp" alt="A green board with integrated circuits and connectors around its edges." width="1280" height="960" loading="lazy" decoding="async">
  <figcaption>A printed circuit board from a DVD player. © Raimond Spekking / <a href="https://commons.wikimedia.org/wiki/File:SEG_DVD_430_-_Printed_circuit_board-4276.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Uncropped WebP copy.</figcaption>
</figure>

In [my 2025 report](/en/tech/the-technology-of-2025/), I wrote that artificial intelligence was leaving the hype to enter company operations. My reading is that this movement continued in the second quarter of 2026, but the center of the discussion has changed. Previously, the focus was on people using models as co-pilots, chats, and content generators. Now, systems receive objectives, access context, execute steps and coordinate processes.

The central change is the shift from **AI that responds** to **AI that acts**.

My reading for this quarter is that agents have made progress, but the advantage is not in giving a model maximum autonomy. It's about combining models, tools, permissions, evaluation and supervision into a flow that the team can operate.

## The Core Shift: From Responses to Actions

An agent is not a magical entity. It is a system that receives an objective, consults context, chooses between tools and executes a sequence of steps. This brings you closer to distributed systems engineering than simply creating prompts.

When the system can read a database, open a file, call an API, or change a record, the relevant question is no longer just “which model to use?” It becomes:

> What actions can this system perform, with what data, permissions and limits?

This is an architectural decision. The interface remains important, but the risk and value are in what happens after the user expresses intent.

## What was confirmed

### AI went into production, but with a defined scope

Models already appear in products, internal flows and development tools. Integration, however, needs to start with tasks that have clear limits.

In cases where autonomy was more useful, I found similar characteristics:

- reversible task;
- well-defined tools;
- reduced permissions;
- controlled data;
- human validation at critical points.

For a new project, I would start with a specific step in the process, not with the promise that one agent will manage the entire operation. This choice reduces the cost of learning and makes errors observable.

### Smaller models and portfolios gained space

Not every task needs the biggest model available. An [academic survey published in 2025](https://arxiv.org/abs/2501.05465), based on approximately 160 papers, analyzed models with between 1 and 8 billion parameters and found cases where specialization, data quality and efficiency compensate for size. This doesn't make small models better for any problem. It makes model choice an architectural decision.

This is what I have also been observing in my local tests. The [Qwen 3.5 9B on RTX 5060 Ti](/en/tech/qwen-3-5-on-an-rtx-5060-ti-from-minutes-to-7-48-seconds/) completed my standard suite in 7.48 seconds and passed all three automatic criteria. This result holds for that configuration; it is not a controlled comparison of GPUs.

Instead of choosing a single model, I would evaluate a portfolio with different functions:

- local models for sensitive data;
- small models for predictable tasks;
- larger models for complex problems;
- gateways to control access and cost;
- routing according to risk, latency and quality.

The model can be replaced when the cost, quality, or privacy restriction changes. The product needs to continue working even when this change takes place.

### Observability became traceability

Logs and metrics are still necessary, but they do not alone explain why an agent made a certain decision. To reconstruct a run, I would also log:

- prompt and context used;
- called tools and their arguments;
- relevant intermediate decisions;
- token consumption, cost and latency;
- quality of the response;
- failures, refusals and actions taken.

In [CNCF's annual survey published in January 2026](https://www.cncf.io/wp-content/uploads/2026/01/CNCF_Annual_Survey_Report_final.pdf), OpenTelemetry appears in production in 49% of participating organizations and 26% were evaluating adoption. The same report shows the gap between AI ambition and the infrastructure needed to operate it: 47% of organizations deployed models only occasionally and only 7% deployed daily.

These numbers help separate demonstration from operation. A system that does not allow you to reconstruct your decisions is not yet ready to receive more autonomy.

### Open protocols help, but do not eliminate architecture

Events, APIs, and decoupled components remain important. The change is also in the standardization of communication between models, tools and agents.

[MCP](/en/tech/mcp-connects-agents-to-tools-but-doesn-t-solve-security-alone/) connects models to tools and data sources. A2A is about communication and coordination between agents. In April 2026, the [Linux Foundation reported](https://www.linuxfoundation.org/press/a2a-protocol-surpasses-150-organizations-lands-in-major-cloud-platforms-and-sees-enterprise-production-use-in-first-year) that more than 150 organizations supported A2A, with production deployments and production-ready SDKs in five languages.

These protocols reduce integration work, but do not resolve contracts, permissions, versioning, failure handling, or observability. Interoperability is useful when these limits are also defined.

### Energy and efficiency began to affect architecture

Privacy, sustainability and cost have always been part of some technology decisions. Now, power consumption also starts to directly limit where and how inference can happen.

According to [International Energy Agency](https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary), data center electricity consumption will grow by 17% in 2025, while AI-focused data centers will grow by 50%. In the agency's central projection, global data center consumption will increase from approximately 485 TWh in 2025 to 950 TWh in 2030.

In practice, I would consider these factors when evaluating a solution:

- efficiency per task;
- number of parameters;
- quantization;
- location of inference;
- real use of GPUs;
- energy cost per result produced.

The most capable model is not always the right model. The choice needs to consider quality, cost, latency, privacy and energy in the same usage scenario.

### Security now includes non-human identities

Zero Trust, MFA, encryption and data protection remain essential. The difference is that now there are new participants within the infrastructure: agents.

An agent can query databases, open files, call APIs, send messages or modify systems. A prompt, configuration or authorization failure can turn into an operational failure.

In May 2026, CISA, NSA and agencies from four other countries jointly published the guide [Careful adoption of agentic AI services](https://www.cyber.gov.au/sites/default/files/2026-05/careful_adoption_of_agentic_ai_services.pdf). The document recommends gradual adoption, low-risk tasks, restricted privileges, continuous monitoring, human supervision and planning for failures.

I would treat each agent as a non-human identity, with:

- own credentials;
- minimum permissions;
- temporary accesses;
- authorized tools;
- execution limits;
- audit of each action;
- possibility of interruption and reversal.

It’s not enough to protect the model. It is necessary to protect everything he can do.

### Interfaces began to represent intention

The user can enter an intent, such as investigating an incident, preparing a change, organizing information, or executing a process. The system then suggests or takes the necessary steps.

This does not eliminate screens, forms and dashboards. They remain useful for showing context, asking for approval, and reviewing the result. The interface no longer represents each step of the operation, but needs to make it clear what the agent intends to do, what it has already done and what still depends on authorization.

An interface that hides system actions reduces oversight capabilities. An interface that presents intent, progress, permissions, and outcome can reduce work without hiding risk.

## What was not confirmed

### Limitless autonomy

Agents have evolved, but remain subject to errors, incorrect interpretations and unexpected behaviors. Useful autonomy appears first in limited environments. The agent single-handedly running an entire company remains a demonstration, not an operational policy I would adopt.

### A single model for everything

The market sought a universal model. The operation showed that cost, privacy, latency, context, language, specialization and local execution weigh as much as the overall rankings.

In many contexts, a multi-model architecture is more flexible. This does not mean distributing tasks without criteria: routing needs to be measured and revised when quality or cost changes.

### AI would replace existing systems

AI has not eliminated databases, APIs, messaging, observability, access control, or software engineering. On the contrary: the more AI enters systems, the more important the predictable infrastructure around it becomes.

The role of AI is to add a layer of decision-making and execution. It does not replace the contracts and mechanisms that keep the operation controllable.

## How I would evaluate an AI project today

To transform this reading into a decision, I would use a simple sequence.

### 1. Define a reversible task

Choose a step where an error can be corrected without compromising customers, data, or system operation. Also define what the agent cannot do.

### 2. Choose the model based on context

Compare quality, latency, cost, privacy, and availability of local execution. A small test with representative data is worth more than a generic ranking.

### 3. Formalize tools and permissions

Each tool must have a contract, validated arguments, its own identity and minimum permissions. Human approval must occur before actions that are not reversible.

### 4. Create evaluation before expanding use

Build a set of real cases, regression tests and quality criteria. Changes to the prompt, data, tools, or provider can change the behavior of the system.

### 5. Measure production execution

Record the call chain, context used, latency, cost, failures and perceived quality. Without this history, the team cannot know whether an improvement actually reduced work or just changed the type of error.

### 6. Include efficiency and governance by design

Model inventory, data sourcing, execution logs, risk assessment, and human oversight need to enter the architecture when the context requires it.

In the second quarter of 2026, the European Union advanced on two fronts. In May, it reached a [political agreement to adjust the timing of high-risk rules](https://digital-strategy.ec.europa.eu/en/news/eu-agrees-simplify-ai-rules-boost-innovation-and-ban-nudification-apps-protect-citizens) and opened a [consultation on the classification guidelines for these systems](https://digital-strategy.ec.europa.eu/en/consultations/targeted-consultation-draft-guidelines-classification-high-risk-artificial-intelligence-systems). The rules for high-risk autonomous systems were scheduled for December 2027; those integrated into products, for August 2028.

This does not mean that every application of AI is high risk. It means that inventory, traceability and risk analysis should not be left until the end of the project.

## Conclusion

The point of 2026 is not to find the most impressive model. It is defining what a system can do, under what conditions and with what evidence that its behavior remains safe, useful and economically viable.

If I started a project with agents today, I would choose a small, reversible task, establish the permissions, create an evaluation with real cases and measure quality, cost and latency before expanding the scope. This path allows you to learn from the operation without transforming each experiment into an irreversible change.
