# UX tools do not replace method: choose what you need to learn

Published: 2023-03-15
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/ux-tools-do-not-replace-method-choose-what-you-need-to-learn/
Language: en
Portuguese original: https://www.gpupo.com/artigos/otimizando-a-experiencia-do-usuarioh-taticas-avancadas-e-ferramentas-essenciais-para-quem-esta-comecando/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Product, UX, User research

---

A list of UX tools gets old fast. Products change prices, lose functionality, are discontinued or no longer meet a company's security rules. The problem that the team needs to understand usually outlasts the tool.

<figure class="editorial-photo">
  <img src="/assets/images/otimizando-a-experiencia-do-usuarioh-taticas-avancadas-e-ferramentas-essenciais-para-quem-esta-comecando/eye-tracking.webp" alt="A headband holds a small camera in front of a person’s eye." width="300" height="292" loading="lazy" decoding="async">
  <figcaption>Eye-tracking equipment. Joabro17 at English Wikipedia / <a href="https://commons.wikimedia.org/wiki/File:Eyetracker1.jpg">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:Eyetracker1.jpg#Licensing">public domain</a>. Uncropped WebP copy.</figcaption>
</figure>

Therefore, I wouldn't start by choosing between Figma, an analytics platform, session recording or remote testing. I would start with the decision that needs to be made and the evidence that is missing.

```text
decisão → pergunta → método → evidência → ferramenta
```

Reversing this sequence creates research guided by what the software can do, not what the product needs to learn.

## Discover the problem

When the team still doesn't understand how a task happens, interviews and contextual observation can reveal steps, restrictions and solutions improvised by people.

Useful questions at this stage:

* what is the person trying to conclude?
* Where does the task start and end off-screen?
* what tools, documents and people participate?
* What happens when something fails?
* which users do not appear in the current data?

The expected result is not a collection of opinions, but organized evidence about behaviors and needs. A spreadsheet and a shared document may be enough to get started.

The [GOV.UK Service Manual][1] recommends choosing research activities according to the question, phase of service, time, cost and access to participants. For teams with little experience, simple and understandable methods, such as interviews and usability testing, tend to be a more operable starting point.

## Test an idea before code

When the problem is clearer, a prototype helps verify flow, content, and hierarchy before investing in full implementation.

Fidelity must accompany the question:

| Question | Enough artifact |
| --- | --- |
| Does the sequence make sense? | Paper flow or wireframe |
| Do people understand labels? | Simple navigable prototype |
| Does the interaction work with a keyboard? | Prototype in code |
| Does response time change the task? | Implementation close to the real environment |

A high-fidelity visual prototype doesn't answer questions about performance, integration, screen reader, or real data behavior well. Choosing high fidelity too early can increase cost without increasing evidence.

## Observing people performing tasks

In a moderated usability test, participants attempt to complete tasks while the team observes what they do and where they encounter difficulty. The goal is not to ask if they liked the screen, but to see if they can use it.

The [GOV.UK moderated testing guide][2] recommends pre-defining research questions, participant profiles and parts of the service that will be evaluated.

I would record each session in a comparable way:

```yaml
tarefa:
concluiu: sim | com_ajuda | nao
tempo_aproximado:
erros_observados:
trechos_que_geraram_duvida:
intervencoes_do_moderador:
observacoes:
```

The number of participants depends on the method, the diversity of the audience and the trust required. Automatically repeating “five users are enough” ignores different segments, tasks and risks.

## Measure the product in use

Analytics helps observe aggregate behavior: starting and completing tasks, errors, return, abandonment and time between steps. Session recordings can provide more detail about interactions, but they also increase the risk of capturing personal or sensitive data.

Before installing a tool, I would define:

* which events answer the product question;
* which fields should not be collected;
* how consent and transparency will be treated;
* who will access the data;
* how long they will be kept;
* how indoor environments and robots will be excluded;
* how the instrumentation will be tested.

A full dashboard does not compensate for ambiguous events. “Click the button” says little if the team can’t link the event to a task, state, or outcome.

## Assess accessibility from the beginning

Automatic validators find part of the problems, such as missing attributes or some contrast combinations. They cannot determine on their own whether a service is affordable.

The [W3C Web Accessibility Initiative][3] recommends combining tools with qualified human evaluation. Testing with keyboards, screen readers, magnification, different devices, and people with disabilities adds evidence that an automatic scan does not produce.

Accessibility also changes the choice of prototyping and research tool. If the prototype does not work with the assistive technology used by the participant, the test is evaluating the limit of the prototype, not necessarily the proposed solution.

## Choose the tool after the method

With the question and method defined, I would compare tools by operational criteria:

| Criterion | Decision Question |
| --- | --- |
| Access | Can participants and staff use it without barriers? |
| Privacy | What data does the tool collect, process and retain? |
| Integration | Does it work with existing artifacts and environments? |
| Export | Can the data be taken out in a usable format? |
| Permissions | Is it possible to separate those who research, observe and manage? |
| Total cost | Do licensing, recruitment, training and operations fit the bill? |
| Accessibility | Does the tool allow you to include relevant people and assistive technologies? |
| Continuity | Can the team migrate if the product changes or is closed? |

This table explains why there is no “essential” tool for every team. A complete platform may be suitable for continuous research across multiple countries and excessive for validating the flow of a domestic product.

## A small flow to start

For a team that doesn't yet have UX practice, I would start with a short cycle:

1. Choose a question that blocks a product decision.
2. Identify which people are experiencing that situation.
3. Select the simplest method capable of producing evidence.
4. Prepare script, task or prototype.
5. Record consent and protect collected data.
6. Perform research and separate observation from interpretation.
7. Decide what changes and which question remains open.

The final artifact could be a decision not to build, a content change, a new analytics event, or another round of research. Producing many screens is not a measure of advancement.

## What came out of the previous version

The first version of this article listed twenty tools and attributed the success of Spotify, Netflix, Slack, Airbnb and Nubank to UX practices without presenting sources or isolating other factors. These examples have been removed.

Business cases can be useful when they present context, decision, metrics and limitation. Well-known names alone only lend authority to the argument.

For the next UX question, I would write the decision and missing evidence first. If a tool doesn't improve the ability to answer that question, it isn't essential for that job.

[1]: https://www.gov.uk/service-manual/user-research/plan-user-research-for-your-service "Plan user research for your service — GOV.UK"
[2]: https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing "Using moderated usability testing — GOV.UK"
[3]: https://www.w3.org/WAI/test-evaluate/ "Evaluating Web Accessibility — W3C"
