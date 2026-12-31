# From improvisation to collection: an agent to organize my bass and guitar phrases

Published: 2026-10-15
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/from-improvisation-to-collection-an-agent-to-organize-my-bass-and-guitar-phrases/
Language: en
Portuguese original: https://www.gpupo.com/posts/do-improviso-ao-acervo-um-agente-para-organizar-minhas-frases-de-baixo-e-guitarra/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Bass guitar, Guitar, Music Recording, Music study, Agents, Python, FFmpeg

---

During my music study, I play a phrase, repeat it with another intention, change the timbre, pick up the bass and return to the guitar. In the middle of this process an idea appears that deserves to be kept. Then another. Next thing I know, there are several minutes of recording. And then to find those few seconds that matter?

<figure class="editorial-photo">
  <img src="/assets/images/do-improviso-ao-acervo-um-agente-para-organizar-minhas-frases-de-baixo-e-guitarra/multitrack-recording.webp" alt="A tape recorder with two reels and a row of controls." width="980" height="726" loading="lazy" decoding="async">
  <figcaption>A Tascam multitrack recorder. Iainf / <a href="https://commons.wikimedia.org/wiki/File:Tascam-16Track.jpg">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:Tascam-16Track.jpg#Licensing">public domain</a>. Uncropped WebP copy.</figcaption>
</figure>

It was to solve this part that I created an agent to organize and cut my personal recordings of bass and guitar phrases. The recorder files enter and small identified excerpts come out, ready to listen, compare and develop.

In [text about McCartney's DAWless and mine](/en/music/mccartneys-dawless-and-mine/), the question was how to better exploit the recorder I already have. Here, the problem appears after recording: how to return to ideas without having to search for each one within an entire session.

The agent organizes this work with a Python script, which uses FFmpeg to find pauses in the audio. The cuts follow duration and signal level criteria; there is no automatic assessment of the musical quality of the phrases.

## The pause as a marker

During studying, there is already a very natural way of separating ideas: touching and stopping.

A pause of one or two seconds usually marks the end of an attempt, the moment to think about the next sentence or simply the interval to reposition the hand. The project takes advantage of this behavior to find possible splits in the recording.

The processing looks for these pauses and exports the regions between them as individual WAV files. At the current setting, a pause of at least **1.2 seconds**, below the configured threshold of **−40 dB**, may indicate a clipping. Sensitivity can be adjusted depending on the recording level and equipment noise. Silence, here, means signal below this threshold, not necessarily complete absence of sound.

This allows you to continue recording without interrupting the flow to create a file for each idea. The organization happens later.

There is, of course, a musical decision involved. A long note, a harmonic or a guitar with a lot of sustain requires care: the sound can be low and still be part of the phrase. Therefore, detection parameters need to respect the material, and listening to the limits of the cuts remains the best way to confirm the result.

## Each sentence gets an address

Files with names like `ZOOM0015_TrLR.WAV` work fine inside the recorder. A few weeks later, they say little about what is there.

The generated excerpts are given names with date, time, instrument and part number:

```text
2026-10-14-17h10-bass-part02.wav
2026-10-12-12h46-guitar-part03.wav
```

This makes it easier to locate a session and distinguish bass ideas from guitar ideas. In this version, the date and time reference comes from the modification of the original file, in local time. It's an organizational criterion: if this date has been changed when copying or editing the file, the name does not prove the moment I touched it.

The project also supports writes within subfolders. I can copy the folders created by the recorder to an input area called `INBOX`, maintaining the organization that came from the card.

Instrument identification can come from the folder name or be assigned during processing. For the files that arrived without this information, I used a frequency analysis, performed separately, to infer whether they were bass or guitar. I then passed this classification to the script. In this material, the difference between timbres was clearly marked: the bass concentrated more energy in the bass.
