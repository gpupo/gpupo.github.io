# Organizing presets without turning my pedalboard into a warehouse of sounds

Published: 2026-09-06
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: music_en
Content type: essay
Canonical: https://www.gpupo.com/en/music/organizing-presets-without-a-warehouse-of-sounds/
Language: en
Portuguese original: https://www.gpupo.com/musica/como-estou-organizando-presets-sem-transformar-a-pedaleira-num-deposito-de-sons/
Translated on: 2026-12-12
Source updated: 2026-12-07

---

I have a Hotone Ampero One and, like many digital processors, it offers too many possibilities.

<figure class="editorial-photo">
  <img src="/assets/images/musica/como-estou-organizando-presets-sem-transformar-a-pedaleira-num-deposito-de-sons-capa.webp" alt="Digital effects processor with three footswitches, configuration cards, and a guitar behind." width="1536" height="864" loading="lazy" decoding="async">
  <figcaption>AI-generated illustration for this article.</figcaption>
</figure>

Amplifiers, cabinets, compressors, drives, modulation, delays, reverbs, IRs, amplifier clones, and dozens of parameters.

The problem is not a lack of options. It is turning all of that into a set of sounds I know and can use without thinking too much.

My first attempt at organization still carried the most obvious preset logic: a clean patch, another with drive, another for solos. After I began building the sounds in practice, I changed my mind.

<figure class="editorial-photo">
  <img src="/assets/images/como-estou-organizando-presets-sem-transformar-a-pedaleira-num-deposito-de-sons/pedaleira-analogica.webp" alt="Colorful effects pedals connected by cables on a wooden floor, seen from above." width="1500" height="1000" loading="lazy" decoding="async">
  <figcaption>Someone else’s analog pedalboard, with a familiar organizational challenge. Michael Morel / <a href="https://commons.wikimedia.org/wiki/File:Pedalboard_(995939579).jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/2.0/deed.en">CC BY 2.0</a>. Uncropped WebP copy.</figcaption>
</figure>

## The bank became a context

Instead of:

```text
Patch 1 → clean
Patch 2 → drive
Patch 3 → solo
```

I began thinking:

```text
BANK → a musical context

Patch 1 → AMP/CAB A
Patch 2 → AMP/CAB B
Patch 3 → AMP/CAB C
```

My first banks:

```text
P01  Worship Bass
P02  Rock Bass
P03  Pop Bass
P04  Soul Bass

P07  Blues Vintage Guitar
P08  Blues Modern Guitar
P09  Jazz Traditional Guitar
P10  Jazz / Fusion Guitar
```

The [firmware 3.1 manual][manual-ampero-one] organizes the 99 user patches into 33 banks of three. But those three patches do not have to represent three gain levels. I began using them as three sound platforms for the same purpose.

For `Worship Bass`, I compare:

```text
P01-1
Alchemy Pre
Adam 1x15

P01-2
Ampage Flip
Flip Top 1x15

P01-3
Ampage Classic
Ampage 8x10
```

All remain `Worship Bass`. The amp/cab pairing changes.

That small change reorganized my work.

## First I compare platforms

Before deciding how much chorus to add, which drive to use, or which frequency to cut with EQ, I want to discover the foundation of the sound.

I keep the rest relatively stable and primarily change:

```text
AMP
CAB
```

That creates a small A/B/C experiment. I do not need to decide beforehand which model ought to be better. I put three candidates under my feet and play.

On bass, this became especially interesting because I found models quite different from each other: cleaner preamplification, B-15, SVT, Mesa Bass, and 1x15, 2x10, 4x10, and 8x10 cabinets.

I can choose by hearing rather than description.

I am not yet seeking the definitive combination. I want to notice what changes when I replace only the platform and keep the rest of the patch similar.

## Effects come afterward

When a combination makes sense, I try surrounding effects.

For gospel/funk, functions look roughly like:

```text
COMPRESSION
↓
DRIVE / PREAMP
↓
AMP
↓
CAB
↓
EQ
```

The order and available blocks impose limits, but this diagram helps me ask what each stage ought to do.

Among bass effects:

```text
Basshammer 1
Basshammer 2
Solid Steel
Bass Crusher
Behemoth M
```

[According to the manual][manual-ampero-one], Basshammer variants derive from the Aguilar Tone Hammer with drive off/on. Behemoth M is inspired by Darkglass Microtubes B7K. Solid Steel blends original and processed signals.

For me, the most interesting thing is not discovering which of those names is “best.” It is hearing what each piece adds before introducing the next.

## Drive need not mean another patch

If the base works, I can keep:

```text
compressor  ON
preamp      ON
drive       switchable
```

I can use a footswitch to turn drive on and off.

The patch remains the same. What changes is a state inside it.

That leaves the three bank patches available for something more structural: comparing different amplifiers and cabinets.

This organization is still being tested. Perhaps I will prefer a separate drive patch again in some context. For now, being able to make the A/B/C comparison has proved more useful.

## Deliberate room to grow

I left banks without fixed purposes.

Bass:

```text
P01–P04  defined
P05–P06  reserve
```

Guitar:

```text
P07–P10  defined
P11–P12  reserve
```

It may look wasteful. To me, it is room for the organization to grow without rebuilding it for every new need.

If a set specifically for fretless, picked bass, or some context I have not imagined appears, there is a place for it.

## Then I built an app to read the processor

During that process, a consequence appeared that I had not planned.

The Ampero can export presets to a `.prst` file. I decided to examine it.

It was binary, but not completely opaque. After some investigation, I identified the structure of its 99 user patches. Outside the processor screens, I wanted to see each patch’s name, volume, and tempo, active modules, chosen amplifiers and cabinets, and chain organization.

That is where **Ampero PRST Inspector** came from: a small local application I created to help read these exports.

It does not edit the processor or `.prst`. It reads an exported copy and turns binary content into a report. It identifies 99 patches, nine modules each, active states, recognized models, parameters, and chain order. It can also produce documents for keeping outside Ampero Editor.

The first report confirmed the three `Worship Bass` platforms. It also showed `P02-1`, `P02-2`, and `P02-3` were copies of the same Basshammer 2, Ampage Classic, and Ampage 8x10 combination.

It was exactly the kind of thing I could not perceive by looking only at the list of names.

The application remains a prototype. It was built from the file I exported and checked against firmware 3.1’s effects list. When it does not recognize an ID, it preserves the number rather than guessing a name.

I do not yet know whether the same structure will remain in future firmware. That is why I treat the application only as a way to inspect my current file, rather than a specification of the format.

Even with that limitation, the experience changed. The processor stopped being the only place where I can see the configuration.

I can document what I built, place two reports side by side, and recognize which banks I really finished and which I merely began.

## Presets began resembling configuration

This may be the most familiar part for me, because I already work this way in software.

I have a configuration. I change it. Test. Compare. Keep a previous version. When something works, it becomes a new reference.

With presets, I began doing almost the same thing: build, export, open in the app, play, compare, adjust, and export again.

I do not want to turn this into complicated infrastructure. A `.prst` file and local reader already solve much of what I need now.

## Sound Clones appeared too

Firmware 3.1's [Sound Clone][manual-ampero-one] imports external models through Ampero Editor:

```text
.nam
.tone
.clo
```

That means the amp library no longer ends at the processor’s internal models. I can load a NAM capture, for example, and place it beside other options in the bank.

That was where the same problem reappeared outside the processor. If I merely download models, the computer folder can become another warehouse of sounds.

## A library before the pedalboard

I began **My Library Sound Clone**, a personal library of [TONE3000](https://www.tone3000.com/) tones for [Neural Amp Modeler](https://www.neuralampmodeler.com/).

Each tone has a folder with `.nam` files and a record of description, authorship, signal chain, and original link. Uncataloged material stays in a provisional inbox.

The first inventory held two bass tones with ten NAM models and four guitar tones with 87. One Dumble ODS #102-inspired set accounted for 83 guitar models.

The number helped me see the difference between a tone and a variation. I had six sets to study, but 97 files I could load. Treating each file as an indispensable new sound would reproduce on the computer the very excess I was trying to resolve on the pedalboard.

The library is not an import queue. It preserves models, sources, and a chance to hear before choosing Ampero slots. Authorship, source, and license stay with each set. Publisher conditions apply, so this library is personal and private.

The idea remains the same: I do not want to load hundreds of models. I want to find a few that deserve a place in my language of tones.

## Fewer presets, more references

Increasingly, I see the processor as a small library of references rather than a collection of sounds.

I want quick answers:

```text
What is my worship bass sound?

Which platform works best for blues?

Which amp/cab is here?

What changed since the previous version?
```

I do not need a hundred answers. I need to know a few well.

The organization I am building is not trying to use every feature. It tries to reduce the space of possibilities until the chosen sounds become familiar.

The processor stops being a preset warehouse and begins becoming an instrument I am learning to know.

[manual-ampero-one]: https://res.hotoneaudio.com/prod/support/Ampero%20One_Online%C2%A0Manual_EN_Firmware%20V3.1.1773037044207.pdf "Hotone Ampero One manual for firmware 3.1"
