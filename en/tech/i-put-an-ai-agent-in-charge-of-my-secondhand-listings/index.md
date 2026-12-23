# I put an AI agent in charge of my secondhand listings

Published: 2026-10-09
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/i-put-an-ai-agent-in-charge-of-my-secondhand-listings/
Language: en
Portuguese original: https://www.gpupo.com/posts/agente-ia-anuncios-usados/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Artificial intelligence, AI Agents, Codex, Obsidian, Markdown, Automation, Marketplace

---

Selling a used pedal involves a sequence of small tasks: finding the photos, checking the model, setting the price, writing the ad, preparing an image and remembering where it was published. When there are several pieces of equipment, these tasks begin to compete for space with the negotiation itself.

I already had the records for my musical equipment in Obsidian. In this application, the *vault* is the folder that contains my notes and attachments. On October 8, 2026, I used this material to build an AI-powered ad assistant. I wanted to point to an existing note and receive an organized ad with short text, images and history.

The result was registered ads, saved artwork, a catalog with names, prices and images.

The equipment files already contained the brand, model, technical information and inventory data. During preparation for the sale, they received current prices and photographs of the specimens.

The agent used in this work was Codex, with access to local files and the integrated image generation tool. To guide your actions, I kept a file `AGENTS.md` in the Assistant Marketplace project.

The mission defined in the document is to help a private seller prepare and organize advertisements for musical equipment. I remain responsible for prices, evaluating proposals, publishing and closing deals.

Some instructions had a direct effect on the result:

- each advertisement must have a canonical note, with a unique identifier;
- prices must be numbers in the metadata, with separate values for exchange and Pix;
- unknown information remains pending;
- photographs and arts have distinct fields;
- publications, reservations and sales depend on confirmation;
- relevant changes enter the history;
- negotiations and contracts have their own records.

`AGENTS.md` also started to save my writing preference. I edited the first ad, informed that I wanted to follow that format and the pattern was incorporated into the instructions for the next items.

This made a point-in-time fix reusable. In subsequent orders, it was enough to indicate the equipment and confirm the condition.

Instructions help guide behavior, but still require conference. They are not a technical guarantee that every output will be correct.

## I used Markdown with properties as a database

Each ad got a Markdown file with a YAML block at the beginning. In this block, called *frontmatter*, Obsidian stores the [note properties](https://help.obsidian.md/properties). I used these properties to record prices, ad status, and media references.

This is a simplified excerpt from the actual Ditto Looper record, following confirmation of publication on October 8th. The state of the art appears separate from the state of the ad:

```yaml
---
tipo: anuncio
id: AN-2026-0004
produto: TC Electronic Ditto Looper
categoria: pedal
condicao: usado
conservacao: excelente condição
status: ativo
arquivado: false
preco_troca: 1400
preco_pix: 900
moeda: BRL
publicado_em: 2026-10-08
ficha_tecnica: "[[notes/3.20260905.tc-eletronic-ditto-looper]]"
foto_principal: "[[assets/98fa8f7dd9323d413471400f68fec848_MD5.jpeg]]"
arte: "[[Marketplace/Midia/Artes/AN-2026-0004 - TC Electronic Ditto Looper - v1.png]]"
arte_status: rascunho
canais:
  - WhatsApp - Grupo de Compra e Venda
---
```

Product name and prices are given. The technical file, photography and art are references to other files. The body of the note brings together the public text, images, internal observations and history.

This separation makes a common task easier: checking the advertisement without having to re-read all of the equipment's technical documentation. The complete form remains in the inventory and receives a link; your specifications do not need to be repeated in the sales text.

The effective organization was distributed as follows:

```text
obsidian-main-vault/
├── Assistente-Marketplace/
│   ├── AGENTS.md
│   ├── README.md
│   ├── Modelos/                 # contratos em Markdown e HTML
│   └── Contratos/Referencias/   # exemplos fornecidos
└── obsidian/
    ├── notes/                  # fichas dos equipamentos
    ├── assets/                 # fotografias já usadas no Vault
    └── Marketplace/
        ├── Anuncios/           # registros canônicos
        ├── Midia/Artes/        # peças gráficas separadas
        └── Painel.base         # consultas e catálogo
```

I preserved the photos in `assets/`, where they already were, and saved the artwork in its own folder. Thus, each image continues to have an identifiable origin, without duplicating the photographs just to fit a new structure.

## The public announcement was short

An equipment sheet may have specification pages. To advertise on mobile, I chose a structure that fits in a few lines:

```text
Pedal TC Electronic Ditto Looper

Usado, Excelente condição

Troca: R$ 1.400,00
À vista / Pix: R$ 900,00

Somente negociação presencial em Curitiba
```

This text was produced based on the ad data and the commercial condition that I defined. Detailed technical information is still available on the sheet when anyone asks.

## The arts required visual direction and revision

I asked for an identity inspired by guitar magazine ads from the 1990s: vertical composition close to 4:5, strong typography, large photography, discreet texture and two clearly visible price blocks.

The parts were generated with ImageGen from the photos provided. Each received the texts and values of the respective record. The work files were in PNG, measuring 1122 × 1402 pixels, and the prompts were saved in the announcement notes. The artworks remained marked as draft or pending update; publishing the ad and approving the image are different stages.

This is an example of the output for Ditto, still recorded as a draft for review:

<figure class="editorial-photo editorial-photo--reference">
  <img src="/assets/images/agente-ia-anuncios-usados-ditto-arte.webp" alt="Reference art from the TC Electronic Ditto Looper ad, with photography of the pedal, 1990s guitar magazine style and prices of R$1,400 for exchange and R$900 on Pix" width="1122" height="1402" loading="lazy" decoding="async">
  <figcaption>Arte v1 of Ditto, created with ImageGen from the photo of the copy and kept as a draft. The values record the experiment from October 8, 2026.</figcaption>
</figure>

The original photograph remains available separately:

<figure class="editorial-photo">
  <img src="/assets/images/agente-ia-anuncios-usados-ditto-foto.webp" alt="Original photograph of the TC Electronic Ditto Looper pedal on a wooden table, with the volume control, footswitch and side jack visible" width="1200" height="1600" loading="lazy" decoding="async">
  <figcaption>Photograph of the specimen used as input for the composition. The original remains preserved in the inventory.</figcaption>
</figure>

## The catalog came from the same records

After the first artworks, I asked for a list with names, prices and photos. For this, a `Painel.base` was created, which queries the properties of notes in Obsidian.

[Obsidian Bases](https://help.obsidian.md/bases) allows you to create table and card views from files and their properties. The [format `.base`](https://help.obsidian.md/bases/syntax) describes these views, filters, and formulas.

In my dashboard, the catalog uses the `arte` field when there is a linked graphic. While this field is empty, it shows `foto_principal`. The logic is registered in the Base itself:

```yaml
formulas:
  imagem_anuncio: if(arte, arte, foto_principal)
  imagem_lista: if(formula.imagem_anuncio, image(formula.imagem_anuncio), "")
```

There are catalog and list views with photos, plus filters for active, draft, paused, reserved, sold, archived, and negotiations.

An ad appears in the Assets view when it meets three conditions:

```text
tipo = anuncio
status = ativo
arquivado = false
```

The Catalog view includes assets and drafts, showing status. This allows you to see what is prepared and what has already been confirmed for publication.

The practical benefit is that the list reads existing notes. When the record changes, the query reflects the data; I don't need to maintain a second manual list of the same items.

This update applies to the local panel. Text copied to WhatsApp, a Facebook post, or a previously uploaded PNG needs to be updated in the respective channel when it changes.

## The publication continued with me

The creation flow started with `status: rascunho`. Preparing the ad and generating artwork do not prove publication.

I posted the items and then informed the agent:

> I announced everyone in the wpp group

With this confirmation, he updated the seven records to `ativo`, noted the channel, publication date and a history entry. 

The agent did the local preparation and organization work. The external action of publishing was mine. There was no integration to send messages to the group or operate the marketplace.

History stores the sequence of events. An old entry might say the ad was a draft; a later entry records its activation. This allows you to understand how the current state was achieved.

## I left rules for proposals and models for contracts

In addition to the announcements, I documented how the assistant should handle negotiations. Each item has an exchange price and another for full payment via Pix, defined as my best cash price.

For a proposal with equipment plus money, the registered rule applies the proportion between these two prices to the balance:

```text
complemento_pix = preco_pix × (preco_troca - valor_aceito) / preco_troca
```

For example, in a simulation with Ditto values, the exchange price is R$1,400 and Pix's is R$900. If I accepted a piece of equipment for R$350, the calculated complement would be:

```text
saldo de troca = 1.400 - 350 = R$ 1.050
complemento Pix = 900 × (1.050 / 1.400) = R$ 675
```

This scenario is illustrative, with no proposal received or acceptance recorded. The formula represents the business rule I defined for this project. The value declared by the interested party needs to be separate from the value I accept. The calculation helps to check a negotiation; my business decision remains necessary.

If the accepted value exceeds the exchange price, the instructions require a decision from me, rather than generating a negative complement or automatic exchange.

I also provided three previous contracts for reference. The PDFs were preserved, transcribed into Markdown and HTML, and used to prepare two reusable templates: barter and mixed payment with receipt.

Markdown remains as an editable version; standalone HTML is intended for printing on A4. Templates do not automatically reuse personal data from examples, and a receipt depends on confirmation of receipt.

Today I can ask for the preparation of an advertisement pointing to your file and confirming the missing data. The agent turns this information into files that I can read, review, and maintain. I continue photographing the equipment, deciding the conditions and talking to those interested.
