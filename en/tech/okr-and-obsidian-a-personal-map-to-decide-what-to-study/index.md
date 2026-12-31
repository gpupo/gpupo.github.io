# OKR and Obsidian: a personal map to decide what to study

Published: 2026-08-27
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/okr-and-obsidian-a-personal-map-to-decide-what-to-study/
Language: en
Portuguese original: https://www.gpupo.com/posts/okr-obsidian-mapa-pessoal-decidir-o-que-estudar/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Personal Competency Graph, Obsidian, OKR, Zettelkasten, Apprenticeship, Knowledge management

---

The other day, in a conversation with a friend, I summarized what I'm trying to do like this:

<figure class="editorial-photo">
  <img src="/assets/images/okr-obsidian-mapa-pessoal-decidir-o-que-estudar/road-map.webp" alt="Colored lines connect cities across a map of Africa." width="832" height="832" loading="lazy" decoding="async">
  <figcaption>The Trans-African Highway network. Rex Parry (Rexparry sydney) / <a href="https://commons.wikimedia.org/wiki/File:Map_of_Trans-African_Highways.PNG">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Uncropped WebP copy.</figcaption>
</figure>

> I'm trying to combine OKR and Zettelkasten.

His response was more or less: it sounds like a good adventure. How are you doing?

My answer was also simple:

**A little lost, but in no rush.**

The phrase describes the current stage well. I'm not trying to build a definitive personal learning methodology. I'm combining tools I already use and testing where each one helps while I continue to really study.

It's easy to spend months perfecting a system to learn and forget to learn something along the way.

This text describes the Personal Competency Graph (PCG) model consolidated in PRD 1.4.1, whose status is a product vision and a conceptual baseline for the pilot. There are decisions supported by real material from my vault, but the Obsidian bridge and part of the four validation cases are still planned. Therefore, this is a record of product direction and hypotheses, not a report of already measured results.

## The starting point is my vault

I've been using Obsidian long enough that it's no longer just a notes app.

My vault stores classes, references, ADRs, readings, ideas, small notes, MOCs, Bases, areas of interest and a considerable amount of accumulated knowledge. It works well as external memory.

A personal library answers questions like:

- Where did I write that down?
- What do I have related to this subject?
- What references have I found?
- What decisions did I make?

But another responds worse:

> **What is worth studying now?**

Having a lot of material available does not automatically produce direction. It was from this problem that the Personal Competency Graph was born.

## The graph is the model; the Path is the product

In the beginning, the temptation was to treat the graph as the main interface.

Domains, skill groups, competencies, dependencies, levels and evidence. Everything connected.

The model is interesting for organizing relationships. To decide what to study on a Tuesday, fifty nodes on the screen can add more work than direction.

The idea became clearer when I started using this rule:

> **The graph is the model; the Way is the product.**

In the current model, the PCG combines:

- **Self-assessment:** where I believe I am;
- **Objective:** where I want to get to;
- **relationships between competencies:** what depends on what and which gaps matter for that objective.

The output should be simple:

```text
já no nível necessário → merece atenção agora → vem depois
```

This is the personal Path.

I don't want to open a screen to admire my skills map. I want to understand, in a few seconds:

> I'm going here. Right now, these few things deserve more attention.

And go back to studying.

## Music exposed the first trap

One of the first cases uses something I'm already doing: resuming the guitar with a focus on blues and jazz.

A real class in the vault contains concrete elements such as pentatonics, metronome, 12-bar blues, Jazz Blues, turnarounds and harmonic guidance. The note remains a study resource within Obsidian.

The planned minimal bridge does not reorganize this note or transform it into an artifact of the PCG. It preserves identity, path, and links and adds optional references to canonical competencies. In the pilot, the idea is to test something like this:

```yaml
id: 3.20260821.aula-guitarra
pcg_skills:
  - MUSIC-001
  - MUSIC-006
  - MUSIC-016
```

The musical objective was like this:

> **Regain fluency on the guitar for blues and jazz, playing for about
> 50 minutes with comfort, time and clarity.**

This describes the destination. My everyday strategy can continue to be a sustainable practice of approximately twenty minutes.

In a previous version of the drawing, I started to transform this practice into a `Mission`:

- start practice;
- perform four five-minute blocks;
- conclude;
- record fatigue;
- send for review;
- generate Evidence.

That's when I realized I was building the wrong product. I don't want another task manager or an app charging for daily guitar practice.

The practice takes place outside the PCG. The product needs to be able to say something like:

> Your current focus is on tempo stability, knowledge of the notes on the fretboard
> and running resistance.

And maybe suggest:

> A short cycle with pentatonic, metronome, blues and turnaround works on these
> skills.

This discovery became a product rule:

> **The PCG guides practice; does not manage the practice.**

Calendar, task list, habit tracker, stopwatch, streak and detailed session diary are explicitly outside the current scope.

## The vault does not need to become a pure Zettelkasten

That's when I realized that maybe I wasn't really trying to bring OKR and Zettelkasten together.

My vault is not pure Zettelkasten. It mixes atomic notes with areas, MOCs, Bases, classes, ADRs, and other artifacts. The more accurate term for what exists today is **personal knowledge vault**.

Obsidian remains responsible for knowledge:

- a note about pentatonics remains a note about pentatonics;
- an English class remains an English class;
- an ADR remains an ADR.

The PCG does not need to import everything or create a second organization. He needs to know that some existing resources are related to the current Focus competencies:

```text
Objetivo
   ↓
Caminho
   ↓
Foco atual
   ↓
Competências
   ↓
recursos relevantes que já existem no vault
```

Backlinks respond:

> What is connected with this note?

The PCG tries to answer another question:

> **Among everything I have already accumulated, what is relevant to where I am trying
> arrive now?**

The difference is small in the description, but it changes the material selection criteria.

## English brought OKR to the conversation

Another real case is my English. The objective is:

> **Advance from B1 to functional B2.**

B1 and B2 come from [Common European Framework of Reference for Languages (CEFR)](https://www.coe.int/en/web/common-european-framework-reference-languages/table-1-cefr-3.3-common-reference-levels-global-scale). The PCG should not automatically convert this reference to its internal competency scale.

I want to continue using strategies that are already part of my study:

- weekly conversation class;
- grammar exercises;
- reading literature in `en-US`.

These activities are not results. I can take classes for months without reaching the desired functional level. I can solve many grammar exercises without improving my conversation in the same proportion.

This led me back to OKR. The Goal may be to advance from functional B1 to B2. Success criteria have yet to be operationalized, but may include:

- an external verification compatible with B2;
- a teacher's assessment of my conversation;
- be able to read and discuss a work in English with the autonomy defined for the objective.

“Taking classes every week” and “reading literature” continue to be learning strategies, not Key Results.

The model I'm testing preserves this difference:

```yaml
goal:
  intent: avancar de B1 para B2 funcional

  success_criteria:
    - verificacao externa compativel com B2
    - avaliacao do professor sobre conversacao
    - leitura e discussao autonoma de uma obra

  learning_strategies:
    - aula semanal de conversacao
    - exercicios de gramatica
    - literatura em en-US
```

When this view is useful:

```text
intent            → Objective
success_criteria  → Key Results
```

OKR remains an optional view of the Goal. It does not create a parallel module, corporate score, weekly check-in, or tasks derived from KRs.

This boundary avoids transforming a personal learning system into an imitation of corporate goal management software.

## Evidence is a secondary layer

Another risk was creating bureaucracy to learn.

A recording can support a musical assessment. A real project can show architectural competence. An external assessment can help to observe English. But this does not mean that every session, reading or exercise needs to produce Evidence.

The model maintains two separate pieces of information:

```text
Autoavaliação                  Evidência aceita
onde acredito estar           o que um resultado sustenta
```

First, I record where I believe I am and where I want to go. From this, the PCG can design an initial Path. When a significant result emerges, I can explicitly promote it to Evidence.

Possible examples:

- a recording worth evaluating;
- a presentation;
- an opinion from the teacher;
- a real project;
- an important ADR.

The P0 requirement is deliberate: the Path must work with zero recorded Evidence. The absence of this layer cannot block the current Focus or Study Suggestions.

## Four cases to test the model in 2026

In order not to continue refining concepts without comparing them with practice, I chose four validation cases.

### Music

Test practical skills, prerequisites, non-linear progress, and bridge with a real vault class. It is the first planned pilot.

### English B1 → B2

Tests an external proficiency benchmark, a multidimensional Objective, recurring strategies, and the optional visualization as OKR.

### Mathematics

It's a future case. The hypothesis is that dependencies and learning order will have more weight. I don't want to create the catalog before there is a real mathematical objective and material to guide the cutting.

### Content distribution and discovery

It is also a future case, but it already has starting material in the vault. The desired result is not an isolated skill. I want to look at distribution, discovery, incremental audience, qualified visits, responses, saves and relationships, without using “reach” as an automatic synonym for success.

In this case, the chain starts with the external result:

```text
resultado que quero
        ↓
critérios de sucesso
        ↓
competências que podem influenciá-lo
        ↓
Caminho
```

OKR is perhaps more natural in this fourth case. This still needs to be tested.

## Each tool has a responsibility

The interpretation that makes the most sense at this stage is:

- the vault preserves memory and resources;
- the skills catalog describes the territory;
- Self-assessment marks where I believe I am;
- the Objective marks where I want to get to;
- the PCG designs the Path;
- Current Focus shows the section that deserves attention;
- vault resources help you study this section;
- OKR can make some Objectives and success criteria more readable;
- Evidence increases confidence when there is something meaningful to evaluate.

I don't need to merge everything into a single methodology. Integration may lie in keeping responsibilities separate and building a small bridge between them.

The next increment is concrete: linking an actual guitar lesson note to canonical skills and seeing if it reappears as a useful resource when those skills enter the current Focus. If this bridge doesn't help you decide what to study and get back to practice quickly, the model has failed the test that matters most.

Music, English, Maths and Distribution already provide enough variation for the remainder of 2026.

I'm still fitting concepts and changing names. I'm still a little lost, but in no rush — as long as the system doesn't take the place of the study it should guide.
