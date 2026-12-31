# How to use a harness as a note-taking assistant

Published: 2026-10-02
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/how-to-use-a-harness-as-a-note-taking-assistant/
Language: en
Portuguese original: https://www.gpupo.com/posts/como-usar-um-harness-como-assistente-de-anotacao/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-26
Tags: AI Agents, Knowledge management, Markdown, Obsidian, AGENTS.md

---

For a long time, taking notes meant choosing where to store something.

We open an app, create a note, think of a title, choose a folder, maybe add some tags, link to other notes and move on.

It works.

But there is a hidden cost: in addition to having the idea, we need to manage the system that stores the idea.

It is precisely at this part that a *harness* starts to get interesting.

## The model alone is not the assistant

In this text, I use *harness* as the name for the environment that puts the model to work: instructions, tools, permissions, and the flow that turns a response into action.

The term does not identify a single architecture. Depending on the product, this environment can have very different capabilities and limits.

When we talk to a language model in a chat window, it can write, summarize, classify and suggest. This does not mean, in itself, that I can take care of our grades.

To do this, the system needs to offer access to the place where they exist and the operations necessary to work there. May include tools for:

- read and write files;
- browse directories;
- execute commands;
- search the web;
- consult external services.

The model interprets the request and proposes what to do. The harness provides tools, applies permissions, and performs authorized operations.

This distinction matters. Capacity is not just in the model. It also depends on what the environment allows him to read, change and consult.

## Instead of opening the system, we can say: write down

Imagine that our notes are Markdown files inside a directory. This same folder can be opened by Obsidian for browsing and editing, but it can also be handed over to an agent via a harness.

From there, instead of doing all the manual work, we can say:

> Write down this film recommendation.

In an environment configured for this, the agent can create the note, record the date and source of the indication and search for relationships with people, directors or subjects already present in the file.

Then we can ask:

> What was that movie I recorded some time ago?

The agent has somewhere to look.

<figure class="editorial-photo">
  <img src="/assets/images/codex-vault-assistente-anotacao.webp" alt="Terminal with Codex checking Markdown links and creating a content map in a note vault." width="1361" height="1035" loading="lazy" decoding="async">
  <figcaption>O Codex working directly in my notes vault: creating the project content map and checking the Markdown links.</figcaption>
</figure>

This is different from using a chatbot as a notepad. Knowledge doesn't just stay in conversation. It is persisted in a system that remains available to other sessions, tools and models.

## Files that remain ours

There is no need to start with a database created especially for AI. We can work with simple elements:

```text
meu-caderno/
├── AGENTS.md
├── inbox/
├── notes/
├── attachments/
└── templates/
```

Notes can remain in Markdown. Images, PDFs, and other attachments can sit alongside them.

Being in the directory, however, does not make every attachment automatically searchable. The harness still needs tools capable of extracting text, reading metadata or applying OCR when the content is just an image.

If tomorrow we change the agent, model or harness, the files will still be there. Obsidian continues to open the directory. A text editor continues to open the notes. Git continues to be able to version changes.

This portability, however, does not happen automatically. It relies on keeping data in human-readable formats, documenting conventions, and preventing an essential part of the system from existing solely within a proprietary service.

Flat files also don't solve all scenarios. If the volume grows too large, multiple people need to edit at the same time, or queries require rigid structure, an index or database may become necessary. The point is that we don't need to start there to experience the flow.

Intelligence can change. The knowledge base doesn't need to change with it.

## `AGENTS.md` works as a work manual

If the agent is going to change our grades, they need to know how we want it to be done.

That’s where a file like `AGENTS.md` comes in handy. I can use it to spell out the following.

- that that directory is a banknote vault;
- how to name the files;
- when to create a note and when to update an existing one;
- how to represent people, companies, works and decisions;
- how to save sources and consultation dates;
- how to relate subjects;
- what information cannot be changed;
- which changes require human review.

This convention does not apply to all harnesses. In Codex specifically, the [official documentation on `AGENTS.md`](https://learn.chatgpt.com/docs/agent-configuration/agents-md) explains that files are read at the start of execution and combined from the global scope down to the working directory. Instructions closer to the file the agent works on can specialize the more general rules.

This reduces the need to repeat the same context every session. A rule like this can be in the environment itself:

```markdown
Quando uma nova nota mencionar uma pessoa, livro ou empresa já existente,
adicione o link correspondente.

Não invente relações apenas porque duas notas usam palavras parecidas.

Registre a origem e a data de consulta de toda informação trazida da web.
```

The agent does not need to remember the previous conversation. You need to be able to reread the instructions and find the files again.

## The structure can grow with use

It is also not necessary to draw the entire taxonomy before starting.

There is a risk in creating a large directory tree when there is not yet enough material to show which divisions will be useful. We can start with an inbox and some notes:

```text
um livro
uma reunião
um produto em avaliação
uma ideia
uma decisão
uma empresa
```

As the material appears, patterns begin to emerge. Maybe it makes sense to separate companies. Maybe projects, equipment, books, decisions or research will appear.

The system can gain structure in response to actual use. Harness lessens the mechanical work of renaming, moving, and updating links, but it shouldn't reorganize everything silently. Broad changes need to be reviewable and, when possible, versioned.

## An example: I'm thinking about buying something

We are surfing the web and found an interesting piece of equipment. We copy the address and say:

> I'm considering buying this. Write it down.

The agent can register the product, the URL, the price found and the reason for interest. As prices change, it is also worth preserving the currency, store and date of the consultation:

```markdown
# Interface de áudio — modelo X

- Estado: considerando
- Fonte: https://exemplo.com/produto
- Preço observado: R$ 999
- Consultado em: 2026-10-02
- Motivo: usar nas gravações em casa
```

A few days later we found a competitor:

> Compare with the one I was considering and record.

Now there may be a relationship between the two. Then we bought one of them:

> I bought this.

The agent can update the status or create the purchase record and link it to the previous search.

Months later, that short sequence tells a story:

```text
pesquisa → comparação → decisão → compra
```

It was not necessary to design a complete database before starting. The structure appeared during use.

## Another example: a reading

While reading a book an idea comes up:

> Write down this idea and relate it to the book.

Later, another reflection on the same subject appears. The agent may suggest a connection with the first note. Then we find another book that deals with the topic and the system begins to form a small knowledge network.

Months later, when researching the subject, we can rediscover ideas that had already left our memory.

It's the same possibility that interests me in the story of [Zettelkasten](/en/tech/zettelkasten-the-long-history-of-thinking-with-pieces-of-paper/): the value is not just in the individual notes, but in the paths we manage to follow between them.

The agent can help find connection candidates. The decision that two ideas really have a relationship continues to deserve judgment. Coincidence of words is not the same as relationship of meaning.

## The agent can also search

A harness can offer tools beyond the file system. If there is access to the web, we can ask the agent to consult a company's website, retrieve the technical data sheet of a piece of equipment or search for bibliographic data from a book.

At this point, he stops being just an archivist and starts helping with research into the archive itself.

But external information needs to come in correctly. I would keep at least three distinctions visible:

```text
o que eu escrevi
o que veio de uma fonte
o que o agente inferiu
```

Without this separation, a synthesis produced by the model may look like an old personal note, and an inference may reappear months later as if it were a confirmed fact.

It would also avoid allowing a web search to silently overwrite the original content. It is safer to add the source, date and result in an identified section or propose a change for review.

## Local does not automatically mean private

We don't need to immediately transform this system into a server, application or service accessible via cell phone.

If the agent has access to personal notes, files and other computer tools, exposing them on the internet increases the risk surface. In many scenarios, it makes sense to keep the harness restricted to the machine and grant only the permissions necessary for the job.

Still, “local” does not guarantee that all data remains on the computer. This depends on the model used, connected services, tools and network configuration. A locally running agent can send content to a remote API.

Before pointing it at a personal safe, I would check:

- which directories it can read and write to;
- to which services the content can be sent;
- which operations require approval;
- how to review and revert changes;
- where logs, backups and history are located;
- which notes contain data that should not be exposed.

During the day, a simple alternative is to write it down on paper or in a limited inbox. Then we transfer what is worth it to the system. This step seems less convenient, but it also works as screening: not everything needs to go into the permanent file.

## Annotating is no longer managing files

With an assistant working on the system, the concern changes.

Before we asked:

> Where should I store this?

Now we can ask:

> Is this worth keeping?

The first question is about file management. The second is about knowledge.

If we decide to record something, we can delegate part of the mechanical work: creating, naming, structuring, relating and, when authorized, enriching the note.

This does not mean automatically recording everything that happens. A system that captures everything may just produce a big dump of noise.

Human choice remains essential:

```text
isto foi interessante
isto foi uma decisão
quero lembrar desta conversa
esta ideia talvez volte a ser útil
esta informação merece sobreviver ao momento
```

The agent does not need to decide everything that matters alone. It needs to make it cheaper to preserve, find and review what we choose to keep.

We continue doing what we have been doing for centuries: taking notes so as not to rely exclusively on memory.

But now the notebook can have an assistant.




<section class="editorial-carousel" data-editorial-carousel data-carousel-separator=" of " aria-roledescription="carousel" aria-labelledby="harness-assistente-anotacao-title">
  <h2 id="harness-assistente-anotacao-title">An assistant for the notebook</h2>
  <p>Editorial collage arts generated with AI from this article. Original artwork contains Portuguese text; an English transcript follows.</p>
  <p class="editorial-carousel__hint">Swipe through the slides. When the carousel has focus, use the arrow keys.</p>
  <div class="editorial-carousel__viewport" id="harness-assistente-anotacao-slides" data-carousel-viewport tabindex="0" role="group" aria-label="Carousel slides">
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="slide" aria-label="1 of 6">
      <a href="/assets/images/carousels/harness-assistente-anotacao/01.webp" title="Open slide 1 at original size">
        <img src="/assets/images/carousels/harness-assistente-anotacao/01.webp" alt="Original slide in Portuguese. The notebook may have an assistant. A harness brings together instructions, tools and permissions for the agent to work on the notes. Editorial paper collage illustration." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Slide 1 of 6 · The notebook can have an assistant · AI-generated illustration.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="slide" aria-label="2 of 6">
      <a href="/assets/images/carousels/harness-assistente-anotacao/02.webp" title="Open slide 2 at original size">
        <img src="/assets/images/carousels/harness-assistente-anotacao/02.webp" alt="Original slide in Portuguese. We can say: “Write this down.” With authorized access, the agent can create the note, record the source and date, and search for relationships in the file. Editorial paper collage illustration." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Slide 2 of 6 · We might say, “Write this down.” · AI-generated illustration.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="slide" aria-label="3 of 6">
      <a href="/assets/images/carousels/harness-assistente-anotacao/03.webp" title="Open slide 3 at original size">
        <img src="/assets/images/carousels/harness-assistente-anotacao/03.webp" alt="Original slide in Portuguese. The notes remain in files. Markdown can be opened by other editors and tools. Portability depends on the formats and conventions we maintain. Editorial paper collage illustration." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Slide 3 of 6 · Notes remain in files · AI-generated illustration.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="slide" aria-label="4 of 6">
      <a href="/assets/images/carousels/harness-assistente-anotacao/04.webp" title="Open slide 4 at original size">
        <img src="/assets/images/carousels/harness-assistente-anotacao/04.webp" alt="Original slide in Portuguese. Rules for connecting and searching. AGENTS.md can guide the work. Separate personal writing, external sources and inferences. Similar words do not guarantee a relationship. Editorial paper collage illustration." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Slide 4 of 6 · Rules for connecting and searching · AI-generated illustration.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="slide" aria-label="5 of 6">
      <a href="/assets/images/carousels/harness-assistente-anotacao/05.webp" title="Open slide 5 at original size">
        <img src="/assets/images/carousels/harness-assistente-anotacao/05.webp" alt="Original slide in Portuguese. Location does not guarantee privacy. An agent on your machine can send content to remote services. Check access, data destinations and ways to revert changes. Editorial paper collage illustration." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Slide 5 of 6 · Location does not guarantee privacy · AI-generated illustration.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="slide" aria-label="6 of 6">
      <a href="/assets/images/carousels/harness-assistente-anotacao/06.webp" title="Open slide 6 at original size">
        <img src="/assets/images/carousels/harness-assistente-anotacao/06.webp" alt="Original slide in Portuguese. Is this worth keeping? The agent can reduce the work of creating, organizing, and retrieving notes. The choice of what deserves to stay remains ours. Editorial paper collage illustration." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Slide 6 of 6 · Is this worth keeping? · AI-generated illustration.</figcaption>
    </figure>
    
  </div>
  <div class="editorial-carousel__controls" data-carousel-controls hidden>
    <button class="btn" type="button" data-carousel-previous aria-controls="harness-assistente-anotacao-slides" aria-label="Previous slide" disabled><span aria-hidden="true">←</span> Previous</button>
    <span class="editorial-carousel__status" data-carousel-status role="status" aria-live="polite" aria-atomic="true">1 of 6</span>
    <button class="btn" type="button" data-carousel-next aria-controls="harness-assistente-anotacao-slides" aria-label="Next slide">Next <span aria-hidden="true">→</span></button>
  </div>
  <details class="editorial-carousel__transcript">
    <summary>Read the slide text</summary>
    <ol>
      <li><p>The notebook can have an assistant<br />
<br />
A harness brings together instructions, tools and permissions for the agent to work on the notes.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
      <li><p>We might say, “Write this down.”<br />
<br />
With authorized access, the agent can create the note, record the source and date, and search for relationships in the file.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
      <li><p>Notes remain in files<br />
<br />
Markdown can be opened by other editors and tools.<br />
Portability depends on the formats and conventions we maintain.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
      <li><p>Rules for connecting and searching<br />
<br />
AGENTS.md can guide the work.<br />
Separate personal writing, external sources and inferences. Similar words do not guarantee a relationship.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
      <li><p>Location does not guarantee privacy<br />
<br />
An agent on your machine can send content to remote services.<br />
Check access, data destinations and ways to revert changes.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
      <li><p>Is this worth keeping?<br />
<br />
The agent can reduce the work of creating, organizing, and retrieving notes.<br />
The choice of what deserves to stay remains ours.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
    </ol>
  </details>
</section>
<script src="/assets/js/editorial-carousel.js" defer></script>
