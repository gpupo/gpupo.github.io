# A correct number can still tell the wrong story in technology

Published: 2026-08-13
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/a-correct-number-can-still-tell-the-wrong-story-in-technology/
Language: en
Portuguese original: https://www.gpupo.com/posts/numeros-nao-mentem/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Metrics, Observability, Software Engineering, Artificial intelligence, Data analysis

---

Today I read **“Numbers don’t lie”** on someone’s t-shirt on the street.

<figure class="editorial-photo">
  <img src="/assets/images/numeros-nao-mentem/histogram.webp" alt="Black bars of varying heights show the distribution of a variable labeled X." width="300" height="350" loading="lazy" decoding="async">
  <figcaption>A sample histogram. Visnut / <a href="https://commons.wikimedia.org/wiki/File:Example_histogram.png">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Uncropped WebP copy.</figcaption>
</figure>

I kept walking, but the phrase stuck with me.

Because it's not quite like that.

Maybe numbers don't lie alone. But **the way we choose, cut, group and present numbers can tell completely different stories**.

In technology, this happens all the time.

“We reduced incidents by 40%.”

Excellent. But has the system gotten better or have we changed what we classify as an incident?

“Availability was 99.9%.”

It looks excellent. But 99.9% of what? From the API? From the home page? The flow that really generates revenue? During which period?

“The new version is 30% faster.”

In which scenario? With what volume of data? Average or 95th percentile? On the developer's notebook or in production?

“Our AI agent got 92% of the cases right.”

This is one of my favorites currently.

92% of which dataset? How many examples were there? Were difficult cases included? Is the evaluation set leaked for training? What does “get it right” mean?

And, mainly: **what happened in the other 8%?**

## The number may be correct and the conclusion wrong

This is the most dangerous point.

We don't need to falsify a metric to mislead someone. We can present a completely true number and still lead to the wrong conclusion.

Imagine two teams.

The first closes 100 tickets per week. The second closes 40.

If we just look at the number of tickets, the first one seems much more productive.

Until we discovered that it works mainly with simple adjustments, while the second one is removing structural flaws that generated hundreds of tickets.

The number was correct.

The interpretation was incomplete.

## Metrics become a problem when they become an objective

There is another common phenomenon in engineering.

We created a metric to represent something important. Then we started chasing the metric itself.

Test coverage is a classic example.

“We need to reach 90% coverage.”

Suddenly tests appear that execute lines of code without validating relevant behaviors.

Coverage goes up.

Trust in the system, not necessarily.

Number of commits, story points delivered, pull requests, closed tickets, lines of code, average resolution time: these can all be useful indicators.

And they can all become bad metrics when they stop being **instruments of observation** and become **isolated objectives**.

This is the idea of Goodhart's Law:

> When a measure becomes a target, it tends to stop being a good measure.

## Dashboards also tell stories

Anyone who works with observability learns this quickly.

A dashboard is not reality. It's a projection of her.

Choosing average instead of p95 changes the story.

Choosing a 24-hour window instead of 30 days changes the story.

Deleting certain errors changes the story.

Grouping regions changes the story.

Even the scale of a graph can make a problem seem gigantic or irrelevant.

Therefore, I like to think that dashboards are not just visualization tools.

**These are arguments.**

Someone chose which signs to show and how to present them. Others were left out, even when there was no intention to manipulate.

## With AI this has become even more important

We are at a stage where practically every AI product is accompanied by some number.

“95% accuracy.”

“10x more productivity.”

“80% less time.”

“30% better model.”

The number gives an appearance of objectivity. But without context, it can say very little.

A benchmark can indicate that a model is better in a given assessment. That doesn't mean it's better for your problem.

An agent can solve 95 out of 100 tasks from a controlled set. But perhaps the five that fail are precisely those capable of canceling a charge, deleting data or sending a wrong message to a customer.

In this case, 95% may be excellent.

Or completely unacceptable.

It depends on the system and, mainly, on the cost of errors.

## The most important number is often on the side

One practice I try to apply is to never look at an important metric alone.

Availability comes with impact.

Latency, distribution.

Productivity, quality.

Delivery and rework speed.

Accuracy, of false positives and false negatives.

Cost, of the value produced.

Isolated metrics create comfort.

Related metrics create context.

## So numbers lie?

Maybe the quote on the t-shirt is still technically correct.

Numbers have no intention. They don't lie.

**We can lie with numbers.**

Sometimes deliberately. Most of the time, not even that.

We just oversimplify.

We chose a metric because it fits the dashboard. We put a percentage on the slide because it seems objective. We compare values that do not represent exactly the same thing.

And, little by little, an approximation starts to be treated as reality.

In technology, perhaps the two most useful questions when faced with any number are:

**“What exactly is this number measuring?”**

**“What isn’t he showing?”**

Without these questions, 99.9%, 92%, 30%, or 10x could mean almost anything.
