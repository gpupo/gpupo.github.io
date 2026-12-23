# A Skill is much less magical than it seems

Published: 2026-10-01
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/a-skill-is-much-less-magical-than-it-seems/
Language: en
Portuguese original: https://www.gpupo.com/posts/uma-skill-e-muito-menos-magica-do-que-parece/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: AI Agents, Skills, Context management, Documentation

---

When we start working with AI agents, a new word quickly appears: **Skill**.

<figure class="editorial-photo">
  <img src="/assets/images/uma-skill-e-muito-menos-magica-do-que-parece/toolbox.webp" alt="Black tool chests on wheels, one with its lid raised." width="1280" height="853" loading="lazy" decoding="async">
  <figcaption>Tool storage on a construction site. 5Diraptor / <a href="https://commons.wikimedia.org/wiki/File:%22site_toolbox_Armorgard_TuffBank_London_construction_site_20_November_2019.jpg%22.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Uncropped WebP copy.</figcaption>
</figure>

There are repositories, catalogs and packages with dozens of them. The language around the concept can make it seem like we are dealing with some very sophisticated component.

It's worth clearing some of the smoke.

As a mental model, a Skill is something simple:

**an instruction organized so it can be reused.**

In the implementation described by [official OpenAI documentation](https://developers.openai.com/api/docs/guides/tools-skills), a Skill is a directory anchored by a `SKILL.md` file. This directory can only contain instructions, but can also include references, scripts, and templates. So it can be bigger than a prompt, although it remains less mysterious than the name suggests.

## A simple example

Imagine that several agents from a company need to consult the same CRM.

Everyone needs to know:

- where to look;
- which fields matter;
- how to interpret certain information;
- which rules they must respect;
- what they can or cannot change.

One option would be to repeat these instructions within each `AGENTS.md`:

```text
agente-comercial
    └── instruções para consultar CRM

agente-documentos
    └── instruções para consultar CRM

agente-pos-venda
    └── instruções para consultar CRM
```

It works. But now we have three copies of the same thing. When the rule changes, we need to remember to change all three.

This is where a Skill starts to make sense:

```text
skills/
└── consultar-crm/
    ├── SKILL.md
    ├── references/
    │   └── campos-do-crm.md
    └── scripts/
        └── consultar-cliente.sh
```

Not every Skill needs these additional folders. If the statement is sufficient, the directory can only contain `SKILL.md`:

```markdown
---
name: consultar-crm
description: Consulte dados comerciais no CRM quando a tarefa depender do histórico de um cliente.
---

Use o identificador do cliente informado na tarefa.

Consulte apenas os campos necessários para responder à solicitação.

Não altere registros sem autorização explícita.

Informe quando um dado não estiver disponível ou estiver desatualizado.
```

Name and description help the agent recognize **what the capability does and when to consider it**. The body contains the complete instructions.

Agents that need this capacity start to reuse the same source. This is composition.

## Skill is not the tool

In the CRM example, the Skill does not create access to the system. The agent still needs a tool, API, or connection that can query the data, as well as the appropriate credentials and permissions.

The separation looks like this:

```text
Skill
→ quando e como executar o trabalho

ferramenta ou API
→ consultar ou alterar o sistema

permissões
→ limitar aquilo que pode ser feito
```

This distinction matters especially for write operations. A phrase like “do not change records without authorization” helps guide the agent, but a critical operation should also be protected by the tool itself or by an approval flow. Instruction does not replace access control.

A Skill is also not an independent agent. It offers a capability that the agent can use within a larger job. This difference is discussed in more detail in [AI Skills are reusable flows, not agents](/en/tech/ai-skills-are-reusable-flows-not-agents/).

## Skill is a way of reusing knowledge

We can have Skills like:

```text
consultar-crm
gerar-documento
validar-documento
versionar-projeto
fazer-handoff
comparar-propostas
```

A capability can be used by multiple agents without each agent maintaining an independent copy of the instructions.

This looks like something we've done in software for decades: find a coherent responsibility, give it a name, define its interface, and go on to build bigger things around it.

The analogy has a limit. Skills are not necessarily deterministic functions. The model still interprets the instructions, and the result may vary. Reusing a Skill reduces duplication; does not, by itself, guarantee that all runs will be equal.

## Upload when needed

Skills also help control context.

Imagine a `AGENTS.md` containing absolutely everything an agent might need to know:

- generate documents;
- consult CRM;
- analyze spreadsheets;
- write minutes;
- produce PDFs;
- version files;
- check contracts;
- do research.

For a specific task, he may just need to consult the CRM. Placing all the detailed instructions in the main context increases the volume that needs to be considered even when most of it does not apply.

In the implementation documented by OpenAI, the agent first sees the name, description and path of the available Skills. When you choose one of them, it reads `SKILL.md` and the necessary support files. It's a way of progressively revealing details:

```text
consultar-crm
→ use quando a tarefa exigir o histórico comercial de um cliente
→ carregue as instruções completas quando a capacidade for necessária
```

This mechanism can improve two things at the same time: **reuse and focus**.

This doesn't mean that less context is always better. Too little context can omit a decisive rule. The goal is to keep in permanent context what is valid for the entire work and load specialized details when they become relevant.

## When to turn something into a Skill?

A good question is:

> **Am I teaching this again?**

If the answer is yes, perhaps there is a Skill waiting to be created.

I would also look for other signs:

- there is a recognizable situation that should activate the capability;
- instructions produce an identifiable result;
- there are rules, examples or templates that need to stay together;
- more than one agent or project can reuse the procedure;
- the capacity changes at a different pace than the agent's general rules.

Another situation arises when `AGENTS.md` starts to grow too much. There are fundamental sections for any task in that project. Those should probably stay there. Others are only imported occasionally and can be mined.

A possible separation:

```text
AGENTS.md
→ responsabilidade, limites e regras permanentes do projeto

skills/
→ capacidades específicas usadas quando necessário
```

This border is not universal. If a rule needs to be obeyed in every task, hiding it in an optional Skill increases the risk of it not being loaded. In this case, [`AGENTS.md`](/en/tech/how-agents-md-guides-agents-within-a-repository/) remains a more suitable place.

## Skills can also evolve

Once a capability has been separated, it no longer belongs exclusively to one agent. It can be improved once and reused in multiple places.

```text
              consultar-crm
              /     |     \
             /      |      \
       comercial documentos pós-venda
```

Learning is no longer tied to the place where it happened and becomes a reusable piece. This advantage also creates a liability: a change in Skill can affect multiple consumers.

Therefore, I would version these changes and test the flows that depend on it. A centralized change is easier to distribute, but it also centralizes the risk of regression.

## A Skill needs to be reviewed

The simple format does not make a Skill harmless. Your instructions can influence planning, tool use, and command execution. If there are scripts, they can execute code in the environment when they are triggered.

The OpenAI documentation recommends treating Skills as privileged instructions and reviewing third-party packages before making them available to the agent. I would apply the same caution as for a dependency:

- understand where it came from;
- read `SKILL.md`;
- inspect scripts and references;
- check what tools and data it can reach;
- limit destructive or writing actions;
- test with representative inputs.

A large catalog is not automatically an advantage. The origin and quality of capabilities matter more than the quantity installed.

## Don't turn everything into a Skill

There is also the opposite exaggeration.

If we create a Skill for every small instruction, we just replace a large file with hundreds of directories that are difficult to understand, discover and maintain.

The goal is not to maximize the number of Skills. It's about finding capabilities with **coherence, a recognizable trigger and potential for reuse**.

After this separation, it still remains to decide how much detail to put in the instructions. In [AI Skills for GPT-5.6 Sol: Less Instruction, More Contract](/en/tech/ai-skills-for-gpt-5-6-sol-fewer-instructions-a-clearer-contract/), I show how I've been revising older Skills to preserve constraints and completion criteria without micromanaging every step.

## Less magic, more engineering

The interesting part of Skills is not some intelligence hidden within them. It's in the organization.

We took an instruction that worked. We give it a name. We explain when it should be used. We gather the necessary resources. We separate it from the rest of the context. And we started reusing it.

Instead of imagining Skills as special powers installed in the agent, I prefer a less exciting description:

> **Skills are operational knowledge packaged for reuse.**

It's precisely when the concept seems less magical that it starts to become more useful.
