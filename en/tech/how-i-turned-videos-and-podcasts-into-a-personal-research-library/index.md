# How I turned videos and podcasts into a personal research library

Published: 2026-08-06
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/how-i-turned-videos-and-podcasts-into-a-personal-research-library/
Language: en
Portuguese original: https://www.gpupo.com/artigos/biblioteca-pessoal-videos-podcasts/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Search, YouTube, Podcasts, Transcription, Local AI, Obsidian, FastAPI

---

For a long time, I saved interesting videos and podcasts to watch later. When I finally watched one of them, the problem just changed place: a few days later I remembered the idea, but I didn't remember in which content it appeared, in which section it was discussed or how it related to what I was already studying.

The saved link did not record this context. He only pointed to something I intended to consume.

It was out of this frustration that `video-data-product` was born, a project to turn YouTube videos and podcast episodes into a personal research library. In the beginning, it downloaded metadata and transcripts. With use, it began to organize references, generate reading artifacts and reduce the effort to recover an old idea.

## The problem was in recovery

Videos and podcasts are good formats to follow a conversation, demonstration, or long explanation. They are less convenient when I need to reference a specific idea.

A one-hour video can contain two minutes relevant to a decision. A podcast episode might mention an important reference in the middle of a conversation that I don't want to revisit in its entirety. Searching for this passage in memory or dragging the timeline requires a high cost for a small question.

I wanted to answer three questions without rewatching everything:

- Does the content really address the subject I am researching?
- In which passage does the relevant idea appear?
- Is it worth turning this material into a permanent reference?

The library should help with this sorting and preserve the context of what deserves to remain available.

## The ingestion pipeline

The project receives a URL or identifier and performs asynchronous processing:

```text
URL ou ID
  → metadados e descrição
  → legendas ou áudio
  → transcrição normalizada
  → resumo e outros artefatos
  → índice, coleções e referências
```

For YouTube, I use `yt-dlp` to collect the metadata and get the available subtitles. The transcription is normalized and stored in text, in addition to a version structured by segments and timestamps.

Podcasts require another path. When there is no published transcript, the system resolves the episode data, temporarily downloads the audio, normalizes the file with `ffmpeg`, and sends it to my homelab's ASR service. This service uses Whisper behind a LiteLLM endpoint that supports the OpenAI API. After that, the episode enters the same semantic steps used by the videos.

This difference is restricted to ingestion. Once processed, video and podcast are items from the same catalog.

<figure class="editorial-photo">
  <img src="/assets/images/video-data-product-pipeline.svg" alt="Library pipeline diagram: YouTube goes through yt-dlp, podcasts go through ffmpeg and local Whisper, the two sources converge into a structured transcript and go to analysis with Qwen 3.5." loading="lazy">
  <figcaption>Videos and podcasts have different ingests, but converge on the same transcript, the same local AI pipeline, and the same research artifacts.</figcaption>
</figure>

## Transcription is the first artifact, not the last

Transcription made content searchable, but a complete transcript can be tens of thousands of words long. It helps you find an excerpt, but doesn't quickly answer whether it's worth investing time in that item.

Therefore, I added derived artifacts:

- summary for a first reading;
- main idea, with a sentence and a paragraph of context;
- bibliographic sheet for Obsidian;
- insights that highlight less obvious points;
- interactive concept map;
- segments with timestamps to return to the original source.

These artifacts have different functions. The summary is used for screening. The bibliographic record preserves the reference. Segments allow auditing. The map helps you observe relationships between subjects.

I do not treat model-generated analysis as the final source. When a statement seems important, I return to the transcript and, if necessary, the original video or episode. The model reduces initial reading time; the source remains responsible for the evidence.

## Local AI as part of the architecture

The generation of these artifacts happens with local AI. The application does not directly call a public model API: it sends requests via HTTP to LiteLLM that I maintain in homelab, using an interface compatible with the OpenAI API. In the configuration registered in August 2026, the five analysis steps are performed with the model `qwen/qwen3.5-9b`.

The model is not coupled to the FastAPI backend. LiteLLM works as a gateway between the application and the inference infrastructure, so I can change the model or adjust the routing without rewriting the pipeline. Each task also has its own prompt, versioned along with the code: summarize, extract the main idea, produce the bibliographic sheet, find insights and create the concept map.

This design keeps transcriptions and analyzes within my infrastructure and makes it feasible to reprocess the collection without turning each experiment into the consumption of a commercial API. The cost doesn't disappear; it changes to inference capacity, energy, queue time and homelab operation. In return, I gain control over the models, prompts, and where the data goes.

The same principle applies to podcasts without a published transcript. Whisper is offered as another service behind the local gateway. For application, text analysis and ASR use known contracts; for me, they remain components that I can observe, update and replace independently.

<figure class="editorial-photo">
  <img src="/assets/images/video-data-product-ia-local.svg" alt="Local architecture diagram: FastAPI and the worker send text and audio to LiteLLM in homelab, which routes requests to Qwen 3.5 and Whisper before returning the results for storage and query." loading="lazy">
  <figcaption>O LiteLLM decouples the application from models: Qwen 3.5 takes care of the semantic artifacts and Whisper of the transcription, both within homelab.</figcaption>
</figure>

## The interface became a screening tool

Today I use the application as a combination of inbox, catalog and search tool. I send content without deciding right then and there whether it deserves an hour of my attention. After processing, I find thumbnail, status, description, summary and transcript in one place.

My first reading is the summary. It responds to the more practical decision: continue investigating or leave the item archived?

### Star rating

I use stars as a simple filter. Not every item needs to become a permanent reference. Some are for specific research; others deserve to be revisited and related to existing notes.

A short assessment allows you to separate these cases without creating a cumbersome cataloging process.

### Themed collections

Collections bring together items by problem or line of research, and not just by channel, date or title. The same video can participate in a collection about AI agents and another about observability, because the topics do not respect a single category.

### Transcript search

When I remember a term, technology or example, I search directly in the text and see the associated timestamps. The same search also works before watching: I can confirm whether the subject was actually discussed or whether it only appears in the title and description.

## The bibliographic card shortens the path to the notes

The bibliographic card was designed to enter my notes system. It contains frontmatter, bibliographic data, references in ABNT format, themes, citations and wiki links.

The gain is not just in saving a few minutes of formatting. It's reducing the distance between finding a source and relating it to an architectural decision, an old note or another library reference.

When this distance is large, the interesting material returns to being just a saved link. When the path is short, the source becomes part of the context that I can consult.

## What stays in each layer

I treated the project as a data product because each type of information has a different life cycle:

| Layer | Responsibility |
| --- | --- |
| S3 Compatible Storage | Original files and derived artifacts |
| PostgreSQL | Index, Status, Reviews, Collections, and Memberships |
| Local filesystem | Cache and temporary processing files |
| FastAPI | API and operations coordination |
| SvelteKit | Library interface |
| CLI | Reprocessing, reconciliation and diagnosis |

Transcripts remain available as text and JSON. Analyzes are Markdown files. The concept map is standalone HTML. Simple formats make it possible to consult the material outside the current interface and reduce the risk of tying the collection to a single application.

## Asynchronous from the start

Downloading content, converting audio, transcribing, and calling templates are time-consuming operations. Asynchronous processing allows the interface to remain useful while the item moves through the queue.

The system maintains explicit pending, processing, success, and error states. During initialization, it reconciles incomplete jobs so that a restart does not transform the queue into an unknown state.

This decision only became evident when the project occasionally stopped processing an item. A synchronous script was sufficient for the first test. A library that continually receives items needs to tell you what happened to each job and offer a way to reprocess it.

## Observability and publishing

The project has instrumentation with OpenTelemetry to track the queue, ingestion steps, analysis calls, errors and processing times. I avoid including transcripts, titles, or URLs in telemetry attributes; this data belongs to the catalog, not the traces.

Upon deployment, backend and frontend are published in separate images with the same revision and run on Nomad. The flow applies migrations, reconciles the catalog, and validates the application before completing publication.

These decisions would be overkill for the initial script. They became useful when the system started to save a real part of my research and a processing error stopped being just a local inconvenience.

## Limits that I consider part of the product

There are four limits that I would not hide from anyone trying to build something similar.

First, the transcription depends on the quality of the subtitles or audio. Proper names, technical terms and overlapping statements can generate errors. Timestamps help with proofreading, but do not eliminate the need to check the source.

Second, semantic analyzes have cost and variability, even when the model runs locally. The summary can be useful for screening and still omit an important nuance. The output needs to be treated as a reading index, not an authorized edit of the content.

Third, local does not mean borderless. The backend sends audio and text to separate services within homelab, so I keep these components in a controlled network and avoid recording transcripts, prompts or responses in telemetry. If the gateway were configured to use an external provider, I would need to reevaluate content retention, terms of use, and appropriateness before sending sensitive material.

Quarto, downloading and storing media does not resolve copyright. The library is for personal research, must preserve the origin and must respect the terms of the platform and the rules applicable to the use of content.

## What changed in my process

Before, I accumulated links. Now I accumulate artifacts that I can consult.

This difference has changed the way I consume content. Not every video needs to be watched from start to finish. Sometimes the summary solves the triage. Sometimes the search finds a specific passage. In other cases, the analysis indicates that it is worth watching carefully, recording a note and relating the source to other ideas.

The project was not created to increase the volume of consumption. It reduces the cost of selecting, retrieving and preserving what remains relevant.

## Next measurements

The next step is to replace printouts with simple measurements:

- time between sending a URL and the searchable transcript;
- success and reprocessing rate by origin;
- sampling of transcription errors in technical terms;
- time to find a section using the search, compared to manual navigation;
- number of items that became permanent references after sorting.

These measures help you decide where to invest. If the ingestion fails, I need to improve the queue and adapters. If the transcription is correct but no one returns to the items, the problem is likely with the interface or screening artifacts.

## Conclusion

`video-data-product` started as an API to extract metadata and transcripts. Today it helps me preserve the context of the sources I find and decide which ones deserve continued attention.

The principle that remains is simple: a research library needs to record more than the address of a medium. It must preserve the queryable content, the reference, the relevance signals and the path back to the original source.

For anyone wanting to build something similar, I would start with a single source, a searchable transcript, and an explicit reprocessing flow. Only then would I add semantic analyses, collections and concept maps. The library becomes more useful when each layer solves a problem observed in use, and not when the interface just accumulates functions.
