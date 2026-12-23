# How to version an agent network beyond microservices

Published: 2026-08-04
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/how-to-version-an-agent-network-beyond-microservices/
Language: en
Portuguese original: https://www.gpupo.com/posts/pipeline-de-agentes-rede-versionada/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: AI, Agents, Architecture, Microservices, Versioning, Observability

---

Recently, a client asked me how to version the microservices of a chatbots, agents and automation platform.

The system was not a traditional set of independent APIs. Each microservice represented a processing step: one received the input, another classified the intent, another sought context, another performed an action and, at the end, some component consolidated the response.

The first reaction would be to apply semantic versioning to each service and move on:

```text
intent-classifier: 1.4.0
context-retriever: 2.1.3
response-generator: 3.0.1
```

This only solves part of the problem.

When these services work together to produce a single result, it is not enough to know which version of each component is deployed. It is also necessary to know which combination of components formed the flow, how they were connected and which settings determined the behavior of that execution.

It was at this point that I started to represent the system as a versioned network. This representation helps to see each agent or automation as a node within a graph organized into layers.

## From the linear conveyor to the processing network

It is common to represent an automation as a line:

```text
Entrada → Classificação → Consulta → Processamento → Resposta
```

This representation works as long as the flow is simple.

In practice, agent-based systems quickly cease to be linear.

A message can be sent simultaneously to:

- an intent classifier;
- a risk detector;
- a context recovery mechanism;
- an agent responsible for identifying the customer;
- a security policy;
- a decision mechanism.

The results can be forwarded to different specialized agents, which subsequently feed another component responsible for consolidating the output.

The flow starts to look more like this:

```text
Entradas
   ↓
Camada de preparação
   ↓
Camada de entendimento
   ↓
Camada de decisão
   ↓
Camada de execução
   ↓
Camada de consolidação
   ↓
Saída
```

Within each layer there can be several nodes.

Some run in parallel. Others are only triggered when a certain condition is met. Some may fail without stopping all processing. Others are critical to the final answer.

This view changes the discussion about versioning.

<figure class="editorial-photo">
  <img src="/assets/images/pipeline-agentes-rede-versionada.png" alt="Diagram of a traditional pipeline compared to a network of agents organized in layers." width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>Editorial diagram comparing a traditional pipeline with the versioned agent network in this article.</figcaption>
</figure>

## Each agent works as a node in the network

Each agent, service or automation can be treated as a node.

It takes certain inputs, performs a transformation and produces an output.

For example, a node might receive:

```json
{
  "message": "Quero cancelar minha assinatura",
  "customer_id": "12345"
}
```

And produce:

```json
{
  "intent": "subscription_cancellation",
  "confidence": 0.94
}
```

Another node can receive this intent and decide which policy should be applied. A third party can consult the customer's history. A fourth can check if there is any financial pending.

The end result is not produced by a single service. It emerges from the combination of nodes that participated in the execution.

This is the most important part of the representation: the behavior belongs to the network, not just to each individual node.

A classifier can continue to work perfectly when tested alone and still change the overall behavior of the system by changing the way it classifies certain messages.

A seemingly small change to one node can direct thousands of executions to different paths.

## A layer represents a responsibility

The layer doesn't just have to be a visual division. It may represent an architectural liability.

On an agent platform, I could organize the flow this way.

### Input layer

Receives messages, events, files, API calls, or commands.

It can also normalize formats, remove invalid content, and add initial metadata.

### Interpretation layer

Identifies intent, language, subject, priority, risk, and likely context.

This is where classifiers, extractors and small specialized models typically appear.

### Context layer

Consult documents, databases, conversation memory, internal systems and external services.

This could be search engines, RAG, corporate APIs and enrichment tools.

### Decision layer

Choose the processing path.

You can decide which agent should run, which tools are allowed, whether the operation requires human approval, or whether the request should be blocked.

### Execution layer

Perform concrete actions.

You can open a ticket, update a record, issue a document, generate an analysis or trigger other automation.

### Output layer

Consolidate results, apply response policies, format content, and deliver output to the user or next system.

This organization allows you to replace a node without redesigning the entire network, as long as the input and output contracts remain compatible.

## Replace a node without replacing the network

Imagine that the interpretation layer has a service called `intent-classifier`.

The current version uses a larger and relatively expensive model:

```text
intent-classifier: 2.3.0
```

The team develops a faster version:

```text
intent-classifier: 2.4.0
```

The new version maintains the same entry and exit contract, but uses a different template and a revised prompt.

In traditional architecture, we could simply replace the container image.

In the network view, we treat this as replacing a node.

The new version may receive a percentage of traffic, operate in shadow mode or be used only for certain customers. The rest of the network remains the same.

This allows you to perform:

- A/B tests;
- *canary releases*;
- shadow traffic (*shadow traffic*);
- cost comparison;
- latency comparison;
- quality assessment;
- *rollback* isolated.

The advantage is not just technical. The organization begins to evolve the system in parts, without transforming each change into a new complete version of the platform.

## The node has a version. The network also needs to have

Versioning just the microservices is insufficient.

[GitOps Service Versioning skill](https://www.bpstrat.com.br/post/bp-strat-publica-skill-gitops-service-versioning/) addresses an operational part of this problem by auditing tags, upstream drift, and live records of service versions.

Suppose an execution used:

```text
input-normalizer: 1.2.0
intent-classifier: 2.4.0
customer-context: 3.1.2
policy-engine: 1.8.0
response-generator: 4.0.3
```

This list does not yet inform:

- which connections were enabled;
- which nodes were ignored;
- which routing rules were active;
- what prompts were used;
- which model each agent used;
- what tools were available;
- which policy determined the exit;
- which inference parameters were configured.

Therefore, in addition to the version of each node, I recommend maintaining a **version of the graph**.

It represents an immutable configuration of the processing network.

```text
customer-support-graph: 7.3.0
```

Version `7.3.0` does not need to contain the services code. It points to a specific composition of components, contracts and configurations.

## The network manifest

A practical way to do this is to maintain a versioned manifest.

```yaml
graph:
  name: customer-support
  version: 7.3.0

nodes:
  input-normalizer:
    version: 1.2.0
    output-contract: normalized-message.v2

  intent-classifier:
    version: 2.4.0
    input-contract: normalized-message.v2
    output-contract: classified-intent.v3
    model: qwen3.5-9b
    prompt-version: intent-classifier.14

  customer-context:
    version: 3.1.2
    output-contract: customer-context.v4

  policy-engine:
    version: 1.8.0
    policy-version: support-policy.23

  response-generator:
    version: 4.0.3
    prompt-version: response-generator.31
    model: internal-chat-model-2026-07

routing:
  - from: input-normalizer
    to:
      - intent-classifier
      - customer-context

  - from: intent-classifier
    to: policy-engine

  - from: customer-context
    to: policy-engine

  - from: policy-engine
    to: response-generator
```

This manifesto answers an essential question:

> Which network produced this response?

Without this, an incident investigation can end up in a collection of container versions with no reliable representation of the complete behavior.

## An agent's behavior is not just in the code

In a traditional microservice, behavior is typically focused on code and configuration.

In agent systems, this becomes fragmented.

A node can change behavior because of a change in:

- code;
- prompt;
- model;
- quantization;
- temperature;
- available tools;
- knowledge base;
- security policy;
- recovery parameters;
- message scheme;
- orchestrator configuration.

Therefore, saying that an agent is at version `2.4.0` may not be enough.

The same container image, using the same endpoint, can produce different responses if the prompt or template changes.

A more complete identification could be:

```text
node_version: 2.4.0
prompt_version: intent-classifier.14
model_version: qwen3.5-9b-q4_k_m
toolset_version: classifier-tools.3
policy_version: support-policy.23
```

To ensure reproducibility, it is ideal to also record an immutable revision of the configuration:

```text
runtime_revision: sha256:93f2c1...
```

The point is not to create documentary complexity. It's being able to answer why an execution behaved in a certain way.

## Semantic versioning is still useful

I would continue using semantic versioning on the nodes:

```text
MAJOR.MINOR.PATCH
```

One possible interpretation:

- `PATCH`: internal correction with no expected change to the contract or relevant behavior;
- `MINOR`: new capacity compatible with the current contract;
- `MAJOR`: incompatible change of contract or behavior.

The care is in the expression “relevant behavior”.

In traditional applications, an API-compliant change is often considered safe. In an agent, the response may change even if the JSON remains identical.

For example, a classifier keeps returning:

```json
{
  "intent": "string",
  "confidence": 0.91
}
```

The contract has not changed. However, a review of the prompt could change the classification of 12% of the entries.

From an API perspective, the change is supported. From a product perspective, it could be a significant change.

Therefore, SemVer must be accompanied by behavioral assessments.

## Contracts connect network nodes

Contracts define how information flows between nodes.

Each connection needs to make clear:

- the format of the message;
- mandatory fields;
- optional fields;
- the semantics of each value;
- error codes;
- compatibility rules;
- time limits;
- behavior in case of failure.

A frequent problem is treating JSON as a sufficient contract.

It is not.

Consider this field:

```json
{
  "confidence": 0.82
}
```

The number may represent a calibrated probability, a relative score, a model heuristic, or an estimate without statistical guarantee.

The format is the same, but the semantics may change.

Versioning contracts also means versioning the meaning of the data.

```text
classified-intent.v3
```

A new version must be created when a consumer cannot interpret the output in the same way.

## Not every node needs to be a microservice

Network representation should not become a justification for creating dozens of independent services.

A node is a logical processing unit. It can be implemented as:

- a function within a service;
- a worker;
- a call to a model;
- a workflow stage;
- a job;
- an external API;
- a microservice;
- human intervention.

Logical topology and deployment topology are different decisions.

I can have twenty logical nodes running three services. I may also separate a critical node into an independent service because it requires specific scale, isolation, or governance.

The network describes the processing. Microservices describe a possible way of deployment.

Confusing the two things often produces a distributed architecture that is more expensive than the problem requires.

## Removing a node also needs to be planned

Removing a node in an agent network can happen when:

- two agents are consolidated;
- validation is no longer necessary;
- a model starts to perform multiple tasks;
- an integration is discontinued;
- a policy is replaced;
- one step does not demonstrate enough value.

Removal should not start by deleting the service.

First, the node can be removed from the main path. Then, it continues receiving traffic in shadow mode for comparison. Then, old consumers and contracts are deactivated. Only then is the component removed.

This approach prevents a barely visible dependency from appearing only after shutdown.

## Node rollback or network rollback?

This is a decision that needs to be explicit.

When the contract remains compatible, it may be possible to roll back just one node:

```text
intent-classifier 2.4.0 → 2.3.0
```

But a new version of node may have been deployed along with:

- a new contract;
- a new routing rule;
- a new policy;
- a new version of the following agent.

In this case, rollback alone may produce a combination that has never been tested.

The safer alternative is to reactivate a previous version of the graph:

```text
customer-support-graph 7.3.0 → 7.2.1
```

Therefore, each version of the graph must be immutable. A published manifesto should not be silently changed. A change must generate a new version.

## Observability needs to follow the topology

In a network of agents, isolated logs from microservices are not enough.

Each run needs to carry a correlation identifier from start to finish. Ideally, the trace should show:

```text
Entrada
  → Normalização
  → Classificação
  → Busca de contexto
  → Decisão
  → Execução
  → Consolidação
  → Saída
```

Each node must record at least:

```text
trace_id
graph_version
node_name
node_version
contract_version
prompt_version
model_version
runtime_revision
duration
status
token_usage
estimated_cost
```

This way, when an incorrect answer is reported, it will be possible to reconstruct the execution.

Without this, the investigation tends to end with vague questions:

> Which model was running at that time?

> Had the prompt already been updated?

> Was the new classifier receiving all the traffic?

> Did the customer follow the old rule or the new one?

A versioned architecture without telemetry remains difficult to operate.

## Test the network, not just the nodes

Unit testing and contract testing remain important. But they do not, by themselves, validate the emerging behavior of the network.

I would include at least three levels of assessment.

The first validates the node in isolation. Does the classifier recognize expected intentions? Does the agent return valid JSON? Does the tool operate correctly?

The second validates the connections. Is the output of one node interpreted correctly by the next? Are the contracts compatible? Are errors handled?

The third validates the complete graph. Given a known input, does the system arrive at the expected result? Was the chosen path appropriate? Were the cost and latency within the limit?

In agent systems, this third level is the closest equivalent to a product test.

## Network version is a product decision

A new version of the graph does not need to be created only when there is a technical change.

It can represent a product decision:

```text
support-graph 7.4.0
```

Version `7.4.0` may include:

- a new retention agent;
- a more restrictive policy for cancellations;
- improved context retrieval;
- human approval for certain cases;
- a cheaper model for simple requests.

This means that the network version can be linked directly to business metrics:

```text
taxa de resolução
tempo médio de resposta
custo por conversa
taxa de transferência humana
taxa de erro
satisfação do cliente
```

The CTO no longer only observes availability and latency. It starts to relate each composition of the network to the result produced.

## A practical versioning strategy

To implement this approach, I would separate versioning into four dimensions.

**Node Version** identifies the implementation of an agent or step.

```text
intent-classifier: 2.4.0
```

**Contract version** identifies the format and semantics of the communication.

```text
classified-intent.v3
```

**Behavior Version** identifies prompts, templates, policies, and tools.

```text
intent-classifier-runtime.14
```

**Graph version** identifies the complete composition of the network.

```text
customer-support-graph: 7.3.0
```

The execution must record all four.

With this, the organization is able to change a component in isolation without losing the ability to identify which system was actually in production.

## The error of versioning everything as a monolith

An alternative would be to publish a single version for the entire platform:

```text
chatbot-platform: 12.7.0
```

This simplifies communication but creates operational coupling.

A small fix to an agent may require a new global version. Different teams now depend on the same release window. Rolling back one component may force all others to be rolled back.

At the opposite extreme, versioning only services individually also fails. The company knows the pieces, but cannot reconstruct the composition.

The solution is in the middle:

- nodes with independent cycles;
- explicit contracts;
- unchanging behavior;
- versioned graphs;
- reproducible releases.

## Evolve by replacement, not by reconstruction

The main advantage of representing the system as a network is to show that it can evolve by gradually replacing nodes.

An old agent can remain active while the new one is evaluated. A more expensive node can be used only in difficult cases. A specialized component can be added to a layer without changing the end consumers.

The platform stops being a rigid treadmill and becomes an evolutionary network.

But this flexibility only works when we know exactly:

- which node was active;
- which version was used;
- which contract connected the components;
- which configuration determined the behavior;
- which topology produced the output.

Without this, flexibility becomes indeterminacy.

## Start with the graph version

Versioning only the microservices does not allow you to rebuild the system that produced a response. The investigation needs to start from another question:

> Which version of the network produced this decision?

If I were implementing this flow, I would start by recording the graph version along with the trace of each execution. Then I would add the contract versions, prompts, templates and tools. This first step already transforms an investigation based on assumptions into an investigation based on evidence.
