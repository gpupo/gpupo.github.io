# Is work with AI agents moving from execution to systems design?

Published: 2026-08-17
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/is-work-with-ai-agents-moving-from-execution-to-systems-design/
Language: en
Portuguese original: https://www.gpupo.com/posts/e-se-o-trabalho-estiver-subindo-de-nivel-de-abstracao/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: AI Agents, Software Engineering, Artificial intelligence, Automation, Governance

---

I've been reading very different claims about the future of working with AI.

On one side:

**“AI will eliminate a huge number of jobs.”**

On the other:

**“AI will not replace people; people using AI will replace people who don’t use it.”**

There is also a third version:

**“We will continue working, only much more productive.”**

And yet another:

**“New functions will appear to compensate for those that disappear.”**

They all seem plausible.

They are all probably oversimplifying something.

And I think this is a good starting point to discuss the subject:

**we still don't know exactly what will happen.**

We are trying to interpret a transformation as it happens.

<figure class="editorial-photo">
  <img src="/assets/images/trabalho-nivel-abstracao-agentes.png" alt="Professional transforms scattered documents, code and tools into an organized system around an AI agent" width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>A hypothesis to observe the change: part of the work leaves the execution of each step and goes to the system design.</figcaption>
</figure>

## What I can observe in my own work

Over the last few months I've noticed an interesting change in the way I work with software.

At first, AI seemed mainly like a tool to do what I was already doing faster.

Write code.

Create tests.

Document an API.

Investigate an error.

Set up a configuration.

Generate an SQL query.

It was easy to interpret this as just productivity.

**A task that took an hour may, in certain situations, take fifteen minutes.**

But the more I work with agents, the less certain I am that productivity is the only relevant transformation.

Because some tasks begin to change their nature.

Instead of executing each step, I begin to define the context, rules and criteria for a system to execute part of them.

This makes me think that perhaps we are moving up another level of abstraction.

## We've done this before

I like looking at some of the history of computing this way.

We already work much closer to the hardware.

Then came higher level languages.

Libraries.

Frameworks.

Cloud.

Infrastructure as Code.

Platforms.

None of these transitions simply eliminated all previous knowledge.

Nor did it preserve the previous way of working intact.

They changed **where human work was**.

Perhaps AI agents are producing something similar.

Maybe not.

It is still too early to know the extent of this change.

But it is a hypothesis that I find increasingly interesting.

## From execute to specify?

Imagine a relatively common maintenance task.

We can represent the traditional flow like this:

```text
ticket
↓
investigar
↓
alterar código
↓
criar testes
↓
abrir PR
↓
revisar
↓
merge
```

Now I start experimenting with different flows:

```text
problema
↓
coletar contexto
↓
propor diagnóstico
↓
implementar
↓
testar
↓
avaliar
↓
revisão humana
```

The important difference is not simply putting “AI” in the second drawing.

It is understanding where the human begins to act.

Someone needs to decide:

- what context is available;
- what tools can be used;
- which files can be modified;
- what tests need to pass;
- which policies need to be respected;
- which actions require approval;
- how to evaluate the result;
- when to stop execution;
- how to recover a problematic operation.

Maybe some of the work is moving from **performing tasks** to **designing systems that perform tasks**.

I still don't know how far this change will go.

But I can already see it on a small scale.

## This doesn't mean that writing code no longer matters

This is another too-easy conclusion.

If agents write code, one might conclude that learning programming has become less important.

I don't see it that way.

The more I delegate execution, the more I realize the value of understanding what I am delegating.

If an agent produces a bad architectural change, someone needs to recognize it.

If you write a useless test, someone needs to notice.

If it creates a vulnerability, someone needs to understand the risk.

If you find an elegant solution to the wrong problem, someone needs to identify it.

Perhaps writing each line is less important in some contexts.

**Understanding systems probably won't be.**

## And maybe the engineer's product will change too

I have been experimenting with another idea.

Perhaps some of the engineering work will involve producing less code directly and more **environments in which code can be produced safely**.

This includes things like:

```text
AGENTS.md
PRD.md
DESIGN.md
ADRs
testes
políticas
datasets
evals
observabilidade
guardrails
pipelines
```

None of this eliminates code.

In fact, it may make the engineering discipline even more necessary.

Because generating code became very cheap.

Generating **reliable software** remains another story.

## Here the contradictions begin

It is precisely at this point that I think it is dangerous to make overly confident predictions.

We can imagine at least two futures.

In the first, each professional becomes much more productive.

A team of ten people now produces what previously required fifty.

In this scenario, companies may need fewer people.

But there is another possible future.

If the cost of building software drops enough, we will start building things that were previously not economically viable.

A company that previously maintained ten systems may now maintain a hundred.

In this scenario, productivity grows, but the demand for work can also grow.

Both things can even happen at the same time.

In different sectors.

In different companies.

At different times.

This is why I have difficulty with predictions like:

> “The biggest layoff in history will happen.”

It can happen.

But it might not happen that way either.

What seems safest to say is that **the composition of the work will probably change a lot**.

## Some activities may disappear

I also don't think it's useful to pretend that every technological transformation is painless.

If an activity can be performed by software cheaply, quickly, and reliably enough, it is reasonable to imagine that there will be pressure to automate it.

Some functions may shrink.

Others may change.

New ones may appear.

But there is no guarantee that the person whose activity disappeared will automatically be the one who fills the new role.

This transition is perhaps one of the most difficult parts of the change.

## At the same time, new problems appear

The more autonomy we give these systems, the more questions arise.

Who defines the agent architecture?

Who builds assessments?

Who decides the limits of autonomy?

Who controls costs?

Who investigates unexpected behavior?

Who observes these systems in production?

Who decides when a human needs to enter the loop?

Who is responsible for a wrong decision?

None of this proves that these will be the great professions of the future.

But these are problems that I am already starting to encounter at present.

And that's enough to guide where I'm putting some of my attention.

## So how do we prepare for a future we don’t know?

This is perhaps the most useful question.

I don't believe it's possible to guess exactly which tools we'll be using in five years.

Maybe not even in two years.

My bet, therefore, is not on a specific tool.

It's in skills that seem useful in several possible futures.

Understand systems.

Define problems.

Specify results.

Build good evaluation criteria.

Understand architecture.

Observe behavior.

Understand risks.

Design limits.

Know when to trust automation and when to demand human intervention.

If AI ends up functioning primarily as a major productivity multiplier, these skills remain useful.

If you eliminate a significant portion of manual execution, they become even more important.

If we create a lot more software because it's cheap to produce, we'll need it too.

## I don't know what the future of work will be

And perhaps that is precisely the most sensible position at this time.

I don't know if we will have many fewer engineers.

I don't know if we will have much more software.

I don't know if small teams will replace entire organizations.

I don't know if new professional categories will grow fast enough to absorb the old ones.

I have a chance.

I have signs.

I have practical experiences.

But I can't make that a certainty.

What I can observe is a smaller and more concrete change:

**I am increasingly able to choose between performing a task and designing a system to perform it.**

And that choice changes the way I think about my own work.

Maybe we're just getting more productive.

Perhaps we are beginning a much greater transformation.

We'll probably find out along the way.

In the meantime, I prefer to learn to operate in both worlds:

**deeply understand the work and, at the same time, learn to build systems capable of carrying it out.**
