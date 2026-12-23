# Human in the Loop: when human review reduces risk — and when it is just another step

Published: 2023-03-15
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/human-in-the-loop-when-human-review-reduces-risk-and-when-it-is-just-another-step/
Language: en
Portuguese original: https://www.gpupo.com/artigos/human-in-the-looph-aprimorando-a-inteligencia-artificial-atraves-da-colaboracao-humano-maquina/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: AI, Human in the Loop, Governance

---

Adding human approval after a model's response seems like a simple solution to reduce errors. In many flows, however, the person is given hundreds of decisions, little context, and no real power to stop the process.

<figure class="editorial-photo">
  <img src="/assets/images/human-in-the-looph-aprimorando-a-inteligencia-artificial-atraves-da-colaboracao-humano-maquina/system-administrator.webp" alt="Two people check equipment inside an open cabinet against a list." width="1280" height="989" loading="lazy" decoding="async">
  <figcaption>Inspecting equipment during acceptance testing. Rick Naystatt, US Navy / <a href="https://commons.wikimedia.org/wiki/File:System_Administrators_Burnside_Franswells_Acceptance_Testing.jpg">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:System_Administrators_Burnside_Franswells_Acceptance_Testing.jpg#Licensing">public domain</a>. Uncropped WebP copy.</figcaption>
</figure>

There is a human in the diagram, but there is no effective supervision.

Human in the Loop (HITL) describes settings in which people participate in the training, evaluation, decision-making, or operation of an automated system. The term alone does not define which person participates, what they need to verify, or what happens when they disagree with the model.

## There are different humans in the loop

A HITL implementation can include distinct roles:

* **annotator:** classifies examples used in training or evaluation;
* **domain expert:** interprets cases that require specific knowledge;
* **reviewer:** checks an output before it takes effect;
* **decider:** uses the system's recommendation as an input for its own decision;
* **operator:** monitors the system and responds to exceptions;
* **affected person:** contests or requests review of a decision.

Mixing these roles creates a false sense of control. Those who label data do not always have the authority to prevent a decision. Those who approve an exit may not know the criteria used in the training. Those affected by the result may not even know that there was an automated system in the process.

NIST's [AI Risk Management Framework][1] recommends defining and differentiating responsibilities in human–AI settings. This definition needs to happen before choosing where to place an approval button.

## Humans can also make mistakes

Human review does not automatically remove bias. People may confirm the machine's recommendation without sufficient analysis, apply different criteria between cases, work under pressure, or not receive adequate information to challenge the result.

[NIST itself notes][2] that human and systemic biases can enter at different stages of the life cycle and that, under certain conditions, the interaction between human and AI can amplify biases rather than reduce them.

Therefore, “reviewed by a person” is not a quality metric. To assess control, I would ask:

* Does the reviewer know the purpose and limits of the system?
* Can you access the data needed to make a decision?
* Do you have time compatible with the complexity of the case?
* can you disagree without suffering operational pressure?
* Can you interrupt or return the decision?
* Is the divergence recorded?
* Are difficult cases referred to someone with different skills?

Without these conditions, the person can only function as a formal confirmation of the automatic exit.

## Not every case needs the same review

Manually reviewing all outputs can be unfeasible and even worsen control when the volume makes the analysis superficial. A risk-based strategy is usually more operable.

```text
baixo risco e alta confiança
    → processamento automático + amostragem

risco moderado ou baixa confiança
    → revisão antes da execução

alto impacto, ambiguidade ou conflito
    → especialista + justificativa registrada

falha fora do comportamento esperado
    → interromper o fluxo e investigar
```

Risk and trust criteria need to be defined for the domain. A model score can help order cases, but it needs to be calibrated and compared with observed errors; should not be automatically treated as correct probability.

## An example with personal data classification

Imagine a system that searches personal data in documents to support inventory and access control. The model suggests a category and highlights the snippet found.

A review configuration could record:

```yaml
documento: contrato-042
trecho_detectado: "..."
categoria_sugerida: dado_pessoal
regra_aplicada: identificador_direto
confiança_modelo: 0.71
decisão_revisor: corrigir_categoria
justificativa: "o trecho contém dado pessoal sensível"
encaminhamento: encarregado_de_dados
```

This record creates traceability to assess where the model and reviewers diverge. It still does not guarantee that all data was found, that the category is correct or that the processing complies with the General Data Protection Law.

Compliance depends on purpose, legal basis, necessity, security, subject rights and other obligations. HITL can support the process; does not replace legal analysis and data governance.

## Review of automated decisions in the LGPD

Article 20 of [LGPD][3] guarantees the holder the right to request a review of decisions taken solely based on automated processing of personal data that affect their interests. The text also provides access to clear and adequate information about criteria and procedures, observing commercial and industrial secrets.

This does not mean that adding any human intervention automatically makes the system compliant. It also does not allow us to conclude, without analyzing the case, that every automated flow is subject to the same requirements.

For a product that makes decisions that affect people, I would document:

* which decisions are fully automated;
* what personal data participates in them;
* what effect they can produce;
* how the holder receives information;
* how you request a review or contest the result;
* who analyzes the request;
* which records allow us to reconstruct the decision.

The applicable interpretation must be validated with professionals responsible for data protection and the legal context of the product.

## What to measure after implementation

A loop needs to produce evidence that it works. Some possible measures are:

* agreement rate between model and reviewers;
* frequency and type of corrections;
* available time and time used per review;
* difference in decision between reviewers;
* number of cases escalated;
* errors discovered after approval;
* groups or situations with a greater concentration of disagreements;
* decisions contested by affected people.

A high agreement rate could mean good performance or too much automatic review. A low rate may indicate an inadequate model, ambiguous criteria, or insufficient reviewer training. The metric needs to be interpreted along with case samples.

## The question is who can change the result

HITL is useful when the person adds context, takes on defined responsibility, and is able to change the course of the decision. Control weakens when the reviewer merely confirms a queue produced by another system.

I would start by designing roles, escalation criteria, and stopping authority. Then, it would record divergences and errors to check whether human intervention reduces the risk that motivated its creation.

Getting someone into the flow is easy. Demonstrating that this person is capable of reviewing is the work of governance.

[1]: https://airc.nist.gov/airmf-resources/airmf/5-sec-core/ "AI RMF Core — NIST"
[2]: https://airc.nist.gov/airmf-resources/airmf/appendices/app-c-ai-risk-management-and-human-ai-interaction/ "AI Risk Management and Human-AI Interaction — NIST"
[3]: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm "Lei nº 13.709/2018 — LGPD"
