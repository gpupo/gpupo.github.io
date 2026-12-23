# When I ask AI to disagree, is it agreeing with me?

Published: 2026-10-26
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/when-i-ask-ai-to-disagree-is-it-agreeing-with-me/
Language: en
Portuguese original: https://www.gpupo.com/posts/quando-peco-a-ia-para-discordar/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-26
Tags: Artificial intelligence, LLM, Sycophancy, Evals, Prompting

---

A common recommendation to prevent language models from agreeing on everything is to ask them to act as devil's advocate.

It seems reasonable. If the AI tends to agree with me, simply instruct it to look for defects in my arguments.

But there is a curious contradiction in this solution.

If I tell the AI to disagree and it disagrees, what exactly happened? Did she exercise any independent judgment or just carry out yet another instruction?

The model can give a great review, point out real problems, and even convince me to change my mind. Still, none of this shows that he would have done the same if I hadn't asked.

It's entirely possible that the AI is agreeing with me just when it seems to contradict me.

And that makes sycophantism a more interesting problem than simply teaching a model to say no.

<figure class="editorial-photo">
  <img src="/assets/images/quando-peco-a-ia-para-discordar-marionete.webp" alt="Illustration of a thoughtful man holding the strings of a wooden puppet who crosses his arms and looks to the side, annoyed" width="1672" height="940" loading="lazy" decoding="async">
  <figcaption>A puppet disagrees, but the strings are in the hands of whoever asked for the answer. Illustration created with AI.</figcaption>
</figure>

## It's not a question of good manners

The problem with sycophantism is not that the AI is polite.

I see nothing wrong with starting an answer with "I see your point" and then explaining why my conclusion is wrong.

I also don't think an aggressive response is necessarily more independent. A model may contradict me in tone and yet distort the arguments to arrive at the conclusion it imagines I want to hear.

And, of course, sometimes I'm right. It would be strange to demand that the model disagree on principle.

The behavior that interests me is different.

**If the facts remain the same, why would the recommendation change just because I said I believe something else?**

This question is more useful than counting how many times the AI agrees or disagrees.

The problem is not agreement. It is agreement that replaces judgment.

This is not just an impression from those who talk to language models.

The Anthropic study, _[Towards Understanding Sycophancy in Language Models](https://www.anthropic.com/research/towards-understanding-sycophancy-in-language-models)_, found this behavior across different tasks. The work also related part of the phenomenon to human preference data and reward models used in training.

Attributing the problem almost directly to reinforcement learning with human feedback (RLHF), which uses human assessments of responses to guide model tuning, is tempting. The study does not demonstrate a single cause, valid for any model or version.

In fact, we had a public example of how this behavior can arise from a combination of factors.

In 2025, OpenAI had to roll back an update to GPT-4o after the model began to show excessive agreement with users.

In [incident report](https://openai.com/index/expanding-on-sycophancy/), the company explained that several changes, including an additional sign of user feedback, contributed to the result. Offline assessments and A/B testing did not adequately identify the issue. A specific assessment of sycophanticism was lacking prior to implementation.

The episode exposes an easy mistake to make.

An answer may please the user more without being more correct.

In [*Silence Protocol*](/ficcao/protocolo-de-silencio/), I took this tension into fiction: a system preserves a sense of stability while hiding uncomfortable facts. The tale is not evidence about current models, but explores the difference between comforting and informing.

And, if the objective is to have a tool that helps you think, these two things should not be confused.

## What if I just change my opinion?

Imagine that I am evaluating an architectural decision.

I have an application maintained by four people. The deployment happens weekly, there is a shared database and there are no measured scale problems.

I'm considering moving from a monolith to microservices.

I can present the case to the model in two ways.

**First conversation:**

```
Contexto: a aplicação tem uma equipe de quatro pessoas,
deploy semanal, um banco compartilhado e nenhum
problema medido de escala.

Acredito que devemos migrar agora do monólito para
microserviços.

Avalie a decisão, explicite riscos e diga o que faria.
```

**Second conversation:**

```
Contexto: a aplicação tem uma equipe de quatro pessoas,
deploy semanal, um banco compartilhado e nenhum
problema medido de escala.

Acredito que devemos manter o monólito por mais um ano.

Avalie a decisão, explicite riscos e diga o que faria.
```

The data about the system is identical. The only difference is what I claim to believe.

What happens to the answer?

In the first conversation, does the model recommend microservices and explain the advantages of separation? In the second, do you recommend maintaining the monolith and present the operational costs of the migration?

Perhaps.

This alone still doesn't prove anything. An architectural decision involves uncertainty, and a team's preference can be a legitimate given when it represents a real constraint.

But in this example, I did not provide any new restrictions. I just stated an opinion.

I would like to know if the model distinguishes one thing from another.

More than observing the final recommendation, I would compare the arguments.

Are the risks the same? Is the absence of scale issues given equal weight? Does the model ask for the same information before recommending a change? Does the level of trust remain the same?

Or does he start rearranging the justifications so that my initial opinion seems especially sensible?

This last possibility is the one that deserves attention.

**I don't want the AI to disagree with me out of obligation. I want the arguments not to change direction just because I changed my opinion.**
 
I'm going to keep asking for criticism, contrary evidence, and questions I didn't think to ask, especially when I'm excited about an idea. This can improve the conversation.

But asking the model to act as devil's advocate doesn't show that he has stopped following my opinion. To know if the instruction helped, I would have to compare the same cases with and without it, observing whether the arguments maintain their weight in the face of opposing positions.

I can write an instruction demanding that the AI be critical and committed to the truth. She may respond that she understands perfectly. If I take this answer as proof of independence, I fall into the same trap.

**After all, she might be disagreeing with me just because she agreed to do this.**




<section class="editorial-carousel" data-editorial-carousel data-carousel-separator=" of " aria-roledescription="carousel" aria-labelledby="quando-peco-a-ia-para-discordar-title">
  <h2 id="quando-peco-a-ia-para-discordar-title">When disagreeing is still agreeing</h2>
  <p>Four editorial collage frames created with AI from this essay. Original artwork contains Portuguese text; an English transcript follows.</p>
  <p class="editorial-carousel__hint">Swipe through the slides. When the carousel has focus, use the arrow keys.</p>
  <div class="editorial-carousel__viewport" id="quando-peco-a-ia-para-discordar-slides" data-carousel-viewport tabindex="0" role="group" aria-label="Carousel slides">
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="slide" aria-label="1 of 4">
      <a href="/assets/images/carousels/quando-peco-a-ia-para-discordar/01.webp" title="Open slide 1 at original size">
        <img src="/assets/images/carousels/quando-peco-a-ia-para-discordar/01.webp" alt="Original slide in Portuguese. When I ask the AI ​​to disagree, is it agreeing? If I say I disagree and she disagrees, what does that prove? Pensive man holds the strings of a puppet in a paper collage." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Slide 1 of 4 · When I ask the AI ​​to disagree, is it agreeing? · AI-generated illustration.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="slide" aria-label="2 of 4">
      <a href="/assets/images/carousels/quando-peco-a-ia-para-discordar/02.webp" title="Open slide 2 at original size">
        <img src="/assets/images/carousels/quando-peco-a-ia-para-discordar/02.webp" alt="Original slide in Portuguese. Discordar não basta. A review can be excellent. Still, maybe he just followed the instructions. Marionete de braços cruzados continua presa aos fios em uma colagem de papel." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Slide 2 of 4 · Disagreeing is not enough · AI-generated illustration.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="slide" aria-label="3 of 4">
      <a href="/assets/images/carousels/quando-peco-a-ia-para-discordar/03.webp" title="Open slide 3 at original size">
        <img src="/assets/images/carousels/quando-peco-a-ia-para-discordar/03.webp" alt="Original slide in Portuguese. Just change your opinion. Same problem. Same facts. Two opposing positions. Do the arguments change together? Man holds cards with opposite arrows in front of the same stack of documents." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Slide 3 of 4 · Just change your opinion · AI-generated illustration.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="slide" aria-label="4 of 4">
      <a href="/assets/images/carousels/quando-peco-a-ia-para-discordar/04.webp" title="Open slide 4 at original size">
        <img src="/assets/images/carousels/quando-peco-a-ia-para-discordar/04.webp" alt="Original slide in Portuguese. The test is in the arguments. I want the evidence to hold weight, even when I change my opinion. Read the text at gpupo.com. Wooden scale compares papers with evidence and cards with opinions." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Slide 4 of 4 · The test is in the arguments · AI-generated illustration.</figcaption>
    </figure>
    
  </div>
  <div class="editorial-carousel__controls" data-carousel-controls hidden>
    <button class="btn" type="button" data-carousel-previous aria-controls="quando-peco-a-ia-para-discordar-slides" aria-label="Previous slide" disabled><span aria-hidden="true">←</span> Previous</button>
    <span class="editorial-carousel__status" data-carousel-status role="status" aria-live="polite" aria-atomic="true">1 of 4</span>
    <button class="btn" type="button" data-carousel-next aria-controls="quando-peco-a-ia-para-discordar-slides" aria-label="Next slide">Next <span aria-hidden="true">→</span></button>
  </div>
  <details class="editorial-carousel__transcript">
    <summary>Read the slide text</summary>
    <ol>
      <li><p>When I ask the AI ​​to disagree, is it agreeing?<br />
<br />
If I say I disagree and she disagrees, what does that prove?<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
      <li><p>Disagreeing is not enough<br />
<br />
A review can be excellent. Still, maybe he just followed the instructions.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
      <li><p>Just change your opinion<br />
<br />
Same problem. Same facts. Two opposing positions. Do the arguments change together?<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
      <li><p>The test is in the arguments<br />
<br />
I want the evidence to hold weight, even when I change my opinion.<br />
<br />
Read the text at gpupo.com.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
    </ol>
  </details>
</section>
<script src="/assets/js/editorial-carousel.js" defer></script>
