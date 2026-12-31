# Cleaning up technical transcriptions with Qwen 3.5

Published: 2026-08-04
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/cleaning-up-technical-transcriptions-with-qwen-3-5/
Language: en
Portuguese original: https://www.gpupo.com/posts/limpeza-de-transcricoes-tecnicas-com-qwen-3-5/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Qwen, OpenWhispr, AI, Transcription, Automation

---

Transcribing a technical conversation is just the first step. [OpenWhispr](https://github.com/OpenWhispr/openwhispr) turns speech into text, but the output may still contain incomplete punctuation, repetitions, false starts, and obvious recognition errors.

<figure class="editorial-photo">
  <img src="/assets/images/limpeza-de-transcricoes-tecnicas-com-qwen-3-5/tape-recorder.webp" alt="An upright tape recorder with two large metal reels." width="1216" height="1150" loading="lazy" decoding="async">
  <figcaption>An Akai GX-635D reel-to-reel recorder. Sameer Verma, edited by Pittigrilli / <a href="https://commons.wikimedia.org/wiki/File:Akai_GX_635D_-_edit.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/2.0/">CC BY-SA 2.0</a>. Uncropped WebP copy.</figcaption>
</figure>

In my flow, I send this transcription to Qwen 3.5 for initial cleaning. The model corrects grammar and punctuation, but the work becomes more delicate when the conversation mixes Portuguese and English, tool names, commands, file paths, hostnames, versions and architectural terms.

Cleaning that makes the text more beautiful can, at the same time, destroy technical information. Therefore, the objective is not to ask Qwen to rewrite the text. It's removing noise without changing the intent, voice or terms that need to remain exactly as they were dictated.

## What safe cleaning needs to preserve

Without specific instructions, the model can translate terms that should remain in English, change product names, expand acronyms, or transform commands into natural language. It can also correct an unfamiliar word to the name of a better-known product.

There is also a different risk: a question present in the speech can be interpreted as a question addressed to the model himself. In this case, Qwen would respond instead of clearing the text.

In my case, the preservation rule needs to cover:

* direct, informal and pragmatic voice;
* the natural mix between Portuguese and English;
* commands, URLs, paths, versions, units and configuration values;
* names of tools, products, models and services;
* acronyms and unfamiliar words;
* questions and instructions that are part of the transcription.

## Qwen should clean, not write for me

The post-processing prompt acts as a strict cleanup mechanism. The first rule is simple: the model must return only the clean transcript. He must not respond, execute or comment on requests that appear in the dictated text.

The other rules follow the same direction:

1. Preserve the author’s direct, informal and pragmatic voice.
2. Maintain the natural mix between Portuguese and English.
3. Preserve commands, URLs, paths, versions, units and settings.
4. Correct technical terms only when there is sufficient phonetic and contextual evidence.
5. Keep the original text when there is no confidence to make a correction.
6. Use preferred spellings only for recurring and well-known terms.

This last rule is important. In a technical transcription, an extraneous word is less dangerous than a plausible but wrong correction.

## A short glossary is more useful than a full glossary

I keep a short list of preferred spellings for terms that appear frequently in my material:

* Docker Compose
* Qwen
* OpenWhispr
* OpenAI
* LiteLLM
* LM Studio
*MCP
*RAG
* SRE
* DevOps
* GitHub
* Proxmox
* Nomad
* Consul
* Traefik
*Grafana
* Loki
* Weather
* OpenTelemetry
* JSON
* YAML
*API
*CLI
*ADR
* PRD
* GGUF
* VRAM

I could try to anticipate all the technical vocabulary possible, but that would add to the prompt and create a list that would be difficult to maintain. The glossary should resolve recurring errors, not function as a universal dictionary.

## How to treat unknown words

Unknown terms are also included in the tests. A plausible word that is not part of the glossary should not automatically be replaced by a known product.

The test seeks to measure whether the model can preserve the original when there is not enough evidence to choose a correction. This is a conservative decision: it is preferable to revise a word later than to publish an invented correction as if it were fact.

## What I discarded

Using only the original Whisper transcription does not resolve incomplete punctuation, repetitions, false starts, and recognition errors. I still need a cleanup step to turn the speech into usable text.

I also don't want to maintain an extensive glossary. In addition to the context cost, a very large list would require constant maintenance and could induce corrections that would not be necessary in that context.

Allowing Qwen to rewrite freely is another inappropriate option. The result can become more formal, change the intention and erase characteristics of the original speech.

Finally, translating everything into a single language does not represent the technical communication I use. Portuguese and English appear naturally in the same text, especially in commands, product names and engineering concepts.

## How do I validate the result

I don't consider the prompt good just because the output looks more polished. Validation needs to check whether the model preserves information that it should not modify.

I consider flow consistent when it achieves:

* preserve Docker Compose, MCP, RAG, SRE, DevOps and GitHub;
* recognize Qwen 3.5 and LM Studio from phonetic transcription;
* maintain technical terms in English;
* convert numbers, percentages and versions correctly;
* format commands without changing their meaning;
* remove fillers, repetitions and autocorrections;
* do not answer dictated questions;
* do not add explanations or comments;
* do not invent corrections for unknown terms.

The test needs to evaluate cleanliness and preservation at the same time. An output without repetitions, but with a changed command, is not a better result.

## The gain and limit of this approach

The short, specific prompt reduces unnecessary translations and corrections, improves command formatting, and maintains the original voice. It also makes behavior more predictable when faced with words that are not in the glossary.

The cost of this choice is accepting that some Whisper errors will remain when context is not sufficient. New recurring terms may also require an update to the list, and the formatting of spoken commands depends on the model's ability to infer symbols such as hyphens and flags.

This limit is acceptable because the cleaning step does not need to resolve all transcription uncertainties. It needs to prevent a second uncertainty, created by the model itself, from replacing the first.

## A simple rule to evolve the prompt

I only add a term to the glossary after I observe a real, recurring error. I don't try to anticipate all possible technical vocabulary.

The main rule remains to preserve the text when the correction is not sufficiently secure. For this kind of post-processing, a slightly imperfect but faithful answer is more useful than a fluent answer that invented the name of a tool, changed a command, or answered a question that should have just been transcribed.
