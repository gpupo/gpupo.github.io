# Five years in auto parts: the catalog was part of the product

Published: 2023-03-09
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/five-years-in-auto-parts-the-catalog-was-part-of-the-product/
Language: en
Portuguese original: https://www.gpupo.com/artigos/5-anos-no-mercado-de-autopecas/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Entrepreneurship, Retail

---

Five years before the publication of this text, Ricardo Cabianca and I founded NVPC. The company began with the proposal to apply intelligence, management and technology to online retail in the automotive segment, initially in auto parts.

<figure class="editorial-photo">
  <img src="/assets/images/5-anos-no-mercado-de-autopecas/loja-de-autopecas.webp" alt="Boxes fill tall shelves along a narrow aisle." width="1500" height="1000" loading="lazy" decoding="async">
  <figcaption>Inside an auto parts store. Visitor7 / <a href="https://commons.wikimedia.org/wiki/File:Auto_Parts_Store.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.en">CC BY-SA 3.0</a>. Uncropped WebP copy.</figcaption>
</figure>

We entered this market with little experience in the domain. Therefore, before thinking about a platform, we had to answer a basic question: **what did we need to know about a piece to represent it correctly?**

This question changed the focus of the work. An auto part is not just a name, a photo and a price. Its identity depends on technical attributes, codes, manufacturer, vehicle application, relationships with equivalent parts and commercial conditions. If this data is inaccurate, a well-constructed interface will just present the error more efficiently.

## What we learned about the object

In the work exploring the domain, some dimensions appeared recurrently:

- **identity:** part code, brand, manufacturer and equivalent references;
- **classification:** category and position in the catalog hierarchy;
- **application:** vehicles, versions, engines, years and possible restrictions;
- **specification:** measurements, materials and other technical attributes;
- **marketing:** price, availability, packaging and guarantee;
- **logistics:** weight, dimensions and transport conditions;
- **provenance:** origin of each data and time of last update.

Different categories require different attributes, and the meaning of an application needs to be validated with those who know the part and the vehicle.

## Compatibility and description are separate issues

One of the most useful distinctions is to separate the product description from its application.

The description answers questions like “what is the brand?”, “what are the measurements?” and “what comes in the packaging?”. The application responds “in which vehicles and configurations can this part be used?”. Mixing the two things in a text field makes searching, comparing, updating and validating difficult.

There are market references that make this separation explicit. The Auto Care Association maintains [PIES](https://www.autocare.org/pies) for communicating product information and [ACES](https://www.autocare.org/aces) for application data. These are automotive aftermarket standards with origin and predominant adoption in North America; therefore, they must be evaluated before any use in the Brazilian context. The mention here serves as an external example of modeling, not as a record that we have adopted them in NVPC.

## Schema.org is not an internal catalog

The original text indicated `AutomotiveBusiness`, from Schema.org, as a reference to understand a piece. This indication was inaccurate: the type [`AutomotiveBusiness`](https://schema.org/AutomotiveBusiness) describes an automotive business, not an auto parts business.

The [`Product`](https://schema.org/Product) type is a more suitable reference for publishing structured product data on the web. Still, it does not replace the internal model of an automotive catalog. Application to vehicles, equivalence rules, source history and business validations continue to require their own structures or specialized standards.

## The catalog needs to record uncertainty

At first, it is tempting to treat all data received as true. In practice, sources may differ, codes may be reused, and descriptions may be incomplete. A catalog needs to allow the team to respond:

1. Where did this attribute come from?
2. When was it updated?
3. Who validated it?
4. Is there another source in conflict?
5. Which decision should be reviewed if the data changes?

This traceability is as important as the attribute value. Without it, correcting an error becomes manual investigation into spreadsheets, integrations and old messages.

## A practical way to get started

My recommendation for anyone entering a technical domain is to start with a few real cases and follow the data from end to end:

1. select a parts category;
2. gather samples from different sources;
3. identify the attributes necessary to distinguish the items;
4. separately model product, application and offer;
5. record the origin of each information;
6. validate the model with domain experts;
7. only then expand the catalog coverage.

This sequence mitigates a common class of error: creating an elegant taxonomy first and then discovering that it doesn't represent actual buying, selling, and compatibility decisions.

## Limits of this report

This is a retrospective record of the learning described in the text published in
2023. The original material does not present catalog, conversion, returns or customer savings metrics. Therefore, I do not use these results as evidence of success and do not attempt to attribute an impact to the work that has not been documented.

The conclusion I can sustain is more restricted: entering the auto parts market required first learning how to represent the part. The platform came later. In data-driven products, understanding the domain object is not a preparatory step; it is part of the construction of the product itself.
