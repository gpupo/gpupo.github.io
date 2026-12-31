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

I set up a small workflow to handle that routine. It extracts the contents, identifies the document type, suggests a descriptive filename and moves the file to its destination. It also creates a searchable Markdown copy for the audit trail.

## The pipeline

The flow can be described as:

```text
inbox → enrichment → classification → naming → destination → history
```

Each step has a different responsibility:

- OCR turns images into text;
- converters extract content from PDFs;
- rules deal with known formats and password-protected files;
- a local model interprets the content and proposes metadata;
- the system moves the original to the destination;
- Markdown preserves a searchable copy for auditing.

For large PDFs, a page limit can reduce costs and the risk of processing failures. Brazilian payment slips (boletos), receipts, invoices, insurance policies and statements follow the same steps, though the classification rules may differ.

## Determinism before AI

I can check the file extension, size, checksum, known patterns and processing status in code. I wouldn’t leave the whole decision to a model.

I’d use AI for tasks that call for interpretation, like recognizing an invoice, extracting a date or suggesting a meaningful filename. I’d still keep the source text, the model’s suggestion and the final decision.

These documents can contain financial records, personal details and contract terms. Running the model locally reduces exposure. I still need access controls, a retention policy and a way to clean up temporary files.

## What I’d leave for human review

If confidence in a suggested name is low, I wouldn’t silently rename the file. I’d put it in a review queue with the original document, the extracted text and the suggested name side by side.

I’d judge the automation by two questions. Do I make fewer repetitive decisions? Can I still trace what happened to each document?
