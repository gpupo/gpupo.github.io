# Marvin's email and how I manage my infrastructure in 2026

Published: 2026-08-04
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/marvin-s-email-and-how-i-manage-my-infrastructure-in-2026/
Language: en
Portuguese original: https://www.gpupo.com/artigos/email-marvin-gerencio-infraestrutura-2026/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Homelab, Ansible, Nomad, Observability, Infrastructure, Agents

---

> **From:** Marvin<br>
> **To:** Gilmar<br>
> **Subject:** [Homelab] Langfuse updated to 4.4.0
>
> Gilmar,
>
> Langfuse upgrade was completed on 2026-08-04.
>
> End state:
>
> - Langfuse web/worker: 4.4.0
> - ClickHouse: 25.12.11.4
> - Dedicated Redis: 7.2.10, `noeviction` and AOF
> - Data mode: `events_only`, no legacy compatibility
> - Nomad: healthy deployment, four tasks running and zero restarts
> - Migrations: nine completed, none pending and no failures
> - Validated history: 1,380 v4 events; 660 traces and 718 observations preserved
> - Persistence: 500 GB dedicated thin LV, with 466 GiB free
> - Garage: dedicated bucket and key; confirmed writing
> - PostgreSQL backup prior to the upgrade created, restore tested and mode `0600`
> - Wiki: updated and verified service and index pages
>
> Accepted impact:
>
> Current LiteLLM uses Langfuse Python SDK 2.59.7 and may stop sending new traces to the `events_only` endpoint until modernized.
>
> Operational attention:
>
> System volume reached 94% after migration image pulls. Nomad's garbage collection has been triggered, but old Docker images may still require administrative cleanup.
>
> Marvin

<figure class="editorial-photo">
  <img src="/assets/images/langfuse-upgrade-4-4-0-email.png" alt="Screenshot of email from Marvin about upgrading Langfuse to version 4.4.0" width="764" height="578" loading="lazy" decoding="async">
  <figcaption>Screenshot of Marvin’s email about the Langfuse 4.4.0 upgrade in Thunderbird.</figcaption>
</figure>

Receiving this email is a more interesting result than just receiving “deploy completed”. It summarizes an infrastructure change with end state, evidence, an accepted limitation, and an operational backlog.

This is how I've tried to manage my homelab in 2026: not as a collection of machines that I SSH into to fix something, but as a system with desired state in Git, repeatable application, technical validation, and explicit communication after relevant changes.

The Langfuse upgrade to version 4.4.0 is a good example because it brought together almost all the components of this practice: Ansible, Nomad, persistent volumes, data migration, backup, object storage, documentation, observability and an agent that transforms the execution into a report for human review.

## The repository is not just a set of playbooks

The operational center of this environment is the `homelab-ansible` repository.

It contains provisioning and deployment playbooks, Nomad job templates, service configurations, verification scripts, tests and documentation that feeds the internal Wiki. The goal is not to automate every possible action. It is recording the state that I want to be able to rebuild and the path to apply it.

A simplified view of the structure is this:

```text
homelab-ansible/
├── playbooks/
│   ├── deploy-langfuse.yml
│   └── provision-langfuse-storage.yml
├── templates/services/
│   └── langfuse.nomad.hcl.j2
├── docs/
│   ├── adr/
│   └── wiki/
├── scripts/
└── tests/
```

The playbook describes the preconditions and configuration of a service. The template transforms variables into a Nomad job. The documentation records what was delivered and how to operate. Tests prevent important utilities from deteriorating silently.

There is also an intentional separation between two types of workload:

* applications with their own repository, which follow their delivery pipeline;
* shared infrastructure services, which are declared and deployed from `homelab-ansible`.

This division avoids placing the configuration of a platform service in the same lifecycle as a common application. It also reduces the temptation to resolve database, proxy, or observability maintenance with an ad hoc server change.

## The desired state needs to declare versions and limits

In the Langfuse upgrade, the web, worker, ClickHouse and Redis images are declared in the playbook. There is no generic instruction to “download the latest version”.

```yaml
langfuse_web_image: docker.io/langfuse/langfuse:4.4.0
langfuse_worker_image: docker.io/langfuse/langfuse-worker:4.4.0
langfuse_clickhouse_image: docker.io/clickhouse/clickhouse-server:25.12.11.4
langfuse_redis_image: docker.io/library/redis:7.2.10
```

Fixing versions does not eliminate the risk of an upgrade. It makes the change relatable. When a problem arises, I can answer which set of components was active and which file declared that decision.

The same goes for data mode. The final state uses `events_only`, without maintaining a compatibility layer for legacy paths. This is a simplification decision, but it comes with a consequence: customers who still depend on the previous SDK may stop sending new traces until they are updated.

I'd rather record this consequence as accepted impact than hide a compatibility mode indefinitely. The debt is visible, has a reason and can enter the next work cycle.

## Upgrade does not start with image pull

For a service with data, changing versions is just part of the job. Before applying the job, the playbook validates that the Langfuse home is on a dedicated thin logical volume.

The reason is straightforward: ClickHouse, temporary data and container images can grow quickly. Letting this pool grow over the host system volume turns an application update into a risk for the entire machine.

The service now uses a dedicated volume of 500 GB. At the end of the upgrade, there were 466 GiB free. This information is better than just knowing that the process ended without error: it shows that there is room to operate and that persistence is where planned.

The division I try to maintain is simple:

```text
volume de sistema
  → sistema operacional, ferramentas e espaço controlado

volume dedicado do serviço
  → dados persistentes, logs e crescimento esperado

backup independente
  → recuperação após falha ou decisão ruim
```

The playbook fails if the dedicated volume is not mounted. This type of locking is valuable because it turns an architectural convention into an executable precondition.

## Useful backup is restored backup

Before a relevant migration, a PostgreSQL dump was created with restricted permissions. This is the beginning, not the end of protection.

Playbook also restores the file to a temporary bank and verifies the result. Only then does the backup become evidence of possible recovery.

I try to follow a simple rule: a backup that has never been restored is a hypothetical.

In practice, validation answered concrete questions:

* was the file actually produced?
* can it be read by `pg_restore`?
* Can the content be restored without error?
* Are the expected tables present after the restore?
* the file was not accessible to any user on the host?

This care increases deployment time, but greatly reduces uncertainty. In a data upgrade, the hard part isn't running the migration when everything works. It's knowing what to do when it doesn't work as expected.

## Nomad is the execution layer, not the only evidence

After preparing storage and configuration, Ansible renders the Nomad job and applies it. The job groups four tasks: web, worker, ClickHouse and Redis.

Each has its own health check. The web application only becomes healthy when it responds to the ready endpoint; The worker, analytics database, and Redis are also independently verified.

This design is important because “allocation is running” can hide a dependency that is not yet ready. The final state of the email shows four running tasks and zero restarts, but this information is accompanied by other evidence: migrations completed, data preserved and writing to the object storage confirmed.

Redis, for example, was configured with AOF and policy `noeviction`. The intent is to preserve a log of operations and prevent the service from silently discarding keys when it reaches the memory limit. If there is no space, I prefer an observable failure to an invisible loss of state.

With [`noeviction`](https://redis.io/docs/latest/develop/reference/eviction/), Redis preserves existing keys but may reject new writes when it reaches the memory limit, so this configuration still requires monitoring.

## Counting the data is part of the migration

A migration can end with a zero exit code and still leave behind data that should have been available.

Therefore, validation did not stop at the deployment state. She checked the history after the upgrade: 1,380 events in the v4 model, with 660 traces and 718 observations preserved.

These counts alone do not prove that each event was converted perfectly. They are a sanity check that reduces the risk of accepting a migration that is empty, truncated, or pointing to the wrong bank.

In a change of this kind, I would look for three levels of evidence:

| Level | Question | Example |
| --- | --- | --- |
| Runtime | Is the service alive? | healthy tasks without restarts |
| Structure | Is the migration finished? | steps completed, without pending issues or failures |
| Content | Does the expected data exist? | counts, consultations and verified samples |

The upgrade is only acceptable when all three levels are present.

## Documentation is a deployment step

In `homelab-ansible`, a deploy is not considered complete without updating the Wiki. For Langfuse, the service page and service index have been updated and verified.

This rule seems bureaucratic when everything is working. It no longer seems so when someone needs to understand, weeks later, which version is in operation, where the data is located, how the backup is done or which compatibility has been removed.

I don't want these answers to rely on looking up old messages or remembering which machine received a manual change. Documentation should point to the state that the playbook applies to and the recovery procedures that have been tested.

The email from Marvin closes this cycle. It does not replace Wiki or Git. It communicates that a relevant operation has ended, what evidence was observed, and what still needs attention.

## Agents execute; people accept consequences

Marvin is the operational identity I use for agents within this environment. This helps distinguish a report generated after an execution from a human decision about risk and priority.

The agent can prepare a plan, change a playbook, run validations, update documentation, and send the summary. Still, two parts of the email continue to demand judgment:

* accept that the old LiteLLM may not produce new traces until its integration is modernized;
* decide how to clean up old images without removing something the host still needs to recover or start services.

This border is important. An agent can show that a system volume has reached 94%, but should not receive a blanket authorization to delete everything that looks old.

In the case of images, I would start with inventory: used space, unreferenced layers, jobs that may still need rollback and the impact of removing cache. Nomad's garbage collection helps, but does not take on the responsibility of administrative cleanup of Docker images. Action needs to be deliberate because freeing up space today cannot create a delay or unexpected unavailability tomorrow.

## What the disk alert actually says

The system volume warning is an important part of the report, not an inconvenient footnote.

During the migration, image pulls increased `pve-root` usage to 94%. Langfuse persistent data is protected on the dedicated volume, but the host still needs space for images, logs, and normal operations.

I interpret this alert as a change of operational state:

```text
upgrade concluído
      ↓
serviço saudável
      ↓
capacidade do host reduzida
      ↓
inventário e limpeza planejada
```

Not as a reason to declare the deploy invalid, but also not as something that can be forgotten. The to-do must have a person responsible, an action window and a subsequent validation of free space.

This is one of the reasons the report has an operational attention section. A manageable infrastructure is not one that never produces issues. It is one that does not leave important pending issues hidden behind a green message.

## Infrastructure management in 2026 is an evidence system

In my case, the complete flow is close to this:

```text
Decisão e mudança no Git
        ↓
Playbook idempotente e pré-condições verificáveis
        ↓
Renderização e aplicação do job no Nomad
        ↓
Health checks, migrações e validação de dados
        ↓
Backup restaurado em ambiente temporário
        ↓
Wiki atualizada
        ↓
Relatório operacional do agente
        ↓
Aceite humano de riscos e pendências
```

Not all operations need this level of care. Changing a variable that has no effect on persistent data is different from moving an observability platform to a new event model.

But the greater the impact on data, availability or security, the less I accept “it worked in my session” as a conclusion criterion.

## Conclusion

The Langfuse upgrade ended with four healthy tasks, historical data preserved, backup restored, dedicated storage and updated documentation. This is the technical result.

The email also recorded what was not finished: the modernization of LiteLLM to return to sending traces in `events_only` mode and the planned cleanup of the system volume after the migration pulls. This is the operational result.

It is this combination that I try to maintain in my homelab: Git to declare, Ansible to repeat, Nomad to execute, tests and observability to verify, documentation to preserve context, agents to speed up the cycle and a person to accept the consequences that should not be automated.
