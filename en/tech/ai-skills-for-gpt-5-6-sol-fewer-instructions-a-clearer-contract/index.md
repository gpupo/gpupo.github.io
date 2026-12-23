# AI Skills for GPT-5.6 Sol: fewer instructions, a clearer contract

Published: 2026-08-10
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/ai-skills-for-gpt-5-6-sol-fewer-instructions-a-clearer-contract/
Language: en
Portuguese original: https://www.gpupo.com/artigos/ai-skills-para-gpt-5-6-sol-menos-instrucao-mais-contrato/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Artificial intelligence, AI Skills, GPT-5.6, Codex, AI Agents, Prompt Engineering

---

For a long time, writing a good AI Skill meant explaining a lot to the model. It was common to find files full of instructions such as:

<figure class="editorial-photo">
  <img src="/assets/images/ai-skills-para-gpt-5-6-sol-menos-instrucao-mais-contrato/checklist.webp" alt="A person outdoors holds up a printed checklist." width="862" height="1150" loading="lazy" decoding="async">
  <figcaption>A composting checklist, an example from outside software development. SuSanA Secretariat / <a href="https://commons.wikimedia.org/wiki/File:The_checklist_for_the_composting_%286881977059%29.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>. Uncropped WebP copy.</figcaption>
</figure>

```text
First analyze the repository.
Then identify the relevant files.
Make sure you understand the architecture.
Always preserve existing conventions.
Before changing anything...
After completing the task...
```

Previous models often needed more *scaffolding* to stay focused, follow a work sequence, or not forget an important constraint. With GPT-5.6 Sol, I started to notice that some of these skills have aged.

The problem is not just consuming more tokens. An overly detailed skill can dilute the priority of the few rules that really matter. Instead of guiding, he starts micromanaging.

[OpenAI's official guidance for GPT-5.6](https://developers.openai.com/api/docs/guides/latest-model) points in the same direction: the model can better infer intent from context, but it still needs to be given domain context, constraints, pass thresholds, and success criteria. In an internal sample of code agent reviews, leaner system prompts improved scores by about 10% to 15%, reduced total tokens by 41% to 66%, and cost by 33% to 67%. The documentation itself treats these numbers as directional and recommends validating the change in representative tasks.

For me, it is a criterion for reviewing what still needs to be made explicit.

## Old skills tried to teach the agent how to work

Many skills were written almost like small programs. They describe:

- which files to open first;
- in which order to analyze;
- what to think before acting;
- what to review later;
- what internal questions to ask;
- how to break down each step.

The result usually looks something like this:

```markdown
First inspect the repository structure.

Then read the README.

Then identify architecture files.

Make sure you understand the existing conventions.

Before creating new components, inspect similar existing components.

After implementation, verify that the changes follow the existing architecture.
```

None of this is necessarily wrong, but much of it is expected behavior from a competent agent. With Sol, I'd rather not try to program every mental step needed to solve the problem. I prefer to define the contract.

## From procedure to contract

A skill suitable for this model can be smaller without ceasing to be rigorous. Instead of explaining in detail how to analyze a design system, I can write:

```markdown
# Purpose

Maintain DESIGN.md as the visual memory of the product.

# When to use

Use when creating or materially changing the product UI.

# Requirements

DESIGN.md must capture:

- visual principles
- typography
- colors and tokens
- component conventions
- layout patterns
- interaction patterns
- intentional exceptions

# Behavior

Inspect the current product before modifying DESIGN.md.

Preserve existing decisions unless the implementation clearly supersedes them.

Prefer observed implementation over invented conventions.

# Output

Update DESIGN.md directly.

Keep it concise and useful to another coding agent.
```

The difference is to stop prescribing how the agent should think and define what needs to be true when he finishes.

## The framework I'm using

For new skills, I prefer this hierarchy:

```text
Purpose
↓
When to use
↓
Sources of truth
↓
Requirements
↓
Constraints
↓
Definition of done
```

Workflow only comes in when the order really matters. A bank migration, for example, may require:

```text
backup → migrate → validate → cleanup
```

In this case, the sequence is part of the safety of the operation. For tasks like analyzing architecture, creating a component or updating documentation, I usually don't need to prescribe each step.

## What happened when reviewing 25 skills

This idea is no longer just an editing hypothesis. We individually reviewed all 25 skills we used with GPT-5.6 Sol.

The main files went from 3,830 to 1,366 lines. This is approximately a 64% reduction in our skill set, not an expected reduction for any repository.

During the review, we removed repetitions, redundant examples, obvious procedures, and instructions that excessively controlled the model's reasoning. At the same time, we preserve:

- sources of truth;
- mandatory technologies;
- authorization limits;
- destructive actions and safety rules;
- ready settings.

We maintain orderly workflows only when sequence is important. Cases that remain include Nomad deploys, commits and tags, model training and changes with shadcn.

We also kept detailed technical references for Godot, shadcn, and PostgreSQL, because these APIs and operations are fragile enough to warrant specificity. In contrast, we removed redundant examples from the Obsidian skill.

The review also found a security issue: there were real credentials in the Wiki.js and Vaultwarden skills. They have been removed. This finding reinforced the criterion that a skill must be short, but cannot lose restrictions or security information to become shorter.

## What is still worth making explicit

Reducing a skill does not mean removing everything. Some instructions carry information that the model cannot reliably infer.

### Restrictions

```text
Do not modify generated files.
```

### Source of truth

```text
The implementation is the primary source of truth.
```

### Project-specific decisions

```text
Use shadcn/ui components instead of creating equivalent custom components.
```

### Definition of done

```text
The task is complete only when DESIGN.md reflects the implemented UI.
```

These rules are more valuable than generic guidance like:

```text
Carefully analyze the project before making changes.
```

I would also keep examples that codify a product requirement, fix a recurring bug, or avoid a known ambiguity. The cut must achieve repetition and generic procedure, not knowledge of the project.

## A simple rule

I have been using this heuristic:

> If I remove this instruction, a competent engineer would still know what
> do?

If the answer is yes, I test the skill without it. For example:

```text
Analyze the existing code carefully before making changes.
Make sure you understand the current architecture and conventions.
```

can turn:

```text
Preserve the repository's existing architecture and conventions.
```

Or disappear, depending on the context. The second version contains an objective restriction. The first describes expected behavior.

## The risk of too much instruction

Imagine a skill with 80 rules. Perhaps five are fundamental to the project and the rest are recommendations, generic procedures, examples and explanations. The model needs to distinguish what is essential from what is just guidance.

In my interpretation, a smaller skill may work better because it increases the signal-to-noise ratio:

```text
mais instrução ≠ mais controle
```

The limit of this rule appears when the order protects data, an action requires approval, a technology is mandatory or a project exception contradicts what the agent would infer. In these cases, brevity does not compensate for the loss of security or precision.

## Project context also needs a limit

Just ask:

```text
Analyze the entire repository before starting.
```

can lead the agent to explore much more than necessary. I prefer an instruction with sources, expected result and stopping criteria:

```markdown
Review the current project context before starting implementation work.

Build an accurate mental model of the project using the repository itself as the primary source of truth.

Inspect the relevant project context, including when available:

- README and project documentation
- AGENTS.md, CLAUDE.md, DESIGN.md, PRD.md, SPEC.md, ADRs, and similar context files
- repository structure
- configuration and dependency files
- existing implementation patterns
- tests and validation tooling
- recent changes when they materially help explain the current state

Determine:

- what the project does
- its current architecture
- important conventions and constraints
- the relevant domain model
- existing decisions that should be preserved
- the likely impact area of the requested work

Do not modify files during this review.

Avoid exhaustive repository exploration when the relevant context is already clear.

Treat implemented code and explicit project decisions as stronger evidence than assumptions or generic best practices.

After reviewing the context, proceed with the requested task using the project's existing architecture and conventions.

If you discover a material ambiguity, contradiction, or risk that affects the implementation, surface it before making an irreversible decision.
```

The most important part for me is:

```text
Avoid exhaustive repository exploration when the relevant context is already clear.
```

It creates a stopping criterion. "Understand the project" does not mean "read every file in the repository".

## A prompt to review old skills

I also started using the agent itself to modernize my skills:

```markdown
Review the existing AI skill for use with GPT-5.6 Sol.

Preserve the skill's intent, important constraints, sources of truth, and definition of done.

Identify and remove instructions that are unnecessarily verbose, repetitive, procedural, obvious, or that over-specify how the model should reason or execute the task.

Prefer declarative instructions that define:

- purpose
- when the skill applies
- sources of truth
- required outcomes
- constraints
- definition of done

Keep workflows only when execution order is materially important.

Preserve explicit rules for:

- safety or irreversible actions
- files or areas that must not be modified
- required technologies or conventions
- authoritative project sources
- non-obvious decisions
- output requirements

Consolidate duplicate or overlapping instructions.

Remove examples when the rule is already clear without them. Keep examples only when they prevent a likely ambiguity or recurring failure mode.

Do not add generic best practices unless they are necessary to the skill's specific purpose.

Prefer outcome-oriented instructions over step-by-step prompting.

The revised skill should be shorter, clearer, and easier for the model to prioritize without losing important behavior.

When finished, provide:

1. the revised skill
2. a brief summary of what was removed, consolidated, or preserved
3. any instruction you intentionally kept despite its verbosity, and why
```

For a more aggressive review, I add:

```text
Assume GPT-5.6 Sol is competent by default.

Instruct only where project-specific behavior, constraints, or outcomes differ from what a capable coding agent would reasonably infer.
```

## Skills as operational context

I have been thinking less and less about AI Skills as programs to control an LLM. They look more like operational context. For general tasks, I assume that the model can analyze code, identify patterns, navigate a repository, compare alternatives, and decompose problems.

The skill should add what he doesn't know:

```text
como este projeto funciona
quais decisões já foram tomadas
quais restrições existem
qual fonte é autoritativa
o que não deve mudar
como sabemos que o trabalho terminou
```

The principle I am adopting is:

> **Skills describe intent, constraints, sources of truth and done-state. The
> model owns the execution strategy.**

Or, in shorter form:

> **Do not teach the agent to think when it is enough to say what needs to be
>respected.**

My expectation is that many skills created for previous generations can be between 30% and 60% smaller without losing capacity. This range is a review estimate, not a measured result.

I would start with a skill that already works, remove a group of instructions at a time and repeat the same tasks. The criteria is not to end up with the smallest file. It’s about preserving outcome, boundaries, and safety using less context and less micromanagement.
