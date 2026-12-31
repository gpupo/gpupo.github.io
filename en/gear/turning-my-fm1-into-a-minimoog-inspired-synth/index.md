# Turning my FM-1 into a Minimoog-inspired synth

Published: 2026-11-11
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: gear_en
Content type: essay
Canonical: https://www.gpupo.com/en/gear/turning-my-fm1-into-a-minimoog-inspired-synth/
Language: en
Portuguese original: https://www.gpupo.com/equipamento-musical/transformando-meu-fm1-num-synth-inspirado-no-minimoog/
Translated on: 2026-12-12
Source updated: 2026-11-14

---

<figure class="editorial-photo">
  <img src="/assets/images/transformando-meu-fm1-num-synth-inspirado-no-minimoog.webp" alt="Pink M-Vave FM-1 with purple keys, black knobs, and an unlit screen, photographed diagonally on a wooden table." width="1200" height="1600" loading="eager" decoding="async">
  <figcaption>My M-Vave FM-1.</figcaption>
</figure>

When my M-Vave FM-1 arrived, I already had a list of firmware projects to try. I wanted to discover how many different instruments could fit into the same device, using projects developed by its community.

After researching and trying a few options in the emulator, I chose **FMini-1 v2.5.0**, by Guilherme Ruppert. The [project describes itself][fmini] as a Minimoog Model D emulation for the FM-1, with effects, an arpeggiator, and a sequencer. That was what attracted me: exploring another form of synthesis on hardware I already owned.

Before I could play, however, I went through an investigation involving USB, browser permissions, and MIDI device names. I worked through the process with Codex, using a Linux machine to query the device, record the results, and eventually send the firmware from the terminal.

## A reminder of the factory sound

I began by checking its original operation. The device produced sound, but did not show a firmware version at startup, and I could not find an identification number on the label. Over USB, Linux recognized it as an audio and MIDI device. A MIDI identity query returned `FM-1_015`, indicating version 15.

Before replacing the firmware, I recorded fifteen seconds playing preset **099 BLOCK**, captured directly over USB in stereo at 44.1 kHz and 24 bits. I listened to the file and confirmed that it was what I had played. I kept the raw WAV and recording details.

This was an audio reference of the original instrument. I did not make a full memory backup or export its presets, so the recording would not allow me to restore the previous state.

## The installer found the device, then lost it

My first attempt was through the browser, on Firmware Hub. The site complained that MIDI access with SysEx was not allowed, even after I granted permission. The installer needed that type of MIDI message to communicate with the device and transfer the firmware.

On Linux, we confirmed that the MIDI port existed and that the permission was recorded in Chromium's main profile. Even so, the page refused access. The installed browser was the Snap version, but we did not demonstrate that this caused the problem.

I also tried on Windows. There, the installer found the FM-1 at the first step, but when it came time to send the firmware, it said it could no longer find the device. Changing computers did not solve it, and the cause of that failure remained unconfirmed.

We returned to Linux to try the command-line installer from [Felucca][felucca], the project on which FMini-1 is based. This allowed MIDI communication without depending on browser authorization.

We downloaded `FMini-1-v2.5.0.fwsc` from the [official release][release] and checked its SHA-256 against the digest published on GitHub. The tool accepted the package without forcing validation. The release declares support for the UC25HQ80 memory chip used in newer units, but the specific chip in my device was not identified.

## It was still there, under another name

With the FM-1 connected directly to the computer, the terminal query found `FM-1_015`. We started the update: the device responded, verified the package, and entered installation mode.

At that point, its MIDI name changed to **`FMini-1 Update`**.

The device was still present in Linux. But the tool looked for ports with particular names, and its filter did not include `FMini-1`. After waiting, it stopped and reported that it could not find the loader, the small program responsible for receiving and writing the update.

We added `fmini-1` to the MIDI port discovery filter, preserving the original tool's package validation and transfer logic. With that adjustment, the installer found the device already in update mode, identified as `ota-FM-1_900`, and resumed sending.

The transfer finished. The FM-1 restarted and responded with the expected identity, **`FM-1_900`**. We queried it again to confirm its return. I tested the device and could finally say: it works!

<figure class="editorial-photo">
  <img src="/assets/images/transformando-meu-fm1-fmini-1.gif" alt="Looping video of the pink M-Vave FM-1 on a wooden table, with the camera moving toward a screen displaying a grid of colored blocks." width="288" height="384" loading="lazy" decoding="async">
  <figcaption>My FM-1 running. GIF converted from the original video, without audio.</figcaption>
</figure>

The name change explains the failure we observed in the terminal. We did not verify whether it was also related to the Windows problem. Chromium's refusal of SysEx happened before that stage and remained a separate issue.

What struck me most was discovering that “device not found” could mean it was connected, just under a name the tool did not expect.

I got FMini-1 v2.5.0 running on my FM-1. This first confirmation covered general operation; evaluating the controls, sounds, and preset persistence after powering off was left for another session.

Now comes the part that motivated all this work: exploring the presets, adjusting the oscillators and filter, and creating my own sounds in FMini-1.

I continued the experiment in [Preparing a Raspberry Pi MIDI hub to connect the BeatStep to the FM-1](/en/gear/preparing-a-raspberry-pi-midi-hub-beatstep-fm1/).

[fmini]: https://github.com/ruppert/fmini-1/tree/v2.5.0 "Guilherme Ruppert's FMini-1, version 2.5.0"
[felucca]: https://github.com/hugelton/Felucca "Felucca project"
[release]: https://github.com/ruppert/fmini-1/releases/tag/v2.5.0 "Official FMini-1 v2.5.0 release"
