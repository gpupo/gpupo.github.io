# Using an agent to adjust observability with Ansible

Published: 2026-05-20
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/using-an-agent-to-adjust-observability-with-ansible/
Language: en
Portuguese original: https://www.gpupo.com/posts/observabilidade-com-agente-e-ansible/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Observability, AI, Ansible, Grafana, Operations

---

Setting up observability often requires a tiring cycle: change a configuration, publish, access the machine, observe the result, and repeat. I found a faster workflow by giving the AI agent Ansible and the project, allowing it to adjust the logs while I watched the output via SSH.

<figure class="editorial-photo">
  <img src="/assets/images/observabilidade-com-agente-e-ansible/control-room.webp" alt="A black-and-white photograph of operators monitoring instruments on a curved panel." width="1280" height="789" loading="lazy" decoding="async">
  <figcaption>The control room at the Lucens power plant in 1968. Josef Schmid / <a href="https://commons.wikimedia.org/wiki/File:Control_room_-_Lucens_reactor_-_1968_-_L17-0251-0105.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Uncropped WebP copy.</figcaption>
</figure>

The agent could work on Alloy configuration, Grafana dashboards and application setup. The advantage was not allowing any changes. It was about reducing the time between a hypothesis and the evidence in the environment.

## The feedback loop

I would organize the work like this:

1. describe the symptom and sign that I need to observe;
2. ask the agent for a small change;
3. run the playbook on a controlled target;
4. monitor logs and metrics via SSH;
5. compare the result with the hypothesis;
6. keep or revert the change.

Ansible is important because it turns change into something repeatable. The agent can propose the change, but the application should take place using a versioned definition, with diff and the possibility of rollback.

## Limits I would maintain

Giving an agent operational access without restrictions is a quick way to create an incident. I would start with read and collect permissions. For changes it would require:

- explicitly selected test environment or target;
- credentials with least privilege;
- diff before execution;
- syntax validation and playbook testing;
- registration of shares;
- human confirmation for network, data or availability changes.

It would also separate the agent who investigates from the agent or operator who applies. This separation reduces the chance of a misinterpretation becoming a permanent change.

## Where is the gain

The time savings appear in repetitive troubleshooting: adjusting a query, adding a field, correcting a label or improving a dashboard. The agent can make several iterations while the operator observes the effect.

This does not replace observability knowledge. It is still necessary to know which signal represents the system's behavior, distinguish the absence of data from the absence of a problem and avoid dashboards that simply accumulate graphs.

A good workflow makes the operation faster without making it opaque. Agent to explore, Ansible to iterate, observability to verify, and one person to decide when the change should stay.
