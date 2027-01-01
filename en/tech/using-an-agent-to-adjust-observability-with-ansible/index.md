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

Every change to a logging configuration meant deploying it, logging in to the machine and checking the result. I found a faster way. I gave the AI agent access to Ansible and the project so it could adjust logging while I watched the output over SSH.

<figure class="editorial-photo">
  <img src="/assets/images/observabilidade-com-agente-e-ansible/control-room.webp" alt="A black-and-white photograph of operators monitoring instruments on a curved panel." width="1280" height="789" loading="lazy" decoding="async">
  <figcaption>The control room at the Lucens power plant in 1968. Josef Schmid / <a href="https://commons.wikimedia.org/wiki/File:Control_room_-_Lucens_reactor_-_1968_-_L17-0251-0105.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Uncropped WebP copy.</figcaption>
</figure>

The agent could adjust Alloy settings, Grafana dashboards and application configuration. What saved time was how quickly I could check a hypothesis against live data. That didn’t require unrestricted access.

## The feedback loop

I would organize the work like this:

1. describe the symptom and the signal that I need to observe;
2. ask the agent for a small change;
3. run the playbook on a controlled target;
4. monitor logs and metrics via SSH;
5. compare the result with the hypothesis;
6. keep or revert the change.

Ansible makes the change repeatable. I’d let the agent propose a change and apply it through a version-controlled playbook so I could review the diff and roll it back if needed.

## Limits I would maintain

Giving an agent operational access without restrictions is a quick way to create an incident. I would start with permission to read and collect data. For changes I’d require:

- explicitly selected test environment or target;
- credentials with least privilege;
- diff before execution;
- syntax validation and playbook testing;
- a log of each action;
- human confirmation for network, data or availability changes.

I’d also keep the agent investigating the problem separate from the agent or operator applying the change. That reduces the risk of turning a misinterpretation into a permanent change.

## Where I save time
{:#where-is-the-gain}

I save time on repetitive troubleshooting tasks like adjusting a query, adding a field, correcting a label or improving a dashboard. The agent can make several iterations while the operator observes the effect.

You still need to know which signal represents the system's behavior, distinguish the absence of data from the absence of a problem and avoid dashboards that simply accumulate graphs.

I’d use the agent to explore possible fixes, Ansible to reproduce them and observability data to check the results. A person decides whether to keep the change.
