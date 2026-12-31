# Using Codex to look after my tablature

Published: 2026-09-08
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: music_en
Content type: essay
Canonical: https://www.gpupo.com/en/music/using-codex-to-look-after-my-tablature/
Language: en
Portuguese original: https://www.gpupo.com/musica/usando-o-codex-para-cuidar-das-minhas-tablaturas/
Translated on: 2026-12-12
Source updated: 2026-12-07

---

Digital scores seem simple until the library grows.

<figure class="editorial-photo">
  <img src="/assets/images/musica/usando-o-codex-para-cuidar-das-minhas-tablaturas-capa.webp" alt="Laptop with score folders, a guitar, and a hand reviewing a music sheet in pencil." width="1536" height="864" loading="lazy" decoding="async">
  <figcaption>AI-generated illustration for this article.</figcaption>
</figure>

One file sits in Downloads, another is `versao-final-2.mscz`, a tablature exists only as PDF, and I forget whether the last change was musical or layout. When MuseScore saves again, the whole file changes. Git knows something changed but cannot alone distinguish notes, TAB frets, and page spacing.

I began a dedicated score and tablature repository. [Codex](https://learn.chatgpt.com/use-cases) acts as a technical librarian: receiving files, preserving sources, organizing works, converting when needed, checking, generating PDFs, and recording Git history.

It remains a musical library, with care familiar from software projects.

## One folder per work

The `partituras-tablaturas` repository is divided by instrument:

```text
partituras-tablaturas/
├── INBOX/
├── library/
│   ├── guitar/
│   ├── bass/
│   ├── ensemble/
│   └── studies/
├── scripts/
├── templates/
└── README.md
```

Each work gets a directory:

```text
library/guitar/toshiki-soejima--feel-like-makin-love/
├── README.md
├── SOURCE-NOTES.md
├── score.musicxml
├── toshiki-soejima--feel-like-makin-love--guitar.mscz
├── source/
│   ├── arquivo-original.mxl
│   └── arquivo-original.musicxml
└── exports/
    └── toshiki-soejima--feel-like-makin-love--guitar.pdf
```

`.mscz` is my main editable source. MusicXML supports interoperability and inspection; PDF is derived for reading, printing, and visual checking.

Conversions can lose MuseScore-specific layout, playback, or linked-staff details. The repository identifies musical authority rather than treating all files as equivalent.

## Everything begins in INBOX

Downloaded material goes to `INBOX/` before deciding location or names. I ask Codex to process it under repository rules:

1. identify received files;
2. carefully inspect archives;
3. extract available metadata;
4. compare apparent duplicates;
5. propose a category;
6. preserve originals;
7. name the MuseScore source explicitly;
8. document limitations;
9. generate and review the PDF;
10. update the general index;
11. validate the library;
12. record the round in Git.

Explicit names replace `score.mscz` and `tablatura-final.mscz`:

```text
t-bone-walker--stormy-monday--bassline.mscz
t-bone-walker--stormy-monday--guitar-lesson.mscz
toshiki-soejima--feel-like-makin-love--guitar.mscz
```

They remain identifiable outside their folders.

## Preserve before transforming

Received material is never overwritten.

A `.musicxml` remains original. If accompanied by `.mxl`, its contents are inspected and compared.

For *Feel Like Makin' Love*, differently named downloads contained the identical score: MusicXML inside `.mxl` had the same SHA-256 as the separate file. Documentation records two representations of one source, not two editions.

Hashes of important files confirm preservation, not musical correctness.

## Staff and TAB need to agree

The same guitar pitch can occur on several strings and frets. Checking pitch alone does not preserve the transcriber's fingering.

I prefer linked staff and TAB in one document: notation supports reading; TAB preserves physical execution. Checking combines:

```text
musical pitch
string
fret
```

String 3, fret 4 must produce the written note in the declared tuning.

For *Feel Like Makin' Love*, 187 positions matched their pitches. Good mathematical consistency evidence, but not a musical evaluation of each fingering.

## When chord notes changed order

An unexpected problem appeared.

MuseScore 3 internally reordered some imported chord notes by pitch. The first TAB restoration applied strings/frets in original order, potentially assigning positions to wrong notes.

The PDF still looked like tablature, but strings were swapped.

The correction linked each position to its MIDI pitch:

```text
MIDI pitch → sequence of string/fret positions
```

Correct fingerings then survive note reorder, preserving repeated-pitch occurrences as a sequence.

Generating `.mscz` without technical errors does not prove the score correct. We had to open, re-export, and compare with the musical source.

## Layout becomes a documented choice

I use four bars per system with staff and TAB. Eight can suit simple material, but tests usually made frets and rhythms too small.

Not a blind rule: bar 40 of *Feel Like Makin' Love* has eight sixteenth-note triplet groups. Placing it after preceding bars squeezed triplet numbers.

The final page became:

```text
37–39
40–43
```

Three bars on the first line give the dense passage room in the last system. Recording the decision avoids rediscovering its reason next year.

## The PDF needs reading too

Export is not automatic acceptance.

Pages are rendered as images and checked for:

- cut-off titles;
- cramped systems;
- orphan bars;
- overlapping TAB numbers;
- broken symbols;
- poor margins;
- blank pages;
- bad section breaks;
- chords or directions colliding with staves.

Structural checking found wrong note/string/fret associations; visual checking found triplet-number collisions.

A valid file can produce a poor reading score. Both musical data and the page on the stand need checking.

## Document without inventing missing information

If composer, arranger, capo, key, or license is undeclared, the repository records `Não informado` (“Not provided”). A name in the title does not automatically become formal credit.

Toshiki Soejima appears in *Feel Like Makin' Love*'s name, but MusicXML does not formally identify him as composer or arranger. I preserved the distinction.

Only bars 1–43 were reconstructed from a Songsterr excerpt. The work remains `Working`: incomplete and awaiting audio/video comparison.

States:

```text
Draft
Working
Ready
Archived
```

They describe documentary and musical maturity, not ratings of music or transcribers.

## Git as work memory

A commit records results and remaining state. A translated, shortened version of a real example:

```text
feat(guitar): add Feel Like Makin' Love

Cycle:
- [x] preserve and compare MXL and MusicXML sources
- [x] create linked staff and TAB
- [x] validate 187 fingerings
- [x] review the four-page PDF
- [ ] obtain continuation beyond bar 43

Next:
- incorporate subsequent bars when available

Risks:
- reconstructed, incomplete excerpt
- formal authorship and license undeclared
```

This operational memory lets us recover completed and pending work and claims needing care.

Git does not understand music; binary history simply gains context.

## Decisions I still need to make

Codex organizes, converts, compares, and finds inconsistencies. It does not replace my musical review, especially because learning motivates this process.

It must not decide a phrase sounds better, invent missing chords, complete absent bars, or confirm reconstruction fidelity without an appropriate reference.

The division I seek:

```text
Codex
→ organization and preservation
→ conversion and structural validation
→ string/fret checking
→ layout and PDF preparation
→ documentation and Git

My role
→ interpretation and musical intention
→ checking by ear
→ fingering choice
→ final approval
```

The roles meet: an agent may flag an impossible position, but I decide a playable alternative. It may show a cramped bar; I judge whether a new break helps.

## A library that can keep changing

Each work gains a history: source, transformations, MuseScore version, pending review, layout reasoning.

New versions have comparison references; missing continuations have places to enter; fingering changes do not disappear inside another “final” file.

Codex is helping turn my tablature folder into a versioned musical library. Technical work becomes traceable; responsibility for decisions changing the music stays with me.
