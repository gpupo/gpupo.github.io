# AI has a secondhand market too

Published: 2026-08-13
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/ai-has-a-secondhand-market-too/
Language: en
Portuguese original: https://www.gpupo.com/posts/ia-tambem-tem-seu-mercado-de-usados/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Artificial intelligence, Language models, Software Engineering, AI Agents, Software architecture

---

In the used market, I see ads for **4th generation Core i7** written as if they were newly released technology.

“i7 processor.” “Professional machine.” “High performance.”

Technically, there is no lying. It's still an i7. The problem is the context that has disappeared.

That processor belongs to another generation of hardware, another performance expectation, another consumption, another platform. Meanwhile, Intel changed generations, architectures and even the way it names its processors.

When I look at my timeline about artificial intelligence, sometimes I get exactly the same feeling.

<figure class="editorial-photo">
  <img src="/assets/images/ia-mercado-de-usados.png" alt="Old computer with fourth generation Core i7 label, Intel processor and notebook with AI architecture next to a timeline from 2018 to 2026" width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>A technique can remain valid even when the solution layer in which it lives changes.</figcaption>
</figure>

I see posts announcing as new techniques that have already gone through several generations of use:

> “I discovered that you need to give context to AI.”

Yes.

> “The secret is to divide the problem into steps.”

Also.

> “You can create specialized agents.”

Of course.

> “It is better to provide examples of the expected result.”

Few-shot prompting has been discussing this for years.

> “You need to evaluate the model output, not just rely on it.”

Welcome to software engineering.

The problem is not someone discovering something that already existed. **Rediscovering is part of learning.**

The problem begins when an old technique is presented without a timeline, without context and without explaining **in which technological generation it made sense**.

It's the equivalent of selling a 4th generation i7 highlighting just the “Core i7” sticker.

## In AI, the name of the technique ages more slowly than the technology

This creates an interesting confusion: a concept can remain valid while its implementation changes completely.

RAG continues to be useful.

But the 2023 RAG is not necessarily the architecture I would choose in 2026.

Prompt engineering continues to exist.

But spending hours looking for a magic phrase to force the model to follow an instruction lost relative importance when compared to working with:

* structured context;
* instruction files;
*tools;
*MCP;
* memory;
* automatic validation;
* evals;
* structured outputs;
* agents executing code;
* test loops;
* models with much larger contexts.

The concept survives.

**What changes is the proportion of the solution occupied by it.**

When someone says:

> “You need to learn prompt engineering.”

My first question today would be:

**which engineering prompt?**

The one about trying to compress all the application's intelligence into one giant prompt?

Or to build an environment in which the model receives context, tools, constraints, feedback and validation criteria?

They are very different things.

## The unit of work has changed

Perhaps this is one of the biggest changes that has happened silently.

At the beginning of the popularization of LLMs, the interaction unit was practically:

**human → prompt → model → response**

Then it became:

**application → context → model → structured response**

Today, in many of my projects, I think more about:

**goal → agent → tools → execution → observation → correction → result**

The prompt is still there.

But it is no longer the entire product.

It's similar to programming. Source code remains important, but no one describes a modern system by just looking at an isolated function.

There are databases, infrastructure, observability, testing, queues, APIs, configuration, security, and operations.

With agents, the same thing starts to happen.

## Some discussions get old very quickly

This speed creates a strange phenomenon.

A technically correct post published two years ago can today teach an architecture that I wouldn't recommend starting with.

Not because it was wrong.

Because it was right **for that generation of models and tools**.

Context windows were smaller. Tool calling was more limited. Models were worse at following instructions. Structured outputs were less reliable. Local models had smaller capacities. The infrastructure around the models was also less mature.

The solutions naturally compensated for these limitations.

Therefore, I am increasingly careful when I come across articles with titles like:

**“The definitive architecture for AI agents.”**

My first question is no longer “does it work?”

It is:

**when was this written?**

In AI, the date has become part of the architecture.

## Techniques are not useless. They change layers.

This is perhaps the point that interests me most.

I don't think old techniques just die.

They go down layers.

What yesterday required an entire article today can become a configuration line.

What required its own code can become functionality of the model.

A sophisticated pipeline can be replaced with a larger context.

Something that depended on a prompt can migrate to a tool.

And something that depended on the model can migrate to deterministic validation.

It is an evolution similar to that in other areas of computing. We have already manually implemented many things that later became libraries, frameworks, runtimes, operating systems or hardware.

Abstraction rises.

Previous knowledge remains useful, especially to understand **why that abstraction exists**.

## The risk is optimizing for limitations that have already disappeared

This is where old architecture starts to cost you.

Imagine designing an entire system today assuming that the model can only work with a few thousand tokens.

Or build a huge parsing layer because we assume the model can't reliably return JSON.

Or creating five agents just because an old model couldn't maintain enough context to perform the entire task.

Maybe there are still good reasons to do all this.

But these choices need to return to being **decisions, not dogmas**.

A technique can remain valid and, at the same time, no longer be necessary for the problem you have.

## The benchmark should come before the framework

I've been trying to reverse the order.

Before asking:

> “Which agent architecture should I use?”

I prefer to ask:

> “Can the current model solve this problem alone?”

I start with the simplest case possible.

Model.

Context.

Minimal tools.

Test dataset.

Metric.

If it works, I'll stop there.

If it doesn't work, I add a layer: RAG, memory, specialized agent, workflow, validation, another model, fine-tuning.

I only add complexity when I can point out **which flaw that complexity is correcting**.

It seems obvious, but much of the content about AI does the opposite.

Start with the framework.

Then look for a problem that justifies the architecture.

## Inherited complexity also exists in AI

In software engineering, we are used to talking about legacy.

Legacy code.

Legacy architecture.

Legacy infrastructure.

I'm also starting to see a kind of **conceptual legacy of AI**.

These are solutions full of decisions made to overcome limitations of previous models:

gigantic prompts, huge pipelines, excessive fragmentation, too many agents, automatically applied RAG, stacked frameworks, abstraction layers that no one knows exactly why they exist anymore.

Everything continues to work.

So nobody moves.

Until someone runs into the same problem with a current model, 200 lines of code and two tools and asks:

> “Why do we have all this?”

It's the equivalent of opening up an old server and discovering a huge Xeon doing work that a small modern computer would do while consuming a fraction of the power.

## The historical context has become part of technical competence

Therefore, I think that working with AI today requires a skill that does not always appear on skills lists:

**know how to position a technique on the timeline.**

It's not enough to ask if the technique works.

I also need to understand **what problem it solved, what limitation existed when it appeared and whether this limitation still exists**.

I need to know if the current model has already absorbed part of that responsibility and if the cost of the architecture continues to be justified.

This exercise avoids two opposite mistakes.

One is to sell old technology as new.

The other is to think that, because it is old, it no longer has value.

## I don't want the newest technique

I also don't want to simply chase the new thing.

My goal is not to use the most sophisticated agent architecture of 2026.

It's about finding **the smallest architecture capable of solving the problem with measurable quality**.

Sometimes it will be a single model with good context.

Sometimes RAG.

Sometimes a deterministic tool.

Sometimes multiple agents.

Sometimes a small model running locally.

Sometimes there won't even be a reason to use AI.

Maturity is not in knowing more techniques.

It’s about being able to say:

> **“I know this technique exists, I know why it was created and I know why I don’t need it here.”**

## Always look at the year of the processor

When I see a used computer advertised simply as “Core i7,” I immediately look up the generation.

I'm starting to do the same thing with content about AI.

When someone presents an architecture, technique or “new paradigm”, I mentally look for the tag that doesn’t appear in the ad:

**what generation of models are we talking about?**

Because “uses agents”, “uses RAG”, “uses chain of thought” or “uses prompt engineering” says less and less when it appears alone.

Just like “it has an i7”.

It could be a great solution.

It might even be exactly what I need.

But, before buying, I want to know **what generation it is**.
