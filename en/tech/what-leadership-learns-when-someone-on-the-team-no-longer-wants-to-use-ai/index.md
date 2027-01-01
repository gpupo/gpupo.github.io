# What leadership learns when someone on the team no longer wants to use AI

Published: 2026-08-14
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/what-leadership-learns-when-someone-on-the-team-no-longer-wants-to-use-ai/
Language: en
Portuguese original: https://www.gpupo.com/posts/quando-alguem-do-seu-time-diz-eu-nao-quero-mais-usar-ia/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Leadership, Culture, Artificial intelligence, Software Engineering, Work

---

I recently watched [Brett Codes' account in the video *Why I don't use AI for just the easy things*](https://youtu.be/P6FZKrE-Hfo), a developer with more than twenty years of career who decided to stop using AI to program.

<figure class="editorial-photo">
  <img src="/assets/images/quando-alguem-do-seu-time-diz-eu-nao-quero-mais-usar-ia/meeting.webp" alt="People with laptops face a projection screen in a meeting room." width="1280" height="853" loading="lazy" decoding="async">
  <figcaption>A Wiki Loves Broadcast meeting in Hamburg. Wikiolo / <a href="https://commons.wikimedia.org/wiki/File:Sitzung_von_Wiki_Loves_Broadcast_im_Kontor_Hamburg.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Uncropped WebP copy.</figcaption>
</figure>

Not because he couldn't learn the tools. On the contrary.

After more than a year using coding agents and experimenting with different ways of working, he recognizes that he was able to produce more. Even so, he decided to stop.

In the report, strong words appear: apathy, loss of purpose, distancing from the code, feeling of unlearning, worsening quality of work and even the willingness to lose your job if the use of AI continues to be a requirement.

This experience raises a relevant question for leaders.

I think differently about him on several points.

I use AI daily and I believe that coding agents can greatly improve software development. I've been experimenting with agents, models, automations, and different ways of incorporating AI into engineering work.

I also don't think that using AI necessarily takes the engineer away from the code, reduces their technical capacity, or produces worse software.

But if someone on my team came to me with this story, the worst thing I could do as CTO would be to start trying to prove them wrong.

Because there are two different discussions there.

One is about AI.

The other is about a person.

At that moment, the second is more important.

## Disagreeing with the conclusion does not invalidate the experience

As technical managers, we have a dangerous tendency: when someone presents a conclusion with which we disagree, we immediately start looking for errors in the argument.

“Maybe he’s using the tool wrong.”

“The models have improved a lot.”

“With adequate testing this does not happen.”

“You shouldn’t let the agent write so much code.”

“AI is just another tool.”

Maybe all of this is true. And perhaps none of this is relevant in the first few minutes of that conversation.

If someone tells me:

**“I’m becoming apathetic about my work.”**

My first question shouldn't be:

“What model are you using?”

It should be something closer to:

**“What changed at work for you to start feeling this way?”**

Acknowledging someone's experience does not mean agreeing with every conclusion they drew from it.

I can believe deeply in the potential of AI and at the same time recognize that the way we are introducing these tools could be harming someone.

This distinction is part of the work of leadership.

## Sometimes the problem lies in how the organization introduced AI

One of the parts of the report that caught my attention the most was not technical. It was managerial.

At one point, the message received by the developer was basically:

> use AI or you will become obsolete.

This type of speech appears a lot:

“Anyone who doesn’t use AI will be replaced.”

“You need to produce three times as much.”

“Every developer needs to work with agents.”

“We have to increase adoption.”

“We need to consume more tokens.”

We can even increase tool usage this way. This does not mean we are building a better organization.

When we transform technology into an identity obligation — **use this or you no longer belong to the future of the profession** — we stop discussing just engineering. Psychological safety, professional identity and fear come into the conversation.

For someone who has spent twenty years building software, programming may not simply be an activity that produces completed tickets.

There is mastery, pleasure, identity and learning. There is the very particular satisfaction of spending a few hours understanding a difficult problem and finally finding a solution.

If the new work organization transforms this person from a construction company into someone who spends the day approving diffs produced by machines, perhaps we have increased throughput and destroyed precisely what made that professional excellent.

This deserves attention.

## The tool cannot flip the metric

There is also an important technical discussion hidden in this discomfort.

If we start measuring AI adoption by number of prompts, tokens consumed, tasks completed, lines of code generated, or percentage of developers using a given tool, we could create bad incentives.

I don't want anyone on my team to use AI.

I want my team to **produce better software**.

If a person solves a complex problem in two hours using an agent, great.

If someone else solves the same problem in three hours of thinking, programming and testing manually, maybe that's great too.

What matters is the result: whether it is correct and safe, whether it is sustainable, whether the team understands what was built, whether we will be able to maintain it two years from now, whether we are learning and whether there have been any gains for the client and the company.

The tool is a means. It shouldn't become the goal.

## There is a real risk of absence from work

There is another point in the story that I find especially interesting: the feeling of distance.

Before he wrote the code.

Then it started asking for code.

Then he started reviewing code.

At a certain point, he felt that he no longer knew what was being built so well.

This does not prove that coding agents are bad. But it reveals a work design risk that I consider real.

We can automate an activity so much that we remove precisely the cycles responsible for forming the experience:

make mistakes, investigate, read documentation, build a hypothesis, discover what was wrong, debug, understand the reason, refactor.

These moments seem unproductive when measured by speed alone. But they are an important part of an engineer’s training.

Therefore, I do not believe in software engineering in which humans simply specify tasks and review thousands of lines produced by agents.

I want agents doing work.

But I want engineers **understanding systems**.

The two things need to coexist.

## How would I conduct this conversation

If someone on my team came in saying they no longer wanted to use AI, I wouldn't start discussing adoption policy.

First, I would try to understand what changed for that person.

Has work stopped being enjoyable? Does she feel like she has lost autonomy? Is it difficult to follow the code produced? Are you learning less? Did the amount of changes increase your cognitive load? Is there pressure to demonstrate productivity? Is there fear related to employment?

Then I would try to identify which part of the work system is causing this.

The problem may be with the agent, but also with the volume of tasks, the expectation of speed, the form of review, the lack of limits, managerial pressure or simply the way that person works best.

Only then would I look for concrete alternatives.

Maybe she wants to write certain parts by hand. Maybe you prefer to use AI just for research. You might want agents for testing, documentation, or mechanical tasks, but not for implementation. I may need to spend a few weeks close to the code again.

Or perhaps the conversation reveals something bigger: the entire team is producing diffs that are too large for responsible review.

All of this is useful information about our engineering system.

## A good team does not need to use the tool in the same way

There is a temptation in companies to standardize behavior when, in many cases, we should standardize results and limits.

I probably want common rules for security, data that can be sent to models, code review, testing, architecture, traceability, approved models, and actions that require human oversight.

But I don't necessarily need to determine how many prompts a developer should do during the day.

An engineer may use agents extensively. Another may use them as a pair programmer. Another may prefer AI just for investigation and documentation. Others may barely use it in certain activities.

If everyone delivers within the expected technical and operational standards, this diversity can be healthy.

It can even be a protection against groupthink.

## We need to allow someone to say, “This isn’t working for me”

This is perhaps the most important point.

If we want to learn how to incorporate AI into organizations, we need to be able to receive negative feedback about AI.

Including emotional feedback.

Including feedback we disagree with.

Including someone who concludes:

**“For me, working like this is worse.”**

If the only acceptable response within the company is enthusiasm, we don't have an AI strategy. We have a corporate religion.

Organizations don't learn when people are afraid to say that an important initiative is having unintended effects.

A CTO should want to hear these stories early.

Because, behind a person saying “I don’t want to use AI”, there may be a bigger problem: impossible reviews, code that no one understands, loss of ownership, excessive pressure, bad metrics, developers failing to learn or a transformation of work that we did too quickly without realizing the consequences.

## Leading is also observing what technology does to work

I remain quite optimistic about AI applied to software engineering.

I think we're just starting to discover new ways to develop products. Coding agents will improve. Our processes too.

Precisely because I believe this, I don't think that all discomfort should be treated as resistance to change.

Some of the most experienced people on a team have twenty or thirty years of experience. When one of them says:

**“Something important is being lost here.”**

It's worth listening to.

Maybe she's wrong about the cause. Maybe you're right. Perhaps the conversation will reveal a third explanation.

This discussion comes later.

First comes the person.

Being a CTO is not just about deciding which technologies enter the organization. It is also about observing what these technologies do to work, to culture and to the people who need to go through this change.

Sometimes the most helpful response to someone who thinks differently than us is not to try to convince them. It is to say:

**“I see this issue in another way. But I want to understand what you are experiencing, because if the way we are working is making you lose pleasure, autonomy or connection with what you do well, that is also my problem as a manager.”**

The dashboard tells me how many tokens the team used this month. To learn what changed about the way someone feels about their work, I have to listen.
