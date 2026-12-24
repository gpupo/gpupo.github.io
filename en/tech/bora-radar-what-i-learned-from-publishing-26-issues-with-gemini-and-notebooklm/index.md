# Bora Radar: what I learned from publishing 26 issues with Gemini and NotebookLM

Published: 2026-08-05
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/bora-radar-what-i-learned-from-publishing-26-issues-with-gemini-and-notebooklm/
Language: en
Portuguese original: https://www.gpupo.com/posts/bora-radar-experimento-gemini-notebooklm/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: AI, Automation, Curation, Prompt Engineering, Gemini, NotebookLM

---

Generating text with artificial intelligence is easy. Maintaining a recurring publication, with identity, sources, dates, links, script, audio and some critical sense is another story.

In 2025, I decided to test how far generative AI could help with this second problem.

I wanted to follow the main technology and artificial intelligence news for a few weeks, but I didn't want to just accumulate links or produce yet another generic newsletter. The idea was to create a timeline: a record that would allow us to observe how the agendas evolved and which subjects stopped being new and became structural issues.

At the same time, I wanted to experiment with a form of multimedia production that required little operational effort. The same set of sources should be used to generate text, scripts, podcasts and pieces for other channels.

This is how [Bora Radar](https://gpupo.substack.com/podcast) was born.

Between June and December 2025, the experiment reached 26 editions. Gemini and NotebookLM were the main tools used, but experience showed something important: automating production does not mean eliminating authorship. It means changing the place where human effort is applied.

## Bora Radar's proposal

Bora Radar was created as a concise, curated format for professionals following technology, software development, and artificial intelligence.

The editorial mission was simple:

> Inform about transformations in modern stacks — without hype, without noise and
> with the context that matters.

Each edition attempted to answer three questions:

- What really changed that week?
- Who did that change matter to?
- What was the practical impact for those working with technology?

The objective was not to compete with news portals or publish everything that had happened. It was about separating movement from noise.

Therefore, the prompts used in the research delimited specific periods, discarded minor updates and asked for geographic balance, avoiding coverage limited to just the United States.

This delimitation was essential. Without it, AI tended to return an extensive collection of releases, announcements, and numbers. With clearer editorial rules, the result began to resemble curation.

The project dashboard helps you see what an isolated edition does not show: the gradual change in editorial focus throughout the year.

<figure class="editorial-photo">
  <img src="/assets/images/bora-radar-evolucao-2025.svg" alt="Infographic with the evolution of the 26 editions of Bora Radar in four acts: signals, agents, ecosystem and fundamentals." loading="lazy">
  <figcaption>The timeline goes from the capabilities of the models to the reliability of the systems around them.</figcaption>
</figure>

## How the process worked

The production flow gained structure with each edition.

In the beginning, there were just sources, documents, and a few prompts. Over time, the experiment began to function as a small AI-augmented newsroom:

```text
fontes da semana
  → pesquisa e síntese no Gemini
  → curadoria e revisão
  → roteiro e vozes no NotebookLM
  → texto, podcast, áudio e vídeo
```

The flow below summarizes the division of labor. AI did the research, synthesis and format adaptation; human curation decided what deserved to be included in the edition and how the subject should be explained.

<figure class="editorial-photo">
  <img src="/assets/images/bora-radar-pipeline-editorial.svg" alt="Diagram of Bora Radar&#x27;s editorial pipeline, with five stages: sources, Gemini, curation, NotebookLM and multimedia outputs." loading="lazy">
  <figcaption>A canonical source allowed you to derive text, podcast and video without rebuilding the content each time.</figcaption>
</figure>

### 1. Collection of sources

The raw material came from newsletters, Hacker News, GitHub Trending, podcasts, technical channels, articles and official announcements.

The sources were gathered within a time window corresponding to the edition. The objective was to build a sufficient repertoire to compare news and identify recurring themes.

### 2. Search and synthesis with Gemini

Gemini mainly helped with searching, organizing and condensing information.

The prompts defined the period, relevance criteria and type of news sought. They also asked to avoid small product updates and look for developments with broader technical, strategic or economic impact.

In addition to the research prompts, I created a kind of editorial manual to guide the writing. He described the tone, the structure of the editions, the limits and some expressions that should be avoided.

The AI didn’t just receive the request “write a newsletter”. She received a publishing contract.

### 3. Curation and review

After the synthesis came the most important part: deciding what remained.

The most talked about news was not always the most relevant. In many cases, a splashy release shared space with a vulnerability, an architectural change, or a regulatory decision that would have more lasting consequences.

This selection continued to be human.

AI helped to condense and organize, but the identity of Bora Radar came from the cutting, the sequence of topics and the attempt to bring each news item into the reality of those who work with technology.

It was also necessary to review facts, adjust exaggerated statements, and verify that the text actually corresponded to the sources. Therefore, the edits included a recurring warning:

> This content was created with the support of generative AI and we always recommend
> critical validation of the information presented.

This wasn't just a bureaucratic footnote. It was part of the method.

### 4. Script and voices with NotebookLM

With the content consolidated, NotebookLM helped transform the sources into a conversation narrated in Brazilian Portuguese.

The prompts defined the opening, closing, pronunciation, rhythm and some characteristics of the presentation. The intention was to produce a fluid episode, without excess hesitations or unnecessary explanations.

Thus, the same content that originated the text edition also served as the basis for the podcast. The voices were generated by NotebookLM. The curation remained with me.

### 5. Multimedia publishing

The editorial base could then be reused in different formats:

- newsletter on Substack;
- podcast episode;
- audio files;
- videos;
- sharing texts;
- calls to social networks.

The project spreadsheet ended up becoming the operation's control center. It contained the numbering, dates, coverage, title, summary, prompts, opening script, validation alert, closing and publication links.

More than organizing information, this structure prevented each edition from starting from scratch.

## What the timeline revealed

The archive of 26 issues ended up recording not just isolated news, but a gradual shift in the conversation about artificial intelligence.

In the first editions, the focus was on the models' capabilities and the most immediate risks. There were failures in applications generated by AI, hallucinations, disputes over talent, copyright and concerns about reviewing code produced by models.

Then the AI started moving out of the chat window and into the workflow.

Gemini arrived at the terminal. OpenAI introduced the ChatGPT Agent. Local and open source tools gained ground. Companies began testing agents in customer service, software development and task automation.

At that moment, the question began to change.

It was no longer just “what can this model answer?” It became “what can this agent do with access to my files, systems and credentials?”.

In the following months, the models transformed into ecosystems. Sora, Claude, Gemini, Copilot and MCP began to compete for browsers, development tools, corporate suites and work interfaces.

At the same time, doubts arose about productivity, return on investment and infrastructure. The models advanced, but data centers, chip chains, operational costs and integration with existing systems continued to impose limits.

At the end of the year, the radar returned to basics.

Zero Trust, DevSecOps, microservices, npm, VS Code, React, Docker and supply chain began to take center stage in the editions. More capable agents have not reduced the importance of traditional engineering. On the contrary: they made limits, permissions, observability and security even more necessary.

The 2025 arc can be summarized like this:

> The conversation started with the capacity of the models and ended with the reliability of the
> systems around them.

## What I learned about editorial automation

### Prompt works best as contract

The best results came not from the longer prompts, but from those that clearly defined the role of each step.

Tone, structure, period, selection criteria, sources, limits and output format needed to be explicit.

When these rules were documented, the AI stopped improvising a different publication every week and started operating within an editorial system.

### A canonical font makes multimedia easier

Producing text, audio and video separately generates rework and inconsistency.

The process became simpler when the summary, script, opening, links and sharing text started to live together. From this base, the other formats became derivations of the same content.

This also makes corrections easier. Revised information in the canonical source can be updated before generating the following formats.

### Automation reduces operations, not responsibility

AI saved time on research, synthesis, structuring and format adaptation tasks. But it did not automatically resolve problems of veracity, relevance or judgment.

In practice, the effort just changed location.

I spent less time formatting documents and more time choosing news, comparing versions, correcting interpretations and connecting events.

Automating did not remove the author. It made more evident what really depended on him.

### Periodicity transforms content into an observatory

A single edition offers a snapshot of the week. Several consecutive edits reveal movements that would be difficult to perceive otherwise.

Themes that seemed isolated began to form patterns: the expansion of agents, the pressure for financial return, the growth of local tools, the dispute over interfaces and the increase in attacks on the development chain.

The file now has a different value than the individual content. He became a memory of the period.

### Archiving also needs to be part of automation

One of the less obvious lessons was realizing that publishing is only half the work.

Dates, links, IDs, media, prompts, and sources need to be preserved in a consistent manner. Small numbering errors or differing periods become difficult to correct as the history grows.

If I were to start over, I would adopt a structured format from the first edit and automate the validation of links, dates, and numbers before publishing.

## What would I do differently

An upcoming version of Bora Radar would have a more explicit editorial pipeline:

- each edition would be stored in a structured and versioned format;
- statements and sources would be separated from the final text;
- links and dates would be automatically validated;
- used prompts would be preserved along with the edit;
- derived formats would only be generated after editorial approval;
- the time saved and the number of corrections would be measured;
- changes between one edition and another could be compared.

It would also maintain a clear distinction between research, synthesis, opinion and fact. This separation would facilitate audits and allow updating an edition without rebuilding all of the content.

## The experiment ended, but the radar remained

Bora Radar was not just an attempt to automate a newsletter.

It was a test of how to combine human curation, generative models, structured documents and multimedia production into a sustainable routine.

The main learning was that the value of AI was not in generating more content. It was about reducing the friction between an editorial idea and its different forms of publication.

Technology helped research, condense, narrate and distribute. But the difference remained the same as it existed before AI: choosing what deserves attention, explaining why it matters and taking responsibility for what is published.

After 26 editions, the radar became memory.

And perhaps this is the most interesting result of the experiment: a publication created to keep up with the speed of news ended up becoming a way of looking at it from a greater distance.

The public file continues to be available on the channels where it was published.
