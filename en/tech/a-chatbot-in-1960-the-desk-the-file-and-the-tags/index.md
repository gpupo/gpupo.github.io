# A chatbot in 1960: the desk, the file and the tags

Published: 2026-10-28
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/a-chatbot-in-1960-the-desk-the-file-and-the-tags/
Language: en
Portuguese original: https://www.gpupo.com/posts/um-chatbot-em-1960-a-mesa-o-arquivo-e-as-etiquetas/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-11-06
Tags: Artificial intelligence, AI Agents, Memory, Context, Information management

---

A conversation with an agent can change topics and return to an old question without starting over. The customer expects service to keep up with this movement. To see what needs to be saved and recovered, I imagine an office in 1960.

There is an accountant sitting at the table, a telephone, paper, pencils and binders. Let's leave the computer out of the picture.

The phone rings. On the other side, a client asks about the balance of their investments. The accountant identifies who is speaking, looks for the necessary records, and brings them to the table. Perhaps also consult a note from the previous call: which accounts were considered, what was pending, any guidance the customer gave.

He gathers the material, checks it and responds.

The table is the important part of this image. She has a size. There's a limit to how much paper I can fit in there and still work properly. The archive can occupy an entire room; on the table, I need to choose what will be useful in that service.

In the chatbot, this table represents the [context available to model](/en/tech/the-context-window-is-also-a-cost-variable/) to produce the response. The file represents persisted information that can be queried. The last notes help to continue the conversation; older records allow you to revisit what happened before.

Storing everything and having everything on hand are different things.

<figure class="editorial-photo">
  <img src="/assets/images/um-chatbot-em-1960-mesa-arquivo-etiquetas.webp" alt="Accountant on the phone in a 1960s office plays one of three photographs of the table with different sets of papers; labeled binders occupy the background" width="1672" height="941" loading="lazy" decoding="async">
  <figcaption>A table receives the chosen documents; the archive saves the rest and the photographs help you return to a previous selection. Illustration created with AI.</figcaption>
</figure>

During the call, the customer can ask about the balance, then monthly sales, and then delinquency. The conversation remains one, but the necessary material changes. Some information remains useful, such as company identification. Others pertain to the analysis of a specific subject, such as the sales period or the criteria used to measure delays.

If the customer returns to the balance, the accountant needs to know what he consulted. If you say “that increase”, you may need to clarify which indicator you are referring to. Organizing care includes keeping these subjects available without mixing up your criteria.

In the analogy, when finishing a call, the accountant records what matters, returns the documents to the file and discards the drafts that are no longer useful. When the phone rings again, he prepares the table for the next call.

It's a way of thinking about assembling context with each model call. This does not mean redoing the entire investigation. The saved state, the still valid results and the relevant excerpts from the conversation can be reused.

And that's when another image occurred to me: a photograph of the table.

Imagine a laborious analysis. The accountant had to search through several binders, select documents and organize a set of information. If the client returns to the same subject soon after, repeating this entire work can cost time without adding anything.

What if it were possible to temporarily save a photo of that already organized table?

In software, the idea corresponds to a prepared context cache: a reusable record of the selected material and the parameters of that analysis. The photograph is a metaphor for this set, not a literal image of the documents.

I may have some of these photographs associated with the same customer: one for sales analysis, another for receivables, another for a specific query. When the subject comes back, I check if any of them still fit. If it works, I'll reuse the work. If it doesn't work, I look for the material and prepare another context.

This photograph has a term and conditions of use. A correction from the client may make it inappropriate. A change of period may require another consultation. And the balance I entered yesterday doesn't automatically answer the question about today's balance.

There is also a limit to the savings: reusing document selection can reduce searches and application processing, but the content still needs to be made available to the model. It is an optimization to be evaluated, not a promise of eliminated costs.

But the photographs create a question similar to that of the binders: how to find the right one?

If I keep unmarked papers, I'll waste time looking for them later. If I save prepared contexts without knowing which client, subject and period they belong to, I will have the same problem in digital format.

I need to label it.

Information can have more than one tag. A conversation about sales not yet received can be of interest to both commercial analysis and billing. In addition to the subject, I can distinguish the type of record: a question, information, a correction or a decision. This helps preserve the meaning of what was said.

I think about this too when I try to find something on my own blog. I know I wrote about the subject, but in which publication? One category brings me closer. A tag shortens the path. The content confirms whether I found what I was looking for.

The digital binder needs to offer similar paths. Tags help with retrieval, while reading the content allows you to assess the relevance of the record. Having the right word on the form does not guarantee that it is the necessary document.

That's why I would start with organizing information. Before building a full automation, I would take a sample of history, propose categories, and use an agent to help tag. Then I would review the result: which labels are repeated with different names, which are too broad, which really help you find a conversation?

Too much tag also becomes a mess. Classification needs curation and examples that show how to use it. This work can start outside the fulfillment flow and guide later automation.

Frameworks offer mechanisms for storing state, retrieving records and coordinating steps. The application still needs to define how to represent subjects, what information deserves to persist, and when a prepared context is no longer valid.

In the beginning, keeping only the latest messages may be enough for restricted use. In our image, it is leaving recent papers on the table. The limit appears when the necessary information is in an old folder or when the recent stack starts to get in the way. These are situations that need to be observed and tested.

The analogy helps me formulate the questions before choosing the implementation: what stays on the table, what goes in the archive, what deserves a temporary photograph and what tags will allow me to find it all later?

When the customer says “let's get back to that issue”, I want customer service to have a path to retrieve the right documents. This continuity begins with the way we organize what is worth keeping.




<section class="editorial-carousel" data-editorial-carousel data-carousel-separator=" of " aria-roledescription="carousel" aria-labelledby="um-chatbot-em-1960-a-mesa-o-arquivo-e-as-etiquetas-title">
  <h2 id="um-chatbot-em-1960-a-mesa-o-arquivo-e-as-etiquetas-title">A chatbot in 1960: the desk, the file and the tags</h2>
  <p>Five editorial collage frames created with AI from this essay. Original artwork contains Portuguese text; an English transcript follows.</p>
  <p class="editorial-carousel__hint">Swipe through the slides. When the carousel has focus, use the arrow keys.</p>
  <div class="editorial-carousel__viewport" id="um-chatbot-em-1960-a-mesa-o-arquivo-e-as-etiquetas-slides" data-carousel-viewport tabindex="0" role="group" aria-label="Carousel slides">
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="slide" aria-label="1 of 5">
      <a href="/assets/images/carousels/um-chatbot-em-1960-a-mesa-o-arquivo-e-as-etiquetas/01.webp" title="Open slide 1 at original size">
        <img src="/assets/images/carousels/um-chatbot-em-1960-a-mesa-o-arquivo-e-as-etiquetas/01.webp" alt="Original slide in Portuguese. A chatbot in 1960. The archive holds a lot. What goes on the table? Accountant from the 1960s works with few documents at his desk; a large filing cabinet occupies the bottom." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Slide 1 of 5 · A chatbot in 1960 · AI-generated illustration.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="slide" aria-label="2 of 5">
      <a href="/assets/images/carousels/um-chatbot-em-1960-a-mesa-o-arquivo-e-as-etiquetas/02.webp" title="Open slide 2 at original size">
        <img src="/assets/images/carousels/um-chatbot-em-1960-a-mesa-o-arquivo-e-as-etiquetas/02.webp" alt="Original slide in Portuguese. The table has a limit. Only useful documents to respond now. Wooden table with a few selected papers in front of a wall of binders." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Slide 2 of 5 · The table has a limit · AI-generated illustration.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="slide" aria-label="3 of 5">
      <a href="/assets/images/carousels/um-chatbot-em-1960-a-mesa-o-arquivo-e-as-etiquetas/03.webp" title="Open slide 3 at original size">
        <img src="/assets/images/carousels/um-chatbot-em-1960-a-mesa-o-arquivo-e-as-etiquetas/03.webp" alt="Original slide in Portuguese. The conversation changes. Balance, sales, default: same customer, other roles. Accountant answers the rotary phone, writes on papers and keeps separate sets of documents on the desk." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Slide 3 of 5 · The conversation changes · AI-generated illustration.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="slide" aria-label="4 of 5">
      <a href="/assets/images/carousels/um-chatbot-em-1960-a-mesa-o-arquivo-e-as-etiquetas/04.webp" title="Open slide 4 at original size">
        <img src="/assets/images/carousels/um-chatbot-em-1960-a-mesa-o-arquivo-e-as-etiquetas/04.webp" alt="Original slide in Portuguese. The photography resumes. I reuse the previous selection while it still fits. Hand selects one of three printed photographs of the same table with different arrangements of documents." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Slide 4 of 5 · Photography resumes · AI-generated illustration.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="slide" aria-label="5 of 5">
      <a href="/assets/images/carousels/um-chatbot-em-1960-a-mesa-o-arquivo-e-as-etiquetas/05.webp" title="Open slide 5 at original size">
        <img src="/assets/images/carousels/um-chatbot-em-1960-a-mesa-o-arquivo-e-as-etiquetas/05.webp" alt="Original slide in Portuguese. Tags help you find. Client, subject and period point the way. The content confirms. A hand removes a labeled folder from a file drawer while another checks a document on the table." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Slide 5 of 5 · Tags help you find · AI-generated illustration.</figcaption>
    </figure>
    
  </div>
  <div class="editorial-carousel__controls" data-carousel-controls hidden>
    <button class="btn" type="button" data-carousel-previous aria-controls="um-chatbot-em-1960-a-mesa-o-arquivo-e-as-etiquetas-slides" aria-label="Previous slide" disabled><span aria-hidden="true">←</span> Previous</button>
    <span class="editorial-carousel__status" data-carousel-status role="status" aria-live="polite" aria-atomic="true">1 of 5</span>
    <button class="btn" type="button" data-carousel-next aria-controls="um-chatbot-em-1960-a-mesa-o-arquivo-e-as-etiquetas-slides" aria-label="Next slide">Next <span aria-hidden="true">→</span></button>
  </div>
  <details class="editorial-carousel__transcript">
    <summary>Read the slide text</summary>
    <ol>
      <li><p>A chatbot in 1960<br />
<br />
The archive holds a lot. What goes on the table?<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
      <li><p>The table has a limit<br />
<br />
Only useful documents to respond now.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
      <li><p>The conversation changes<br />
<br />
Balance, sales, default: same customer, other roles.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
      <li><p>Photography resumes<br />
<br />
I reuse the previous selection while it still fits.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
      <li><p>Tags help you find<br />
<br />
Client, subject and period point the way. The content confirms.<br />
<br />
Read the text at gpupo.com.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
    </ol>
  </details>
</section>
<script src="/assets/js/editorial-carousel.js" defer></script>
