# I no longer fix printers. Now I delegate the work to an agent

Published: 2026-09-23
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/i-no-longer-fix-printers-now-i-delegate-the-work-to-an-agent/
Language: en
Portuguese original: https://www.gpupo.com/posts/nao-arrumo-mais-impressora-agora-delego-para-o-agente/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: AI Agents, Linux, Automation, CUPS, HPLIP, Human supervision

---

My HP LaserJet Professional P1102w was installed on Linux, appeared on the network and accepted documents in the queue. It just didn't print.

The interface said that the equipment needed a proprietary driver. It was the type of problem that would normally make me look for tutorials, compare versions, test commands and interrupt what I was doing several times.

This time, I started with the intention:

> I have an HP LaserJet 1102w installed, but it says it requires a driver
> owner. Try submitting a test page.

The agent investigated the queue, reproduced the error, found the incompatibility, installed the necessary component after my authorization, and submitted a new job. I remained responsible for decisions that should not be automated: granting administrative privilege, accepting a license, and physically confirming the result.

That division of labor interested me more than the printer. I gave the agent a result I could verify and kept track of the points where it needed to stop.

## A sentence became a procedure

The agent started by observing the existing state. Used [`lpstat`](https://openprinting.github.io/cups/doc/man-lpstat.html) to query CUPS, enumerated the available queues and confirmed that the service was active:

```bash
lpstat -t
lpstat -e
systemctl is-active cups
```

The queue `HP-LaserJet-Professional-P-1102w-2` existed, was active, accepted jobs, and was the default destination. The printer was also discovered on the network by DNS-SD.

This eliminated some hypotheses, but did not demonstrate that the complete printing chain worked. A configured queue is not the same thing as a printed page.

The agent then performed the test I had requested. The [`lp`](https://openprinting.github.io/cups/doc/man-lp.html) command allows you to send a file to a specific destination and assign a title to the job:

```bash
lp -d HP-LaserJet-Professional-P-1102w-2 \
  -t "Pagina de teste HP LaserJet P1102w" \
  /usr/share/cups/data/testprint
```

CUPS created job 4. It entered the queue and did not advance.

Instead of treating this as a generic printer error, the agent correlated the state of the queue, the configured model, and the service logs. Two pieces of information pointed directly to HPLIP:

```text
printer-make-and-model='HP LaserJet Professional p 1102w,
  hpcups 3.24.4, requires proprietary plugin'
printer-state-reasons=hplip.plugin-error
```

The journal completed the diagnosis:

```text
unable to open /var/lib/hp/hplip.state: No such file or directory
Plugin version is not matching
m_Job initialization failed with error = 48
```

The connection to port 9100 worked, the equipment was identified and Ghostscript was able to render the document. The failure was after this rendering, when the raster passed through `hpcups`.

The test fulfilled an important function: it transformed “does not print” into a localized and reproducible failure.

## Where the agent stopped for my decision

The fix required the proprietary plugin corresponding to HPLIP version 3.24.4. HP itself maintains a [plugin catalog by version](https://developers.hp.com/hp-linux-imaging-and-printing/plugins), including the file and signature used in this case.

Installing this component required administrative privilege and acceptance of HP's terms. The agent should not assume either of these two decisions.

After I authorized the fix, it checked to see if there was a `sudo` session already available without further interaction. There wasn't. As I was in a Wayland graphical session, the system's own authentication dialog opened.

I typed my password into that window. It never appeared in the chat, the terminal or the command history.

With the upgrade authorized, the agent ran the official tool `hp-plugin -i`. The installer downloaded the HPLIP 3.24.4 compatible plugin, imported the digital key, verified the file integrity, and presented HP's terms. The installation only continued after my acceptance.

In the end, the local state recorded:

```ini
[plugin]
installed = 1
eula = 1
version = 3.24.4
```

The agent did almost all the operational work. Still, the password, license and authorization for an administrative change remained with me.

## Correcting was not enough; the test had to be repeated

Job 4 had been created while the filter was broken. Just resuming it did not produce reliable validation: CUPS preserved the original failure of that processing.

The agent only canceled this job with [`cancel`](https://openprinting.github.io/cups/doc/man-cancel.html) and sent a new page:

```bash
cancel HP-LaserJet-Professional-P-1102w-2-4

lp -d HP-LaserJet-Professional-P-1102w-2 \
  -t "Pagina de teste HP apos plugin" \
  /usr/share/cups/data/testprint
```

Work 5 covered different states from those observed in the first attempt:

```text
now printing
Rendering completed
Waiting for printer to finish
idle
```

In about seven seconds, it left the pending queue and appeared among the completed jobs. The printer returned to the idle state, with no `hplip.plugin-error` and no filter failure.

<figure class="editorial-photo">
  <img src="/assets/images/hp-laserjet-p1102w-pronta.webp" alt="Linux settings screen shows HP LaserJet Professional P1102w in Ready status with no active jobs." width="950" height="634" loading="lazy" decoding="async">
  <figcaption>A HP LaserJet P1102w ready again and no active jobs after plugin installation.</figcaption>
</figure>

CUPS could confirm that it had processed the document and sent it to the printer. It couldn’t see the output tray. I still had to check whether a sheet of paper had actually come out.

## What I actually delegated

From the outside, it looks like I delegated some Linux commands. The most useful work was another: keeping the entire cycle coherent.

```text
observar
   ↓
reproduzir
   ↓
localizar
   ↓
pedir autorização
   ↓
corrigir
   ↓
validar
```

The agent collected state and logs, reduced hypotheses, tracked work, found the compatible tool, and verified the change. I defined the expected outcome and upheld decisions that required identity, consent, or contact with the physical world.

I wanted to avoid two extremes. At one end, the agent hands me a tutorial and leaves me to run every command. At the other, I give it free rein and assume every decision is harmless or reversible.

In this case, the collaboration had clear pauses:

- before obtaining administrative privilege;
- before accepting a license;
- after the software had exhausted what it could prove on its own.

In between these breaks, there was plenty of work that didn't need to consume my attention.

## Intent can be the interface

The initial sentence contained little implementation and a lot of criteria: there was a specific printer, a known error and a test that would allow observing the result.

The agent turned my request into a technical investigation. It checked the initial state before changing anything, reproduced the problem, asked for permission when needed and repeated the test after the fix.

I did not outsource responsibility for the printer. I outsourced the friction of operating each step.

Problems of this type are good candidates for delegation because they mix diagnostics, repetitive commands, logs, and a concrete result. The agent can travel this path energetically. I continue to decide what can change, providing credentials only through the appropriate interface and verifying what only a person at the machine can verify.

I was still responsible for the result. I just didn’t have to run every command myself.
