# When end users write synthesizer firmware

Published: 2026-12-19
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: gear_en
Content type: essay
Canonical: https://www.gpupo.com/en/gear/when-end-users-write-synthesizer-firmware/
Language: en
Portuguese original: https://www.gpupo.com/equipamento-musical/quando-o-usuario-final-escreve-o-firmware-do-sintetizador/
Translated on: 2026-12-22
Source updated: 2026-12-22
Tags: Firmware, Software development, Free software, Synthesizers, M-VAVE

---

With [fm1-dock][dock] installed, I can switch synthesizers from the front panel of the M-VAVE FM-1. On the SMK-37 Pro, [William Teclado’s Stage 37][stage] uses the pads to layer sounds like piano and strings. In another project, a program that played a single sine wave became the starting point for an electric piano.

The people behind these projects are users who replaced the *firmware*, the program stored in the device’s memory that runs when you turn it on. On the FM-1, this program reads the keys and buttons, generates sound and controls the display. Selecting a patch means choosing a sound the program offers. Installing different firmware can change even what a button does.

<figure class="editorial-photo">
  <img src="/assets/images/quando-o-usuario-final-escreve-o-firmware-do-sintetizador/fm-1.webp" alt="My pink and purple M-VAVE FM-1 on a table, with the display off, eight knobs and two rows of keys along the bottom." width="1360" height="1020" loading="eager" decoding="async">
  <figcaption>My first FM-1, photographed on November 11, 2026. Photo from my collection, rotated to make the panel easier to read, reduced and converted to WebP without cropping.</figcaption>
</figure>

## Switching synthesizers from the front panel

With [fm1-dock][dock], I spread [eighteen modules across two FM-1s][dezoito]. Each module works as an instrument I can select from the panel. In my tests with version 1.1.2, each unit played one module at a time, and switching cut off any notes still sounding. [Version 1.1.3][dock-release] also lets modules use the beat indicators on the SMK-37 pads.

In [Stage 37][stage], William Teclado gave the SMK-37 Pro pads a different job. The top eight select the main sound. The bottom row adds a second layer. Imagine a chorus where the piano keeps playing and the strings come in. According to the documentation for version 1.0, layering an organ with a Leslie effect and a piano can cause clicks as notes pile up with the sustain pedal down. I tested fm1-dock myself. The Stage 37 limitation comes from the author’s account.

## From a sine wave to an electric piano

One project that helps put the numbers below in perspective is [Dinghy][dinghy]. Press a key and it produces a sine wave, a simple sound that serves as a starting point for other instruments.

Dinghy already knows how to read keys and controls, draw on the screen, exchange MIDI messages, send audio over USB and save data to memory. Someone building an electric piano can start with a question much closer to the music. How should the sound of a note change when the player hits the key harder?

In my search for the SMK-37, **41 of 176 entries** listed Dinghy as their base. The piano on my keyboard has Dinghy in its family tree.

Dinghy uses Felucca’s hardware code with adaptations from [SLOOP][sloop]. Leonardo Mirabal used Dinghy for [Frodhes][frodhes]. Aaron Reichow built [Bark EP][bark], formerly Frodhes-Bark, on top of Frodhes.

It was still called Frodhes-Bark when I installed it on my SMK-37 Pro in November. The next day I tried editing the *Warm 77* electric piano. The four sliders controlled *Tone*, *Bark*, *Bell* and *Hammer*. Choosing *Warm 77* means picking a sound. Deciding that one slider will change how the hammer responds means designing part of the instrument.

## How many alternatives are there today?

On [December 10][inventario], I found 156 entries with downloadable files for the SMK-37 keyboard on mutant.cloud. On December 19, 2026, I ran the search again and added the FM-1. I used the [catalog filters][filtros] to select entries classified as firmware with a file for the device in question.

| Search | Entries |
| --- | ---: |
| [FM-1][fm1] | 951 |
| [SMK-37][smk] | 176 |
| In both searches | 86 |
| Distinct IDs | **1,041** |

A net increase of 20 SMK-37 entries in nine days gives a sense of the work involved in keeping up with the catalog. Calling those 20 new instruments would be a stretch. An older project can gain support for another keyboard. Even the [stock firmware][stock] appears in both sets of results.

I saved [the results of both searches as a CSV][csv]. Each row represents one catalog ID. In the `fm1` and `smk37` columns, 1 means present and 0 means absent. The `base` column reproduces the catalog entry when available. This snapshot lets you check the counts. It tells us little about how many musicians use each program or which hardware revisions they tested it on.

## What Felucca gave the developers who came next

Leo Kuroshita published the [Felucca source code][referencia] with interface tests. Joakim Eriksson wrote [fm1-emu][emulador], an *emulator* that reproduces the behavior of the FM-1 on a computer. Together they make it possible to test a variation on Felucca without the device on your desk.

In my experiment, changing the default tempo from 120 to 100 BPM caused five test groups to fail. Felucca used the same value to restore the initial settings and in [a test that stepped from 120 to 121 BPM][teste]. The corrected version used 100 BPM only at startup and kept 120 as the default elsewhere. All 119 test groups passed on the computer, and the simulated display read 100 BPM.

<figure class="editorial-photo">
  <div class="fm1-module-gallery">
    <a href="/assets/images/quando-o-usuario-final-escreve-o-firmware-do-sintetizador/felucca-120.webp"><img src="/assets/images/quando-o-usuario-final-escreve-o-firmware-do-sintetizador/felucca-120.webp" width="240" height="240" loading="lazy" decoding="async" alt="Felucca’s ANALOG ACID screen showing 120 beside the metronome."><span>Felucca 1.8.1 · 120 BPM</span></a>
    <a href="/assets/images/quando-o-usuario-final-escreve-o-firmware-do-sintetizador/felucca-100.webp"><img src="/assets/images/quando-o-usuario-final-escreve-o-firmware-do-sintetizador/felucca-100.webp" width="240" height="240" loading="lazy" decoding="async" alt="The same screen in the local version with 100 beside the metronome."><span>tempo100 · 100 BPM</span></a>
  </div>
  <figcaption>Screenshots from my test in <a href="https://github.com/joakimeriksson/fm1-emu/tree/5c6ed85df0b0bf6f0a400ce0887750707c7509ed">Joakim Eriksson’s fm1-emu</a>, 2.5 seconds into each run. Interface from <a href="https://github.com/hugelton/Felucca/tree/a4f007c9211ea5b37298c01ff6d73430fe2cb96a">Leo Kuroshita’s Felucca</a>, <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL 3.0</a>. Lossless WebP conversion.</figcaption>
</figure>

## Where AI agents come in

[Guilherme Ruppert credits Claude on FMini-1][ruppert], a Minimoog-inspired synthesizer I [installed when my FM-1 arrived][meu-fmini]. [Felucca][felucca] documents the use of agents for programming, testing, documentation, translation and maintenance. The catalog doesn’t say how many other authors did the same.

## What happens to saved songs

As of December 2026, Felucca 1.x is in maintenance mode. The team presents [Fune][fune] as its successor and [warns that songs, saved patches and plugins from Felucca can’t yet be transferred to it][felucca].

If you’re working on an arrangement, it’s worth keeping the firmware version with the project and checking that you can reopen it before switching programs. The community has found plenty of ways to make the same keyboard play something different. To finish a song, it also matters that you can get back to yesterday’s sound.

[emulador]: https://github.com/joakimeriksson/fm1-emu/tree/5c6ed85df0b0bf6f0a400ce0887750707c7509ed
[referencia]: https://github.com/hugelton/Felucca/tree/a4f007c9211ea5b37298c01ff6d73430fe2cb96a
[teste]: https://github.com/hugelton/Felucca/blob/a4f007c9211ea5b37298c01ff6d73430fe2cb96a/tests/ui_test.c#L2212-L2229
[meu-fmini]: /en/gear/turning-my-fm1-into-a-minimoog-inspired-synth/
[inventario]: /en/gear/156-firmwares-smk37-listening-guide/
[filtros]: https://github.com/konsumer/mutantcloud#links
[fm1]: https://mutant.cloud/firmware.json?device=fm1&kind=firmware&file=yes
[smk]: https://mutant.cloud/firmware.json?device=smk37&kind=firmware&file=yes
[stock]: https://mutant.cloud/stock
[csv]: /assets/dados/firmwares-m-vave-2026-12-19.csv
[dinghy]: https://github.com/zvenson/dinghy
[sloop]: https://github.com/isod89/sloop-fm1
[frodhes]: https://github.com/leonardoMirabal/frodhes
[bark]: https://github.com/areichow/bark-ep
[dock]: https://github.com/joakimeriksson/fm1-dock
[dezoito]: /en/gear/two-fm1s-eighteen-instruments-fm1-dock/
[dock-release]: https://github.com/joakimeriksson/fm1-dock/releases/tag/v1.1.3
[stage]: https://github.com/williamteclado/stage37/tree/v1.0
[ruppert]: https://github.com/ruppert/fmini-1#3-credits
[felucca]: https://github.com/hugelton/Felucca
[fune]: https://github.com/hugelton/Fune
