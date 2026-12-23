# My homelab doesn't need three nodes always on

Published: 2026-04-19
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/my-homelab-doesn-t-need-three-nodes-always-on/
Language: en
Portuguese original: https://www.gpupo.com/artigos/homelab-no-principal-nos-dev-sob-demanda/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Homelab, Proxmox, Nomad, Infrastructure, DevOps

---

I wanted to set up a homelab with three machines, but I didn't want to pay for energy and noise to keep all three on all the time. At the same time, some services needed to remain available: network DNS, code repositories, password management, automations and the components that support the environment itself.

<figure class="editorial-photo">
  <img src="/assets/images/homelab-no-principal-nos-dev-sob-demanda/rack-de-servidores.webp" alt="A technician in a plaid shirt kneels in front of an open server rack." width="1500" height="996" loading="lazy" decoding="async">
  <figcaption>A computing center operates on a much larger scale than my home lab. Derrick Coetzee / <a href="https://commons.wikimedia.org/wiki/File:Technician_with_laptop_working_on_server_rack_at_NERSC.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.en">CC0</a>. Uncropped WebP copy.</figcaption>
</figure>

The other two nodes had a different purpose. They exist to lift development environments, heavier containers, and code agent tasks when there is work to do. When there is none, they can be turned off.

This detail changes the architecture. This is not a high availability cluster with three equivalent hosts. It is an infrastructure with two levels of availability:

```text
Nó principal, sempre ligado
  → serviços persistentes e dados críticos
  → controle e observabilidade

Nós de desenvolvimento, sob demanda
  → ambientes efêmeros
  → builds, testes e tarefas intensivas
  → desligados fora do período de uso
```

The main decision was to accept this design for what it is: a way to keep the environment operable by one person, reduce ongoing costs and still have extra capacity when it really matters.

## Availability does not need to be uniform

In many cluster diagrams, all nodes look the same. In practice, they rarely have the same function.

A server that maintains the local DNS, repositories, and database for an internal service cannot depend on a machine that is only turned on during a development session. A test environment created for an agent to perform a task can be discarded at the end of the day.

Treating both cases as if they needed the same availability increases the infrastructure without improving the result.

I separated the workloads into two classes.

| Class | Examples | Operational expectation |
| --- | --- | --- |
| Permanent | DNS, repositories, secret management, proxy, observability, internal application data | Available after reboot; preserved data; documented recovery |
| On Demand | Development environments, code agents, build jobs, integration tests | You can wait for the host to call; can be destroyed; data is ephemeral or reproducible |

Sorting needs to come before choosing Kubernetes, Nomad, Ceph or any other tool. If all workloads are treated as critical, the entire environment begins to demand availability that it does not need to deliver.

## The master node is a foundation, not an HA cluster

The always-on node concentrates the services that keep the environment usable. It also concentrates the persistent data from these services.

This brings simplicity. The application that needs a local volume has a known location. A restart of development nodes does not move a database to a host that can be shut down a few hours later. And the first milestone can be completed before purchasing, configuring and operating all additional capacity.

But it's important not to call this high availability.

If the master node fails, permanent services stop. The rest of the cluster must not create a false expectation of automatic failover when data resides on that host. The continuity strategy, in this case, is different:

```text
dados persistentes no nó principal
        ↓
backup independente e verificável
        ↓
procedimento de restauração testado
        ↓
recuperação em hardware disponível
```

For a homelab, I prefer this explicit limitation to setting up a distributed solution that relies on nodes that will normally be offline.

## Storage follows the data lifecycle

The most likely error would be to use the same storage for everything.

Data in a perpetual service needs to survive reboots, updates, and human error. Data from a machine created for a development session does not necessarily need to cross over into the next day.

Therefore, the organization became close to this:

```text
Nó principal
  ├─ volumes locais para serviços permanentes
  ├─ dados de observabilidade com retenção definida
  ├─ área compartilhada para artefatos e cache
  └─ backups em armazenamento separado

Nós de desenvolvimento
  ├─ disco local para VMs e containers temporários
  └─ montagem compartilhada apenas quando ela é necessária
```

Network sharing is suitable for working repositories, build artifacts, images, and caches that need to move between nodes. I wouldn't automatically use it for critical service databases just so everything looks distributed.

The same criteria explains why I wouldn't start with Ceph. It is an important distributed solution, but its benefits depend on nodes and disks continuously participating in the cluster. When two hosts are designed to be powered down frequently, the operational cost and failure model no longer match the problem. Proxmox supports both local and shared or distributed storage; the choice does not need to be the same for all environments. [Proxmox requirements documentation](https://www.proxmox.com/en/products/proxmox-virtual-environment/requirements) helps frame these options.

## Why I chose an orchestrator for inbound and outbound workloads

Development nodes need to appear and disappear without turning every power change into an infrastructure incident.

For jobs, I used Nomad. The scheduler differentiates service, batch and system jobs, filters unhealthy nodes and allows you to restrict execution with constraints. [The Nomad scheduling documentation](https://developer.hashicorp.com/nomad/docs/concepts/scheduling/how-scheduling-works) describes how the scheduler selects viable nodes; [placement constraints](https://developer.hashicorp.com/nomad/docs/concepts/scheduling/placement) function as strict location requirements.

In the adopted design, each node receives a function per metadata:

```text
node-main  → role = core
node-dev-1 → role = dev
node-dev-2 → role = dev
```

A permanent service declares that it can only run on node `core`:

```hcl
constraint {
  attribute = "${meta.role}"
  value     = "core"
}
```

A development environment states otherwise:

```hcl
constraint {
  attribute = "${meta.role}"
  value     = "dev"
}
```

Thus, the scheduler does not improvise the location of a persistent service when a development node appears with more free resources. And a development job can remain pending as long as there is no `dev` node available, rather than consuming the master node by accident.

This behavior does not eliminate planning. It makes the intent of each workload verifiable in the job file.

## Shutting down a node is an operation, not a disappearance

The energy gain only exists if the on and off cycle is predictable.

I would treat this cycle as an explicit procedure:

```text
1. Solicitar o ambiente de desenvolvimento
2. Ligar o nó por Wake-on-LAN ou ação manual
3. Esperar o cliente do orquestrador ficar elegível
4. Criar ou executar os jobs de desenvolvimento
5. Acompanhar logs, recursos e término do trabalho
6. Destruir os recursos temporários
7. Confirmar que não há alocações em execução
8. Desligar o nó
```

There is an important difference between shutting down a host unexpectedly and putting it into maintenance. Nomad offers *drain* and eligibility features to remove a client from scheduling prior to an intervention. [The node eligibility reference](https://developer.hashicorp.com/nomad/commands/node/eligibility) explains this flow.

For development nodes, I wouldn't shut down the machine just because the CPU appears idle. Previously, it would check whether there is still an allocation, a test in progress, a mounted volume, or an agent session waiting for a response. Automation without this state can turn energy savings into lost work.

## Quorum still needs to be planned

The design with intermittent hosts has a consequence for the virtualization cluster: the behavior in loss of quorum needs to be known before a failure.

During the operation, I noticed that it is not enough to have three machines registered with Proxmox. If only one back up after a reboot or a partial outage, some operations may require intervention depending on the quorum configuration and cluster state. This is one area where “it worked on first boot” is not enough validation.

I would include controlled tests in the runbook to answer objective questions:

* what happens when only the main node comes back after a power outage?
* which VMs or containers start automatically?
* which services depend on already available storage or networking?
* how is quorum restored without introducing an inappropriate permanent configuration?
* where is the procedure to recover the master node?

The objective is not to transform the homelab into a corporate installation. It is knowing, before a failure, what human actions will be necessary. A small architecture can support manual recovery; what she cannot accept is unknown recovery.

## Observability also serves to know when not to turn on a machine

With on-demand nodes, observability isn't just a pretty dashboard. It helps you decide whether it's worth activating extra capacity.

I would follow the main node:

* Sustained CPU and memory, not just spikes;
* free space on persistent volumes;
* health of permanent services;
* age and result of the last backup;
* number of pending jobs due to lack of node `dev`;
* time between turning on a node and it being ready to receive work.

These metrics show two different things. The first is whether the master node is healthy. The second is whether he shouldn't already be taking on development work that deserves another host.

For example, a pending job is not necessarily a failure. It may mean that the policy is working: the environment only uses development resources when an appropriate node is available. The failure would be to leave the job stopped without a clear way to request capacity or without communicating the reason to whoever started it.

## Starting with the main node reduced project risk

Another benefit of asymmetric design is that it allows for incremental delivery.

I didn't need to wait for three hosts, distributed storage, and full automation to get started. The first step was to get the master node working with permanent services, local volumes, basic observability, and backup. Only then would development nodes enter the wake-on-LAN, infrastructure-as-code, and ephemeral environments flow.

This sequence makes the project testable in stages:

| Step | Question she answers |
| --- | --- |
| Main node | Are essential services still operable and recoverable? |
| Backup and Restore | Can I recover data, and not just generate backup files? |
| First development node | Can I create, use and destroy an environment on demand? |
| Second development node | Does additional capacity improve work without complicating operations? |

The entry point is not the available hardware. It is the first service that needs to remain useful every day.

## When this model stops making sense

I would change the architecture if persistent services had a much lower downtime requirement, if more people depended on them on an ongoing basis, or if data could not be recovered within an acceptable window.

I would also reconsider splitting if the development nodes were on almost all the time. In this case, the savings disappear and it may be better to distribute capacity, review the storage or evolve to another cluster model.

Practical signs to reevaluate are:

* restores take too long for the impact of a failure;
* main node operating close to limit for long periods;
* development tasks awaiting capacity frequently;
* data that needs to be accessible on more than one host at the same time;
* main node maintenance causing unacceptable outages.

There is no merit in maintaining a small architecture when the problem has grown. The merit lies in knowing which assumption is no longer true.
