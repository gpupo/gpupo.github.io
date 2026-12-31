# An endpoint for on-premises and cloud models: why I used LiteLLM as a gateway

Published: 2026-05-14
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/an-endpoint-for-on-premises-and-cloud-models-why-i-used-litellm-as-a-gateway/
Language: en
Portuguese original: https://www.gpupo.com/artigos/litellm-gateway-modelos-locais-cloud/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: AI, LiteLLM, LLM, Architecture, Infrastructure

---

When an application calls a single model, pointing directly to the provider seems like the simplest solution. The problem begins when the same environment starts to combine a local model for cheap tasks, a remote service for greater demands and a cloud provider for cases where quality or capacity matter more than cost.

<figure class="editorial-photo">
  <img src="/assets/images/litellm-gateway-modelos-locais-cloud/router-computing.webp" alt="Yellow cables plug into network modules inside a cabinet." width="1280" height="960" loading="lazy" decoding="async">
  <figcaption>A Cisco ASR 9006 router. Redfox hq (original uploader) / <a href="https://commons.wikimedia.org/wiki/File:ASR9006.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>. Uncropped WebP copy.</figcaption>
</figure>

Without a middle layer, each application needs to know which URL to call, how to authenticate, which SDK to use, what template names exist, and what to do when a provider fails. Changing the model is no longer an operational decision and starts to require distributed changes to the code.

In my homelab, the decision was to place [LiteLLM Proxy](https://docs.litellm.ai/) between the applications and providers. It offers an OpenAI-compatible API and can route calls to local models, other instances of LiteLLM itself, and cloud services.

```text
Aplicações, scripts e ferramentas
             ↓
        LiteLLM local
       ↙       ↓       ↘
modelo local  gateway remoto  provedor cloud
```

The objective was not to hide the infrastructure completely. It meant concentrating decisions that shouldn't be spread across each client: which model to use, where it is, who can call it, how much it costs and how to observe what's happening.

## Coupling appears before we realize it

It is common for an application to start with variables like these:

```bash
export OPENAI_BASE_URL="https://provedor-a.exemplo/v1"
export OPENAI_API_KEY="..."
export DEFAULT_MODEL="modelo-do-provedor-a"
```

For an isolated experiment, this is adequate. But, when there are several consumers, the configuration multiplies:

* a script chooses a local model;
* a command-line tool points directly to the cloud;
* a service uses another SDK because the provider asks for a different interface;
* a high privilege key appears in more environments than it should;
* changing a template requires changing settings in multiple repositories.

The cost of this dispersion is not just maintenance. It reduces the ability to answer basic questions: which application used which model? How much did it cost? What failed? Which customers still depend on the old provider?

A gateway doesn't automatically resolve these questions, but it creates the place where they can be addressed consistently.

## The border I wanted to create

LiteLLM works as a translator and proxy. The application speaks a known interface, and the gateway translates the call to the configured provider. The project documentation describes support for multiple providers, OpenAI format responses, routing, fallbacks, and usage tracking. [The official page](https://docs.litellm.ai/) is the best reference to check the list of integrations and features of the version in use.

In my case, the border looked like this:

```text
Cliente
  → POST /v1/chat/completions
  → alias de modelo
  → LiteLLM
  → implementação escolhida para aquele alias
```

The client does not need to know whether `chat-rapido` is served by a local instance or an external provider. He needs to know that there are capacity limits and that the alias has a clear purpose.

That last part is important. I would avoid exposing aliases that just repeat the vendor name, like `modelo-x-provedor-y`. This only moves the coupling out of place.

I prefer names linked to the intention of use:

```text
chat-rapido
codigo-padrao
raciocinio
embedding-local
```

The alias is an operational promise. `chat-rapido`, for example, may prioritize cost and response time. If the backend changes, the promise must remain valid or the alias must gain a new version.

## A configuration file makes the decision visible

A reduced configuration might start like this:

```yaml
model_list:
  - model_name: chat-rapido
    litellm_params:
      model: ollama/modelo-local
      api_base: os.environ/OLLAMA_BASE_URL

  - model_name: raciocinio
    litellm_params:
      model: vertex_ai/modelo-gerenciado
      vertex_ai_project: os.environ/VERTEX_PROJECT
      vertex_ai_location: os.environ/VERTEX_LOCATION

  - model_name: codigo-padrao
    litellm_params:
      model: openai/codigo-remoto
      api_base: os.environ/REMOTE_GATEWAY_BASE_URL
      api_key: os.environ/REMOTE_GATEWAY_API_KEY
```

The values are generic on purpose. The point is to show the three target classes I needed to handle:

* a local server, appropriate when the task fits into the available hardware;
* a cloud provider, for models that don't make sense to host;
* another compatible gateway, which allows you to delegate a part of the catalog to a remote instance.

The configuration file must not carry real keys. It references environment variables or a secrets mechanism. So the same manifest can go into version control without turning credentials into repository content.

## Chaining gateways has a specific use

LiteLLM can also use another OpenAI-compatible instance as a target. In configuration, this appears as a template with prefix `openai/`, a base URL, and a limited credential for the remote gateway.

```yaml
model_list:
  - model_name: codigo-padrao
    litellm_params:
      model: openai/codigo-remoto
      api_base: os.environ/REMOTE_GATEWAY_BASE_URL
      api_key: os.environ/REMOTE_GATEWAY_API_KEY
```

This chaining is useful when a local instance needs to maintain the contract for its clients, but may not know all the providers, policies, and credentials available in another environment.

I would use it to separate responsibilities, not to build an arbitrary chain of proxies. Each hop adds latency, new failure modes, and an extra diagnostic step. If the client can call the right destination with a clear policy, an additional proxy might just be complexity.

## The application changes little

After configuring the gateway, an OpenAI-compatible client points to a single URL:

```python
from openai import OpenAI

client = OpenAI(
    base_url="https://llm.interno/v1",
    api_key="chave-do-cliente"
)

response = client.chat.completions.create(
    model="chat-rapido",
    messages=[
        {"role": "user", "content": "Resuma estes pontos."}
    ]
)
```

The gain is that the client code is focused on the interaction: message, response, streaming, tools and error handling. Routing, provider keys and backend choice are at the gateway.

This also helps when older tools already understand the OpenAI protocol but don't natively support a particular provider. Instead of changing the tool, I configure the gateway URL and an allowed alias for that use.

## Fallback is not synonymous with changing any model

One of the most attractive features of a gateway is being able to configure fallback. When a model becomes unavailable, the proxy can try another target. This ability is useful, but needs to be applied judiciously.

I would separate the tasks into two groups.

In the first, there are operations that tolerate variation: summarizing text, classifying content, extracting a simple field, generating a first version. A fallback to an equivalent model can reduce unavailability without compromising the result.

In the second, there are tasks in which the model's behavior is part of the requirement: a response with a specific tool, an analysis that requires a large context, a decision with sensitive policy or a code generation that will be applied automatically. In these cases, changing the model without warning can create a formally successful but wrong response for the product.

I would start with explicit routing and only add fallback after defining:

* which models are really equivalent for that task;
* what parameters and tools need to exist in both destinations;
* how the customer will be informed that there has been an exchange;
* which quality test protects the change;
* when the fault should reach the user instead of being masked.

The gateway makes change possible. It does not turn different models into interchangeable components by definition.

## Governance starts with the right key

A common mistake is to place the gateway administrative credential on all consumers. This turns any script into a client with the power to manage models, keys and budget.

I would separate at least three access levels:

* an administrative credential, reserved for gateway operation;
* application credentials, limited to the necessary aliases and limits;
* provider credentials, maintained only by the gateway.

LiteLLM offers virtual keys, limits, and tracking capabilities on a per-project basis; These features are useful when there is more than one consumer or when cost needs to be assigned. Even in a small space, separation is worth it because it reduces the impact of a leak and makes it clear who uses what.

I would also decide carefully what to record. Latency, status, model, token count, and cost logs are often sufficient to operate the service. Recording prompts and responses in full can be useful for debugging, but needs a retention and access policy that is compatible with the content processed.

## What I would look at before adding more models

With many models available, the problem shifts from integration to choice. Putting them all in the catalog doesn't help if no one knows which one to use.

I would follow, by the way and by consumer:

* success rate and error categories;
* latency, especially p50 and p95;
* entry and exit tokens;
* estimated cost for paid destinations;
* volume of fallbacks;
* concentration of use in a single model;
* failures due to rate limits or timeouts.

This data turns an abstract conversation into an operational decision. If `chat-rapido` starts receiving requests that require greater context or locally unavailable tools, this appears as an error, fallback, or latency. The answer might be to adjust the alias, create a more specific one, or guide the customer to choose a different capability.

## When I wouldn't create this gateway

For a small application, a single provider, and a single well-protected credential, adding LiteLLM may be more infrastructure than benefit. The proxy needs to be updated, monitored, authenticated and included in the critical path of the request.

I also wouldn't treat it as a substitute for model evaluation. The gateway can forward a call; it does not demonstrate that the chosen model meets the quality, privacy, or cost required for the task.

I would consider introducing it when at least one of these conditions appears:

* two or more applications consume different models;
* there is a real intention to switch between local and cloud;
* costs need to be measured by project or client;
* the team wants to remove provider credentials from applications;
* distinct tools already support an OpenAI compatible interface.

## Conclusion

LiteLLM solved an organization problem: separating what the application wants to do from the infrastructure that runs the model.

To start, I would expose two or three aliases with well-defined purposes, maintain provider credentials within the gateway, and instrument latency, error, and cost from the first client. After observing actual usage, I would add routing, fallback, or new destinations when there is a clear need.

Single endpoint does not eliminate AI choices. It puts them in a place where they can be reviewed, tested, and operated without changing each application with each model change.
