# Maybe the interface no longer needs to ask everything

Published: 2026-09-02
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/maybe-the-interface-no-longer-needs-to-ask-everything/
Language: en
Portuguese original: https://www.gpupo.com/posts/talvez-a-interface-nao-precise-mais-perguntar-tudo/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Personal Competency Graph, Interface design, AI Agents, Product, User experience

---

Over the last few weeks I've been working on a personal project called **Personal Competency Graph**, or PCG.

<figure class="editorial-photo">
  <img src="/assets/images/talvez-a-interface-nao-precise-mais-perguntar-tudo/graphical-user-interface.webp" alt="An overview of open windows and applications on a graphical desktop." width="1280" height="800" loading="lazy" decoding="async">
  <figcaption>GNOME Shell. Guilieb (formerly Filorinwiki) / <a href="https://commons.wikimedia.org/wiki/File:GNOME_Shell.png">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Uncropped WebP copy.</figcaption>
</figure>

The idea started relatively simple: keep a map of what I know, where I want to go and what is worth studying now.

The system grew. Competences, levels, objectives, paths, self-assessment, evidence and integration with my Obsidian vault came.

And, inevitably, screens began to appear.

That's when I realized that maybe I was designing a new thing with an old head.

## The form appeared almost automatically

If there is an objective, we create a screen to register objectives.

Then the fields appear:

- intention;
- success criteria;
- learning strategies;
- area;
- skills;
- desired levels.

And, at the end, a button:

**Save.**

If there is a competency, we create another screen. If there is evidence, another form.

It's almost automatic to think about software this way.

For a long time we built systems like this because, somewhere, there was a table in the database that needed to receive those values. The interface was a more user-friendly way to populate this table.

Of course I'm simplifying, but the mental pattern keeps appearing: CRUD.

Create, Read, Update, Delete.

Even when the screen looks nice, we are often still offering the user a sophisticated way to feed the internal structures of the software.

## But now there's an agent in the middle

As I looked at the new PCG interface, I started thinking: why should I fill out all this?

If I want to improve my English, I'll probably say something like:

> I want to go from B1 to B2. I will continue with my conversation classes,
> grammar exercises and reading literature in English.

For me, this already contains a lot of information.

An agent can interpret that there is an objective there. Can distinguish an intention from a learning strategy. You can consult the skills catalogue, look at what already exists in my vault and understand that CEFR is an external reference, avoiding inventing an equivalence with the system's internal scale.

From there, you can prepare a proposal.

So why should the first interaction be:

```text
Intenção: ______________________

Critérios de sucesso:
________________________________

Estratégias:
________________________________

Competências:
[ selecionar ]

Nível:
[ selecionar ]
```

Maybe it shouldn't.

## Intent before structure

I then started to imagine the interface in another way.

Instead of:

> New objective

could appear:

> **What do you want to develop?**

And a text field.

I write:

> I want to improve my math because I feel a lack of foundation when I read things
> about probability, statistics and linear algebra in AI.

The agent may respond:

> I understand that you want to build mathematical foundations to understand
> improve these matters.
>
> I found some related notes in your vault.
>
> There is no Mathematics domain in the catalog yet.
>
> I prepared an initial suggestion of skills, but first I need to know if your
> focus is conceptual understanding or solving exercises.

This seems much more natural to me.

I'm not **registering an object**. I am declaring an intention.

The system knows its own data model.

## The agent does not need to decide everything

This does not mean handing the system over to an agent to change everything alone.

In fact, I started to like another idea: the **agent proposal**.

The flow would be something like this:

```text
intenção
   ↓
agente investiga
   ↓
proposta estruturada
   ↓
decisão humana
   ↓
mudança no sistema
```

The agent can do a lot of work: read the catalogue, list skills, find notes, compare prerequisites and prepare a suggestion.

But when he comes to an important decision, he shows me:

> That's what I understood. Can I do it like this?

I accept, adjust, convert or discard.

The interface stops being primarily a place where I enter data and becomes a place where I **understand the state and make decisions**.

## This also changes the navigation

Another thing that started to bother me was traditional navigation.

At PCG I had things like:

**Overview**

**Self-assessment**

**Objectives**

**Path**

**Projects and evidence**

Everything correct from the model's point of view.

But do I, as a user, wake up thinking:

> Today I will enter the Self-Assessment section.

Probably not.

Maybe I think:

> What’s worth studying now?

Or:

> I want to start studying something new.

Or even:

> Do I already have any notes that can help me with this?

So I started to imagine a home based less on internal entities and more on these intentions.

A field to say what I want to do. My current goals. What deserves my attention in each of them. And some things that the agents found and need my decision.

## Agents can work while the interface is quiet

This is perhaps the part that interests me most.

I don't want to turn everything into a chat.

An agent interface doesn't have to be a huge chat box. The agent can work behind the scenes and appear when there is something relevant for me to evaluate.

For example:

> I found three notes from your vault related to your current focus on guitar.

Or:

> Your English goal already has criteria and strategies, but it still doesn't have
> sufficient skills to calculate a path. I prepared a proposal.

Or:

> “Improve my math” is still too broad. I have two questions
> before structuring this.

The rest can continue to be visual.

Cards. Paths. Skills. Resources. Relations.

The difference is that I don't need to build everything manually.

## The software begins to know the software itself

Maybe there is an interesting change there.

In traditional software, the user often needed to understand part of the product's internal model to be able to operate it.

If there was a Client, Project, Category and Status, at some point he needed to learn where to create Client, where to choose Category and which Statuses existed.

With agents, part of this translation can be done by the application itself.

User says:

> I want to learn this.

And the system responds:

> For the model I use internally, this looks like an Objective involving these
> Skills, with these relationships and these resources.

The model continues to exist. Maybe it will be even stricter.

It just doesn't need to be exposed in every interaction.

## The terminal can also be an interface

Another interesting consequence for me is that the web interface is no longer necessarily the center of everything.

I might be working in the terminal and writing to an agent:

> Register these four objectives in the PCG.

I can be in the browser and write:

> I want to improve a new skill.

Maybe in the future I'll make an annotation in Obsidian that triggers the same kind of analysis.

If everyone talks to the same nucleus, the web becomes one of the possible interfaces.

An especially good interface for visualizing my paths, my skills, my current focus, proposals from agents and related resources.

Not necessarily to type everything.

## I still need an interface

None of this eliminates UI.

On the contrary.

Once the agent interprets my intent, I want a really nice interface to check what it understood.

I want to see:

> You want to get here.
>
> These skills seem necessary.
>
> These are already at the desired level.
>
> These deserve attention now.
>
> These come later.
>
> You already have these materials in your vault.

Natural language is great for **expressing intent**.

A structured interface is much better for **understanding state**.

Perhaps this combination is an important part of this new type of software.

## I think my question has changed

At first I was asking:

> How do I create a good screen to register an objective?

Now I'm more interested in:

> **Why am I registering this manually?**

And that changes the design a lot.

Perhaps many interfaces we are producing today are still traditional systems with a chatbot placed alongside.

I'm starting to find it more interesting to come from the other side.

The agent receives the intention. The software knows its structure. The interface shows the result of this interpretation and gives me control.

In the case of PCG, I came to a phrase that is starting to guide this idea:

> **I don't want to register the map. I want to say where I intend to go and have
> agents helping me build and maintain this map.**

I'm still experimenting.

It's quite possible that some things will become forms again because they simply work better that way.

But the form is no longer my automatic response.

Now, before I draw the fields, I ask myself what I’ll need to check once the agent has interpreted my request.
