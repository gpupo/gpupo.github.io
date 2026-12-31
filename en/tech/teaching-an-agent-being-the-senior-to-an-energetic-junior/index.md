# Teaching an agent: being the senior to an energetic junior

Published: 2026-09-20
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/teaching-an-agent-being-the-senior-to-an-energetic-junior/
Language: en
Portuguese original: https://www.gpupo.com/posts/ensinar-um-agente-e-ser-o-senior-enquanto-ele-e-o-junior-com-muita-energia/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: AI Agents, Human supervision, Documentation, MuseScore, Automation, Music

---

An AI agent can produce something in minutes that would take me an afternoon to put together. It reads files, organizes folders, writes documentation, generates a score and even performs checks. This energy is useful. But speed is not the same thing as criteria.

<figure class="editorial-photo">
  <img src="/assets/images/ensinar-um-agente-e-ser-o-senior-enquanto-ele-e-o-junior-com-muita-energia/pair-programming.webp" alt="Two people look at code on a laptop screen together." width="1280" height="854" loading="lazy" decoding="async">
  <figcaption>Working side by side at a computer. WOCinTech Chat / <a href="https://commons.wikimedia.org/wiki/File:Wocintech_%28microsoft%29_-_61_%2825926639341%29.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>. Uncropped WebP copy.</figcaption>
</figure>

I have organized a personal library of sheet music and study materials. Part of the work is technical: preserving the original files, recording the origin of each PDF, identifying repeated versions and making it clear which images will only serve as a reference for future transcription. Part of it is musical: deciding how that information should appear to whoever is playing.

I already wrote about [how I use Codex to take care of my tabs](/en/music/using-codex-to-look-after-my-tablature/). As I continued this work, I realized that the relationship with the agent increasingly resembled a familiar dynamic: I was in the senior role, while he was working as a high-energy junior.

Not because the agent is a person at the beginning of their career. The comparison concerns the division of labor: he can do a lot, but he still depends on someone who explains the objective, the conventions and the approval criteria.

## I was teaching library conventions

Throughout the process, I gave instructions that an experienced colleague would give to someone coming to the project.

I informed them that I had updated the environment to MuseScore 4. I showed the continuation of a score in a photograph. I asked that materials that were not editable scores also be saved, but without forcing them into the same category. Handouts and references for future transcriptions needed to remain in the library, with their origin and purpose documented, without pretending that they were works ready for editing.

I also established rules to preserve the files received, separate sources from derivatives and record what still needed review. These decisions ended up in the repository instructions and in the documentation for each work.

It wasn't just a to-do list. I was making library conventions explicit.

## A plausible choice was not the right choice

So I asked:

> Create a MuseScore file with the *Blue Monk* melody, but applied to the
> double bass.

The agent did a lot of things right. He used the score I had provided as a reference, wrote the 12 measures, placed the melody in the bass sound register, created a tablature for four strings and linked the staff and TAB in the same file.

It also recorded editorial choices and tested the results. The work's documentation includes 65 notes on each staff and 65 editable correspondences between traditional notation and tablature. After saving to MuseScore, a MusicXML comparison confirmed that concert pitches, rhythms, slurs, and string and fret positions remained the same.

But the agent made a decision that I wouldn't have made. He chose a treble clef with an octave indication below because the melody was visually cleaner. There was a technical justification: the high register would require fewer supplementary lines.

An important convention was missing from my context. In my library, a score for double bass must use a bass clef, even when registering the melody makes the reading visually less compact.

My review fit in one sentence.

The agent redid the staff in bass clef indicating the octave below and repeated the checks. The change of representation did not alter the melody, rhythms, slurs or tablature positions.

## Teaching is not rewriting the model

When I say I'm teaching an agent, I don't mean that a fix permanently rewrote the model or guaranteed that they'll repeat that choice in any future conversation.

I'm doing something more concrete: taking a criterion out of my head and putting it in the workplace.

This criterion may appear in the repository's instructions, in the work's README, in a template, in an automated validation or in the Git history. This way, the next task doesn't just depend on memory of the conversation. The project now carries part of the context necessary to guide and review the work.

In the case of the clave, the correction resolved the current work. To become a reusable convention, it needs to be registered in the place where the next agent — or myself in the future — will look for the library rules.

Teaching, in this sense, is transforming tacit knowledge into consultable criteria.

## The senior remains responsible for the result

A junior colleague doesn't need the senior to dictate every click. It needs to understand the objective, know the design conventions, and receive clear review when a plausible choice is not the right choice.

The senior, in turn, does not need to redo everything. You need to recognize the detail that matters, explain why it matters and accept approval of the result.

With agents, I try to keep a similar split:

```text
agente
→ investigar e executar
→ organizar e documentar
→ comparar e verificar
→ tornar pendências visíveis

minha parte
→ definir intenção e convenções
→ avaliar escolhas plausíveis
→ revisar o que exige conhecimento do contexto
→ responder pelo resultado
```

The analogy ends there. A junior professional learns within a trajectory, develops his or her own judgment and shares human responsibilities that an agent does not have. I use comparison only to think better about guidance, execution and review.

The best collaboration is not the one that requires no human review. This is what makes the review small, specific and effective.

The agent entered with energy to assemble, document and check the score. I went in with knowledge of the instrument, my preferences and the standard I want to maintain. One sentence was enough to correct the direction because the work was legible — and because I was able to recognize the criteria that were still only in my head.
