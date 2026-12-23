# Preparing a Raspberry Pi MIDI hub to connect the BeatStep to the FM-1

Published: 2026-11-14
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: gear_en
Content type: essay
Canonical: https://www.gpupo.com/en/gear/preparing-a-raspberry-pi-midi-hub-beatstep-fm1/
Language: en
Portuguese original: https://www.gpupo.com/equipamento-musical/criando-hub-midi-raspberry-pi-beatstep-fm1/
Translated on: 2026-12-12
Source updated: 2026-12-12

---

**Update, December 12, 2026:** the build is complete, using a Pi 3B+, a MicroLab for the first test, and automatic routing in the final configuration. I described the tests and changes of plan in [I turned a Raspberry Pi 3B+ into a USB MIDI hub for my synthesizers](/en/gear/raspberry-pi-3b-usb-midi-hub-synthesizers/). The text below preserves the November preparation.

After [installing FMini-1 on my M-Vave FM-1](/en/gear/turning-my-fm1-into-a-minimoog-inspired-synth/), I wanted to get another device talking to it: the Arturia BeatStep. The idea was to use its pads, knobs, and a sequence of notes without leaving a computer running in between.

I wanted to connect the devices, press Play, and make music. Then came the desire to expand the desk with more controllers and synthesizers. That is how I started preparing a Raspberry Pi 4 to act as a USB host and forward MIDI messages between them.

For now, the tests have taken place on the computer. I have chosen the software and prepared the installation packages, but **the Raspberry Pi box has not yet been assembled or validated**.

<figure class="editorial-photo">
  <img src="/assets/images/criando-hub-midi-raspberry-pi-beatstep-fm1.webp" alt="Blue ballpoint drawing of a pad controller and compact synthesizer connected by cables to a small central box, with headphones beside the synthesizer." width="1200" height="800" loading="eager" decoding="async">
  <figcaption>AI-generated conceptual illustration of the planned setup, with stylized devices; it is not a wiring diagram or a completed installation.</figcaption>
</figure>

## First, finding out where the notes went

My first attempt used a mono 3.5 mm cable. It did not work. For the MIDI connection between these devices, a plug that fits is not enough: the cable must match the pinout at both ends. A stereo 3.5 mm cable alone does not settle that question either.

To remove that cable from the investigation, I connected both devices to the computer over USB. Each appeared as a separate MIDI device. The computer could receive messages from one and forward them to the other, provided we created that connection in the system.

I started with the destination. With Codex's help, I sent a short phrase in C major to the FM-1 from the terminal, on MIDI channel 1. The device played. We repeated the same phrase on channel 2 and heard silence.

That gave me a reference for continuing: in that configuration, the phrase played on channel 1. Silence on channel 2 was not enough to claim that no messages reached the device; what I had confirmed was the absence of sound in that test.

Then we monitored the BeatStep. It sent Note On and Note Off messages on channel 1. In the observed passage, it repeated MIDI note 60 at velocity 64. MIDI Clock, used to synchronize tempo, also appeared.

With both devices available on Linux, we connected their ports through ALSA, the system's audio and MIDI infrastructure:

```text
BeatStep → USB → computer → USB → FM-1 → audio
```

The route was created and checked in the system. The audible confirmation I recorded, however, was for the phrase sent directly to the FM-1. Hearing the whole bridge respond to the BeatStep remained on the verification list.

## The Raspberry Pi will forward MIDI; the FM-1 still makes the sound

That distinction helped me understand the box I wanted to build. The Raspberry Pi would receive notes and controls and send them to the synthesizer. The FM-1 would continue generating sound, with headphones or a speaker connected to it.

For MIDI forwarding, I do not need to add an audio interface to the Pi. If I later want to combine the audio from several instruments or record them, other choices come into play: a mixer, an interface, and audio connections.

When imagining more devices, my first idea was to reserve one channel for each. That was when I needed to separate two things I had been mixing up: **MIDI port and MIDI channel**.

In MIDI 1.0, channel messages can use [16 channels][midi]. Since two USB synthesizers appear on separate ports, both can receive on channel 1. The host must send to the right port. I can also configure a route that receives on channel 2 and delivers on channel 1.

That opens up possibilities I want to try: the same performance playing two sounds, or controls going to one instrument while the sequence goes to another, within the controller's capabilities. Choosing channels does not create extra independent sequences on the BeatStep.

Clock and transport require another decision. MIDI Clock, Start, and Stop are [system messages, without a channel][midi]. I want to choose who supplies the clock and which instruments follow it. The BeatStep is my initial candidate, but synchronization with FMini-1 still needs checking.

## I found a project that already did much of this

I considered writing a service to manage the connections. First, I looked for what already existed and found [RaspiMIDIHub][hub]. The project offers routing between devices, per-connection filters and mappings, and a web interface accessible from a phone. It also provides connection recovery and saved configurations.

I created a fork to follow the code and prepare my installation. Instead of starting a router from scratch, I began choosing a revision, generating packages, and identifying what I would need to check with my devices.

Two details emerged from that reading. The README described automatic connections between all devices, while the code and manual of the revision analyzed indicated that new pairs were disconnected by default. For my build, I want to define the routes explicitly.

I also saw that the installation and update scripts still pointed to the original repository. Cloning my fork would not automatically make the installer use that code. To control the version being prepared, I built the packages from the local checkout.

During this preparation, the suite finished with **937 tests passing and one deselected**. `make all` produced RaspiMIDIHub 6.0.0 and `rosetup` 1.0.2 packages, the latter optional, to prepare operation with a read-only filesystem. We checked the essential package contents and saved their hashes.

That was progress in preparing the software. USB power, stability, and recovery with instruments connected still depend on the physical build.

## What I want to check once the box is assembled

I will use a dedicated card in the Raspberry Pi 4 because installation changes system services and settings. I also need to size the peripherals' power supply; as the setup grows, I plan to use a powered USB hub.

The first attempt will be small: turn on the Pi with the BeatStep and FM-1 connected and hear notes on channel 1, without opening the terminal. Then unplug and reconnect the cables, restart, and check that the route returns on its own.

When I add another FM-1, I want to observe how each unit identifies itself over USB. If they do not have distinct serial numbers, I will need to use the hub's physical ports as part of the organization. Changing connection order must not send notes to the wrong instrument.

A few less glamorous tests also remain: unplugging the controller during a long note, interrupting a performance with sustain engaged, and using the *panic* command to try to silence stuck notes. I want to know how the setup reacts before relying on it to play.

For now, the computer has helped separate the questions: the FM-1 responded to notes, the BeatStep sent messages, and the route appeared on Linux. What I hope for next is to turn on that small box, press Play, and leave the computer off the desk.

[midi]: https://midi.org/summary-of-midi-1-0-messages "Official MIDI 1.0 message summary"
[hub]: https://github.com/wamdam/raspimidihub "RaspiMIDIHub, original project"
