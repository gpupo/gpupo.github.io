# Two small synthesizers, eighteen instruments: my fm1-dock laboratory

Published: 2026-12-11
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: gear_en
Content type: essay
Canonical: https://www.gpupo.com/en/gear/two-fm1s-eighteen-instruments-fm1-dock/
Language: en
Portuguese original: https://www.gpupo.com/equipamento-musical/dois-fm1-dezoito-instrumentos-fm1-dock/
Translated on: 2026-12-12
Source updated: 2026-12-12

---

I have two small M-VAVE FM-1 synthesizers. Together, they now hold eighteen modules ranging from tonewheel organ to FM synthesis, with references including the Minimoog, Prophet-5, Yamaha DX7, and Roland JP-8000. They offer different ways of producing and organizing sounds inside the same two devices.

I assembled this selection with **[fm1-dock, by Joakim Eriksson](https://github.com/joakimeriksson/fm1-dock)**. It accepts instruments as modules, stores them in the FM-1's memory, and lets me choose which to play from the panel, without reinstalling firmware for each change. On each device, I select one module at a time; internal tracks and layers depend on the chosen instrument.

The experience began with the second FM-1, which arrived on December 11, 2026, and received ten modules. Later that day, I returned to the first, where I had already [installed the Minimoog-inspired FMini-1](/en/gear/turning-my-fm1-into-a-minimoog-inspired-synth/), and assembled a complementary selection of eight.

After installation on December 11, I spent several minutes exploring and enjoying the instruments. My reaction to switching from the panel was: **“It turned out really well.”**

<nav class="post-toc" aria-label="Article contents" markdown="1">
## In this article

- [A musical map of the eighteen modules](#musical-map)
- [Gallery: one screen for each instrument](#gallery)
- [How I migrated while keeping a way back](#migration)
- [The second FM-1's ten modules](#the-second-fm-1s-ten-modules)
- [The first FM-1's eight modules](#the-first-fm-1s-eight-modules)
- [Choose an instrument and start playing](#playing)
</nav>

## A musical map of the eighteen modules
{: #musical-map}

The selection expands the [six families of electronic instruments](/en/gear/six-families-of-electronic-instruments/) I had been organizing. Hybrid, virtual analog, and generative approaches join the picture here.

This is a map for my studies, grouped by the modules' references and musical roles. **All are software engines running on the FM-1**: “analog” and “electromechanical” describe their references, not the physical construction of these devices. Categories can overlap, and a module may offer more than one voice mode.

| Family or approach | Available modules |
|---|---|
| Electromechanical references and physical modeling | [B3 ORGAN](#b3-organ), [KEYS](#keys) |
| Monophonic analog references | [FMINI-1](#fmini-1), [FLAT-20](#flat-20), [ARP 2600](#arp-2600), [ATEK303](#atek303) |
| Polyphonic analog references | [OBERVAVE](#obervave), [FM-106](#fm-106), [PROPHET](#prophet), [SCINTILLA](#scintilla), [CS-1](#cs-1) |
| Digital FM synthesis | [FM6](#fm6) |
| Hybrid synthesis | [ESQ-1](#esq-1) |
| Virtual analog | [JT-80X0](#jt-80x0) |
| String machines and pads | [EMINENT](#eminent), [ENSEMBLE](#ensemble) |
| Drum machines | [MINIPOPS](#minipops) |
| Generative music | [AMB-1](#amb-1) |

On the second FM-1, I started with OBERVAVE and added other sound families. For the first, I wanted to keep a Moog-style instrument and make room for Super Saw, hybrid synthesis, acid bass, pianos, and ambient sounds. The module order in the descriptions below follows my selection for each unit.

## Gallery: one screen for each instrument
{: #gallery}

Each thumbnail links to the module's description and larger image. These are **reference screens published in the fm1-dock catalog**, with credits in the individual figures. The descriptions come from the projects.

<div class="fm1-module-gallery">
  <a href="#obervave">
    <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-obervave.webp" alt="" width="480" height="480" loading="lazy" decoding="async">
    <span>OBERVAVE</span>
  </a>
  <a href="#fm-106">
    <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-fm106.webp" alt="" width="480" height="480" loading="lazy" decoding="async">
    <span>FM-106</span>
  </a>
  <a href="#fm6">
    <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-fm6.webp" alt="" width="480" height="480" loading="lazy" decoding="async">
    <span>FM6</span>
  </a>
  <a href="#prophet">
    <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-prophet.webp" alt="" width="480" height="480" loading="lazy" decoding="async">
    <span>PROPHET</span>
  </a>
  <a href="#b3-organ">
    <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-b3.webp" alt="" width="480" height="480" loading="lazy" decoding="async">
    <span>B3 ORGAN</span>
  </a>
  <a href="#scintilla">
    <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-scintilla.webp" alt="" width="480" height="480" loading="lazy" decoding="async">
    <span>SCINTILLA</span>
  </a>
  <a href="#cs-1">
    <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-cs1.webp" alt="" width="480" height="480" loading="lazy" decoding="async">
    <span>CS-1</span>
  </a>
  <a href="#eminent">
    <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-eminent.webp" alt="" width="480" height="480" loading="lazy" decoding="async">
    <span>EMINENT</span>
  </a>
  <a href="#arp-2600">
    <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-arp2600.webp" alt="" width="480" height="480" loading="lazy" decoding="async">
    <span>ARP 2600</span>
  </a>
  <a href="#minipops">
    <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-minipops.webp" alt="" width="480" height="480" loading="lazy" decoding="async">
    <span>MINIPOPS</span>
  </a>
  <a href="#fmini-1">
    <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-fmini.webp" alt="" width="480" height="480" loading="lazy" decoding="async">
    <span>FMINI-1</span>
  </a>
  <a href="#jt-80x0">
    <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-jt80x0.webp" alt="" width="480" height="480" loading="lazy" decoding="async">
    <span>JT-80X0</span>
  </a>
  <a href="#esq-1">
    <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-esq1.webp" alt="" width="480" height="480" loading="lazy" decoding="async">
    <span>ESQ-1</span>
  </a>
  <a href="#flat-20">
    <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-flat20.webp" alt="" width="240" height="240" loading="lazy" decoding="async">
    <span>FLAT-20</span>
  </a>
  <a href="#atek303">
    <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-atek303.webp" alt="" width="480" height="480" loading="lazy" decoding="async">
    <span>ATEK303</span>
  </a>
  <a href="#amb-1">
    <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-amb.webp" alt="" width="480" height="480" loading="lazy" decoding="async">
    <span>AMB-1</span>
  </a>
  <a href="#keys">
    <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-keys.webp" alt="" width="480" height="480" loading="lazy" decoding="async">
    <span>KEYS</span>
  </a>
  <a href="#ensemble">
    <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-ensemble.webp" alt="" width="480" height="480" loading="lazy" decoding="async">
    <span>ENSEMBLE</span>
  </a>
</div>

## How I migrated while keeping a way back
{: #migration}

I used **[fm1-dock 1.1.2](https://github.com/joakimeriksson/fm1-dock/releases/tag/v1.1.2)**, in the **Empty package for FM-1**. It includes the basic SINE instrument and leaves room to choose modules. I preferred the package published by the project, without modifying its code or setting up a build environment.

### The devices had different starting points

| Unit | Memory chip | State preserved before the dock | Final configuration |
|---|---|---|---|
| Second FM-1 | `0x856014`, 1 MiB | Original memory, with firmware 015 and factory data | Ten modules, OBERVAVE selected, 172 KiB free |
| First FM-1 | `0xB36014`, 1 MiB | State with FMini-1 2.5.0; then V15 reinstalled and initialized | Eight modules, ENSEMBLE selected, 88 KiB free |

On the second device, I could preserve the memory as it came from the factory. On the first, before installing FMini-1, I had kept only a recording of its original sound. The full backup made now preserves the already modified state. **Reinstalling the official firmware and making another copy does not recreate the factory state from before my changes.**

For each backup, we used **[M-Flasher 0.12.1](https://github.com/jvitkauskas/m-flasher)** and made two independent reads of the entire 1 MiB memory. The tool checked CRC32 against the chip; we then compared the files byte for byte and their SHA-256 hashes against the metadata. Each BIN was kept alongside its JSON, separated by unit, date, and firmware state.

Physical restoration of those backups was not tested. The recorded copies remain on the same computer; a copy on independent media still needs to be made. An official firmware package does not replace a full backup of the unit.

### On the first FM-1, I went through official V15

Before replacing FMini-1 with the dock, I asked for research into the recommendation to pass through official firmware. The [dock's troubleshooting documentation](https://joakimeriksson.github.io/fm1-dock/midi.html) describes a specific case: when radio calibration data is missing and **NO CAL** appears, it advises installing the official firmware, allowing it to start, and then reinstalling the dock.

I chose to take that step as preparation, without having confirmed NO CAL on my device or a requirement to follow that path for every change. We used **V15**, matching the unit's recorded original identity, with the package checked against a pinned revision of M-VAVE's official repository. After startup, a power cycle, and confirmation of **FM-1_015**, we made another full backup. We did not decode the calibration data or test Bluetooth.

### Verified writing and modules installed in stages

Before writing the dock, we rechecked the unit, its state, and the files. The Empty package checksum matched the author's published value. For the modules, we kept locally calculated hashes, URLs, sizes, versions, and the catalog at that time.

Empty was installed through M-Flasher, preserving the original bootloader. The tool verified the write using CRC32, and a full readback confirmed that the bootloader and bytes outside the written region remained identical to the previous backups. Both devices responded as **fm1-dock 1.1.2, build 04d94f9**. We sent modules over USB MIDI using `dock.py`.

On the second FM-1, all ten modules fit in the chosen order. On the first, I left **KEYS and ENSEMBLE until last**, because the catalog marked them untested. I installed the other six, confirmed **“everything working,”** and made another configuration backup before continuing. KEYS was added and tested separately, **“tested OK,”** before ENSEMBLE. After restarts, all eight were still present and OK.

On both units, the first query after installation showed **1CPU**, with the second core locked until a power cycle. After that cycle, we confirmed **2CPU active** and the modules preserved. We did not determine the cause of the initial indication. Final queries showed zero audio overruns and zero second-core timeouts; these were checks at that moment, not prolonged performance measurements. On the first FM-1, of the 88 KiB free, the largest contiguous area was 72 KiB.

### Codex also helped look after the devices

I carried out the process with Codex's help on Linux. It assisted with hardware identification, read and write commands, file checks, artifact organization, and recording each intervention in the devices' individual records. The first attempt to prepare the Python dependency failed because ALSA development libraries were missing; we used Python 3.12 with a prebuilt binary package to continue.

The physical tests and listening impressions came from me. The records keep commands, times, outputs, and results, including what remains unverified: saving and retaining presets, prolonged tests of each module, and a detailed account of ENSEMBLE's sounds. The minutes I spent exploring sounds do not replace those checks.

## The second FM-1's ten modules

### OBERVAVE

[OBERVAVE](https://github.com/zvenson/obervave), by zvenson, provides eight voices shared between four tracks, with an arpeggiator, sequencer, and effects. Its approach is polyphonic synthesis with an analog character. The four tracks belong to the module itself: they do not mean four other dock instruments loaded together.

On the PERFORM page, the screen brings together filter cutoff, resonance, envelope amount, and release. This was the module I left selected on the second FM-1 to begin testing.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-obervave.webp" alt="OBERVAVE screen on A DARK ARP, with four circular filter and envelope controls, a waveform, and step indicators." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Reference screen from the <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_obervave.png">fm1-dock catalog</a>. Module: <a href="https://github.com/zvenson/obervave">zvenson</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### FM-106

[FM-106](https://github.com/PatttF/fm-106), by PatttF, takes the Roland Juno-106 as its reference. The catalog lists six voices, 128 factory presets, BBD-style chorus, an arpeggiator, and a sequencer.

The interface combines fader-style controls with an oscilloscope. It organizes editing differently from OBERVAVE's four circular controls, although both belong to the analog-style group.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-fm106.webp" alt="FM-106 screen on A85 Rocket Men, showing six voices, four VCF faders, and a blue oscilloscope." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Reference screen from the <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_fm106.png">fm1-dock catalog</a>. Module: <a href="https://github.com/PatttF/fm-106">PatttF</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### FM6

[FM6](https://github.com/keremimo/melodee), by Kerem Kilic, uses Melodee's engine to offer DX7-style six-operator FM synthesis. There are 32 operator algorithms, with feedback, envelopes, and keyboard scaling. The catalog lists up to sixteen voices using both cores.

It includes 24 original sounds and accepts DX7 voices sent over SysEx. This distinguishes import compatibility from the installed bank: the project does not include Yamaha voices.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-fm6.webp" alt="FM6 screen on TINE EP, with algorithm, feedback, brightness, and modulation envelope controls." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Reference screen from the <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_fm6.png">fm1-dock catalog</a>. Module: <a href="https://github.com/keremimo/melodee">Kerem Kilic (Melodee)</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### PROPHET

[PROPHET](https://github.com/keremimo/melodee) also comes from Kerem Kilic's Melodee, but follows the Prophet-5 Rev 4 approach. The catalog describes eight voices, Poly-Mod, two filter characters, glide, unison, and a Vintage control.

The module includes INIT and eight original patches and allows sending a compatible bank over SysEx. Sequential's factory programs are not part of this selection; the included sounds belong to the project.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-prophet.webp" alt="PROPHET screen on STRINGS, with bars for cutoff, resonance, envelope amount, and release." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Reference screen from the <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_prophet.png">fm1-dock catalog</a>. Module: <a href="https://github.com/keremimo/melodee">Kerem Kilic (Melodee)</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### B3 ORGAN

[B3 ORGAN](https://github.com/R-Jeb/setBfree-fm1), by R-Jeb, changes families: it is a tonewheel organ derived from setBfree. The catalog describes three manuals, drawbars, percussion, vibrato, and chorus, as well as overdrive, reverb, EQ, and a Leslie effect.

Drawbars are the stops that combine components of the organ's sound. The screen shows these bars and separates information for upper, lower, and pedal manuals, rather than presenting editing as a synthesizer's oscillators and filter.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-b3.webp" alt="B3 ORGAN 0.7.4 screen with nine upper drawbars, LOWER and PEDAL information, and percussion, Leslie, drive, and reverb controls." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Reference screen from the <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_b3.png">fm1-dock catalog</a>. Module: <a href="https://github.com/R-Jeb/setBfree-fm1">R-Jeb</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### SCINTILLA

[SCINTILLA](https://github.com/joakimeriksson/scintilla-fm1), by Joakim Eriksson, takes the Elka Synthex as its reference. The catalog description lists eight voices and eighty factory patches, including the sound identified as laser harp.

The image shows RING MOD., with filter and envelope controls and a keyboard drawn at the bottom. That is the project's presentation; my installation confirmed the module's presence, without comparing its patches with a physical Synthex.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-scintilla.webp" alt="SCINTILLA screen on RING MOD., with cutoff, resonance, envelope, and release bars above a keyboard." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Reference screen from the <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_scintilla.png">fm1-dock catalog</a>. Module: <a href="https://github.com/joakimeriksson/scintilla-fm1">Joakim Eriksson</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### CS-1

[CS-1](https://github.com/twochannels/CS-1), by twochannels, starts from the Yamaha CS-80 concept: a polyphonic synthesizer with two layers per voice. The catalog lists eight voices, effects, user presets, and response to key velocity and pressure.

On screen, two rows of tone selectors make the layered organization visible. BLADE BRASS appears beside brightness, resonance, and mix controls.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-cs1.webp" alt="CS-1 screen with two colored rows of TONES selectors, BRASS 1 and BRASS 2, and the BLADE BRASS preset." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Reference screen from the <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_cs1.png">fm1-dock catalog</a>. Module: <a href="https://github.com/twochannels/CS-1">twochannels</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### EMINENT

[EMINENT](https://github.com/joakimeriksson/fm1-dock/tree/main/modules/eminent), by Joakim Eriksson, focuses on Eminent 310-style strings, with ensemble chorus and a Small Stone-inspired phaser. The catalog describes four registers and sixteen voices.

The main controls adjust attack, release, chorus, and phaser. The scope is more focused than a synthesizer with many pages: shaping the growth, duration, and movement of that string sound.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-eminent.webp" alt="EMINENT 310 screen on STRINGS 8 feet plus 4 feet, with values and bars for attack, release, chorus, and phaser." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Reference screen from the <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_eminent.png">fm1-dock catalog</a>. Module: <a href="https://github.com/joakimeriksson/fm1-dock/tree/main/modules/eminent">Joakim Eriksson</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### ARP 2600

[ARP 2600](https://github.com/joakimeriksson/fm1-dock/tree/main/modules/arp2600), by Joakim Eriksson, combines a monophonic voice with a 1601-inspired sequencer. The engine described in the catalog includes two oscillators, noise, a ring modulator, and a 24 dB filter, plus envelopes and modulation.

The sequencer has sixteen steps, and the keys can transpose the sequence. The project's chosen screen shows exactly that part, with the WARM BASS patch and two rows of notes.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-arp2600.webp" alt="ARP 2600 screen on WARM BASS, with the 1601 sequencer in two rows of eight steps and tempo 128." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Reference screen from the <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_arp2600.png">fm1-dock catalog</a>. Module: <a href="https://github.com/joakimeriksson/fm1-dock/tree/main/modules/arp2600">Joakim Eriksson</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### MINIPOPS

[MINIPOPS](https://github.com/joakimeriksson/fm1-dock/tree/main/modules/minipops), by Joakim Eriksson, is the drum machine in this selection, inspired by the Korg Mini Pops 7. The catalog describes ten rhythm keys that can be combined, A/B selection, and fourteen percussion sounds that can also be triggered manually.

It takes the place of the instrument selected in the dock. Having MINIPOPS installed alongside synthesizers does not by itself provide accompaniment for another module.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-minipops.webp" alt="MINIPOPS screen on ROCK 1 at 120 BPM, with A/B selection, ten rhythm bars, and tambourine, guiro, and quijada labels." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Reference screen from the <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_minipops.png">fm1-dock catalog</a>. Module: <a href="https://github.com/joakimeriksson/fm1-dock/tree/main/modules/minipops">Joakim Eriksson</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

## The first FM-1's eight modules

### FMINI-1

[FMINI-1](https://github.com/ruppert/fmini-1), by Guilherme Ruppert, keeps a three-oscillator Moog-style instrument in this selection, with noise, a 24 dB ladder filter, and two hundred patches. The catalog also describes drive, chorus, delay, and reverb.

The module uses the engine, patches, and effects from FMini-1 2.5.13, with the dock's interface and arpeggiator. **The standalone firmware's sequencer is not included.** It continues the instrument I was already using, with that difference in features.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-fmini.webp" alt="FMINI-1 screen on PAD SWELL, FILTER page, with cutoff, emphasis, contour, and keyboard tracking." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Reference screen from the <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_fmini.png">fm1-dock catalog</a>. Module: <a href="https://github.com/ruppert/fmini-1">Ruppert</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### JT-80X0

[JT-80X0](https://github.com/bk40-home/M-vance), by bk40-home, previously called M-Vance, is a virtual analog synthesizer inspired by the Roland JP-8000/8080. Its approach includes Super Saw, a JP-style filter, an arpeggiator, a two-track sequencer, and sixty-four programs.

The catalog lists eight voices, polyphonic, mono, and unison modes, plus layer and split. It includes effects and compatible SysEx patch import. This was the Super Saw option I wanted to add to the first FM-1.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-jt80x0.webp" alt="JT-80X0 screen on Pluck 04, with four circular cutoff, resonance, delay, and reverb controls." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Reference screen from the <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_jt80x0.png">fm1-dock catalog</a>. Module: <a href="https://github.com/bk40-home/M-vance">bk40-home</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### ESQ-1

[ESQ-1](https://github.com/joakimeriksson/fm1-esq), by Joakim Eriksson, follows the Ensoniq ESQ-1's hybrid approach: eight voices, each with three wavetable oscillators passing through a four-pole filter. It also offers a sequencer and eight tracks over MIDI.

**The catalog package uses replacement waves and an original song.** Ensoniq's original wave ROMs and programs are not included; the project page lets users send their own compatible copies.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-esq1.webp" alt="ESQ-1 screen with segmented characters, SEQUENCER, EPIANO, step and bar indicators, and tempo 84." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Reference screen from the <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_esq1.png">fm1-dock catalog</a>. Module: <a href="https://github.com/joakimeriksson/fm1-esq">Joakim Eriksson</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### FLAT-20

[FLAT-20](https://github.com/thenewwazoo/FLAT-20), by Brandon Matthews, takes the Korg MS-20 as its reference. The catalog describes one monophonic voice, two oscillators, KORG35 high-pass and low-pass filters, and a patch panel with eight virtual cables.

There is also a modulation generator, two envelopes, and twenty-six presets. The image highlights modulation and envelope controls and graphs; it is the smallest screenshot in this set, kept at its original size to preserve sharpness.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-flat20.webp" alt="FLAT-20 screen with MODULATION GENERATOR and ENVELOPE GENERATOR 1 controls and yellow modulation and envelope graphs." width="240" height="240" loading="lazy" decoding="async">
  <figcaption>Reference screen from the <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_flat20.png">fm1-dock catalog</a>. Module: <a href="https://github.com/thenewwazoo/FLAT-20">Brandon Matthews (thenewwazoo)</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### ATEK303

[ATEK303](https://animatek.github.io/FM1-Animatek/), by Animatek, is a TB-303-style acid bass machine with its own pattern generator. The catalog describes creating, mutating, and editing sequences of up to sixty-four steps.

The line can start with PLAY and be modified through filter and envelope controls. Drive, chorus, synchronized delay, and reverb complete the advertised features. When saving, the pattern is stored with the sound, according to the project's documented procedure.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-atek303.webp" alt="ATEK303 screen with COSMIC TRAX in PLAY, blue cutoff, resonance, envelope, and decay controls, and a row of steps." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Reference screen from the <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_atek303.png">fm1-dock catalog</a>. Module: <a href="https://animatek.github.io/FM1-Animatek/">Animatek</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### AMB-1

[AMB-1](https://charlesvestal.github.io/fm1-amb/), by Charles Vestal, offers generative ambient music. The catalog presents it as a Music for Airports-inspired machine: pads, looping bells, and a gliding bass keep playing while their parameters are adjusted.

The interface replaces most modules' dark pages with a light field of dots and controls for evolution and movement. It invites following and intervening in an unfolding performance, alongside playing notes directly.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-amb.webp" alt="Light AMB-1 screen in Garden mode, with D Dorian, Dm7, colored dots, four bars, and Tempo, Evolve, Motion, and Drift controls." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Reference screen from the <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_amb.png">fm1-dock catalog</a>. Module: <a href="https://charlesvestal.github.io/fm1-amb/">Charles Vestal</a> · <a href="https://www.mozilla.org/en-US/MPL/2.0/">MPL-2.0</a>.</figcaption>
</figure>

### KEYS

[KEYS](https://github.com/joakimeriksson/fm1-dock/tree/main/modules/keys), by Joakim Eriksson, combines clavinet, electric piano, and acoustic piano through physical models. Rather than simply selecting a recording, it generates sound from models of strings, tines, and soundboards. The catalog describes ten presets and velocity response in all three families.

The EP BARK screen shows tone, decay, and pickup controls. This was the module I tested separately and confirmed with **“tested OK”** before adding ENSEMBLE.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-keys.webp" alt="KEYS screen on EP BARK, E.PIANO family selected, with Tone, Decay, Pickup, and Volume bars." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Reference screen from the <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_keys.png">fm1-dock catalog</a>. Module: <a href="https://github.com/joakimeriksson/fm1-dock/tree/main/modules/keys">Joakim Eriksson</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### ENSEMBLE

[ENSEMBLE](https://github.com/joakimeriksson/fm1-dock/tree/main/modules/ensemble), by Joakim Eriksson, based on ENSEMBLE from bonszaimusic's Caravel, brings together fourteen string, choir, and darker pads. The catalog describes six voices and a stereo ensemble effect with three delay lines.

The controls let you move between these families and adjust tone, depth, effect speed, envelope, and registers. It was the last module installed and remained selected after restart; I did not record a detailed description of its sound.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-ensemble.webp" alt="ENSEMBLE screen on GLASS CHOIR, with attack, release, register, and breath bars and ENVELOPE AND VOICE text." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Reference screen from the <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_ensemble.png">fm1-dock catalog</a>. Module: <a href="https://github.com/joakimeriksson/fm1-dock/tree/main/modules/ensemble">Joakim Eriksson, after bonszaimusic&#x27;s Caravel</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

## Choose an instrument and start playing
{: #playing}

Switching from the panel was the most satisfying part. Following the [fm1-dock guide](https://joakimeriksson.github.io/fm1-dock/guide.html):

1. I hold **HOME alone for about 1.5 seconds**.
2. I turn **SELECT** or **PRESETS** to choose the instrument.
3. I press **SEL** to load it.

I tested it, and it worked. Switching cuts off the previous instrument's notes, so any edit I want to keep must be saved first. Each device plays its selected module: installing MINIPOPS alongside OBERVAVE does not make the drums automatically accompany the synthesizer.

Now I have an accessible way to explore different approaches to synthesis and keyboards. I can explore FMINI-1's filter, begin understanding FM6's operators, adjust B3 ORGAN's drawbars, and try JT-80X0's Super Saw. These software adaptations give me a starting point for studying their references.

Installation is finished, and I have already had time to enjoy the instruments. The musical study is beginning.
