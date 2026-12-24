# Versioning means creating checkpoints

Published: 2026-10-01
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/versioning-means-creating-checkpoints/
Language: en
Portuguese original: https://www.gpupo.com/posts/versionar-e-criar-checkpoints/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: AI Agents, Git, Versioning, Documentation

---

When I started explaining versioning to a team building their first AI agents, I used a simple analogy: **video game checkpoint**.

You've reached an important point, save and continue. If something goes wrong later, there is a known state to return to.

Versioning fulfills this role. The analogy has an important limit: in Git, the checkpoint does not appear alone. Someone needs to choose what will be recorded and create a commit.

With AI agents, this habit has become even more important. An agent can change prompts, `AGENTS.md`, templates, scripts and many other files quickly. This speeds up the work, but also makes it easy to lose a state that was working.

The question appears early:

> **Yesterday it worked. What changed?**

Without a previous version recorded, an investigation begins. With it, we can compare the current state with a point that had already been validated.

<figure class="editorial-photo">
  <img src="/assets/images/versionar-e-criar-checkpoints.png" alt="Hand-drawn schematic shows versions of packages A and B composing a known state of a stack." width="802" height="593" loading="lazy" decoding="async">
  <figcaption>A checkpoint can record which versions of components formed a known state of the project.</figcaption>
</figure>

## Git records checkpoints

The main tool for this is [Git](https://git-scm.com/). It is a version control system that records changes to files. Git is not GitHub: [GitHub is a platform based on Git](https://docs.github.com/pt/get-started/start-your-journey/what-is-github), capable of hosting repositories and adding collaboration features. You can use Git locally without publishing the project to GitHub.

In the analogy, each **commit** is a checkpoint. After preparing the repository, a minimum cycle might be:

```bash
git status
git add AGENTS.md templates/ scripts/
git commit -m "Preserva primeiro fluxo funcional do agente"
```

`git status` shows what has changed. `git add` selects the files that will be part of the checkpoint. `git commit` records that set of changes in history.

This is how a timeline is formed:

```text
checkpoint validado
   ↓
mudanças
   ↓
checkpoint validado
   ↓
mudanças
   ↓
checkpoint validado
```

If any results get worse, I can inspect the difference and recover a previous state. Git doesn't decide whether the checkpoint was good; it preserves what has been recorded. Therefore, it is worth noting in the commit what worked and how it was verified.

## It's not just for code

In projects with agents, we can version:

- `AGENTS.md`;
- prompts;
- skills;
- templates;
- rules;
- documentation;
- HTML;
- scripts and settings.

These are files that transform a generic model into an agent adapted to the project. When they change, behavior can also change. Keeping them in the same history helps you compare not just the code, but the context that guided each execution.

## Commit and version are not the same thing

Every state worth preserving can become a commit. This does not mean that every commit needs to be assigned a version number.

When a checkpoint will be distributed, deployed, or used by another project, we can mark it as a release. If there is a clear compatibility contract, a possible convention is [Semantic Versioning](https://semver.org/lang/pt-BR/):

```text
MAJOR.MINOR.PATCH

2.4.1
```

**PATCH** indicates a supported patch:

```text
2.4.0 → 2.4.1
```

**MINOR** adds a capability while maintaining compatibility with the existing contract:

```text
2.4.1 → 2.5.0
```

**MAJOR** indicates an incompatible change to this contract:

```text
2.5.0 → 3.0.0
```

For an agent, this contract might include the input and output format, the available commands, the structure of a template, or a behavior that other components depend on. Without defining what needs to remain compatible, numbers communicate little.

During initial development, Semantic Versioning reserves the `0.y.z` series for an API that is still unstable:

```text
0.1.0
0.2.0
0.2.1
...
1.0.0
```

In this system, `1.0.0` defines the first public API. This does not mean that the project was error-free; This means that there is a contract that future versions must consider.

## Session is temporary, project is persistent

There is also an important consequence for working with AI agents.

The session is temporary. It ends, can be summarized and should not be the sole guardian of an important decision. If a rule needs to guide the next work, it needs to get out of the conversation and into the project.

```text
AGENTS.md
skills/
templates/
docs/
output/
```

Not every result generated needs to go into Git, and secrets should not be registered. But rules, decisions and outputs that require auditing can become files and become part of the history.

The distinction is simple:

```text
sessão → temporária

projeto versionado → fonte persistente
```

## The first habit

You don't need to learn all of Git to get started. The first habit already greatly reduces the risk:

> **When I reach a state worth preserving, I make a
> checkpoint.**

A checkpoint is most useful when its message helps you recognize what was working at that time and how it was verified.

AI has made it very cheap to change things. Git makes it cheap to compare these changes and get back to a known point. What was never recorded, however, has no checkpoint to return to.
