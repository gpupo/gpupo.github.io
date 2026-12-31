# A local pipeline for filtering technical noise

Published: 2026-06-10
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/a-local-pipeline-for-filtering-technical-noise/
Language: en
Portuguese original: https://www.gpupo.com/posts/curadoria-tecnica-local-com-ia/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: AI, Homelab, Automation, Curation, Miniflux

---

I didn't need another news source. I needed to spend less attention filtering content that was unrelated to the technical problems I'm trying to solve.

<figure class="editorial-photo">
  <img src="/assets/images/curadoria-tecnica-local-com-ia/sieve.webp" alt="Three laboratory sieves with metal rims rest on a workbench." width="1200" height="900" loading="lazy" decoding="async">
  <figcaption>Sieves separate materials by particle size. BMK Wikimedia / <a href="https://commons.wikimedia.org/wiki/File:Laboratory_sieves_BMK.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Uncropped WebP copy.</figcaption>
</figure>

I built a small curation pipeline for the homelab. Miniflux collects articles from various sources, a local model analyzes each item, and approved ones are published in a Mattermost channel.

## The flow

Processing follows a simple sequence:

1. Miniflux collects the items;
2. the model summarizes and translates the text into Portuguese;
3. an instruction defines whether the content deserves attention;
4. the item is marked as processed;
5. only those approved go to Mattermost.

In the first production run, 23 news stories were analyzed. Nine were approved and 14 discarded. This represented a 60.8% reduction in the volume that would reach my inbox.

The goal was to apply my own criteria before I spent time reading.

## What was discarded

The filter rejected AI hype, opinions lacking technical depth, corporate announcements, introductory content, and social trends unrelated to engineering.

It prioritized topics such as the Linux kernel, BPF, operating systems, hardware, data engineering, pipelines and tools aimed at developers.

This list should not be treated as a definitive rule. An item outside of favorite themes may be important. Therefore, I would maintain a way to consult the discarded ones and review samples periodically.

## Automation does not replace criteria

The model does not know by itself what is relevant to me. The result depends on the instruction, the sources, the language, and the possibility of recovering an item that was misclassified.

I would watch for at least three signs:

- quantity of items processed;
- proportion of those approved;
- false negatives found during a manual review.

I would also separate deterministic work from interpretation. Collecting, marking as read and publishing are tasks that can follow rules. Summarizing and judging relevance are tasks where the model can help, but they require observation.

The result is more than an aggregator. It is a local layer of attention filtering. The gain is not in receiving more content, but in deciding where it is worth looking.
