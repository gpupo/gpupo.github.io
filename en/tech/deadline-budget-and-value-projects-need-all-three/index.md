# Deadline, budget and value: projects need all three

Published: 2024-04-10
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/deadline-budget-and-value-projects-need-all-three/
Language: en
Portuguese original: https://www.gpupo.com/artigos/hendrix-e-o-foco-no-valor-ao-inves-de-prazos-e-orcamentos/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Product, Strategy

---

A project can finish on time, meet budget and not improve the result that justified the investment. The reverse also matters: a promise of value does not make unlimited costs, permanent delays or ignored risks acceptable.

<figure class="editorial-photo">
  <img src="/assets/images/hendrix-e-o-foco-no-valor-ao-inves-de-prazos-e-orcamentos/jimi-hendrix.webp" alt="A guitarist stands beside a plant holding a light-colored electric guitar." width="746" height="1206" loading="lazy" decoding="async">
  <figcaption>Jimi Hendrix in 1967. A. Vente (VPRO) / <a href="https://commons.wikimedia.org/wiki/File:HendrixHoepla1967-2.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.en">CC BY-SA 3.0</a>. Uncropped WebP copy.</figcaption>
</figure>

The opposition between “traditional management” and “value-oriented management” simplifies the problem. Deadline and budget respond to whether the organization can deliver within the assumed restrictions. Outcome measures respond to whether the change produced the expected benefit. They are different questions, and one does not replace the other.

## Separate delivery, result and benefit

Consider a project to reduce customer service time.

- **Delivery:** new sorting system implemented.
- **Operational result:** tickets reach the correct team with fewer transfers.
- **Benefit:** reduction in resolution time without worsening quality or disproportionate increase in cost.

The system can be delivered without being adopted. It can be adopted and not reduce transfers. It may reduce transfers and create another bottleneck. Declaring success at deployment time stops the analysis too early.

PMI's benefits realization guide connects strategy, delivery, and measurement of success throughout a benefits cycle. The useful contribution here is to consider what happens after delivery, not abandon the design discipline. ([PMI Benefits Realization Guide](https://www.pmi.org/standards/benefits-realization))

## “Value” needs recipient and measure

Value is an empty word when it does not indicate who receives the benefit and what change will be observed. Reducing cost for an area can increase waiting time for customers. Increasing conversion can increase fraud or cancellations. Automating a task can transfer work to another team.

Before approving the initiative, I would record:

```yaml
problema: chamados passam por várias equipes antes da resolução
publico_afetado: clientes e equipes de atendimento
entrega: mecanismo de classificação e novo fluxo de encaminhamento
resultado_esperado: menos transferencias por chamado
beneficio_esperado: menor tempo de resolucao com qualidade preservada
contramedidas:
  - reabertura de chamados
  - satisfacao do cliente
  - custo operacional
responsavel_pelo_beneficio: lider da operacao de atendimento
prazo_de_avaliacao: definido conforme o ciclo real do atendimento
```

This example shows the structure, not results of an actual project. The measures and deadline need to be defined based on a baseline and the process in question.

## The business case contains hypotheses

Between delivery and benefit there is a chain of assumptions:

```text
entrega disponível
→ pessoas adotam a mudança
→ comportamento operacional muda
→ indicador intermediário responde
→ benefício aparece
```

Every arrow can fail. Therefore, the business case should make explicit:

- the baseline;
- the mechanism that connects delivery to result;
- dependencies outside the control of the project;
- implementation and operation costs;
- the time needed to observe the effect;
- adverse effects that need to be monitored;
- the condition to review or interrupt the investment.

The British government's *Green Book* treats assessment as a comparison of costs, benefits and risks between options to achieve objectives. Although it was created for public decisions in the United Kingdom, the principle is applicable: defending an initiative requires comparing it with alternatives, including maintaining the current situation. ([Official *Green Book* Collection](https://www.gov.uk/government/collections/the-green-book-and-accompanying-guidance-and-documents))

Projected benefits are still hypotheses. The business case does not turn them into facts; it documents why the investment seems justifiable and what should be measured.

## Deadline and budget continue to be control signals

Cost and schedule planning allows you to assess capacity, dependencies and risk exposure. An estimate doesn't have to feign certainty to be useful. She can work with intervals, premises and scenarios.

The U.S. Government Accountability Office's estimating guide recommends making scope, technical basis, assumptions, data, sensitivity, and risk explicit, and updating estimates with actual costs. The guide is designed for public programs and large acquisitions; Applying the entire process to a small software change would be disproportionate. The relevant principle is to keep the estimate trackable and updatable. ([GAO Cost Estimates Guide](https://www.gao.gov/products/gao-20-195g))

I would follow four questions separately:

| Question | Measurement example |
| --- | --- |
| Are we delivering what we agreed? | accepted scope and technical quality |
| Is the forecast still reliable? | estimated cost and date with current assumptions |
| Is the change being adopted? | correct use in the target process |
| Is the benefit showing up? | outcome and countermeasures versus baseline |

An initiative can be green on the first line and red on the last. This is a signal to review the investment, not to hide the cost under an abstract definition of value.

## The realization usually continues after the project

Many benefits depend on the operation: training, process changes, data quality, management buy-in or handling exceptions. The project team may deliver a capability, but it cannot alone control the behavior that comes after.

Therefore, it is necessary to appoint someone responsible for the benefit in the area that will receive the change. The British benefits management guide assigns responsibilities to project and operational roles and recognizes that achievement spans the delivery cycle. The structure is aimed at large projects, but avoids a common problem at any scale: leaving the metric unowned after implementation. ([guide to benefits management in large projects](https://www.gov.uk/government/publications/guide-for-effective-benefits-management-in-major-projects))

This responsible person should not be held responsible for an impossible benefit. He needs to participate in defining the baseline, validate dependencies and have the authority to change the process.

## Review investment in decision milestones

A value-driven project does not receive unlimited freedom. It creates explicit moments to decide:

1. Are the issue and baseline still valid?
2. Is the chosen option still better than the alternatives?
3. have cost, deadline and risks changed materially?
4. is there evidence of adoption and intermediate outcome?
5. should we continue, change, reduce or close?

Irreversible or regulated projects require more formal validations. Small, reversible changes can use short cycles. The mechanism is the same: updating the decision with evidence, without rewriting history to make the original prediction appear correct.

If the benefit cannot yet be observed, report it as expected. If there is an intermediate outcome, identify it as such. And, if the deadline or budget was exceeded, record the variation and the new decision. Value is not a license to lose control; That's why it's worth controlling your investment.
