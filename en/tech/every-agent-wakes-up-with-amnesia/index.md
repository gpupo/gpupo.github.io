# Every agent wakes up with amnesia

Published: 2026-10-01
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/every-agent-wakes-up-with-amnesia/
Language: en
Portuguese original: https://www.gpupo.com/posts/todo-agente-acorda-com-amnesia/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-26
Tags: AI Agents, Context management, AGENTS.md, Skills, Documentation

---

A useful way to think about AI agents is to assume a simple rule:

**every agent wakes up with amnesia.**

This is an architectural rule, not a literal description of all platforms. There are systems capable of preserving the state of a session and resuming it later. [OpenAI's Agents API documentation](https://developers.openai.com/api/docs/guides/agents-api/overview), for example, describes durable sessions, resumption, and automatic context compression.

Still, I don't want the continuity of a project to depend solely on this state. A session can be closed, resumed, or replaced. Important work needs to remain understandable outside of it.

You may have spent hours working with an agent yesterday. You may have explained rules, corrected decisions, shown examples and finally arrived at an excellent result.

When I start a new session today, I can’t count on the agent remembering what happened.

What really matters needs to be in the project.

## Session is not a project

A session is a workspace. It accumulates context, grows and may even remain available for some time. The project must survive when that session is no longer accessible or when some of its content has been summarized.

That's why I like to think of an agent not as a conversation, but as a directory:

```text
meu-agente/
├── AGENTS.md
├── skills/
├── knowledge/
├── templates/
├── decisions/
└── output/
```

When starting to work, the agent can rediscover previous instructions, knowledge, examples, decisions and results.

The model provides the overall capability. The project provides continuity.

## The danger of conversation memory

As long as a session is working well, it is easy to believe that that knowledge has been incorporated into the agent.

Not necessarily.

An important rule may only exist in a message sent hours ago. A decision may be hidden in the middle of an extended conversation. A detail that made the result work may disappear from view when the context is summarized.

Therefore, whenever something becomes important, it is worth asking a question:

> **Is this just in conversation or has it already become part of the project?**

If the answer is “it’s just in the conversation”, there is an issue. The information still needs to find a durable place consistent with its function.

## Persist what we learn

The destination depends on the type of learning.

When we discover a stable rule to work in the repository, we can register it in [`AGENTS.md`](/en/tech/how-agents-md-guides-agents-within-a-repository/).

When we discover a recurring procedure, with recognizable inputs and results, we can transform it into a skill.

When we produce a good example, we can keep it among the reference artifacts. When we make an important decision, we can record the context, alternatives, and consequences in `decisions/` or equivalent project documentation.

Not all content needs to go into Git. Secrets should not be recorded, and generated outputs only need to be preserved when they serve as future input, evidence or audit object. The criterion is not to keep everything; it is to make rediscoverable what the next work depends on.

The agent needs a way to **rediscover what matters**, even if it remembers nothing about the previous session.

## Handoff is a shift change

For longer jobs, there is a simple technique: the handoff.

Before ending a session, we record:

- what was done;
- what decisions were made;
- where the files are;
- which checks have already been carried out;
- what is still missing;
- which problems remain open.

In the next session, we start with the handoff and confirm that it still corresponds to the real state of the project.

```text
sessão 1
   ↓
handoff.md
   ↓
sessão 2
   ↓
handoff.md
   ↓
sessão 3
```

`handoff.md` does not need to accumulate the entire history. It can represent the current state: work completed, next action, and known risks. The history is in Git, following the same logic as [project checkpoints](/en/tech/versioning-means-creating-checkpoints/).

This separation reduces a risk: a handoff that only grows ends up becoming another long conversation, difficult to consult and easy to contradict. To be useful, it needs to update when the state changes and remove issues that have already been resolved.

It's not a sophisticated memory. It's just the opposite: a simple, cheap and predictable solution.

## Sessions are disposable

This change in mentality changes what we treat as heritage.

The session is not the asset. The assets are:

```text
instruções
conhecimento
skills
artefatos
decisões
histórico
```

All of this must exist in a form that can be read again by another session and, when it is a project requirement, by another model.

This portability is not automatic. A skill can depend on a specific tool, and different agents interpret instructions in different ways. Still, human-readable files, open formats, explicit criteria, and testing reduce what gets locked into a single conversation or platform.

The session may end. The project continues.

## The right question

Instead of asking:

> **How do I make the agent remember everything?**

Maybe it's better to ask:

> **What will the agent need to find when it wakes up tomorrow?**

The second question leads to a simpler architecture. It directs rules to instructions, procedures to skills, decisions to documents, and current state for a verifiable handoff.

Any agent can wake up with amnesia.

If the conversation holds the only record of a decision, the next agent may have to make it all over again.




<section class="editorial-carousel" data-editorial-carousel data-carousel-separator=" of " aria-roledescription="carousel" aria-labelledby="todo-agente-acorda-com-amnesia-title">
  <h2 id="todo-agente-acorda-com-amnesia-title">What&#39;s next for the next session?</h2>
  <p>Editorial collage arts generated with AI from this essay. Original artwork contains Portuguese text; an English transcript follows.</p>
  <p class="editorial-carousel__hint">Swipe through the slides. When the carousel has focus, use the arrow keys.</p>
  <div class="editorial-carousel__viewport" id="todo-agente-acorda-com-amnesia-slides" data-carousel-viewport tabindex="0" role="group" aria-label="Carousel slides">
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="slide" aria-label="1 of 4">
      <a href="/assets/images/carousels/todo-agente-acorda-com-amnesia/01.webp" title="Open slide 1 at original size">
        <img src="/assets/images/carousels/todo-agente-acorda-com-amnesia/01.webp" alt="Original slide in Portuguese. Every agent wakes up with amnesia. Think of it as a rule of architecture: important work needs to remain understandable outside of the conversation. Illustrative paper collage in blue, green and ochre." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Slide 1 of 4 · Every agent wakes up with amnesia · AI-generated illustration.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="slide" aria-label="2 of 4">
      <a href="/assets/images/carousels/todo-agente-acorda-com-amnesia/02.webp" title="Open slide 2 at original size">
        <img src="/assets/images/carousels/todo-agente-acorda-com-amnesia/02.webp" alt="Original slide in Portuguese. The session ends. The project continues. A session can be closed, summarized or replaced. Rules and decisions need a durable place. Illustrative paper collage in blue, green and ochre." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Slide 2 of 4 · The session ends. The project continues. · AI-generated illustration.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="slide" aria-label="3 of 4">
      <a href="/assets/images/carousels/todo-agente-acorda-com-amnesia/03.webp" title="Open slide 3 at original size">
        <img src="/assets/images/carousels/todo-agente-acorda-com-amnesia/03.webp" alt="Original slide in Portuguese. Record where it makes sense. Rules on AGENTS.md. Skills procedures. Decisions in documentation.  The agent needs to find what matters again. Illustrative paper collage in blue, green and ochre." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Slide 3 of 4 · Record where it makes sense · AI-generated illustration.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="slide" aria-label="4 of 4">
      <a href="/assets/images/carousels/todo-agente-acorda-com-amnesia/04.webp" title="Open slide 4 at original size">
        <img src="/assets/images/carousels/todo-agente-acorda-com-amnesia/04.webp" alt="Original slide in Portuguese. What does he need to find tomorrow? An updated handoff: what was done, decisions, files, checks, pending issues and next action.  Read at gpupo.com. Illustrative paper collage in blue, green and ochre." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Slide 4 of 4 · What does he need to find tomorrow? · AI-generated illustration.</figcaption>
    </figure>
    
  </div>
  <div class="editorial-carousel__controls" data-carousel-controls hidden>
    <button class="btn" type="button" data-carousel-previous aria-controls="todo-agente-acorda-com-amnesia-slides" aria-label="Previous slide" disabled><span aria-hidden="true">←</span> Previous</button>
    <span class="editorial-carousel__status" data-carousel-status role="status" aria-live="polite" aria-atomic="true">1 of 4</span>
    <button class="btn" type="button" data-carousel-next aria-controls="todo-agente-acorda-com-amnesia-slides" aria-label="Next slide">Next <span aria-hidden="true">→</span></button>
  </div>
  <details class="editorial-carousel__transcript">
    <summary>Read the slide text</summary>
    <ol>
      <li><p>Every agent wakes up with amnesia<br />
<br />
Think of it as a rule of architecture: important work needs to remain understandable outside of the conversation.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
      <li><p>The session ends. The project continues.<br />
<br />
A session can be closed, resumed, or replaced. Rules and decisions need a durable place.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
      <li><p>Record where it makes sense<br />
<br />
Rules on AGENTS.md. Skills procedures. Decisions in documentation.<br />
<br />
The agent needs to find what matters again.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
      <li><p>What does he need to find tomorrow?<br />
<br />
An updated handoff: what was done, decisions, files, checks, pending issues and next action.<br />
<br />
Read at gpupo.com.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
    </ol>
  </details>
</section>
<script src="/assets/js/editorial-carousel.js" defer></script>
