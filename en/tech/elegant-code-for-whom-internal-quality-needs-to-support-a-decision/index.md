# Elegant code for whom? Internal quality needs to support a decision

Published: 2023-06-01
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/elegant-code-for-whom-internal-quality-needs-to-support-a-decision/
Language: en
Portuguese original: https://www.gpupo.com/artigos/code-is-poetry,-platao-e-a-abordagem-centrada-no-cliente/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Product, Software Engineering

---

“Code is Poetry” works as a compliment to care for code. The problem begins when the metaphor replaces criteria: a solution seems elegant to whoever wrote it, but is difficult to change, operate, or use.

<figure class="editorial-photo">
  <img src="/assets/images/code-is-poetry,-platao-e-a-abordagem-centrada-no-cliente/computer-programmer.webp" alt="Two women stand at panels lined with cables in a historical photograph." width="1280" height="878" loading="lazy" decoding="async">
  <figcaption>Operating the ENIAC computer. Unidentified US Army photographer / <a href="https://commons.wikimedia.org/wiki/File:Two_women_operating_ENIAC_%28full_resolution%29.jpg">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:Two_women_operating_ENIAC_%28full_resolution%29.jpg#Licensing">public domain</a>. Uncropped WebP copy.</figcaption>
</figure>

Poetry doesn't need to be maintained by a team for years, respond to incidents, or maintain compatibility with integrations. Software needs. The quality of code cannot depend solely on its author's sense of beauty.

This does not make internal quality secondary. It protects the ability to deliver and operate the product. What changes is the question: **which design decision reduces an observable cost or risk in this system?**

## “Clean” and “elegant” are not enough criteria

Two experienced people can disagree about the most readable code. One may prefer an abstraction that removes duplication; another may consider that the abstraction hides important differences. Without the changing context, both are able to defend their preference.

I would evaluate a code decision by more concrete questions:

- is a defect confined or propagates throughout the system?
- can a business rule be found and changed in a predictable place?
- do the tests detect the relevant behavior change?
- failures leave enough information for diagnosis?
- sensitive data and permissions remain explicit?
- can the team undo or replace the decision?
- is the cost of understanding the abstraction less than the cost it removes?

These criteria still require judgment. The difference is that they can be connected to real changes, incidents and constraints.

ISO/IEC 25010:2023 defines a model with nine quality characteristics for information technology products. The model serves as a reference for specifying and evaluating quality throughout the lifecycle, not as an automatic score for code. Its existence already exposes the limit of the aesthetic metaphor: quality is multidimensional and involves different stakeholders. ([ISO/IEC 25010:2023](https://www.iso.org/standard/78176.html))

## External and internal quality are connected by a mechanism

Users normally do not see the structure of modules. They perceive availability, correctness, response time, security and ease of completing a task. The team perceives time to implement changes, difficulty to test and cost to recover from failures.

The link between these levels needs to be explained. For example:

```text
regra duplicada em três serviços
→ mudança aplicada de forma inconsistente
→ resultados diferentes para a mesma operação
→ retrabalho e erro para o usuário
```

In this case, centralizing the rule can reduce an inconsistency class. But the decision can also create coupling and a single point of failure. “Remove duplication” is not enough; It is necessary to compare the consequences.

Another example:

```text
integração sem limite de tempo
→ requisição fica presa quando o fornecedor falha
→ recursos se acumulam
→ outras solicitações perdem disponibilidade
```

Here, timeout, error handling and observability support a user-perceived outcome. They are not engineering adornments.

## The customer is not the only person affected

“Customer focus” can hide operators, support, people responsible for security and indirect users. Simple functionality in the interface may require unsustainable manual operation. Convenient automation can remove the ability of the affected person to dispute an error.

I would record at least four perspectives:

| Perspective | Quality question |
| --- | --- |
| User | Can you achieve the result with confidence and understanding? |
| Operation | Can the service be observed, recovered and maintained? |
| Engineering | changes remain localized, testable and reversible? |
| Affected people | Can errors, deletions and data usage be noticed and challenged? |

ISO 25065 treats user requirements as conditions for achieving intended results and as quality criteria related to use. The standard does not prescribe a development method, but reinforces that “serving the user” needs to be translated into verifiable requirements. ([ISO 25065:2019 on user requirements](https://www.iso.org/standard/72189.html))

## Refactoring needs hypothesis

Refactoring without changing observable behavior can improve the internal structure. Still, investment competes for capacity and deserves a more precise reason than “making it look pretty”.

A possible record would be:

```yaml
sintoma: alterações de preço exigem editar três módulos
risco: regras divergentes chegam à produção
hipotese: concentrar a política reduz mudanças incompletas
escopo: regra de preço do canal direto
validacao:
  - testes de caracterizacao preservam o comportamento atual
  - uma nova regra exige alteração em um único módulo
contramedidas:
  - dependência criada entre serviços
  - impacto no tempo de resposta
```

The example is illustrative; does not report an actual project. It shows how to link an internal intervention to a problem and also record its costs.

Martin Fowler calls the idea that investing in design preserves the ability to change software over time a hypothesis. He also recognizes that there is no simple objective measure for design quality or productivity. This limitation is important: the relationship makes sense as a decision model, but it does not justify promising that every refactoring will produce speed. ([*Design Stamina Hypothesis*](https://martinfowler.com/bliki/DesignStaminaHypothesis.html))

## XP and DDD do not certify excellence

The previous version of this text brought together “Code is Poetry”, Plato, Extreme Programming and Domain-Driven Design. The association was built by similarities in language — excellence, clarity, collaboration — and not by a relationship that helped choose a practice.

Pair programming, refactoring, continuous integration, and shared language can be helpful. Neither guarantees good code or a valuable product. For each practice, I would ask:

- what problem does it try to solve;
- what conditions need to exist for it to work;
- what cost does it introduce;
- what evidence will show improvement;
- when it should be adapted or abandoned.

Pair programming can reduce review waits or disseminate knowledge; it can also consume attention without resolving the main constraint. A domain language can reduce ambiguous translations; it can also crystallize a model that the team does not yet understand. The name of the approach does not decide the outcome.

## Use the next change as a quality test

Static metrics, coverage, and complexity can pinpoint points for investigation. They do not replace observation of work. A practical way to evaluate design is to track real changes:

1. How much time was spent finding the rule?
2. How many modules and teams needed to change?
3. Which tests failed for the expected reason?
4. What side effects have appeared?
5. Did the deployment require exceptional intervention?
6. Could the incident, if it occurred, be diagnosed and reversed?

Change history provides situated evidence. It doesn't allow you to compare any repository with a universal scale, but it helps the team discover where their own design takes interest.

I can still call a stretch elegant. I just wouldn't use that praise to end a decision. If the code is to remain alive, the justification needs to show who will be able to change, operate or use the system with less cost and risk.
