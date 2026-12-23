# Before the model: how to frame a product problem for machine learning

Published: 2023-02-25
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/before-the-model-how-to-frame-a-product-problem-for-machine-learning/
Language: en
Portuguese original: https://www.gpupo.com/artigos/gestao-de-produto-e-machine-learningh-uma-combinacao-poderosa-para-impulsionar-o-futuro-das-empresas/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-12-07
Tags: AI, Machine Learning, Product

---

Machine learning does not start with choosing a platform or an algorithm. It starts with a decision that needs to be made repeatedly under uncertainty.

“Using AI to understand customers” does not yet define a problem. “Ordering support requests by the probability of requiring urgent assistance, before the first response” is closer: there is a unit of analysis, a decision moment, an action and an observable result.

For product professionals, the central question is not just whether a model can produce a prediction. It is whether this prediction changes a decision in a useful, safe and measurable way.

## Start with the decision, not with the available data

An initial formulation must record:

- **who decides:** person, service or automated flow;
- **when you decide:** before, during or after a certain event;
- **which actions are possible:** prioritize, recommend, block, review or not act;
- **what information exists at that moment:** without including data that only appears later;
- **which result matters:** for user, business and operation;
- **what is the cost of the error:** false positive, false negative, delay or lack of response;
- **which alternative exists:** simple rule, search, manual process or no intervention.

This description makes it possible to ask whether machine learning is necessary. [Google's Rules of Machine Learning](https://developers.google.com/machine-learning/guides/rules-of-ml) recommend starting with metrics, keeping the first model simple, and establishing a baseline. An understandable heuristic can solve the problem or provide the minimum comparison to justify the following complexity.

## Prediction does not automatically answer a causal question

A supervised model can learn useful relationships to predict an outcome observed in the data. This does not mean he estimated the effect of changing a variable.

Consider two questions:

1. **Which customers are most likely to cancel?**
2. **How much would your cancellation change if we offered a discount?**

The first is a predictive question. The second compares an observed result with a counterfactual scenario — what would have happened to the same population without the intervention. Answering the second requires causal design, such as an adequate experiment or a justifiable identification strategy; It is not enough to include “discount” between the variables of a predictive model.

The same care applies to “what is the impact of price on the purchase?”. Historical data may show that pricing and conversion vary together, but promotions, inventory, segment, channel, and seasonality can also change. A model can predict conversion without identifying the causal effect of price.

Machine learning can participate in causal methods. The distinction remains necessary because objective, data and evaluation are different.

## Turn the problem into an assessable task

After defining the decision, describe what the model will produce.

Examples:

- **classification:** does the transaction require review?
- **ranking:** which item should appear first?
- **regression:** what demand is expected for the period?
- **detection:** does this behavior deviate from the known pattern?
- **recommendation:** which options are most relevant in this context?

The category does not alone determine the metric. In a triage, getting an urgent case wrong can cost more than referring an ordinary case for review. Average accuracy can hide this difference.

The plan needs to explain:

- population and period evaluated;
- definition of the label;
- forecast horizon;
- relevant segments;
- cost of error types;
- performance of the current alternative;
- threshold that would justify a change in the product.

If the label is an imperfect approximation of the objective, document the distance. Clicks are not satisfaction; screen time is not valuable; an analyst's previous decision is not necessarily the objective truth.

## Offline evaluation is not a product result

Separating training and testing data allows you to estimate the model's behavior on examples not used in training. In temporal problems, the test must respect time: training in the past and evaluating on later data usually represents the implementation better than distributing records randomly.

Still, improving an offline metric does not demonstrate product improvement. In production, prediction changes what users and operators see, creates feedback loops, and can change the very data used in future training.

A more clicked recommendation can reduce diversity. A more aggressive filter can reduce fraud and block legitimate customers. A prioritization can reduce the average time while increasing the wait for a segment.

Therefore, separate:

- **model metrics:** precision, recall, calibration or error, depending on the task;
- **product metrics:** journey completion, satisfaction, retention or operational result;
- **countermetrics:** damage, inequality between groups, complaints, cost and review burden;
- **system metrics:** latency, availability, cost and data update.

<figure class="editorial-photo">
  <a href="https://commons.wikimedia.org/wiki/File:Confusion_Matrix_Metrics.png">
    <img src="/assets/images/referencias-wikipedia/matriz-confusao.png" alt="Four confusion matrices distinguish actual and predicted values and highlight accuracy, precision, recall, and specificity." width="481" height="483" loading="lazy" decoding="async">
  </a>
  <figcaption>The confusion matrix separates the actual class from the predicted one. FP identifies a false positive: the system predicts the positive class when it is false. The four charts highlight different metrics, without presenting results from a specific detector. Author: Hssiqueira. <a href="https://commons.wikimedia.org/wiki/File:Confusion_Matrix_Metrics.png">Wikimedia Commons</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.en">CC0</a>. Optimized copy.</figcaption>
</figure>

## Design the experience for uncertainty and error

Models don't have to decide alone. The product can use prediction to order work, suggest options, or forward ambiguous cases to a person.

The [People + AI Guidebook](https://pair.withgoogle.com/guidebook-v2/) organizes design practices for AI applications, including defining value, collecting feedback, explaining, and handling failures.

Some interface decisions need to be made before deployment:

- does the user know they are interacting with a prediction?
- Can you correct an inappropriate recommendation?
- is there an alternative when the model or data is not available?
- does a reviewer have the context, time and authority to intervene?
- does the product explain enough for the decision, without inventing certainty?
- does negative feedback produce investigation or just become new training data?

“Having a person in the process” does not automatically resolve risks. If the review merely confirms the suggestion due to lack of information or time, it may be a decorative step.

## Data creates limits before creating advantage

A data set represents past decisions and conditions. Before using it, investigate:

- how and why records were collected;
- who is absent or underrepresented;
- whether the label depends on human judgment;
- whether attributes will be available at the time of the forecast;
- whether there is authorization and purpose for the processing;
- how long the data remains relevant;
- how deletions, corrections and retention will be managed.

Using an available variable does not mean that its use is necessary, legitimate, or desirable. In decisions with greater impact, legal, security and domain analysis must be part of the design.

The [NIST AI Risk Management Framework](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-ai-rmf-10) structures risk management into govern, map, measure, and manage. The framework does not certify a product or prescribe a universal list; it helps maintain explicit context, assignees, risks, and responses throughout the lifecycle.

## Production is part of the ML product

The launched model begins to age. Sources change, behaviors adapt, integrations break, and differences between training and execution can degrade results.

The operational plan must respond:

- what will be monitored and how often;
- how to detect missing data, delay and distribution change;
- who receives the alert;
- when to recalibrate or retrain;
- which version of data and model produced a decision;
- how to reverse the implantation;
- when suspending the system.

Monitoring only a global average can hide concentrated failures. Segments defined by context and risk need to be assessed as long as this can be done in a legitimate and statistically responsible way.

## A checklist for discovery

Before approving construction, the team should be able to complete:

```text
Decisão:
Pessoa ou sistema responsável:
Momento da decisão:
Ação apoiada pela previsão:
Resultado desejado:
Custo de falso positivo e falso negativo:
Alternativa sem ML:
Dados disponíveis naquele momento:
Métrica offline:
Métrica de produto:
Contramétricas:
Plano de revisão e contestação:
Plano de monitoramento e reversão:
```

Unanswered fields do not stop every experiment, but they show where there is still a hypothesis or an unaddressed risk.

[Machine learning hypothesis for health insurance fraud](https://www.bpstrat.com.br/post/ia-no-combate-fraude-uma-oportunidade-pouco-explorada/) applies some of this thinking by prioritizing cases for human review, setting a baseline, and making the cost of false positives visible.

## The model is a part of the intervention

Product and machine learning meet in the decision, not in the tool catalog. A technically better model may be unnecessary, impossible to operate, or inappropriate for the experiment. A simple rule can produce more value because it is fast, auditable, and sufficient.

The choice can only be evaluated against a baseline and within the complete system: data, interface, people, operation and after-effects. The goal is not to “use AI”. It's about improving a decision without hiding its costs and limitations.
