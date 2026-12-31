# 156 firmwares for the SMK-37 and a listening guide

Published: 2026-12-10
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: gear_en
Content type: essay
Canonical: https://www.gpupo.com/en/gear/156-firmwares-smk37-listening-guide/
Language: en
Portuguese original: https://www.gpupo.com/equipamento-musical/inventario-firmwares-smk37-seis-familias/
Translated on: 2026-12-12
Source updated: 2026-12-10

---

The M-VAVE SMK-37 can become an organ, electric piano, synthesizer, or drum machine with a firmware change. When I looked for what was available for the keyboard, I found 156 options on mutant.cloud. I wanted to decide where to start listening.

<figure class="editorial-photo">
  <img src="/assets/images/inventario-firmwares-smk37-seis-familias.webp" alt="SMK-37-inspired keyboard in the foreground beneath an arc of six instruments, from organ to drum machine." width="1600" height="900" loading="eager" decoding="async">
  <figcaption>AI-generated editorial illustration.</figcaption>
</figure>

I used the same [six families from the previous article][familias] to organize the selection. They help compare things the catalog places side by side, such as a Hammond B3-inspired organ and a Rhodes-inspired electric piano. I have not installed the firmware from this survey on the SMK-37 yet. The descriptions come from the projects, and sound comparisons await listening.

## What went into the count

On December 10, 2026, mutant.cloud listed 1,198 firmware projects and tools for several devices. The SMK-37 filter with a file available returned **156 entries**, including stable and testing versions. Of these, 77 also carried the FM-1 tag, and 75 offered an FM-1 file in this selection. An entry may have different files for the SMK-37 Pro and Elite. Projects with a *Try* button can be heard in the browser emulator. [Filtered catalog][catalogo] · [JSON data][catalogo-json]

## 1. Electromechanical instruments

The open-source organ emulator setBfree is the foundation of four tonewheel projects.

- Ruppert's Hammond-inspired organs, with drawbars and a rotary speaker. [OrganVave](https://mutant.cloud/?device=smk37#/p/organvave) · [OrganVave-1](https://mutant.cloud/?device=smk37#/p/organvave-1)
- Two other setBfree-derived versions, by R-Jeb and ograndebe. [setBfree-fm1](https://mutant.cloud/?device=smk37#/p/setbfree-fm1) · [fm1wheel](https://mutant.cloud/?device=smk37#/p/fm1wheel)
- Orgelbobo's project also describes itself as an organ. [orgigs](https://mutant.cloud/?device=smk37#/p/orgigs)

The electric pianos use physical modeling. Frodhes, by Leonardo Mirabal, also models vibraphone and marimba. Bark EP, by Aaron Reichow, is a derivative previously called Frodhes-Bark, with Rhodes and Wurlitzer models. [Frodhes](https://mutant.cloud/?device=smk37#/p/frodhes) · [Bark EP](https://mutant.cloud/?device=smk37#/p/bark-ep)

fm1-dock also offers B3 ORGAN and KEYS. The former comes from R-Jeb's setBfree-fm1. The latter combines modeled piano, electric piano, and clavinet. [Official module catalog][dock-modulos]

## 2. Monophonic analog synthesizers

These are digital recreations of analog instruments that serve as references for bass lines and melodies played one note at a time.

- Three oscillators and a 24 dB-per-octave ladder filter in Ruppert's Minimoog-inspired firmware. This is the one I [already installed on my FM-1][meu-fm1]. [FMini-1](https://mutant.cloud/?device=smk37#/p/fmini)
- An Arturia MiniBrute-inspired virtual analog monosynth, with ultrasaw and a PWM square wave. [MB-1](https://mutant.cloud/?device=smk37#/p/mb1)
- A suboscillator and resonant filter in Andrew GG's project inspired by the Roland S-1 and SH-101. It has a mono mode and also plays chords. [S1Vave](https://mutant.cloud/?device=smk37#/p/s1vave)
- A circuit-modeled TB-303 and a Polivoks-inspired synthesizer, both by HanzVolt and listed with an Elite file. [HV-303](https://mutant.cloud/?device=smk37#/p/hv-303) · [P-Vox](https://mutant.cloud/?device=smk37#/p/p-vox)
- A monosynth with spatial delay and an EMS Synthi AKS-inspired pin-matrix synthesizer, both with Pro files. [YANKI](https://mutant.cloud/?device=smk37#/p/yanki-smk37-pro) · [ziviSynthi-AKS](https://mutant.cloud/?device=smk37#/p/zivisynthi-aks)

Nano Freak also starts from FMini-1, with the MicroFreak as a reference. I keep it near this family because of the code's origins. The fm1-dock catalog also lists a dedicated ARP 2600 module. [Nano Freak](https://mutant.cloud/?device=smk37#/p/nano-freak-fm1) · [Official module catalog][dock-modulos]

## 3. Polyphonic analog synthesizers

This is where I found the most references from the previous article as separate firmware projects. The idea here is to play chords and hear how each engine handles its voices.

- Eight voices in zvenson's project inspired by American polysynths of the late 1970s and early 1980s. There is an MPE variant by RainViert. [OberVave](https://mutant.cloud/?device=smk37#/p/obervave) · [ObervaveMPE_RAIN](https://mutant.cloud/?device=smk37#/p/obervavempe-rain)
- Two adaptations by andrewrasta, one inspired by the Yamaha CS series and another by the Juno-106. Jr-106 is also in the catalog, with a generic description that leaves its Juno reference open. [CS-1](https://mutant.cloud/?device=smk37#/p/cs-1-andrewrasta) · [FM-106](https://mutant.cloud/?device=smk37#/p/fm-106-andrewrasta) · [Jr-106](https://mutant.cloud/?device=smk37#/p/jr-106)
- An OB-6-inspired recreation and firmware combining OberVave with JIANT DRUM-X drums. [knobi-six](https://mutant.cloud/?device=smk37#/p/knobi-six) · [SMKSYNTH](https://mutant.cloud/?device=smk37#/p/smksynth)
- A Felucca-based polysynth with an arpeggiator, an eight-voice adaptation of the Synth1 recreation, and an S1Vave variant with pattern banks. [Golana](https://mutant.cloud/?device=smk37#/p/golana-andrewrasta) · [M-Vsynth2](https://mutant.cloud/?device=smk37#/p/mvsynth2) · [S1Vave-Banks](https://mutant.cloud/?device=smk37#/p/s1vave-banks)

DUELL puts two sounds in one firmware, allows morphing between two versions of each sound, and includes digital engines such as wavetable. For Elka Synthex and Prophet-5 references, fm1-dock lists Scintilla and PROPHET. Saadet also offers a Prophet engine and a Juno-106-inspired engine. [DUELL](https://mutant.cloud/?device=smk37#/p/duell) · [Official module catalog][dock-modulos] · [Saadet](https://mutant.cloud/?device=smk37#/p/saadet)

## 4. Digital FM synthesizers

I found routes to DX7 sounds in different environments. dxsloop brings DX7 banks into the SLOOP workflow. Melodee includes the Dexed engine, and Saadet lets you play FM6 as one of its engines. fm1-dock offers FM6 as a module. [dxsloop](https://mutant.cloud/?device=smk37#/p/dxsloop-andrewrasta) · [Melodee](https://mutant.cloud/?device=smk37#/p/melodee) · [Saadet](https://mutant.cloud/?device=smk37#/p/saadet) · [Official module catalog][dock-modulos]

- Four-operator FM inspired by the Sega Genesis YM2612, and eight-voice polyphonic FM also suited to drones. [OPN-1](https://mutant.cloud/?device=smk37#/p/opn-1-andrewrasta) · [ARTIHIVE KHAV](https://mutant.cloud/?device=smk37#/p/artihive)
- A modification of the factory firmware to load one DX7 drum voice per pad. [SMK-37 Pro Acidsound Mod](https://mutant.cloud/?device=smk37#/p/smk-37-pro-acidsound-mod)
- A controller for the VIBE FM plugin, which produces sound on the computer. learning-fm-smk appeared in the name search, with an Elite file and no description clarifying what it does. [VIBE FM Link](https://mutant.cloud/?device=smk37#/p/vibe-link) · [learning-fm-smk](https://mutant.cloud/?device=smk37#/p/learning-fm-smk)

## 5. String machines

Shine On, by zvenson, starts from OberVave and simulates the divide-down approach of 1970s string machines. FMEL-1 and SMKTRON reach strings, flutes, and choirs through the Mellotron and its tapes as a reference. Antonio Altea's FMEL-1 has SMK-37 files and also received an adaptation by genkigenki. [Shine On](https://mutant.cloud/?device=smk37#/p/shineon) · [FMEL-1](https://mutant.cloud/?device=smk37#/p/fmel) · [FMEL-1 adaptation](https://mutant.cloud/?device=smk37#/p/fmel-1-smk-37) · [SMKTRON](https://mutant.cloud/?device=smk37#/p/smktron)

Within fm1-dock, EMINENT follows the Eminent 310 reference with a phaser. ENSEMBLE combines strings, choirs, and pads. [Official module catalog][dock-modulos]

## 6. Drum machines

Rooster BB-1, by Başar Ünder, is closest to the drum machine I wanted to study. It starts from the Booster BRX-12 and offers 27 rhythms that can be combined. fm1-dock also lists MINIPOPS, inspired by the Korg Mini Pops 7. [Rooster BB-1](https://mutant.cloud/?device=smk37#/p/roosterbb1) · [Official module catalog][dock-modulos]

Among programmable machines, Hortator has eight tracks. X0X adaptations combine 808 and 909 drums with 303 bass. Clepsydra starts from the idea of a water clock, and noiz_demons explores percussion through randomization. [Hortator](https://mutant.cloud/?device=smk37#/p/hortator-andrewrasta) · [X0X-RMX](https://mutant.cloud/?device=smk37#/p/fm1-x0x-rmx-andrewrasta) · [X0X SMK-37](https://mutant.cloud/?device=smk37#/p/x0x-smk-37) · [X0X37](https://mutant.cloud/?device=smk37#/p/x0x37) · [Clepsydra](https://mutant.cloud/?device=smk37#/p/clepsydra) · [noiz_demons](https://mutant.cloud/?device=smk37#/p/noiz-demons)

## What comes with fm1-dock

fm1-dock, by Joakim Eriksson, lets you change synthesizers by holding HOME, without rewriting firmware for every change. Its mutant.cloud entry highlights CS-1, Scintilla, OberVave, and a few additional modules such as FM-1 SID, AMB-1, and FoMni. That shorter list made me check the names in the official catalog. It also lists B3 ORGAN, KEYS, FMINI-1, ARP 2600, PROPHET, FM6, EMINENT, ENSEMBLE, and MINIPOPS. [mutant.cloud entry](https://mutant.cloud/?device=smk37#/p/fm1-dock) · [Official module catalog][dock-modulos]

The Standard edition already includes CS-1, Scintilla, and OberVave. Digital for SMK-37 includes FM6, ARTIHIVE, and KEYS. To find out what remains available to add, consult the module catalog after choosing an edition. [fm1-dock page][dock] · [Version 1.1.2][dock-release]

## Beyond the six families

Much of the catalog serves other purposes. There are instruments designed for building complete tracks, generative experiments, MIDI tools, and even games.

- **Grooveboxes and sequencers.** SLOOP has several adaptations. Felucca and Skiff are also routes for playing and programming on the keyboard. [SLOOP Pro](https://mutant.cloud/?device=smk37#/p/sloop-pro) · [Snoop37](https://mutant.cloud/?device=smk37#/p/snoop37) · [sloop-smk37](https://mutant.cloud/?device=smk37#/p/sloop-smk37) · [Felucca SMK-37](https://mutant.cloud/?device=smk37#/p/felucca-smk-37) · [Skiff](https://mutant.cloud/?device=smk37#/p/skiff) · [Clipper Pro](https://mutant.cloud/?device=smk37#/p/clipper-pro) · [JamesOS](https://mutant.cloud/?device=smk37#/p/jamesos)
- **Experimental and generative.** jaak-stjaaques combines Karplus–Strong synthesis and a Turing Machine in Beachcomber, four tape loops in LOOPHEADS, and a simulated ant colony in Anthem. [Beachcomber](https://mutant.cloud/?device=smk37#/p/beachcomber) · [Knots](https://mutant.cloud/?device=smk37#/p/knots) · [LOOPHEADS](https://mutant.cloud/?device=smk37#/p/loopheads) · [Anthem](https://mutant.cloud/?device=smk37#/p/anthem) · [FRASIL](https://mutant.cloud/?device=smk37#/p/frasil) · [AMB-1 SMK-37](https://mutant.cloud/?device=smk37#/p/amb-1-smk-37) · [Impressionism](https://mutant.cloud/?device=smk37#/p/fm-1-impressionism)
- **Chords and arrangers.** FoMni uses the pads as an Omnichord-style strumming surface. Polly provides accompaniment following the chords. [fm1-chord](https://mutant.cloud/?device=smk37#/p/fm1-chord-andrewrasta) · [FoMni SMK-37](https://mutant.cloud/?device=smk37#/p/fomni-smk-37) · [Polly SMK-37](https://mutant.cloud/?device=smk37#/p/polly-smk-37)
- **Games.** A PICO-8 console, an arcade collection, and a note-reading game. [picovave](https://mutant.cloud/?device=smk37#/p/picovave) · [cozy-fm1-games](https://mutant.cloud/?device=smk37#/p/cozyfm1games) · [NOTE RUSH 37](https://mutant.cloud/?device=smk37#/p/note-rush-37)

Other synthesis engines appear too, including SQ-80, SID, and Kayak, alongside tools such as the DUMBMIDI controller and the Dinghy and smk37-base development foundations. The catalog also includes factory files by model. [SQ-80](https://mutant.cloud/?device=smk37#/p/sq-80) · [SID-1](https://mutant.cloud/?device=smk37#/p/sid-1-andrewrasta) · [Kayak](https://mutant.cloud/?device=smk37#/p/kayak) · [DUMBMIDI](https://mutant.cloud/?device=smk37#/p/dumbmidi) · [Dinghy](https://mutant.cloud/?device=smk37#/p/dinghy) · [smk37-base](https://mutant.cloud/?device=smk37#/p/smk37-base) · [Factory firmware](https://mutant.cloud/?device=smk37#/p/stock)

## Where Firmware Hub fits

Firmware Hub is another entry point for the FM-1. It mirrors open-source projects and offers browser installation. Several projects there have SMK-37 adaptations on mutant.cloud, including Felucca, SLOOP, X0X, Melodee, FM-106, and Skiff. For zp12, ChoralRoot, FuMi-1, MYCELIUM, and GHOULBOX, the consulted filter showed no keyboard file. [Firmware Hub][hub] · [Filtered catalog][catalogo]

FM-1+VA, by Madeline, is closed-source, and the Hub directs users to the author's installer. For factory FM-1 firmware, the Hub offers V15 restoration and points to M-VAVE's downloads area for V16. [Baud Girl](https://baudgirl.com/work/FM-1+VA/install) · [Firmware Hub][hub] · [M-VAVE downloads](https://www.m-vave.com/download)

## Where I will start

1. **Electromechanical.** Play the same chord on OrganVave and Frodhes to compare drawbars with the Rhodes response to key strength.
2. **Analog mono.** Use FMini-1, which I already know from the FM-1, as a reference for bass lines and melodies.
3. **Analog poly.** Play chords on OberVave and hear how the eight voices sustain.
4. **Digital FM.** Explore dxsloop's DX7 banks in the SLOOP workflow I already use.
5. **Strings.** Hear how Shine On's registers and ensemble effect change a sustained chord.
6. **Rhythm.** Combine ready-made rhythms on Rooster BB-1 as a starting point for hearing what interests me in Mini Pops 7-style machines.

[familias]: /en/gear/six-families-of-electronic-instruments/
[meu-fm1]: /en/gear/turning-my-fm1-into-a-minimoog-inspired-synth/
[catalogo]: https://mutant.cloud/?device=smk37&file=yes
[catalogo-json]: https://mutant.cloud/firmware.json?device=smk37&kind=firmware&file=yes
[dock]: https://joakimeriksson.github.io/fm1-dock/
[dock-modulos]: https://github.com/joakimeriksson/fm1-dock/blob/main/docs/modules/modules.json
[dock-release]: https://github.com/joakimeriksson/fm1-dock/releases/tag/v1.1.2
[hub]: https://thefirmwarehub.com/
