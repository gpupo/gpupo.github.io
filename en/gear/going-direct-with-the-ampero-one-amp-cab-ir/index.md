# Going direct with the Ampero One: when should I use AMP and CAB/IR?

Published: 2026-10-21
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: gear_en
Content type: essay
Canonical: https://www.gpupo.com/en/gear/going-direct-with-the-ampero-one-amp-cab-ir/
Language: en
Portuguese original: https://www.gpupo.com/equipamento-musical/tocando-em-linha-amp-cab-ir-ou-modelagem-pura/
Translated on: 2026-12-12
Source updated: 2026-10-21

---

I own a Hotone Ampero One, and I had a question about going direct at church: do I need to simulate an amplifier and cabinet, or can I use compression, EQ, and other effects and send the sound to the mixer?

The answer changes with the instrument and the tone I want. To begin, I needed to separate the amplifier's role from the cabinet's.

## What changes when I switch the cabinet off

**AMP and CAB are also part of modeling**. The distinction that helps me here is whether to use a simulated cabinet. Switching CAB off removes a stage that colors the sound; the modeled amplifier and effects can remain in the chain.

The two possibilities look like this:

- **With a simulated cabinet:** effects, modeled amplifier, and CAB/IR.
- **Without a simulated cabinet:** effects and, if useful, a modeled amplifier or preamp, with CAB off.

Compression, EQ, chorus, and noise reduction can fit into either chain.

AMP simulates the amplifier or preamp. CAB simulates the cabinet and its speakers, usually with the coloration of a microphone setup. A cabinet IR is another way of representing that response: it can include cabinet and microphone coloration, but on its own it does not reproduce amplifier saturation.

<figure class="editorial-photo">
  <img src="/assets/images/equipamento-musical/tocando-em-linha/ampero-editor.webp" alt="Ampero Editor with the effects chain at the top and compressor controls below." width="591" height="338" loading="lazy">
  <figcaption>Ampero Editor 1.2.9: AMP, IR, and CAB appear as separate blocks in the effects chain.</figcaption>
</figure>

## With bass, I can start with the direct sound

With bass guitar, I can start with a direct signal to the mixer, without simulating a cabinet. I can shape dynamics and EQ without trying to reproduce a miked cabinet. [Radial's documentation](https://www.radialeng.com/product/prodi) describes this use of a DI to send bass to the PA.

Cabinet simulation enters when I want that coloration as part of the instrument: a different distribution of mids, a different attack texture, and a different response at the frequency extremes. It can help produce an amplifier sound, including when using drive.

[Origin Effects](https://origineffects.com/2023/06/15/tech-tips-three-pedals-two-approaches-one-very-compact-bass-board/) demonstrates both approaches on the same pedalboard: a console tone and an Ampeg SVT tone with a simulated 8×10 cabinet. They are two choices of sound.

One detail caught my attention: **using a DI does not mean going without cabinet simulation**. In the [SansAmp Bass Driver](https://www.tech21nyc.com/products/sansamp-2/bass-driver-30/), for example, speaker simulation is part of the analog circuit. Loading an IR is not required to get that coloration.

For my bass at church, my starting point was a chain with compression, EQ, and a low-gain preamp or AMP, with CAB off.

## With guitar, the cabinet carries more weight in the decision

With electric guitar, the cabinet is a central part of the tone I tend to associate with an amplifier. It colors the mids and limits the highs. Microphone placement adds another layer.

Sending only the modeled AMP to the PA, the sound system serving the audience, can leave that filtering missing. With distortion, the highs can become especially harsh. Even with a clean sound, the cabinet helps shape the identity of the rig.

For an amplifier tone straight into the mixer, I would start with **AMP + CAB/IR**. [BOSS documents this combination when connecting the ME-90 to a PA](https://articles.boss.info/five-ways-to-connect-the-boss-me-90/). I can also explore a sound without a cabinet if that is what I am after.

On the Ampero, I would start with a simple chain:

**Guitar → compressor/drive → AMP → CAB/IR → delay/reverb → mixer.**

If the output feeds a physical guitar cabinet, the situation changes: the speakers already provide that filtering, and I would normally switch CAB/IR off. If I use the regular input of an amplifier, I also need to consider its preamp when deciding whether to leave AMP on in the pedalboard.

## What about captures?

The [Ampero One 3.1 update](https://www.hotone.jp/announcements/ampero-sound-clone-release) allows importing Sound Clone files. For now, I have preferred to leave captures aside and focus on the amplifier models and effects I already use.

To continue exploring the subject, I recommend this video:

<iframe src="https://www.youtube-nocookie.com/embed/F1FilUC5i4w" title="Recommended video for further exploration of modeling and captures" width="560" height="315" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

[Open the video on YouTube](https://www.youtube.com/watch?v=F1FilUC5i4w).

## References

- [Hotone — Ampero One: modeling and IR support](https://www.hotone.com/products/multi-effects/ampero-one).
- [Hotone Japan — Sound Clone update, including Ampero One 3.1](https://www.hotone.jp/announcements/ampero-sound-clone-release).
- [Radial — ProDI and connecting bass to a PA](https://www.radialeng.com/product/prodi).
- [Origin Effects — two approaches to direct bass tone](https://origineffects.com/2023/06/15/tech-tips-three-pedals-two-approaches-one-very-compact-bass-board/).
- [Tech 21 — Bass Driver DI and built-in speaker simulation](https://www.tech21nyc.com/products/sansamp-2/bass-driver-30/).
- [BOSS — connecting amplifier and cabinet modeling to a PA](https://articles.boss.info/five-ways-to-connect-the-boss-me-90/).
