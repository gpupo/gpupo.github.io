# What developers lose when hardware disappears behind the cloud

Published: 2024-04-30
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/what-developers-lose-when-hardware-disappears-behind-the-cloud/
Language: en
Portuguese original: https://www.gpupo.com/posts/hardware-para-desenvolvedores-na-era-da-nuvem/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-12-07
Tags: Infrastructure, Cloud, Hardware, Architecture

---

At the beginning of my experience with Linux, installing and configuring a machine required knowing the hardware. It was necessary to understand memory, disks, controllers and equipment limitations to achieve an efficient system.

Today, a server can be born with a command or an API call. Abstraction is valuable: it reduces operational work and allows you to quickly test ideas. But it also hides the decisions that continue to exist beneath the interface.

## The cloud is still hardware

A cloud does not eliminate physical infrastructure. It centralizes resources and offers abstractions over servers, networking, storage and virtualization. The user exchanges the work of operating each component for the responsibility of choosing a service, paying for it and understanding its limits.

<figure class="editorial-photo">
  <a href="https://commons.wikimedia.org/wiki/File:Data_Center_Fish_Eye_View_(noirlab-racks-155).jpg">
    <img src="/assets/images/referencias-wikipedia/data-center.jpg" alt="Servers and a technician at the Gemini South Observatory data center, viewed with a fisheye lens through a grid." width="1100" height="1100" loading="lazy" decoding="async">
  </a>
  <figcaption>Data center at the Gemini South Observatory, in Chile, photographed with a fisheye lens. An example of the physical infrastructure behind computational services; It is not the author's homelab. Authorship: International Gemini Observatory/NOIRLab/NSF/AURA/Manuel Paredes. <a href="https://commons.wikimedia.org/wiki/File:Data_Center_Fish_Eye_View_(noirlab-racks-155).jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/4.0">CC BY 4.0</a>. Optimized copy.</figcaption>
</figure>

When an application needs more memory, the interface can offer a new machine size. Still, there are still costs of memory, bandwidth, latency, I/O, resource sharing and hardware failures.

Ignoring these factors is often comfortable until the first unexpected bill or outage caused by a shared resource.

## Questions before choosing the platform

Before putting a system in the cloud, I would try to answer:

- the load is stable or has unpredictable peaks;
- the bottleneck is in CPU, memory, network or storage;
- how much it costs to transfer data off the platform;
- what latency the application supports;
- what happens if a zone or provider becomes unavailable;
- how the data and application will be removed from the service;
- the team has the knowledge to operate the chosen alternative.

The answer doesn’t have to be your own cloud or data center. Dedicated servers, colocation, local lab and a hybrid architecture may make sense depending on the usage pattern.

## Back to basics

I don't advocate that every developer needs to set up a server. I argue that abstraction does not replace understanding commitments. A simple test on an old machine can teach you more about memory, disk, and networking than a sequence of screens on a console.

Knowing the physical layer helps interpret application layer metrics. It also helps to question a seemingly convenient choice when the cost, latency, or recoverability don't match the design.

Even when we don't control the hardware, it's worth knowing what platform the next system will run on. The cloud simplifies access. It does not automatically simplify the decision.
