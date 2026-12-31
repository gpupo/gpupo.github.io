# Jev and Clef: when to use decision models in AI agents

Published: 2026-10-04
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/jev-and-clef-when-to-use-decision-models-in-ai-agents/
Language: en
Portuguese original: https://www.gpupo.com/posts/modelos-de-decisao/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: AI Agents, Software architecture, Artificial intelligence, LLM, Decision models

---

An agent receiving a message may need to choose a queue, select a tool, and decide whether the operation requires approval before composing a response. These steps have different responsibilities. How many of these are we delegating to an LLM even when they don't require text generation or open reasoning?

[ByteByteGo issue 227](https://blog.bytebytego.com/p/ep227-top-9-places-to-use-jev), published on September 26, 2026, featured Jev from TypeSafe AI as an example of this discussion. My reading is that the opportunity goes beyond the product: separating content generation from the operational decisions that organize an agent's work.

Models like Jev and Clef specialize in classification, scoring and choosing between alternatives defined by the program. The proposal is to directly return values that the code can consume:

~~~text
contexto → modelo de decisão → escolha tipada + probabilidades
~~~

To use this type of feature, I would look for a frequent, limited, and measurable decision where this tradeoff could reduce cost or latency without increasing errors. 

<figure class="editorial-photo">
  <img src="/assets/images/jev-clef-modelos-de-decisao.webp" alt="Illustration of a person planning an agent in front of a board that lists rules, Jev and Clef, content generation, human approval and execution by the system" width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>Rules, decision models and LLMs in an agent's flow. Artwork created by ChatGPT 6.1 Sol.</figcaption>
</figure>

## Start with the decision, not the model

Imagine a support flow.

A message needs to be classified by area, urgency and risk. Today it may be sent to an LLM, which reads the text, explains what it understood and returns a JSON. It works, but we are using generative technology for a choice that the system already knows:

~~~text
área: cobrança | suporte | vendas
urgência: sim | não
risco: baixo | médio | alto
~~~

This is a possible case for a decision model. Explaining to the customer, investigating a duplicate charge, and negotiating an exception remain separate problems.

We can separate the flow like this:

| work | most likely component |
|---|---|
| validate contract, balance or permission | deterministic rule or query |
| classify area, urgency and risk | decision model |
| summarize the case and propose a response | LLM |
| approve a high-impact exception | responsible person |

We consider using the component when several of these conditions are present:

- the output belongs to a known set of alternatives;
- the decision happens in sufficient volume for cost or latency to matter;
- categories can change and it would be expensive to maintain a classifier for each new taxonomy;
- there are historical examples or another reliable way of measuring successes and errors;
- a wrong choice can be blocked, reversed or forwarded;
- the system already knows what to do when trust is low;
- the call is on the critical path and a few seconds make a difference.

**We avoid** starting with:

- obligations that can be expressed as exact rules;
- rare decisions, in which operational savings would be irrelevant;
- open problems that require investigation or content production;
- situations without observable results to evaluate the model;
- irreversible or high-impact actions without another control barrier.

I would also check where the actual bottleneck is. In a hypothetical example, reducing an inference from 500 to 40 milliseconds may have little effect if the flow still waits fifteen minutes for human approval.

## What Jev and Clef offer

On September 15, 2026, TypeSafe AI announced [Jev](https://typesafe.ai/blog/introducing-system-one-models-and-jev), its first product in the category it calls **System One Model**. According to the company, it uses its own architecture and a training method called **RLCD — Reinforcement Learning for Calibrated Decisions**.

[Jev's documentation](https://docs.typesafe.ai/introduction) describes an API that receives application state and questions of three types:

- <code>noul</code>: the probability of a statement being true, between 0 and 1;
- <code>choice</code>: a choice between alternatives defined by the program;
- <code>score</code>: a score according to criteria on an ordered scale.

The answers from <code>choice</code> and <code>score</code> include probability distributions and a confidence field. The code uses these values to route work, apply limits, or request review.

On October 1, 2026, [Cloudflare announced Clef and Clef-flash](https://developers.cloudflare.com/changelog/post/2026-10-01-clef-workers-ai/), with 27 and 9 billion parameters, respectively. Both have a context window of 64 thousand tokens. According to the company, the weights were published under the Apache 2.0 license and the models are also available on Workers AI.

A decision model also tries to change the work performed. Instead of generating tokens until a valid answer is formed, it is optimized to evaluate the allowed options and assign probabilities to them.

~~~text
LLM + Structured Output
        ↓
modelo generativo restrito a um formato

modelo de decisão
        ↓
modelo especializado em avaliar opções predefinidas
~~~


## “Zero hallucinations” does not mean zero wrong decisions

[TypeSafe uses the expression “Zero Hallucinations”](https://typesafe.ai/blog/introducing-system-one-models-and-jev) when introducing Jev. The technical guarantee described by the company is narrower: as the scheme and alternatives are defined before execution, the model does not produce an output outside this space.

Type safety prevents unprocessable responses. It does not eliminate error in judgment, bias, insufficient context, attack on input content, or change in data behavior.

## Nine Places to Examine Using an LLM

### 1. Routing between models

An agent can classify a request before selecting the component that will fulfill it: a small model, an LLM with greater reasoning capacity or an already implemented function.

I would compare the cost of routing with the savings on the rest of the flow. Routing a difficult task to an insufficient model can increase attempts and the final cost.

### 2. Guardrails and risk identification

A classifier can help identify known risks in external requests or documents, including possible prompt injection attempts.

This would be an additional layer of protection. Content that has passed review should still be treated as untrusted input; execution permissions and restrictions continue to be applied by the system.

### 3. Control of tool calls

A call can be classified as a read, write, sensitive change, or operation requiring confirmation. Querying a file and deleting it, for example, may follow different policies.

Classification helps interpret intent. Effective authorization must be determined by explicit rules and permissions, considering the tool, arguments, and affected resource.

### 4. Information screening

An inbox can separate messages that are urgent, business, informational, or intended for archiving. The same principle applies to calls and documents.

I would start with categories with clear criteria and a correction path. Archiving an urgent message has a different consequence than forwarding it to the wrong queue.

### 5. Reranking and context selection

In a RAG flow, which retrieves documents to support a response, a component can score the relevance of results. If the search returns twenty candidate documents, the agent could select five before generation.

Selecting context can avoid sending material only related to the topic. It's the distinction I discuss in [Don't create an agent that knows the entire company](/en/tech/don-t-create-an-agent-who-knows-the-entire-company/): having access to a base does not require keeping it entire in context. I would check whether the clipping preserves necessary evidence and information that contradicts the expected answer.

### 6. Evaluating LLMs Answers

In certain tasks, an expert evaluator can score an LLM's response and replace a second generative call used as a judge, a practice known as *LLM-as-a-Judge*.

A summary could be evaluated for relevance and adherence to previously defined criteria.

### 7. Batch sort

Categorizing products, identifying document types, or tagging thousands of events are candidates when the set of categories is known.

In addition to the cost per record, I would look at recurring errors by category. Repeated batch misclassification may require a correction greater than the initial savings.

### 8. Real-time decisions

A monitoring system can classify events and select processing routes according to their nature and urgency, reserving generative analyzes for selected occurrences.

Low latency only helps if the quality meets the flow. In high-impact operations, speed does not eliminate controls, validation and fallback.

### 9. Trust-based routing

A classification with sufficient confidence can proceed to processing; Ambiguous cases can be referred to an LLM or a person. This mechanism is called *confidence gate*.

I would define the limits by type of decision and cost of error. A high estimate alone does not guarantee success: the limits need to be tested on application data, as I discuss below.

## Where would I apply this in practice

The nine cases can also be combined into the same flow. These are some projects where I would look at this separation.

### Markdown and Obsidian

Imagine an agent responsible for organizing information in an Obsidian note vault, as in the example of [harness as note assistant](/en/tech/how-to-use-a-harness-as-a-note-taking-assistant/). Before writing, the agent needs to select notes, load applicable instructions, and check file change permissions.

A classifier could identify the nature of the request, while a relevance engine would select notes. Instruction loading and writing permissions would follow explicit rules, without depending on classification to be respected.

The LLM would come in to interpret information, synthesize content or produce a document. I would measure whether selection reduces calls without omitting necessary context.

### Ad generation

An agent producing used equipment ads may receive type, manufacturer, model, condition, and price as structured data. Before writing, the system can:

- check mandatory fields;
- use the registered category or classify an ambiguous description;
- identify sale or exchange based on the data received;
- select the ad model;
- forward inconsistencies for review.

Field validation and selection by explicit category can be done in code. A decision model would only be useful when there is ambiguity. Afterwards, LLM would receive the data to propose the wording of the advertisement. The critical attributes would still come from the structured source, and the generated text would need to be compared against it before publishing. This is the separation explored in [Local LLM for product description: generate text without inventing attributes](/en/tech/local-llm-for-product-description-generate-text-without-inventing-attributes/).

### Technical documentation

I would separate document identification, template selection, data validation and content generation.

If there are three well-defined templates and the category is already registered, the code can select the layout and check the mandatory fields. A decision model can help classify ambiguous input; LLM is responsible for the parts that require elaboration in natural language.

This division allows you to test selection and validation separately from the quality of the generated text.

### Observability and operation

An observability flow can combine rules for known conditions, classifiers to categorize events, and LLMs to analyze selected occurrences.

I would start with forwarding, preserving the original events and deterministic alerts. Before allowing automatic discard, I would check whether the classifier misses relevant occurrences and how to recover a wrong decision.

## Not every decision needs artificial intelligence

The first filter is to check if there is anything to infer. A mandatory field can be validated in code; an explicit category can select a template.

This division follows the criteria discussed in [Agent decides, Crew collaborates and Flow orchestrates systems with AI](/en/tech/agent-decides-crew-collaborates-and-flow-orchestrates-systems-with-ai/): identify responsibility before choosing the abstraction.

| responsibility | when to use |
|---|---|
| code and rules | known, objective and deterministic decision |
| decision models | classification, scoring or limited choice with ambiguity |
| Generative LLMs | interpretation of open problems, planning, synthesis or production of content |

Jev doesn't need to be the center of the architecture. Traditional classifiers, smaller models, and scoring mechanisms are also alternatives. I would compare each component to the simplest solution that meets the requirements, including integration, evaluation, observability, and maintainability.

A multi-model architecture may cost less per run and require more work to operate. The choice depends on volume, latency, accuracy, and total cost, not just the price of inference.

## The model participates in the flow; the code keeps control

I wouldn't put the decision model in place of business rules. It would come in after the exact rules and before the more expensive or more open components.

“High trust” should not be a universal authorization. The policy also needs to consider impact, reversibility, identity of who requested the action and current state of the system.

The pseudocode below illustrates a forwarding policy. Functions and fields are application abstractions, not a reproduction of the Jev API:

~~~python
decision = decision_model.evaluate(context, choices)

if decision.timed_out or not decision.valid:
    action = use_safe_fallback()

else:
    policy = policies[decision.choice]

    if not permissions.allow(actor, decision.choice, resource):
        action = deny_action()

    elif (
        decision.confidence >= policy.auto_threshold
        and policy.reversible
        and policy.low_risk
    ):
        action = execute(decision.choice)

    elif decision.confidence >= policy.analysis_threshold:
        action = ask_llm_to_analyze(decision, context)

    else:
        action = request_human_review(decision, context)

record(decision, action, final_outcome)
~~~

Additional LLM review or human review does not eliminate permissions checks in later execution. Authorization also needs to occur when using the tool, with the current arguments and state.

Without recording what the model decided, what policy was applied, and what the end result was, there is no way to assess quality, investigate incidents, or adjust thresholds.

## The business case needs to include errors

In [table published by Cloudflare](https://blog.cloudflare.com/clef-decision-models/), the median latency results were:

| model | median latency |
|---|---:|
| Jev | 524.1 ms |
| Clef | 209.3 ms |
| Clef-flash | **38.8 ms** |
| Laya | 5.8 ms |

Cloudflare says it has performed 43 evaluations and notes that Laya gained in speed, but lost quality in the tests presented. I would use these numbers to formulate a hypothesis, not to approve a purchase. They were published by a competitor and depend on hardware, network, load, data and quality definition.

This reading follows the concern of [A correct number can still tell the wrong story in technology](/en/tech/a-correct-number-can-still-tell-the-wrong-story-in-technology/): the metric needs to be accompanied by the scenario and the cost of errors.

For the complete flow, I would estimate each installment in reais per month:

~~~text
benefício mensal
  = economia com chamadas de LLM
  + economia com trabalho manual
  + valor da redução de latência
  - custo do modelo
  - custo dos fallbacks
  - custo de operação
  - custo esperado dos erros
~~~

The expected cost of errors is part of the comparison. For a low impact decision, it may be small. For fraud, credit, access, health, security or financial transactions, it can dominate the entire account.

In addition to the median, I would measure:

- p95 and p99 latency;
- timeout rate;
- availability;
- cost per thousand decisions;
- proportion sent to LLM;
- proportion sent to people;
- rate and cost of false positives and false negatives;
- business result after the decision.

A faster model that transfers too many cases for review may cost more in the end.

## Calibrated probability needs to work on our data

If a well-calibrated binary model assigns probability close to 0.93 to many comparable cases, we expect approximately 93% of them to belong to the positive class. [scikit-learn calibration documentation](https://scikit-learn.org/stable/modules/calibration.html) uses this interpretation by frequency.

This does not mean that an individual answer is “93% correct”. It also does not mean that the vendor's published calibration will continue to be valid for our customers, languages, products, or fraud patterns.

In practice, I would create different limits per decision:

~~~text
ordenar uma fila interna
→ tolerância maior a erro

bloquear uma conta
→ tolerância menor e caminho de contestação

autorizar uma ação irreversível
→ outra verificação ou aprovação humana
~~~

In [Jev's documentation on confidence](https://docs.typesafe.ai/confidence), <code>confidence</code> is a statistic derived from the probability distribution. It is not an additional hit probability. For <code>choice</code>, it considers the highest probability relative to a uniform distribution; for <code>score</code>, it also considers the distance between levels.

I would validate the relationship between this field and observed errors before choosing automation thresholds. A confidence value of 0.93 does not, in itself, mean 93% correct, and a single global threshold can hide differences between tasks.

## I would implement it in five steps

### 1. Choose a narrowly defined decision

It would start with a single fork with volume, observable results and low impact. “Which queue receives this call?” is a better experiment than “can the agent manage the operation alone?”

I would define before testing:

- who is responsible for the decision;
- what counts as a hit;
- which error is more expensive;
- what is the current baseline;
- when the experiment should be stopped.

### 2. Build an internal assessment

It would use representative historical cases, including exceptions and recent periods. I would compare the decision model to the current flow, not just another model.

It would separate the data used to choose thresholds from those used for the final assessment. I would also look at segments with different behaviors, such as language, product, region, channel, or customer type.

### 3. Run in shadow mode

The model would receive real inputs and record decisions without controlling the outcome. This step allows you to measure latency, cost, calibration and divergences without exposing customers to the new flow.

Shadow mode does not eliminate data risk. Before activating it, it is still necessary to verify retention, residence, access, personal data and the supplier's terms of use.

### 4. Automate only low-risk cases

After testing, a small portion of authorized, reversible, low-impact decisions would be released within validated confidence limits. The rest would continue in the existing flow.

It would use *feature flag*, volume limit, known fallback and an immediate deactivation mechanism. Exposure would increase only if business, risk and operational metrics remained within defined limits.

### 5. Monitor the result, not just the model

It would record model version, question scheme, alternatives offered, probabilities, latency, applied policy, fallback and subsequent result.

It would also accompany distribution changes. A decision calibrated in the month of launch may no longer be reliable after a product change, a commercial campaign or a new attack strategy.

### Sources consulted

- [ByteByteGo — EP227: Top 9 Places to Use Jev](https://blog.bytebytego.com/p/ep227-top-9-places-to-use-jev), published September 26, 2026
- [TypeSafe AI — Jev Documentation](https://docs.typesafe.ai/introduction)
- [TypeSafe AI — Confidence](https://docs.typesafe.ai/confidence)
- [TypeSafe AI — Introducing System One Models & Jev](https://typesafe.ai/blog/introducing-system-one-models-and-jev)
- [Cloudflare — Introducing Clef](https://blog.cloudflare.com/clef-decision-models/)
- [Cloudflare Developers — Clef on Workers AI](https://developers.cloudflare.com/changelog/post/2026-10-01-clef-workers-ai/)
- [OpenAI — Introducing Structured Outputs in the API](https://openai.com/index/introducing-structured-outputs-in-the-api/)
- [scikit-learn — Probability calibration](https://scikit-learn.org/stable/modules/calibration.html)
