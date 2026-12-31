# Technology is not good, bad or neutral without context

Published: 2023-05-04
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/technology-is-not-good-bad-or-neutral-without-context/
Language: en
Portuguese original: https://www.gpupo.com/artigos/o-novo-sempre-vem-bom,-neutro-ou-ruim/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Innovation, Technology

---

Asking whether a technology is good or bad seems to open an ethical debate. In practice, the question brings together different things: the artifact, the purpose, who controls it, the conditions of use and the effects on people who may not have even chosen to participate.

<figure class="editorial-photo">
  <img src="/assets/images/o-novo-sempre-vem-bom,-neutro-ou-ruim/macintosh.webp" alt="A man in a suit leans over a compact computer against a red background." width="781" height="1150" loading="lazy" decoding="async">
  <figcaption>Steve Jobs with the Macintosh in January 1984. Bernard Gotfryd, edited by Cart / <a href="https://commons.wikimedia.org/wiki/File:Steve_Jobs_and_Macintosh_computer%2C_January_1984%2C_by_Bernard_Gotfryd_-_edited.jpg">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:Steve_Jobs_and_Macintosh_computer%2C_January_1984%2C_by_Bernard_Gotfryd_-_edited.jpg#Licensing">public domain</a>. Uncropped WebP copy.</figcaption>
</figure>

It is also not enough to say that technology is neutral and that everything depends on the user. A system was designed with capabilities and limits. It makes some actions easier, some more expensive, and some impossible. Then, organizations and people place you in contexts that can reinforce or contradict these choices.

I would replace the abstract judgment with an inquiry: **what decision was built into the system, who gains capacity from it, and who bears the risk?**

## The artifact, the use and the system are not the same thing

A camera records images. An access control system uses images to allow or deny entry. An organization decides where to install the system, what error it accepts, how long it keeps the data, and how someone challenges a decision.

Evaluating only the camera ignores the mechanism that produces the effect. Evaluating only the organization's intent ignores technical capabilities and limitations. The relevant unit is the socio-technical system: technology, people, rules, incentives, data and operating environment.

Melvin Kranzberg formulated this difficulty by arguing that technology is not simply good, bad or neutral, because its effects arise from interaction with the social context and can vary between situations. This is a thesis on the history of technology, not a formula that solves each case. It helps avoid the idea that the artifact alone carries a moral destiny. ([Kranzberg's work on technology and context](https://opg.optica.org/abstract.cfm?uri=OFC-1986-MA1))

Langdon Winner posed another question: artifacts and technical systems can embody forms of power and authority. The argument is stronger than saying that all technology has identical political consequences. He calls for attention to how design and infrastructure open or close possibilities for different groups. ([“Do Artifacts Have Politics?”, original article from 1980](https://www.jstor.org/stable/20024652))

The two perspectives point to complementary levels: design choices matter, and the effects also depend on implementation, institutions and use.

## Positive intention does not demonstrate benefit

A team can create a tool to reduce waiting and end up increasing the burden on those who handle exceptions. It can automate classification and make it harder to dispute errors. You can expand access to a group and exclude people who do not have the required device or data.

This does not mean that every consequence is predictable. It means that “our intention was to help” does not end the evaluation.

Before adoption, I would separate:

```yaml
finalidade_declarada:
decisao_que_o_sistema_apoia_ou_executa:
usuarios_diretos:
pessoas_indiretamente_afetadas:
beneficios_esperados:
danos_plausiveis:
quem_controla_a_configuracao:
quem_pode_contestar:
alternativa_sem_a_tecnologia:
condicao_para_interromper_o_uso:
```

Completion does not make the decision ethical in itself. It exposes gaps that a technical demonstration usually hides.

## Benefits and risks are not distributed equally

A positive mean can hide groups that receive the cost. For each benefit, it is worth asking:

- who receives it and within what period;
- who pays for implementation and operation;
- who performs the work that remains manual;
- who absorbs false positives, unavailability or loss of privacy;
- who can refuse or appeal;
- who does not appear in the data used to evaluate the system.

Consider a hypothetical example: a service router reduces the average time by sending rare cases to a specialized queue. The overall average improves, but customers with rare cases start to wait longer. The system is not entirely “good” because an indicator has risen, nor is it entirely “bad” because there is an exception. The decision requires making the distribution visible and establishing what delay is acceptable for each group.

When the affected person is not the direct purchaser or user, this examination is even more important. She may not have participated in the choice and yet bear its effects.

## Compare with real alternatives

Debates about technology often compare a concrete proposal with an idealized past. The current process, however, also contains errors, queues, inequalities and costs.

I would compare at least four options:

1. maintain the current process;
2. correct the process without introducing new technology;
3. use technology only as decision support;
4. automate the decision within defined limits.

Each option must use equivalent criteria: result, cost, time, security, privacy, accessibility, possibility of contestation and recoverability. If only the new option receives scrutiny, the analysis favors inertia. If only the current process has its defects exposed, it favors adoption.

## The greater the impact, the greater the possibility of review

A reversible tool used by one person to organize notes does not require the same governance as a system that participates in decisions about employment, credit, or access to services.

NIST treats AI systems as sociotechnical and recommends mapping purpose, context, people affected, benefits, and negative impacts. The framework is voluntary and focused on AI; it should not be presented as a universal rule for all technology. Still, its mapping function offers useful questions for systems that affect third parties. ([NIST AI Risk Management Framework *Map* function](https://airc.nist.gov/airmf-resources/playbook/map/))

I would increase the strictness when there is:

- damage difficult to repair;
- decision made on a large scale;
- little possibility of refusal;
- power asymmetry between operator and affected person;
- sensitive data;
- high uncertainty about performance in the real context;
- dependence that makes it difficult to abandon the system.

In these cases, a pilot needs a baseline, affected groups represented, incident log, dispute channel, and authority to stop use.

## Monitoring is part of the decision

An assessment prior to implementation works with hypotheses. After actual use, some are confirmed, others fail and new effects appear. Therefore, the approval should record:

- measures of benefit and harm;
- revision frequency;
- responsible for monitoring each measure;
- limit that requires intervention;
- reversal or replacement plan;
- date to reassess the need for the system.

Not every impact will be measurable, and not every disagreement can be resolved by a metric. In these cases, the limitation must remain explicit and the decision must embrace the conflict, rather than hiding it under the word “innovation”.

Accepting or rejecting “technology” en bloc produces little knowledge. A better decision identifies the specific capacity, the context of use, the people affected, and the conditions for proceeding. The new does not arrive ready-made as a benefit or a threat; it arrives accompanied by choices that someone needs to explain and review.
