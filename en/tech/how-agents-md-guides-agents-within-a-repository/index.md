# How AGENTS.md guides agents within a repository

Published: 2026-08-14
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/how-agents-md-guides-agents-within-a-repository/
Language: en
Portuguese original: https://www.gpupo.com/artigos/agents-md-nao-e-um-readme/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-26
Tags: Documentation for agents, AI Agents, Software Engineering, Documentation, Governance, Artificial intelligence

---

The more I work with AI agents writing code, the more I realize that we are seeing a new piece of repository architecture emerge: `AGENTS.md`.

Many people still look at this file as a kind of README for artificial intelligence. I prefer to think of him in another way.

A `README.md` explains the project to one person.

A `AGENTS.md` teaches an agent how to work within that project.

The difference seems small, but it changes the role of this file a lot.

## README explains. AGENTS guides.

The README continues to do well what it has always done:

* explains the purpose of the project;
* shows how to install and run;
* presents the architecture;
* helps new contributors.

`AGENTS.md` can take on another responsibility. It can answer operational questions:

* What should the agent read before starting?
* Which documents are canonical sources?
* What parts of the repository can be modified?
* What architectural standards should be preserved?
* What commands need to be executed?
* How to validate the change?
* What needs to be cleaned before finishing?
* When is it necessary to ask for human approval?

In this role, the file works as a **behavioral bootstrap**: it prepares the agent to operate in that environment before starting to modify the code.

## Agent can start each task in the right way

When we enter an unfamiliar project, we usually open the README, explore directories, read some files and try to discover patterns.

Maybe there is an ADR. Maybe there is a wiki. Maybe some conventions are just in the code. And maybe someone needs to explain in person what has never been documented.

With agents, we can make this process more explicit:

```text
AGENTS.md
    ↓
Carregar governança
    ↓
Carregar padrões do projeto
    ↓
Carregar arquitetura e fontes canônicas
    ↓
Carregar instruções específicas do domínio
    ↓
Executar ferramentas necessárias
    ↓
Realizar o trabalho
    ↓
Validar
    ↓
Limpar
```

I like this idea because it turns context into something we can design.

Instead of waiting for the agent to figure out how the project works on their own, we can tell them where to start, which sources to consult, and which checks to perform.

## AGENTS.md doesn't need to know everything

`AGENTS.md` does not need to become a gigantic file containing all the project's knowledge. In fact, I prefer exactly the opposite.

It can work as a small context router:

```text
Antes de modificar o projeto:

1. Leia docs/GOVERNANCE.md.
2. Leia docs/ARCHITECTURE.md.
3. Leia docs/ENGINEERING.md.
4. Se estiver trabalhando na API, leia docs/API.md.
5. Se alterar persistência, leia docs/DATA.md.
6. Execute scripts/project-check.sh.
```

The agent does not receive a manual of hundreds of pages for each task. He learns where to find the necessary knowledge.

This creates a kind of **context tree**: the agent loads what it needs as the job requires.

In addition to reducing unnecessary context, this approach preserves accountability. Architecture continues in architectural documentation. Governance remains in governance. Specific instructions remain close to your domains.

`AGENTS.md` connects these parts.

Two examples of this separation already appear in other texts on this site. [`PRD.md` preserves issue, audience, scope, and acceptance criteria](/en/tech/prd-md-how-to-give-product-context-to-ai-agents/), while [`DESIGN.md` records visual memory and interaction decisions](/en/tech/design-md-how-to-give-visual-memory-to-ai-agents/).

In `AGENTS.md`, I can tell the agent when to read each document, which one takes precedence for a given decision and how to check that a change respects it. That saves me from duplicating the documents.

## We can make engineering principles operational

Agents are very good at generating solutions. Sometimes even too good.

A small task can quickly turn into a new abstraction, an interface, a factory, three classes and a complete refactoring proposal.

We can make some principles explicit before the work begins:

> Solve the problem in the simplest way compatible with the architecture
> existing.

> Don't create abstractions for hypothetical needs.

> Prefer to reuse existing structures.

> Don't turn a small change into a big refactoring without need.

In other words, we can teach KISS to the agent as part of its modus operandi.

The value here is not in recording an abstract engineering principle. It's about making it influence the decisions made during a task.

## Repository hygiene can also be part of the job

Anyone who uses agents frequently has probably found small souvenirs left along the way:

* temporary files;
* logs;
* exploratory scripts;
* dumps;
* backups;
* intermediate documents;
* artifacts used only during an investigation.

In isolation, they are almost always small problems. Accumulated over hundreds of tasks, they become noise.

Cleaning can be part of the task definition:

```text
Antes de considerar a tarefa concluída:

- remova arquivos temporários;
- remova scripts exploratórios desnecessários;
- não deixe logs ou dumps no repositório;
- verifique git status;
- confirme que somente arquivos relacionados à tarefa foram modificados.
```

It's almost like teaching the agent: **clean up the bench after working.**

A simple rule, but with an important cumulative effect.

## Capacity and authorization are different things

As agents become more capable, we need to distinguish two questions:

**Can the agent do this?**

and

**Is the agent authorized to do this?**

`AGENTS.md` can help make this boundary explicit:

```text
O agente pode:

- modificar código da aplicação;
- criar e atualizar testes;
- atualizar documentação relacionada.

O agente deve pedir aprovação antes de:

- alterar infraestrutura;
- remover APIs públicas;
- modificar schemas de produção;
- alterar autenticação;
- trocar dependências críticas.
```

This creates a clear space for autonomy.

Within it, the agent can work. Outside of it, you need to escalate the decision.

Of course, instructions in a file do not replace real permission and security mechanisms. But they can define expected behavior before these mechanisms need to intervene.

## We can also define what “finished” means

Human teams have been discussing the **Definition of Done** for decades. For an agent, we can make it quite explicit:

```text
Uma tarefa somente está concluída quando:

1. a implementação estiver terminada;
2. os testes relevantes passarem;
3. lint e análise estática passarem;
4. a alteração estiver consistente com a arquitetura;
5. nenhuma modificação não relacionada permanecer;
6. git status tiver sido revisado;
7. riscos ou limitações forem reportados.
```

In this model, writing code is just part of the job.

Deliver also means validate, review and clean up.

This brings the agent's behavior closer to what we normally expect from a good engineer.

## A new layer starts to appear

When we combine these responsibilities, an interesting layer emerges in the development process:

```text
Governança humana
      ↓
AGENTS.md
      ↓
Políticas e contexto
      ↓
Agente
      ↓
Código / Infra / Docs
      ↓
Validação automatizada
```

We already have code governing applications, pipelines governing deliveries, and policies governing infrastructure.

Now we start to create artifacts that guide the agents that modify all of this.

I don't necessarily see this as more bureaucracy. I see it as an opportunity to transform tacit knowledge into operational instructions.

What previously depended on an experienced developer explaining how things work can begin to be recorded in a reusable way for human and artificial collaborators.

## Documentation can participate in the workflow

For years we had a recurring problem.

We write ADRs. We create diagrams. We document conventions. We set up wikis.

Then we hope someone finds and reads all of this before implementing a change.

With agents, we can connect these sources directly to the workflow:

```text
ADR
   ↓
AGENTS.md referencia
   ↓
Agente carrega
   ↓
Decisão influencia implementação
   ↓
CI valida parte da decisão
```

Documentation stops being just a reference that someone can consult and becomes part of the path that the agent takes before carrying out a task.

This does not guarantee that an architectural decision will be respected. But it creates an operational connection that often didn't exist before.

## The repository is gaining a new audience

For decades, we have thought of repositories mainly for two consumers: machines and people.

Code for machines.

README, documentation and comments for people.

We now have a third important consumer: AI agents.

This forces us to think about a new interface:

```text
README.md       → humanos
AGENTS.md       → agentes
ADR / docs      → conhecimento canônico
CI/CD           → validação e enforcement
Código          → sistema executável
```

We don't need to turn the README into a prompt. We also don't need to put the entire architecture inside `AGENTS.md`.

We can maintain clear responsibilities and create good interfaces between these layers.

## Expected behavior can also be versioned

There is also an important property: `AGENTS.md` is text.

It can stay in Git. It can be submitted via pull request. May receive code review. It can evolve along with the architecture.

If an important rule changes, the instructions given to agents may change in the same commit.

With this, we began to version not only the software, but also **the way we expect agents to work on that software**.

For me, this is one of the most interesting features of this model.

## Not a magic file

A `AGENTS.md` alone is no substitute for permissions, security, CI/CD, or human review.

Nor should it.

Your role can be much more specific: **giving the agent a good starting point and explaining how we expect him to work.**

The instructions guide.

The tools validate.

Permissions limit.

Human review oversees.

These layers complement each other.

## A new interface within software engineering

The more I work this way, the less I see `AGENTS.md` as a helper file.

We are starting to structure repositories not only so that humans understand the code, but also so that agents can operate on them in a more predictable and productive way.

We can make principles explicit, connect documentation to execution, load context on demand, record autonomy limits, automate validations, and transform tacit knowledge into operational knowledge.

So I like to summarize it like this:

`README.md` explains the project.

`AGENTS.md` teaches the agent how to work on it.

One presents the system.

The other prepares the agent to collaborate with him.

And perhaps the most interesting part is right there: we are not just teaching agents to write code. We are learning to design environments where humans and agents can work better together.




<section class="editorial-carousel" data-editorial-carousel data-carousel-separator=" of " aria-roledescription="carousel" aria-labelledby="agents-md-nao-e-um-readme-title">
  <h2 id="agents-md-nao-e-um-readme-title">How AGENTS.md guides work</h2>
  <p>Editorial collage arts generated with AI from this article. Original artwork contains Portuguese text; an English transcript follows.</p>
  <p class="editorial-carousel__hint">Swipe through the slides. When the carousel has focus, use the arrow keys.</p>
  <div class="editorial-carousel__viewport" id="agents-md-nao-e-um-readme-slides" data-carousel-viewport tabindex="0" role="group" aria-label="Carousel slides">
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="slide" aria-label="1 of 5">
      <a href="/assets/images/carousels/agents-md-nao-e-um-readme/01.webp" title="Open slide 1 at original size">
        <img src="/assets/images/carousels/agents-md-nao-e-um-readme/01.webp" alt="Original slide in Portuguese. README explains. AGENTS guides.. The README introduces the project. AGENTS.md guides how the agent should work on it. Editorial collage illustration on blue, green and ocher paper." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Slide 1 of 5 · README explains. AGENTS guides. · AI-generated illustration.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="slide" aria-label="2 of 5">
      <a href="/assets/images/carousels/agents-md-nao-e-um-readme/02.webp" title="Open slide 2 at original size">
        <img src="/assets/images/carousels/agents-md-nao-e-um-readme/02.webp" alt="Original slide in Portuguese. A context router. AGENTS.md can tell you what to read and when. Architecture, governance and domain rules remain at their sources. Editorial collage illustration on blue, green and ocher paper." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Slide 2 of 5 · A context router · AI-generated illustration.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="slide" aria-label="3 of 5">
      <a href="/assets/images/carousels/agents-md-nao-e-um-readme/03.webp" title="Open slide 3 at original size">
        <img src="/assets/images/carousels/agents-md-nao-e-um-readme/03.webp" alt="Original slide in Portuguese. Autonomy with limits. Define what the agent can modify and when they need to request approval. Instructions do not replace actual permissions. Editorial collage illustration on blue, green and ocher paper." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Slide 3 of 5 · Autonomy with limits · AI-generated illustration.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="slide" aria-label="4 of 5">
      <a href="/assets/images/carousels/agents-md-nao-e-um-readme/04.webp" title="Open slide 4 at original size">
        <img src="/assets/images/carousels/agents-md-nao-e-um-readme/04.webp" alt="Original slide in Portuguese. What does finished mean? Implement, validate, review and clean up. Relevant tests, respected architecture and reported risks are part of the delivery. Editorial collage illustration on blue, green and ocher paper." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Slide 4 of 5 · What does finished mean? · AI-generated illustration.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="slide" aria-label="5 of 5">
      <a href="/assets/images/carousels/agents-md-nao-e-um-readme/05.webp" title="Open slide 5 at original size">
        <img src="/assets/images/carousels/agents-md-nao-e-um-readme/05.webp" alt="Original slide in Portuguese. Each layer has its role. The instructions guide. The tools validate. Permissions limit. Human review oversees. Editorial collage illustration on blue, green and ocher paper." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Slide 5 of 5 · Each layer has its role · AI-generated illustration.</figcaption>
    </figure>
    
  </div>
  <div class="editorial-carousel__controls" data-carousel-controls hidden>
    <button class="btn" type="button" data-carousel-previous aria-controls="agents-md-nao-e-um-readme-slides" aria-label="Previous slide" disabled><span aria-hidden="true">←</span> Previous</button>
    <span class="editorial-carousel__status" data-carousel-status role="status" aria-live="polite" aria-atomic="true">1 of 5</span>
    <button class="btn" type="button" data-carousel-next aria-controls="agents-md-nao-e-um-readme-slides" aria-label="Next slide">Next <span aria-hidden="true">→</span></button>
  </div>
  <details class="editorial-carousel__transcript">
    <summary>Read the slide text</summary>
    <ol>
      <li><p>README explains. AGENTS guides.<br />
<br />
The README introduces the project.<br />
AGENTS.md guides how the agent should work on it.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
      <li><p>A context router<br />
<br />
AGENTS.md can tell you what to read and when.<br />
Architecture, governance and domain rules remain at their sources.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
      <li><p>Autonomy with limits<br />
<br />
Define what the agent can modify and when they need to request approval.<br />
Instructions do not replace actual permissions.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
      <li><p>What does finished mean?<br />
<br />
Implement, validate, review and clean up.<br />
Relevant tests, respected architecture and reported risks are part of the delivery.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
      <li><p>Each layer has its role<br />
<br />
The instructions guide.<br />
The tools validate.<br />
Permissions limit.<br />
Human review oversees.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
    </ol>
  </details>
</section>
<script src="/assets/js/editorial-carousel.js" defer></script>
