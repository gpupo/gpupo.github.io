# In projects with agents, the spec is the artifact that remains

Published: 2026-01-19
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/in-projects-with-agents-the-spec-is-the-artifact-that-remains/
Language: en
Portuguese original: https://www.gpupo.com/artigos/spec-artefato-duravel-projetos-agentes/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: AI, Agents, Development, Specification, Software Engineering

---

An agent can open a repository, propose an architecture, change dozens of files and run tests in a short time. The problem appears in the next session: someone asks why a decision was made, what behavior was expected, or whether a subsequent change still respects the initial objective.

<figure class="editorial-photo">
  <img src="/assets/images/spec-artefato-duravel-projetos-agentes/technical-drawing.webp" alt="A drafter uses a ruler to draw lines on a drafting board." width="421" height="621" loading="lazy" decoding="async">
  <figcaption>Preparing a technical drawing by hand. Bureau of Labor Statistics / <a href="https://commons.wikimedia.org/wiki/File:Drafter_at_work.jpg">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:Drafter_at_work.jpg#Licensing">public domain</a>. Uncropped WebP copy.</figcaption>
</figure>

Conversation history rarely responds well. It is long, fragmented, and does not naturally participate in code review. A to-do list helps during implementation, but it gets old fast. The code shows what was delivered, not necessarily what should have been delivered.

Therefore, in projects with agents, I would treat the specification as the durable artifact of the functionality.

It is not a large prompt stored in Markdown. It is a versioned record of the problem, expected behavior, limits and criteria that allow us to say whether the result is correct. Plans and tasks can be reworked as we learn. The spec needs to continue explaining the intent.

## Agent speeds up execution and exposes missing context

Before agents, a vague request also created rework. But speed was limited by implementation time. Now an ambiguous instruction can quickly turn into a big, plausible, and difficult-to-review change.

Consider a request like this:

> Add data export for the client.

It leaves important questions unanswered:

* what data can be exported?
* who can request export?
* is the file immediate or asynchronous?
* what format is needed?
* is there personal data that should be deleted?
* how does the user know that the operation has finished?
* what characterizes a correct export?

An experienced developer might spot those gaps in a conversation with the team. An agent might ask the same questions or simply make assumptions and move on. The more freedom the agent has to edit files, run commands and open pull requests, the more it helps to spell out those decisions up front.

## The spec records intent; the other artifacts have different functions

I would separate four things that often end up mixed together in a single document.

| Artifact | Question that answers | How long should it last |
| --- | --- | --- |
| Repository rules | How to work safely on this project? | As long as the project exists |
| Functionality Spec | What needs to change and how do you know if it worked? | As long as the functionality exists |
| Technical plan | Which approach meets the spec right now? | Until the approach changes |
| Tasks | What is the current execution sequence? | Until implementation ends |

Repository rules can be in `AGENTS.md`, `CONTRIBUTING.md` or equivalent document. This includes build and test commands, directory organization, conventions, operational limits and security rules.

The spec is specific to a feature. It describes the problem, who is affected, the flows, the acceptance criteria, what was out of scope and the decisions that still need to be made.

The plan is technical and deliberately reviewable. You can compare two approaches, list files that are likely to change, and explain a migration. The to-do list breaks the plan down into small, checkable units.

This separation avoids two extremes: using a spec that is too abstract to guide the work or turning the spec itself into an implementation journal that is impossible to maintain.

## A small spec needs to remove ambiguity, not words

“Minimal” does not mean “short at any cost”. A one-page spec may be enough for a localized change. A payment integration or data migration may require more details.

The correct size depends on the number of decisions that cannot be delegated to chance.

To start, I would use this structure:

```markdown
# Exportação mensal de dados

## Problema
Administradores precisam obter os registros de um período sem acesso direto ao banco.

## Resultado esperado
Um administrador autenticado solicita uma exportação mensal e recebe um arquivo CSV
com os campos permitidos para seu perfil.

## Fora do escopo
- Não criar relatórios com filtros arbitrários.
- Não alterar os dados de origem.

## Cenários de aceitação
1. Um administrador escolhe um mês concluído e inicia a exportação.
2. O arquivo contém apenas registros pertencentes à sua organização.
3. Campos sensíveis definidos pela política não aparecem no arquivo.
4. Uma solicitação sem permissão recebe erro de autorização.
5. Falhas geram um status compreensível e não deixam arquivo parcial disponível.

## Limites
- Sempre: registrar a solicitação e executar os testes relevantes.
- Perguntar antes: adicionar dependência ou mudar o esquema do banco.
- Nunca: incluir segredos, dados de outra organização ou arquivos gerados no Git.
```

This example does not choose a queue, framework, CSV library, or storage service. These are plan decisions. The spec fixes the behavior that the implementation needs to preserve, even if the technology changes later.

## Acceptance criteria is a review interface

The most useful point of the spec is the acceptance criteria. They bridge the gap between a product intent and objective verification.

For each criterion, I would try to identify one piece of evidence:

| Criterion | Expected evidence |
| --- | --- |
| Authorized user exports their data | integration testing or documented manual testing |
| Data from another organization does not appear | data isolation test |
| Prohibited fields are not exported | assertion about columns and content |
| Authorization error is handled | permission test and expected response |
| Failure does not leave result incomplete | error flow testing and cleanup |

The agent can generate part of the tests, but the team still needs to decide whether the evidence truly represents the risk. A test that merely confirms that the route returned HTTP 200 does not prove that the export respects isolation between organizations.

This is an important difference between “the code executes” and “the functionality meets what was requested”.

## Repository rules prevent every task from starting over from scratch

A spec should not carry all the commands, conventions and risks of the project. If you do this, each feature duplicates context and increases the chance of becoming outdated.

I would keep stable rules close to the code. A lean `AGENTS.md` can tell the agent:

```markdown
## Comandos
- Teste rápido: `uv run pytest tests/unit -q`
- Teste completo: `uv run pytest`
- Verificação de estilo: `uv run ruff check .`

## Estrutura
- Código da aplicação: `src/`
- Testes: `tests/`
- Migrações: `migrations/`

## Limites
- Nunca ler ou editar arquivos `.env`.
- Perguntar antes de criar uma migração.
- Não modificar configurações de produção.
```

The examples need to be real. An invented command or an overly generic rule only produces a semblance of governance.

GitHub recommends that guidance for agents covers commands, tests, project structure, code style, Git flow, and limits. This set is useful because it answers the most frequently asked operational questions without requiring each prompt to repeat the repository's history. [GitHub's survey of files `AGENTS.md`](https://github.blog/ai-and-ml/github-copilot/how-to-write-a-great-agents-md-lessons-from-over-2500-repositories/) details these elements.

## Planning in reading mode avoids premature changes

After approving the spec, I would ask the agent to explore the repository without changing files and produce a technical plan.

A useful plan should indicate:

* which modules probably need to change;
* which API contracts, tables or events are affected;
* what dependencies and risks exist;
* how the acceptance criteria will be tested;
* which decisions still require human approval;
* how to revert the change if necessary.

This step is especially important in existing codebases. The agent may discover that the export already has a reusable authorization mechanism, that there is a default queue for long operations, or that the data model does not allow distinguishing organizations as the spec assumed.

It's better to fix the spec or plan at this point than to accept a large diff and find out on review that the implementation solved a different problem.

Specification-driven development tools typically organize the flow into `spec → plan → tasks → implement`, with additional clarification and analysis steps when functionality has relevant ambiguity. [The GitHub Spec Kit documentation](https://github.github.com/spec-kit/) describes this model and the artifacts that power each phase.

## Tasks should be disposable but trackable

A to-do list is used to turn a plan into reviewable work. It does not need to be the historical source of the functionality.

A good task has limited scope, clear dependencies, and a form of validation. Instead of:

```text
Implementar exportação de dados
```

I would prefer something like:

```text
1. Adicionar política que autoriza exportação por organização.
2. Criar serviço que seleciona apenas campos permitidos.
3. Expor requisição assíncrona e estado da exportação.
4. Cobrir isolamento entre organizações com teste de integração.
5. Cobrir falha de geração sem deixar arquivo disponível.
```

This helps distribute work between agents or people without losing order of dependencies. It also allows you to stop execution after a step and review before increasing the change surface.

When the plan changes, I would regenerate the tasks. Trying to maintain an old list just to preserve history often creates instructions that describe an implementation that no longer exists.

## The cycle ends with reconciliation, not the last green test

After implementing, I would review in two directions.

First: do the code, tests and observability meet the spec criteria?

Second: does the spec still describe the behavior that was left in the repository?

Sometimes the implementation reveals a legitimate limitation. The export may need to be asynchronous because the data volume is larger than anticipated. Maybe the CSV format is not enough. If the decision has changed, the spec must be updated before the merge or the implementation must be adjusted to return to what was agreed.

What I would avoid is letting the two diverge silently. In the next change, the agent will have access to a wrong spec and will be able to reconstruct a behavior that the team has already abandoned.

A simple review might use this table:

| Question | Expected result |
| --- | --- |
| Does each acceptance criterion have evidence? | links to tests, logs or manual validation |
| Was any behavior delivered not in the spec? | remove, justify or update the spec |
| Have any spec requirements remained unimplemented? | fix before merge or record explicit decision |
| Were limits respected? | no changes prohibited or secrets included |
| Does the next person understand why the change exists? | spec and technical decision accessible in the repository |

## Where this process often fails

The first mistake is replacing the spec with a gigantic prompt. Too much context does not equal useful context. The agent needs to receive the relevant parts for the current task, with a clear hierarchy between standing rules, requirements and plan.

The second mistake is writing a spec that only names technologies. “Use queue X, database Y and framework Z” may guide implementation, but it leaves two questions open. What problem does this solve for the user? How will we evaluate the result? I’d put the technology choices in the plan and describe the expected behavior and limits in the spec.

The third is to ignore the spec after the first merge. If the document does not follow the actual decisions, it becomes a more dangerous source of errors than the absence of documentation.

The fourth is to apply the full process to trivial changes. Renaming an internal field or correcting text does not require the same ceremony as a permission, payment, or data change. The process needs to be proportional to the risk and reversibility of the change.

## A starting point for the next feature

I would start with a single feature that involves some real ambiguity. Before asking for implementation, I would respond in writing:

1. What problem will be solved and for whom?
2. What can the user do when the feature is ready?
3. Which cases are not part of this delivery?
4. How will the behavior be demonstrated to be correct?
5. What changes require approval before taking place?
6. What files, data or environments can the agent never touch?

This cycle of requirements, design, specification, testing and validation also structures the [BP STRAT Spec-Driven Development training](https://www.bpstrat.com.br/servicos/treinamentos/sdd.html).

After that, the agent can transform the spec into a plan and tasks. The team reviews the points that require decision. The implementation stops depending on the memory of the conversation and starts depending on an artifact that remains in the repository.
