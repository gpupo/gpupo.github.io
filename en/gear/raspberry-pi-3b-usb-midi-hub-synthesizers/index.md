# I turned a Raspberry Pi 3B+ into a USB MIDI hub for my synthesizers

Published: 2026-12-12
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: gear_en
Content type: essay
Canonical: https://www.gpupo.com/en/gear/raspberry-pi-3b-usb-midi-hub-synthesizers/
Language: en
Portuguese original: https://www.gpupo.com/equipamento-musical/raspberry-pi-3b-hub-usb-midi-sintetizadores/
Translated on: 2026-12-12
Source updated: 2026-12-12

---

I wanted to connect my controllers to my synthesizers and play without leaving a computer in between. After [installing fm1-dock on my two M-VAVE FM1 units](/en/gear/two-fm1s-eighteen-instruments-fm1-dock/), it was time to build the piece that would connect the setup: a Raspberry Pi dedicated to MIDI.

<figure class="editorial-photo">
  <img src="/assets/images/raspberry-pi-3b-hub-usb-midi-sintetizadores/raspberry-pi-3b.webp" alt="A green circuit board viewed from above, with USB and Ethernet ports on the right." width="1500" height="974" loading="lazy" decoding="async">
  <figcaption>A Raspberry Pi 3 B+ like the one I used for this hub. Gareth Halfacree / <a href="https://commons.wikimedia.org/wiki/File:Raspberry_Pi_3_B%2B_(39906369025).png">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/2.0/deed.en">CC BY-SA 2.0</a>. Uncropped WebP copy.</figcaption>
</figure>

On December 12, 2026, I set up a **Raspberry Pi 3 Model B+** with **RaspiMIDIHub**. I started with a defined connection between an Arturia MicroLab and FM1 #1, confirmed sound, restarted the Pi, and tested again. Then I changed the configuration to the way I actually wanted to use it: connect the devices and choose which one plays by MIDI channel, without registering a new route for every swap.

I swapped the FM1 and the controller during testing, and it kept working. I considered the setup complete.

This complements the [MIDI hub preparation account](/en/gear/preparing-a-raspberry-pi-midi-hub-beatstep-fm1/). The plan called for a Pi 4, the BeatStep, and explicit routes. The build took a different path.

## I used the Raspberry Pi I already had

The original plan called for a Pi 4, but I had a **Pi 3B+** available and a microSD card of approximately **32 GB**. I decided to start with it and validate my setup before considering other hardware.

The Pi's role was clear: receive and forward MIDI messages. The FM1 units continue generating their own sound. Each instrument's audio output goes to the listening system; this build does not mix or carry synthesizer audio through the MIDI router.

I prepared it with Codex's help on a Linux machine, keeping a record for the Pi and logs of the operations. The board was identified as **Raspberry Pi 3 Model B Plus Rev 1.3**.

## Preparing and checking the card

When I connected the microSD to the computer, we discovered that it already had Raspberry Pi system partitions, despite being the new card I had set aside. I authorized erasing its contents before writing.

We chose the [RaspiMIDIHub bootstrap image](https://github.com/wamdam/raspimidihub/tree/main/image), which prepares the first boot to install the application over the internet. The image manifest declared support for the 64-bit Pi 3.

We checked the SHA-256 hashes of both the compressed file and the extracted image. Then we prepared a copy with Ethernet via DHCP, SSH access using my computer's public key, and the America/Sao_Paulo time zone. The first boot would use a network cable, without entering Wi-Fi credentials at that stage.

Writing required Linux administrator authentication. On completion, the **3.23 GB written** were read back, and the hash matched the customized image.

There was one detail at the end: the desktop automatically remounted a partition, and refreshing the partition table reported a busy device. Content verification had already passed. We unmounted the partition and powered off the reader through the system before removing the card.

## The first boot installed RaspiMIDIHub

I inserted the card with the Pi powered off, connected Ethernet to the router, and connected power. I left the MIDI instruments disconnected while the system finished preparing itself.

The Pi appeared on the network, and we could log in over SSH. The bootstrap downloaded and installed **RaspiMIDIHub 6.0.1** and **rosetup 1.0.2**, then rebooted. The service became active, and the web interface responded in the browser.

One difference from the earlier plan was the version: I already had a study with 6.0.0 packages built on the computer, but for this deployment I used the bootstrap image, which fetched the version available upstream on first boot. The version actually installed was recorded in the unit's documentation.

The installer also adopted the name **raspimidihub-33CC**. I began administering the matrix through the browser, without connecting a monitor or keyboard to the Pi. The root filesystem was left read-only, as prepared by rosetup.

## Sorting out the initial configuration before connecting instruments

The first screen showed zero devices and a warning about an unreadable configuration, with all-to-all routing as a fallback until a configuration was saved.

We investigated the logs. There was no valid saved configuration yet; we did not demonstrate a card defect. We initialized a configuration with explicit routes and no automatic connections, saved it, and checked the export. The warning was no longer an active condition: the API confirmed a valid configuration with no pending changes.

That beginning gave us a simple test in which we knew exactly which source was connected to which destination.

## The first route was MicroLab → Pi → FM1 #1

The older plan began with the BeatStep, but the controller I connected for this first test was the **Arturia MicroLab**. The other device was **FM1 #1**, already running fm1-dock with its eight modules.

The hub recognized the MicroLab by name. The FM1 appeared as **Felucca**, the USB name exposed by that firmware. I confirmed which unit was connected to avoid confusing my two devices.

We created a one-way route:

**Arturia MicroLab → Raspberry Pi → FM1 #1**

For that test, we used channel 1 and configured the filter to allow notes, pitch bend, and pressure. CC, program changes, SysEx, and clock remained blocked. I saved the configuration, played the keyboard, and confirmed that messages arrived, there was sound, and the notes ended when I released the keys.

The next test was to restart the Raspberry Pi through the system. After boot, the internal ALSA port numbers had changed, but the hub recognized the devices and recovered the saved route without intervention. I played again and confirmed: **it worked**.

## I changed to a more general configuration

With the first route validated, I realized that I did not want to manage a specific connection every time I changed a controller or connected another synthesizer. I preferred general distribution: the hub forwards messages, and I choose the channels on the devices.

We enabled two complementary options: **all-to-all for present devices** and **automatic connections for new devices**. We saved and checked the configuration, retaining an export of the previous route so we could go back.

In this mode, connections are direct and MIDI channels are preserved. Messages from a controller transmitting on channel 2 can reach all destinations; among instruments set to receive on a specific channel, the one configured for that channel plays. Two instruments on the same channel can play together.

What changes is where I organize the performance. Instead of relying on an individual route in the Pi for each device, I adjust transmission and reception on the equipment. To play destinations separately, they need to receive on specific channels, avoiding ALL/OMNI when that is not desired.

I also recorded that broad distribution allows other messages through, including CC, Program Change, SysEx, and clock. Clock and transport are [system messages without a channel](https://midi.org/summary-of-midi-1-0-messages), so the synchronization source needs to be chosen. MIDI Thru and echo settings on the devices also need attention to avoid unwanted feedback.

After that change, **I swapped the FM1 and the controller, and everything kept working**. The exact models in the second combination were not recorded separately, but the swap with audible response was confirmed in use. That was the flexibility I was after.

## I moved administration to Wi-Fi

I started with Ethernet to simplify the first boot and download. Then I configured Wi-Fi and confirmed that the interface remained accessible, with the MIDI route preserved.

The browser is for administering the box. In my test, notes still traveled over USB cables between controller, Pi, and synthesizer. This was not MIDI over Wi-Fi.

The local name became available as **raspimidihub-33CC.local**. The observed IP addresses were kept in the unit's record because they can change with the network.

## Plugins were left for another session

RaspiMIDIHub also offers MIDI processors and control surfaces. I looked through those available and saved a few ideas:

- **Hold**, to sustain chords and pads without keeping keys pressed.
- **Note Splitter**, to divide the keyboard between channels and instruments.
- **Velocity Curve**, to adjust the dynamics of the Bark and KEYS pianos.
- **Channel Selector**, to choose channels using buttons that send CC.
- **Arpeggiator, Chord Generator, and MIDI Delay**, to explore patterns and note repetitions.
- **CC LFO and on-screen controls**, to move compatible instrument parameters.
- **Master Clock**, for future synchronization planning.

I did not activate these features at this stage. They require deliberate paths through the matrix: if I put a processor between keyboard and synthesizer, I need to prevent the same performance from also arriving through a direct path, duplicating notes or mixing processed and unprocessed versions.

I decided to finish the basic build first, since it already did what I wanted, and leave that musical exploration for later. The functions are described in the [RaspiMIDIHub documentation](https://github.com/wamdam/raspimidihub).

## The result

I finished with a **Raspberry Pi 3B+ dedicated to USB MIDI**, an accessible web interface, saved configuration, and automatic all-to-all mode. I validated the first route with sound, its recovery after restarting the Pi, and operation after swapping the FM1 and controller.

The reboot was tested with the initial explicit route. We did not run another reboot check after changing to all-to-all, or a long session with every device at once. I have not yet carried out the specific test of unplugging a controller during a sustained note either.

The initial diagnostics showed historical undervoltage and performance-throttling records, without active indications of those problems at the time of the query, as well as two failed auxiliary services. Those details were recorded; we did not assign a cause or treat the sound test as a solution to those diagnostics.

For the purpose of this first build, I considered the setup complete. I can use the Pi as the bridge between controller and synthesizer and swap devices without redesigning each route. The record keeps the image used, versions, configuration, and results; plugins can wait for the next session.
