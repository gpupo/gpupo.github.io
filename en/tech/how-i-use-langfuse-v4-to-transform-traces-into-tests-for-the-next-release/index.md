# How I use Langfuse v4 to transform traces into tests for the next release

Published: 2026-08-17
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/how-i-use-langfuse-v4-to-transform-traces-into-tests-for-the-next-release/
Language: en
Portuguese original: https://www.gpupo.com/posts/langfuse-2026q3-observabilidade-avaliacao-engenharia-sistemas-ia/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-26
Tags: Langfuse, Observability, AI Assessment, OpenTelemetry, Software Engineering, AI Agents

---

Putting an LLM application into production quickly leads to questions that an I/O log doesn't answer well:

<figure class="editorial-photo">
  <img src="/assets/images/langfuse-2026q3-observabilidade-avaliacao-engenharia-sistemas-ia/software-testing.webp" alt="Participants work at computers on rows of tables in a large hall." width="1280" height="853" loading="lazy" decoding="async">
  <figcaption>The 2016 TestingCup software testing competition in Katowice, Poland. Radosław Smilgin / <a href="https://commons.wikimedia.org/wiki/File:TestingCup-Polish-Championship-in-Software-Testing-Katowice-2016.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Uncropped WebP copy.</figcaption>
</figure>

- which prompt and which model produced the response;
- where most of the cost and latency was;
- which tool the agent decided to call;
- if the retriever brought the appropriate documents;
- which version of the application was active;
- if the response was good and, when it wasn't, which part failed.

This is where I use Langfuse. The project presents itself as an *open source* AI Engineering platform that brings together tracing, metrics, prompt management, evaluations, datasets and experiments. These capabilities are documented in [official repository](https://github.com/langfuse/langfuse) and [product overview](https://langfuse.com/docs).

The point that interests me is not just seeing a call to the model. It's about tracking the behavior of an AI application as a software system and transforming observed failures into reproducible cases for the next release.

This text is a clip from August 17, 2026. The examples follow the concepts of Langfuse v4 and the current Python SDK v4 API. They are not a complete application: functions like `search_documents()` and `generate_answer()` belong to the system being instrumented. As SDKs change, it's worth checking the [Python v3 to v4 migration guide](https://langfuse.com/docs/observability/sdk/upgrade-path/python-v3-to-v4) before copying a snippet to another version.

## The problem appears when the application becomes a system

An isolated call can be represented like this:

```text
usuário → prompt → LLM → resposta
```

Recording input, output, tokens and latency solves much of the investigation in this case. A real agent tends to add other boundaries:

```text
request
└── agent
    ├── retriever
    ├── generation
    ├── tool → API externa
    ├── outro agent
    │   ├── retriever
    │   └── generation
    ├── guardrail
    └── resposta
```

The final answer may be wrong even when the generation worked as expected. The retriever may have chosen the wrong document, the tool may have received incorrect arguments, the external API may have returned incomplete data, or the guardrail may have changed the output.

Without the entire tree, this all tends to appear as “the model failed”. With the tree, the investigation begins at the step that produced the behavior.

## Observation, trace and session have different roles

[Langfuse data model](https://langfuse.com/docs/observability/data-model) organizes telemetry into three concepts:

```text
session
└── trace
    ├── observation
    ├── observation
    └── observation
```

An **observation** is a unit of work: generation, tool recall, retrieval, evaluation, or other step. Observations can be nested.

A **trace** groups observations of a logical operation, such as processing a message. A **session** can group several related traces, for example the turns of a conversation.

[Observation types](https://langfuse.com/docs/observability/features/observation-types) include `generation`, `agent`, `tool`, `chain`, `retriever`, `evaluator`, `embedding`, `guardrail`, `span` and `event`. Typing is not decorative. A `generation`, for example, includes model, use and cost; a `tool` can be filtered separately when I want to evaluate selection and arguments.

A useful tree preserves the application vocabulary:

```text
customer-support-agent
├── retriever: search-documentation
├── generation: analyze-question
├── tool: billing-api
├── generation: compose-answer
└── guardrail: validate-output
```

## Manual instrumentation needs to tell the same story

The first step is to install the SDK and configure the credentials. For Langfuse Cloud, the URL depends on the region; on your own installation, it points to the local instance.

```bash
python -m pip install --upgrade langfuse

export LANGFUSE_SECRET_KEY="sk-lf-..."
export LANGFUSE_PUBLIC_KEY="pk-lf-..."
export LANGFUSE_BASE_URL="https://cloud.langfuse.com"
```

The example below instruments a small but coherent flow. The context is propagated before opening the observation root; retrieval and generation appear as children. The code records the number of documents, not their full content — a choice that needs to be reviewed according to data policy and the need for debugging.

```python
from langfuse import get_client, propagate_attributes

langfuse = get_client()

with propagate_attributes(
    user_id=user_id,
    session_id=session_id,
    environment="production",
    version=RELEASE,
    tags=["customer-support"],
):
    with langfuse.start_as_current_observation(
        as_type="agent",
        name="answer-user",
        input={"question": question},
    ) as agent:
        with langfuse.start_as_current_observation(
            as_type="retriever",
            name="search-knowledge-base",
            input={"query": question},
        ) as retrieval:
            documents = search_documents(question)
            retrieval.update(
                output={"documents_found": len(documents)}
            )

        with langfuse.start_as_current_observation(
            as_type="generation",
            name="compose-answer",
            model=MODEL,
            input={
                "question": question,
                "document_count": len(documents),
            },
        ) as generation:
            answer = generate_answer(question, documents)
            generation.update(output={"answer": answer})

        agent.update(output={"answer": answer})

langfuse.flush()
```

Using `start_as_current_observation()` keeps the OpenTelemetry context active and makes children inherit from the parent. This is the main shape described in [official instrumentation guide](https://langfuse.com/docs/observability/sdk/instrumentation). In short processes, `flush()` avoids terminating before sending pending events; Server applications typically let the SDK gather and send events in the background.

## Automatic integrations and OpenTelemetry can coexist

When the application directly uses OpenAI's Python SDK, the Langfuse wrapper preserves a familiar interface and creates the generation:

```python
from langfuse.openai import openai

completion = openai.chat.completions.create(
    name="support-answer",
    model=MODEL,
    messages=[
        {
            "role": "system",
            "content": "Answer using the provided context.",
        },
        {"role": "user", "content": question},
    ],
)
```

The integration and supported parameters are in [official cookbook for OpenAI](https://langfuse.com/guides/cookbook/integration_openai_sdk). If the call occurs within an active observation, it enters that tree instead of being isolated.

In LangChain, `CallbackHandler` transforms framework events into observations. Manual instrumentation remains useful for adding domain unity that the framework does not know:

```python
from langfuse import propagate_attributes
from langfuse.langchain import CallbackHandler

handler = CallbackHandler()

with propagate_attributes(
    user_id=user_id,
    session_id=session_id,
    environment="production",
    version=RELEASE,
):
    response = chain.invoke(
        {"question": question},
        config={"callbacks": [handler]},
    )
```

The [observability starter guide](https://langfuse.com/docs/observability/get-started) maintains handler examples. Care must be taken not to assume that automatic instrumentation will, on its own, produce the best tree for the domain.

Current SDKs are based on OpenTelemetry. This allows you to keep Langfuse in the specialized AI layer and another stack for HTTP, banking, CPU, queues and infrastructure:

```text
                    aplicação
                        │
              contexto OpenTelemetry
                 ┌──────┴──────┐
                 ↓             ↓
          observabilidade    Langfuse
            tradicional
          HTTP · DB · CPU    LLM · agent
          filas · infra      tools · evals
```

It does not mean that all spans must go to all destinations. The SDK has filters by instrumentation scope, and the selection needs to balance diagnostics ability, noise, and cost. [Advanced resources](https://langfuse.com/docs/observability/sdk/advanced-features) documentation explains filtering, sampling, and isolation of OpenTelemetry providers.

## Context transforms volume into diagnosis

An isolated trace already helps debugging. Millions of traces only allow comparison when they carry consistent dimensions, such as user, session, environment, release, feature and agent or prompt version.

These attributes enable questions that matter to the operation:

- which release started to produce more errors;
- which feature concentrates cost or latency;
- which traces belong to the same session;
- how an agent behaves in the environment;
- how much a conversation or a tenant consumes.

The `propagate_attributes()` used in the example is the current mechanism for propagating `user_id`, `session_id`, `version`, `tags`, `metadata`, and `environment`. The [instrumentation documentation](https://langfuse.com/docs/observability/sdk/instrumentation) points out that `environment` is a first-class attribute in the Python SDK, not just an arbitrary key in metadata.

Cost also needs provenance. Langfuse can receive usage and cost from the provider or infer them from the model definition; Values sent have priority. [Tokens and costs documentation](https://langfuse.com/docs/observability/features/token-and-cost-tracking) also warns that overlapping buckets may count tokens twice.

Latency needs to be broken down for the same reason. The numbers below are illustrative, not a measurement of this project:

| Step | Illustrative latency |
| --- | ---: |
| retrieval | 400ms |
| generation 1 | 1,800 ms |
| tool HTTP | 4,700 ms |
| generation 2 | 900ms |
| validation | 200ms |

“The agent took eight seconds” describes the symptom. The tree shows which border deserves investigation.

## Observing still doesn't tell you if the answer was good

An execution may have low latency, small cost, and no technical errors, but deliver an incorrect answer. Therefore, tracing and evaluation need to meet.

In Langfuse, **scores** stores assessment results. They can come from user feedback, human review, code, LLM-as-a-Judge or another pipeline and can be linked to trace, observation, session or dataset run. The [scores documentation](https://langfuse.com/docs/evaluation/scores/overview) distinguishes numeric, categorical, Boolean, and textual values.

Granularity changes the diagnosis. Instead of a single “good” or “bad” for the entire run, I can separate:

| Target | Signal Example | Question answered |
| --- | --- | --- |
| retriever | `retrieval_relevance` | Did the documents support the answer? |
| tool | `tool_selection` | Did the agent choose the correct operation? |
| generation | `answer_correctness` | Did the outlet respond to the request? |
| trace | `user_satisfaction` | Did the end result serve the user? |

A bad answer can come from a good generation supported by the wrong document. A single score would hide this difference.

## LLM-as-a-Judge is a sign, not a sentence

A Judge receives input, output, context and rubric, and returns a score with a justification. [LLM-as-a-Judge documentation](https://langfuse.com/docs/evaluation/evaluation-methods/llm-as-a-judge) allows you to apply evaluators to production observations or experiments with datasets.

This helps to evaluate volume, but I would avoid turning the Judge into an absolute referee. I use three signals with different authorities:

| Signal | Where helps | Main limitation |
| --- | --- | --- |
| deterministic rule | schema, regex, fields and objective contracts | only proves the implemented rule |
| LLM-as-a-Judge | semantic criteria and scaled review | can reproduce biases and disagree with experts |
| human assessment | contextual decision and high impact cases | costs time and doesn't scale in the same way |

[Annotation Queues](https://langfuse.com/docs/evaluation/evaluation-methods/annotation-queues) organize manual review of traces, observations or sessions and allow experts to add scores, comments and corrected output.

In another post, I showed [how I use Langfuse with LLM-as-a-Judge without treating score as truth](/en/tech/how-i-use-langfuse-with-llm-as-a-judge-without-treating-a-score-as-truth/). There is an observed execution, real numbers, differences between two projects and the reasons why Judge still does not work as a gate. This text has another role: organizing the platform pieces and the loop they can form.

## Dataset, experiment and prompt close the loop

An interesting case found in production can stop being just an incident and enter the permanent evaluation set:

```text
falha em produção
      ↓
trace + análise
      ↓
dataset item
      ↓
experiment
      ↓
proteção contra regressão
```

The [datasets guide](https://langfuse.com/docs/evaluation/experiments/datasets) defines each dataset as a collection of inputs and, optionally, expected outputs. [Evaluation model](https://langfuse.com/docs/evaluation/core-concepts) combines these items with a task, evaluation methods, and an experiment run.

The same dataset allows you to compare agent prompts, models, retrievers or releases. The numbers below are also hypothetical; show the format of the decision, not the result of a benchmark:

| Metric | Version A | Version B |
| --- | ---: | ---: |
| correctness | 0.82 | 0.89 |
| latency | 2.1s | 2.4s |
| cost per case | US$0.011 | US$0.008 |

There is no universal winner in this table. Version B improves two signs and worsens another; the choice depends on the latency limit, the relevance of the quality gain and the reliability of the method that produced the score.

Prompt Management adds provenance. Versions preserve the exact content; labels like `staging` and `production` point to the version used by each environment. [Version control documentation](https://langfuse.com/docs/prompt-management/features/prompt-version-control) shows that moving the label also allows rollback.

```text
prompt version
      ↓
experiment
      ↓
evaluation
      ↓
production label
      ↓
traces e scores
```

The trace must remain linked to the version actually used. Otherwise, the prompt remains versioned on the platform, but the response in production loses its provenance.

## Self-hosting controls the destination, not the captured content

Langfuse can run on the infrastructure itself. The current architecture is made up of Web, Worker, PostgreSQL, ClickHouse, Redis or Valkey and object storage. A simplified drawing is:

```text
SDKs e usuários
       ↓
   Langfuse Web
   ├── PostgreSQL
   ├── ClickHouse
   ├── object storage
   └── Redis / Valkey → Worker
                        ├── PostgreSQL
                        ├── ClickHouse
                        └── object storage
```

The [architecture maintained in the official repository](https://github.com/langfuse/langfuse/blob/main/CONTRIBUTING.md#architecture-overview) explains the role of these components. [Docker Compose](https://langfuse.com/self-hosting/deployment/docker-compose) is the simplest path to a test machine or environment, but the documentation itself notes that this arrangement does not offer high availability, horizontal scalability, or backup. For larger loads, there is [deployment with Kubernetes and Helm](https://langfuse.com/self-hosting/deployment/kubernetes-helm), including external data services.

I already described [a real Langfuse upgrade in my homelab](/en/tech/marvin-s-email-and-how-i-manage-my-infrastructure-in-2026/), with backup, restore, Nomad and a compatibility issue that remained after the deployment.

This architecture also entered my thinking about [when to start with PostgreSQL and when to accept another service](/en/tech/postgres-only-until-it-is-no-longer/).

Self-hosting helps you control where traces live. It doesn't decide what data should go into them. Prompt, retrieved documents, tool parameters, responses, user data and metadata may carry personal information, secrets or internal content.

The policy needs to respond, before capture:

- which fields are needed to investigate and evaluate;
- what cannot leave the application;
- what needs to be masked;
- who can access each environment;
- how long the data will be kept;
- when just recording ids, sizes or counts.

Langfuse offers [SDK masking](https://langfuse.com/docs/observability/features/masking), including in the OpenTelemetry export stage. Masking is an additional barrier; does not replace reducing collection at source. Observability should not create a new leak in the name of investigating the previous one.

## I would start with the critical path

In a new application, I wouldn't instrument everything or create ten scores at once. I would start with the flow whose failure has an identifiable consequence:

```text
request
   ↓
agent
   ↓
retrieval
   ↓
tools
   ↓
generations
   ↓
response
```

Then I would add:

1. `user_id`, `session_id`, environment, release and agent and prompt versions;
2. entry and exit strictly necessary to review the case;
3. latency, usage, cost and user feedback;
4. one or two deterministic checks linked to the contract;
5. a short semantic rubric, when there is reason to use a Judge;
6. human review associated exactly with the evaluated output.

The next habit is to ask, after each relevant failure: **should this case be included in the dataset?** If the answer is yes, the incident now protects a future comparison. The application does not learn on its own; the engineering process accumulates real cases and uses them to evaluate releases.

## The dashboard is not the goal

It's easy to install observability, open a screen full of traces and feel like the problem has been solved. Thousands of unprocessed traces are still just thousands of traces.

The value appears when there is an operational loop:

```text
observar
   ↓
entender e medir
   ↓
transformar em caso reproduzível
   ↓
experimentar e comparar
   ↓
mudar e medir novamente ↺
```

Tracing is the gateway. The biggest gain appears when an execution is linked to user, session, release, prompt, cost, latency, score, feedback, dataset and experiment.

At this point, the question is no longer just “what did the model answer?” and starts to guide the evolution of the system:

> **How do we know if this system is getting better?**

For me, this is one of the central questions of AI Engineering in 2026.
