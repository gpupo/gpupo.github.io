# PRD.md: how to give product context to AI agents

Published: 2026-08-06
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/prd-md-how-to-give-product-context-to-ai-agents/
Language: en
Portuguese original: https://www.gpupo.com/artigos/prd-md-contexto-produto-agentes-ia/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Documentation for agents, Product, AI Agents, Artificial intelligence, Development, Documentation

---

An agent can write correct code and still build the wrong product.

<figure class="editorial-photo">
  <img src="/assets/images/prd-md-contexto-produto-agentes-ia/floor-plan.webp" alt="A floor plan shows room dimensions, partitions, and doors." width="842" height="569" loading="lazy" decoding="async">
  <figcaption>A residential floor plan as an example of a design specification. Boereck / <a href="https://commons.wikimedia.org/wiki/File:Sample_Floorplan.jpg">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:Sample_Floorplan.jpg#Licensing">public domain</a>. Uncropped WebP copy.</figcaption>
</figure>

This happens when he is given a task like “add a screen to export reports” but does not know the decisions that produced that task. Who needs to export? For what use? What data can leave the system? What is out of scope? How to check if the change solved the problem?

Without these answers, the agent needs to fill in the gaps. You can include PDF when CSV would suffice, create unnecessary schedules or ignore active filters. Each choice can be technically defensible and, at the same time, incompatible with the product.

A `PRD.md` kept close to the code is a way to make this context queryable during implementation. In this article, I use the name for a product requirements document in Markdown. What matters is recording the intention and limits of the change before asking the agent to execute it.

## The task shows the output; the PRD explains the decision

Compare these two instructions:

> Implement email authentication.

and:

> We need to reduce access friction for occasional users. We don't want to manage passwords. Login must use a temporary link sent via email and expire after the period defined by the product.

The first allows registration with a password, password recovery, social authentication and other adjacent decisions. The second restricts the solution space: it informs the problem, the audience and a product choice that the implementation needs to preserve.

`PRD.md` fulfills this role when it answers at least these questions:

* what situation needs to change;
* who is affected by it;
* what result is expected;
* which behaviors are mandatory;
* what will not be done now;
* what restrictions change the solution;
* how the work will be accepted;
* which decisions remain open.

He doesn't need to anticipate every technical detail. It needs to reduce the product decisions that the agent would have to invent.

## A minimum PRD for a small change

The size of the document must match the risk, ambiguity, and impact of the change. A table export might start with something like this:

```md
# Exportação CSV

## Problema

Usuários copiam manualmente os dados da tabela para planilhas antes
das reuniões semanais. A cópia perde os filtros aplicados na tela.

## Objetivo

Permitir que o usuário exporte os mesmos dados que está visualizando,
sem reconstruir os filtros na planilha.

## Requisitos

- Exportar todas as linhas que correspondam aos filtros ativos.
- Gerar o arquivo em CSV com codificação UTF-8.
- Preservar a ordem visível das colunas.
- Usar o fuso horário atual na representação de datas.

## Fora do escopo

- Exportações agendadas.
- Seleção personalizada de colunas.
- Envio do arquivo por e-mail.
- Exportação em PDF.

## Critérios de aceitação

- O arquivo baixado corresponde aos filtros ativos.
- Caracteres acentuados abrem corretamente nos aplicativos de
  planilha adotados pelo time.
- Uma consulta sem resultados gera um arquivo apenas com o cabeçalho.

## Questões em aberto

- Registros arquivados devem aparecer quando o filtro não os exclui?
```

The example still leaves an open decision. This is preferable to hiding it and allowing the agent to choose without realizing they are making a product decision.

There is also no success metrics section. For a small change, perhaps the acceptance criteria are sufficient. If the objective includes reducing operational time, increasing adoption or reducing errors, the metric needs to appear with its measurement form. Otherwise, just don't invent it to complete the template.

## What each section prevents the agent from assuming

A larger PRD can include more details, but each section must respond to a concrete need.

| Section | Decision that makes explicit |
| --- | --- |
| Context | Where the functionality fits and under what conditions it will be used |
| Problem | What is happening today and why it is worth changing |
| Users | Who carries out the action and who is affected by it |
| Objective | What change in behavior or result is expected |
| Out of scope | Which related features do not belong to the delivery |
| Functional requirements | What behaviors can be observed |
| Non-functional requirements | What security, privacy, accessibility, performance, or operational limits matter |
| Main stream | How actions connect from beginning to result |
| Error cases | Which faults need defined behavior |
| Acceptance criteria | How Implementation, Testing, and Review Will Verify Delivery |
| Success metrics | How the team will evaluate whether the change was useful once delivered |
| Open questions | Where a human decision is still needed |

Not every functionality needs all of these sections. Filling in a field with generic language just to keep the document complete creates volume, not context.

“Intuitive interface”, “high performance” and “scalable solution”, for example, do not offer verifiable criteria. If the response time changes the use of the product, record the limit and measurement conditions. If there is no decided limit, make the issue visible rather than choosing an arbitrary number.

## Non-objectives function as execution limits

Agents are able to implement adjacent resources because they seem coherent with the task. In an incident diagnostics functionality, recording the cause and next action can suggest a complete flow of post-mortems, automatic execution of fixes, and publishing of reports to customers.

These resources may be useful at another time. If they are not part of the current decision, they should appear as non-objective:

```md
## Fora do escopo

- Substituir a plataforma atual de tickets.
- Criar um fluxo completo de post-mortem.
- Executar ações de correção automaticamente.
- Publicar relatórios de incidente para clientes.
```

This list is not just for planning a deadline. It helps the agent and reviewer recognize unintentional scope growth.

## The PRD needs to enter the agent flow

Before PRD, [AI Product Channel Opportunity Analysis](https://www.bpstrat.com.br/servicos/canal-do-produto-ia.html) covers an earlier step: mapping out where AI can take on work in the product and what risks, metrics, and controls need to go into the design.

Leaving the file in the repository does not guarantee that it will be consulted. The operational instruction can be in [`AGENTS.md`](/en/tech/how-agents-md-guides-agents-within-a-repository/):

```md
Antes de implementar ou modificar o comportamento do produto:

1. Leia o PRD relacionado à mudança.
2. Identifique o objetivo, os não objetivos e os critérios de aceitação.
3. Verifique se a solicitação está dentro do escopo aprovado.
4. Não adicione recursos adjacentes sem um requisito explícito.
5. Informe conflitos entre a tarefa, o produto atual e o PRD.
6. Preserve as regras de negócio que o PRD não altera.
7. Atualize os testes de acordo com os critérios de aceitação.
```

With this instruction, the document is no longer just a reference for human reading. He starts to participate in implementation and review.

In code review, the question also changes. In addition to checking technical quality, the reviewer can check whether the implementation respects the problem, limits, error cases and defined criteria. An out-of-scope feature stops seeming like a free improvement and becomes a disagreement that needs to be decided.

## PRD is not a technical specification

The PRD must preserve the intent of the product without preventing engineering from choosing the appropriate implementation.

This sentence determines a solution:

```md
Crie uma tabela PostgreSQL chamada `incident_diagnosis`, com chave
primária UUID, e exponha os dados por um endpoint REST.
```

A product formulation describes the required behavior:

```md
O sistema deve preservar cada diagnóstico enviado como um registro de
auditoria imutável, associado ao incidente e ao autor.
```

Bank, scheme and protocol can all belong to a technical specification. If one of these choices is already an approved product restriction, it can be referenced in the PRD, with the reason. The separation does not have to be rigid; needs to prevent an implementation preference from being confused with a user need.

A possible division of responsibilities is:

| Artifact | Main question |
| --- | --- |
| `README.md` | What is the project and how to execute it? |
| `AGENTS.md` | How should the agent work on this repository? |
| `PRD.md` | What problem does the product solve, for whom and within what limits? |
| `DESIGN.md` | What visual and interaction decisions should be preserved? |
| Technical specification | How will the system be changed? |
| ADR | Why was a relevant architectural decision made? |
| Runbook | How to operate and recover the system? |

This division is an organizational recommendation, not a mandatory taxonomy. A small product can maintain a single `PRD.md` at the root. A larger project might have an overview and documents by feature in `docs/product/`. The criterion is to allow the agent to find the relevant context without going through contradictory documents.

## Outdated documentation also produces wrong decisions

The main limit of this flow is the divergence between document and product. PRD loses value when the scope changes in a meeting, a rule appears only in the ticket, or the implementation changes behavior without updating the recorded decision.

Therefore, the document needs a change policy. An initial rule can determine its update when there is a change in:

* problem or target audience;
* approved scope;
* business rule;
* acceptance criteria;
* privacy or permission requirement;
* definition of success.

Implementation details that do not change product behavior do not require a PRD review.

AI can help organize interviews, tickets, existing rules, and previous decisions into a first draft. It can also point out gaps. Priority, scope and success criteria, however, remain decisions for which the team needs to take responsibility. Generating a well-structured document does not automatically validate its content.

To start, choose a feature with recurring ambiguity and record only problem, objective, out-of-scope, and acceptance criteria. Then, instruct the agent to read this file before the next change and note what decisions still needed to be made during implementation. These gaps indicate what is worth adding to the PRD; not the existence of a larger template.
