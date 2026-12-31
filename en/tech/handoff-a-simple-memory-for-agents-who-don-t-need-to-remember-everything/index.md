# Handoff: a simple memory for agents who don't need to remember everything

Published: 2026-10-01
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/handoff-a-simple-memory-for-agents-who-don-t-need-to-remember-everything/
Language: en
Portuguese original: https://www.gpupo.com/posts/handoff-memoria-simples-para-agentes/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: AI Agents, Context management, Handoff, Documentation, AGENTS.md

---

There's a common temptation when we start working with AI agents: trying to make them **remember everything**.

<figure class="editorial-photo">
  <img src="/assets/images/handoff-memoria-simples-para-agentes/relay-race.webp" alt="Runners pass rows of flags near the finish line of a relay." width="839" height="823" loading="lazy" decoding="async">
  <figcaption>The British team at the 2008 World Orienteering Championships. Pernak1, edited by Una Smith / <a href="https://commons.wikimedia.org/wiki/File:Gold_Relay_UK_WOC_2008-crop.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Uncropped WebP copy.</figcaption>
</figure>

The entire conversation. All decisions. All the details. Everything that happened yesterday.

For most jobs, I don't need to rebuild every step. I need to know what the goal was, where the work stopped and what to do next.

That's where **handoff** comes in.

## Pass the baton

Handoff is the transition of a job between shifts. One person finishes their part and another takes over. Before leaving, she records:

- what was done;
- what was pending;
- what decisions were made;
- where the files are;
- which checks have already been carried out;
- what should be the next step.

With agents, it works the same way.

Instead of relying indefinitely on one long session, we wrap up at a coherent point and create a short walkthrough document.

```text
sessão 1
   ↓
handoff.md
   ↓
sessão 2
```

The next session does not need to reconstruct the entire story. You need enough context to continue and references that allow you to verify this context in the project.

## Sessions grow

As we work with an agent, the session accumulates prompts, responses, files, decisions, attempts, and corrections. This context has costs and limits.

Some systems can compress it. In OpenAI's Responses API, for example, [compression](https://developers.openai.com/api/docs/guides/compaction) carries a reduced state with information from previous turns to the next window. The documentation itself says that this state is opaque and not intended for human reading.

This helps maintain a long interaction, but solves a different problem. Compression preserves context for the system to continue. The handoff records, in a legible and deliberate way, what the next person or session needs to check.

That's why I started to prefer an explicit practice:

> **When I reach a balance point, I handoff.**

I record the current state and can begin another session without treating the previous conversation as the only source of continuity.

## A handoff can be simple

No special platform is required. A Markdown file already solves a lot:

```markdown
# Handoff

Atualizado em: 2026-10-01

## Objetivo
Gerar a nova versão da proposta comercial.

## O que foi feito
- dados técnicos consolidados;
- template escolhido;
- primeira versão do HTML gerada.

## Decisões
- usar o template B;
- manter valores na moeda original;
- não incluir opcionais ainda.

## Verificações
- HTML aberto e revisado no navegador;
- valores comparados com dados/equalizacao.md.

## Pendências
- validar prazo;
- revisar condições comerciais;
- gerar PDF.

## Próximo passo
Confirmar o prazo com a área comercial antes de gerar o PDF.

## Arquivos
- output/proposta-v03.html
- dados/equalizacao.md
```

The next day, another session reads this file, checks if the paths still exist and continues.

An update date helps detect an old handoff. In projects with parallel changes, it can also be useful to record the branch or commit used as a reference. The document remains short, but it no longer depends on an implicit state of the repository.

## Handoff is not full memory

This distinction is important. The handoff does not try to save everything. It preserves **what is necessary for continuity**.

It's the difference between giving someone hundreds of pages of conversation or saying:

> I got this far.<br>
> These decisions have already been made.<br>
> These are the files.<br>
> This remains to be done.

For many jobs, this is sufficient. It is not enough when we need to reconstruct the entire sequence of changes, demonstrate formal approval or audit each action. In these cases, the handoff should point to Git history, decision records, tickets, logs, or other appropriate artifacts.

`handoff.md` describes the present state. The [versioning preserves the](/en/tech/versioning-means-creating-checkpoints/) checkpoints that got us there.

## Permanent knowledge resides elsewhere

The handoff also does not replace the agent base.

If we discover a permanent rule while working, it should probably go to [`AGENTS.md`](/en/tech/how-agents-md-guides-agents-within-a-repository/). If we discover a reusable procedure, perhaps it should become a skill. If we produce a good example, it can remain among the reference artifacts.

A useful separation is:

```text
AGENTS.md
→ como trabalhar

skills/
→ como executar capacidades específicas

knowledge/
→ o que precisa ser conhecido

handoff.md
→ onde paramos
```

The handoff records the state of the work, not all of the agent's knowledge. If a rule remains valid after the task ends, hiding it in the handoff makes that rule difficult to find again.

## Keep handoff reliable

A handoff can fail even if it is well written. This happens when it becomes outdated, mentions files that no longer exist, or declares a check that was never performed as complete.

Before closing the session, I would check four things:

1. the paths mentioned exist;
2. decisions are separated from suggestions not yet approved;
3. checks carried out are separated from those still missing;
4. the next step can be started without re-reading the entire conversation.

It also wouldn't turn `handoff.md` into a cumulative journal. When an issue is resolved, the status must be updated. If history is important, he already has better places to live.

## This allows you to discard sessions

When there is a reliable handoff, the session is no longer a precious asset.

We can close it, open another one, change models, resume work tomorrow or pass the task on to someone else. This portability has limits: different models and tools may interpret instructions in different ways. Still, a readable and verifiable state reduces dependency on a specific conversation.

This practice complements the idea that [every agent wakes up with amnesia](/en/tech/every-agent-wakes-up-with-amnesia/). We don't need to prevent amnesia. We need to leave the project ready to continue despite it.

## A small memory can be better

There are projects that require more sophisticated memory mechanisms. An agent that follows relationships for months, serves many people or needs to retrieve thousands of facts should not rely solely on a Markdown file.

For jobs with a recognizable beginning, current state, and next step, I would start with the simplest solution:

**persist what matters and pass the baton.**

The objective is not to make the agent remember everything. It's making sure he knows **where we are and where we need to go**.

Sometimes a good memory isn't the one that holds everything. It is the one that records what is necessary and makes clear what can be forgotten.
