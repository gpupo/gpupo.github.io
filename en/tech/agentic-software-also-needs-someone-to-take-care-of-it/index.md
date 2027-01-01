# Agentic software also needs someone to take care of it

Published: 2026-08-29
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/agentic-software-also-needs-someone-to-take-care-of-it/
Language: en
Portuguese original: https://www.gpupo.com/posts/software-agentico-tambem-precisa-de-quem-cuide/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-26
Tags: AI Agents, Software Engineering, Agentic development, Software Quality, Artificial intelligence

---

I was finishing *My Father's Diary*, by Jiro Taniguchi, when I stopped at a page about sake production.

A character says:

> “Pay attention. Sake is like people. It can't become good sake if
> there is no one to raise it with dedication.”

On the previous page, sake had already been compared to a living being. The phrase makes sense within the story, but I kept thinking about it afterwards.

And inevitably, I thought about software. More specifically, in this new way of developing with AI agents.

<figure class="editorial-photo">
  <img src="/assets/images/software-agentico-cuidado.jpg" alt="Page from My Father&#x27;s Diary with characters accompanying large barrels of sake." width="1024" height="1365" loading="lazy" decoding="async">
  <figcaption>A page that started the association between care in sake production and software development.</figcaption>
</figure>

## Speed favors the next step

We're getting really good at producing things quickly. You describe a functionality and the agent implements it. An error appears and he corrects it. A screen is missing and he creates it. A test breaks and he tries again.

The pace is impressive. Precisely for this reason, a new temptation appears: transforming development into a sequence of **next, next, next**.

The result appeared, the test passed, the execution ended and we moved on.

But producing software has never been just about making the next thing appear. The loop can advance quickly without any step checking whether the changes continue to form a coherent system.

An abstraction that didn't need to exist.

A dependency added because it solved the problem at that time.

A little duplication here.

An exception there.

A test that confirms the implementation, but not the expected behavior.

An architectural decision made almost by accident during a sequence of prompts.

Each change may seem acceptable when viewed alone. My interpretation is that the risk is in accumulation: the system starts to lose coherence before there is a major error capable of interrupting the flow.

## Engineering changes places

I've been thinking more and more that using agents in development doesn't mean outsourcing engineering. It means moving part of it.

Less time typing implementation.

More time observing, evaluating, restricting, testing, choosing and correcting direction.

When the agent produces a large part of the code, someone still needs to evaluate whether the solution has become simpler or more complicated, whether a decision matches the previous ones and whether the behavior delivered matches the original problem.

There is no need to touch each line. It is necessary to maintain responsibility for what enters the system.

## Before the next *next*

In agentic development flows, I would use the pause between one delivery and the next to check four things:

1. compare the behavior delivered with the problem that should be solved;
2. review abstractions, dependencies, duplications and exceptions introduced;
3. check the decision with the limits and conventions already adopted in the system;
4. confirm that the set is still going in the planned direction, not just that the last task is finished.

This review does not need to have the same weight for every change. A small, easy-to-reverse change allows for a lighter inspection. The greater the impact and cost of later correction, the more attention I would put before accepting the result and moving on.

We can increasingly automate production. The responsibility for coherence, limits and direction remains with whoever decides to embody the change.

Before I type **next** again, I want to take another look at the whole system.

## Reference

- TANIGUCHI, Jiro. *My Father's Diary*. Pipoca & Nanquim, 2024.




<section class="editorial-carousel" data-editorial-carousel data-carousel-separator=" of " aria-roledescription="carousel" aria-labelledby="software-agentico-cuidado-title">
  <h2 id="software-agentico-cuidado-title">Before the next next, in four frames</h2>
  <p>Editorial collage arts generated with AI from this essay. Original artwork contains Portuguese text; an English transcript follows.</p>
  <p class="editorial-carousel__hint">Swipe through the slides. When the carousel has focus, use the arrow keys.</p>
  <div class="editorial-carousel__viewport" id="software-agentico-cuidado-slides" data-carousel-viewport tabindex="0" role="group" aria-label="Carousel slides">
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="slide" aria-label="1 of 4">
      <a href="/assets/images/carousels/software-agentico-cuidado/01.webp" title="Open slide 1 at original size">
        <img src="/assets/images/carousels/software-agentico-cuidado/01.webp" alt="Original slide in Portuguese. Agentic software also needs someone to take care of it. Agents speed up code production. Coherence, complexity and direction still demand attention. Illustrative paper collage in blue, green and ochre." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Slide 1 of 4 · Agentic software also needs someone to take care of it · AI-generated illustration.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="slide" aria-label="2 of 4">
      <a href="/assets/images/carousels/software-agentico-cuidado/02.webp" title="Open slide 2 at original size">
        <img src="/assets/images/carousels/software-agentico-cuidado/02.webp" alt="Original slide in Portuguese. The next step can hide the buildup. A dependency here. A duplication there. Each change seems acceptable, but the whole may lose coherence. Illustrative paper collage in blue, green and ochre." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Slide 2 of 4 · The next step can hide the buildup · AI-generated illustration.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="slide" aria-label="3 of 4">
      <a href="/assets/images/carousels/software-agentico-cuidado/03.webp" title="Open slide 3 at original size">
        <img src="/assets/images/carousels/software-agentico-cuidado/03.webp" alt="Original slide in Portuguese. Engineering changes places. Less time typing implementation. More time evaluating, testing and correcting the direction. Illustrative paper collage in blue, green and ochre." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Slide 3 of 4 · Engineering changes places · AI-generated illustration.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="slide" aria-label="4 of 4">
      <a href="/assets/images/carousels/software-agentico-cuidado/04.webp" title="Open slide 4 at original size">
        <img src="/assets/images/carousels/software-agentico-cuidado/04.webp" alt="Original slide in Portuguese. Before the next next. Check the behavior, complexity, limits and direction.  Someone still needs to take care of it.  Read at gpupo.com. Illustrative paper collage in blue, green and ochre." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Slide 4 of 4 · Before the next next · AI-generated illustration.</figcaption>
    </figure>
    
  </div>
  <div class="editorial-carousel__controls" data-carousel-controls hidden>
    <button class="btn" type="button" data-carousel-previous aria-controls="software-agentico-cuidado-slides" aria-label="Previous slide" disabled><span aria-hidden="true">←</span> Previous</button>
    <span class="editorial-carousel__status" data-carousel-status role="status" aria-live="polite" aria-atomic="true">1 of 4</span>
    <button class="btn" type="button" data-carousel-next aria-controls="software-agentico-cuidado-slides" aria-label="Next slide">Next <span aria-hidden="true">→</span></button>
  </div>
  <details class="editorial-carousel__transcript">
    <summary>Read the slide text</summary>
    <ol>
      <li><p>Agentic software also needs someone to take care of it<br />
<br />
Agents speed up code production. Coherence, complexity and direction still demand attention.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
      <li><p>The next step can hide the buildup<br />
<br />
A dependency here. A duplication there. Each change seems acceptable, but the whole may lose coherence.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
      <li><p>Engineering changes places<br />
<br />
Less time typing implementation. More time evaluating, testing and correcting the direction.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
      <li><p>Before the next next<br />
<br />
Check the behavior, complexity, limits and direction.<br />
<br />
Someone still needs to take care of it.<br />
<br />
Read at gpupo.com.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
    </ol>
  </details>
</section>
<script src="/assets/js/editorial-carousel.js" defer></script>
