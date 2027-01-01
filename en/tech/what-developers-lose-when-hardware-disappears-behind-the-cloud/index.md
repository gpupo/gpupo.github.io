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

When I started using Linux, getting a machine to run well meant knowing what was inside it. I had to understand the memory, disks and controllers, and where the hardware fell short.

Today I can spin up a server with a command or an API call. That saves work and lets me test ideas quickly. It also hides some of the decisions I still have to make.

## The cloud is still hardware

A cloud does not eliminate physical infrastructure. It centralizes resources and offers abstractions over servers, networking, storage and virtualization. The user exchanges the work of operating each component for the responsibility of choosing a service, paying for it and understanding its limits.

<figure class="editorial-photo">
  <a href="https://commons.wikimedia.org/wiki/File:Data_Center_Fish_Eye_View_(noirlab-racks-155).jpg">
    <img src="/assets/images/referencias-wikipedia/data-center.jpg" alt="Servers and a technician at the Gemini South Observatory data center, viewed with a fisheye lens through a grid." width="1100" height="1100" loading="lazy" decoding="async">
  </a>
  <figcaption>Data center at the Gemini South Observatory, in Chile, photographed with a fisheye lens. The photo illustrates the hardware behind computing services. It shows the observatory’s facilities, separate from the author’s home lab. Photo by International Gemini Observatory/NOIRLab/NSF/AURA/Manuel Paredes. <a href="https://commons.wikimedia.org/wiki/File:Data_Center_Fish_Eye_View_(noirlab-racks-155).jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/4.0">CC BY 4.0</a>. Optimized copy.</figcaption>
</figure>

If an application needs more memory, the console may offer a larger instance. I still have to weigh the cost of memory, bandwidth, latency, I/O, contention for shared resources and the risk of hardware failure.

Ignoring these factors is often comfortable until the first unexpected bill or outage caused by a shared resource.

## Questions before choosing the platform

Before moving a system to the cloud, I’d ask a few questions.

- Is the workload steady or does it spike unexpectedly?
- Is the bottleneck CPU, memory, networking or storage?
- How much does it cost to move data off the platform?
- How much latency can the application tolerate?
- What happens if a zone or provider goes down?
- How would we move the data and application off the service?
- Can the team operate the option we choose?

Between the cloud and running your own data center, there are other options. Depending on the workload, I’d consider dedicated servers, colocation, a local lab or a hybrid setup.

## Back to basics

Developers can learn the trade-offs without building a server from scratch. A simple test on an old machine can teach you more about memory, disks and networking than clicking through screens in a cloud console.

Knowing the physical layer helps interpret application layer metrics. It also helps to question a seemingly convenient choice when the cost, latency, or recoverability don't match the design.

Even when we don't control the hardware, it's worth knowing what platform the next system will run on. The cloud simplifies access. It does not automatically simplify the decision.
