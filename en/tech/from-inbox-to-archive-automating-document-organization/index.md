# From INBOX to archive: automating document organization

Published: 2026-06-08
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/from-inbox-to-archive-automating-document-organization/
Language: en
Portuguese original: https://www.gpupo.com/posts/automacao-de-documentos-no-inbox/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Automation, AI, OCR, Documents, Homelab

---

An input folder full of PDFs and images turns simple tasks into recurring work: opening the file, finding out what it is, choosing a name, deciding the destination and trying to remember if it has already been processed.

<figure class="editorial-photo">
  <img src="/assets/images/automacao-de-documentos-no-inbox/filing-cabinet.webp" alt="Two tall metal cabinets have drawers with label holders." width="242" height="322" loading="lazy" decoding="async">
  <figcaption>Document filing cabinets. Attributed to Verloren Hoop~commonswiki / <a href="https://commons.wikimedia.org/wiki/File:Metal_File_Cabinet.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Uncropped WebP copy.</figcaption>
</figure>

I set up a small flow to automate this routine. It extracts the content, identifies the type of document, suggests a name with relevant information, forwards the file and generates a Markdown version for search and history.

## The pipeline

The flow can be described as:

```text
entrada → enriquecimento → classificação → nomeação → destino → histórico
```

Each step has a different responsibility:

- OCR transforms image into text;
- converters extract content from PDFs;
- rules deal with known formats and password-protected files;
- a local model interprets the content and proposes metadata;
- the system moves the original to the destination;
- Markdown preserves a searchable copy for auditing.

Large PDFs can be processed with page limits to reduce cost and likelihood of failure. Bills, vouchers, invoices, policies and statements follow the same principle, but may have different classification rules.

## Determinism before AI

I wouldn't hand over the entire decision to the model. Extent, size, checksum, known patterns and processing status are information that can be verified by code.

It would use AI where there is interpretation: identifying that a document is an invoice, extracting a date or suggesting an understandable name. Even so, the system should save the source text, the model proposal and the final decision.

Documents can contain financial, personal data and contract information. Therefore, using an on-premises model reduces exposure but does not eliminate the need for access control, retention, and cleanup of temporary files.

## The human remains in the flow

A suggested name should not be applied silently when trust is low. I would leave the ambiguous cases in a review queue, with the original, extract, and suggestion available in the same place.

Automation success is not about moving every file without intervention. It’s about reducing the number of repetitive decisions and keeping track of what happened with each document.
