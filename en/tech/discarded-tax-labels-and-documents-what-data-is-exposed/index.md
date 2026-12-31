# Discarded tax labels and documents: what data is exposed

Published: 2023-03-18
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/discarded-tax-labels-and-documents-what-data-is-exposed/
Language: en
Portuguese original: https://www.gpupo.com/artigos/o-perigo-das-informacoes-expostas-em-notas-fiscais-e-cupons-fiscais/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Security, Privacy

---

A parcel box discarded at the curb may display the name and address of the recipient, sender, tracking code and other logistical information. Depending on the operation, it may also bring an auxiliary document to the invoice.

<figure class="editorial-photo">
  <img src="/assets/images/o-perigo-das-informacoes-expostas-em-notas-fiscais-e-cupons-fiscais/receipt.webp" alt="A handwritten receipt on US Treasury Department letterhead." width="1280" height="842" loading="lazy" decoding="async">
  <figcaption>A receipt dated July 23, 1915, in the Smithsonian collection. Bureau of Engraving and Printing, National Museum of American History / <a href="https://commons.wikimedia.org/wiki/File:US-BEP-Receipt_for_currency_%2823_July_1915%29.jpg">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:US-BEP-Receipt_for_currency_%2823_July_1915%29.jpg#Licensing">public domain</a>. Uncropped WebP copy.</figcaption>
</figure>

These data deserve care. The risk, however, needs to be described precisely: delivery label, tax document, proof of payment and invoice are different objects. An invoice access key is not a “typeable payment line”, and finding a name and CPF does not mean that someone will automatically be able to open a bank account.

The most plausible problem is **aggregation**. Seemingly ordinary information can be combined with previous leaks, public profiles and social engineering techniques to make a fraudulent approach more convincing.

## What can appear in each document

### Logistics label

The label attached to the package usually identifies the sender and recipient. It may contain name, address, postal code, delivery identifiers, abbreviated telephone number or barcode, depending on the carrier and service.

These elements help deliver the package. After delivery, however, they are no longer useful to the consumer and can reveal a relationship between person, address, store and approximate time of purchase.

### DANFE

DANFE is the Auxiliary Document of the Electronic Invoice. It accompanies the merchandise and represents NF-e information, but does not replace the electronic tax file. This distinction is in the [NF-e National Portal Integration Manual](https://www.nfe.fazenda.gov.br/portal/exibirArquivo.aspx?conteudo=4Cx1qSAOGKA%3D).

The document contains a 44-digit access key. This key is used in [NF-e consultation on the official portal](https://www.nfe.fazenda.gov.br/portal/consultaRecaptcha.aspx), not to make a payment.

Depending on the type of document and how the operation was issued, data on the issuer, recipient, delivery address, products and values may appear. It should not be assumed that every DANFE contains the same fields nor that it presents complete card data.

### NFC-e coupon or auxiliary document

The document delivered to the consumer at retail has different rules and format than those used in a shipment. Consumer identification may vary depending on the operation and applicable legislation.

Before discarding, the practical question remains the same: does the paper allow you to associate an identifiable person with a purchase, establishment, address or other data that he or she would not like to expose?

### Invoice and proof of payment

Bills have a barcode or typeable line for payment. Vouchers can present institution, amounts and parties to the transaction. They require their own attention and should not be confused with the NF-e access key.

## What the exhibition allows us to infer

There is no automatic relationship between finding a tag and executing a fraud. The information can, however, reduce the work required to personalize a scam.

Some examples of inference are:

- confirm that a person lives or receives packages at a certain address;
- identify a recent purchase or relationship with a specific company;
- use sender, product or date to produce a more believable false message;
- combine name, CPF or telephone number with data obtained from another source;
- try to impersonate a store, transport company or financial institution.

The [CERT.br Internet Security Primer](https://cartilha.cert.br/) describes social engineering as the use of persuasion to get a victim to provide information or take an action. In this context, the discarded document can function as a piece of context, not necessarily as the credential that concludes the fraud.

This distinction avoids two extremes: ignoring the exposure because the data is not a password or asserting that any label produces identity theft by itself.

## How to discard with less exposure

For an individual or family, simple measures are often sufficient:

1. **Remove the packaging label.** If this is not possible, cut out the area that identifies the sender, recipient and codes associated with the delivery.
2. **Make the data unreadable.** Tear or shred the paper in more than one direction. Simply crossing out a code with a pen may not hide it.
3. **Separate recyclable material information.** The box can be recycled after the identifiable areas have been removed.
4. **Check both sides and inner envelopes.** Notes, statements, return labels and receipts may be inside the package.
5. **Do not publish the label when complaining about delivery.** Before uploading a photo to social media or public reviews, cover personal data and tracking codes.
6. **Keep only what is necessary.** If the document needs to be kept for warranty, accounting or tax purposes, store it in a protected location rather than discarding it.

Destroying paper reduces one form of exposure, but does not erase digital copies held by a store, shipping company or tax administration.

## What companies need to observe

For companies, the problem is not limited to domestic disposal. The LGPD principle of necessity guides that processing is limited to the minimum necessary for the purpose. Security and prevention principles require measures against unauthorized access and damage. The definitions are gathered in [ANPD Glossary](https://www.gov.br/anpd/pt-br/documentos-e-publicacoes/glossario-anpd).

This leads to operational questions:

- are all printed fields necessary to deliver or identify the merchandise?
- does a CPF need to appear in full or can it be masked according to the applicable rule?
- who accesses documents before disposal?
- what is the procedure for media and papers with personal data?
- logistics providers follow the same standard?
- Do photographs of packages used in support hide customer data?

The answers depend on the operation’s fiscal, contractual and logistical obligations. This text does not replace a legal or tax analysis.

## If there is evidence of fraud

Receiving a message acknowledging your purchase does not prove that the store or carrier contacted you. Confirm the request through an independently obtained official channel and do not provide passwords or verification codes.

If you suspect misuse of identity in the financial system, the Central Bank offers Registrato to consult relationships and [BC PROTEGE+](https://www.bcb.gov.br/meubc), an additional layer to prevent new openings or additions to accounts while protection is active. The Central Bank itself emphasizes that this protection does not replace identity verification by institutions.

In case of fraud, record the evidence, quickly notify the institution involved and follow official guidance. [CERT.br brings together specific materials](https://cartilha.cert.br/fasciculos/) on preventing and responding to scams.

## Care must be proportional to the data

There is no need to treat every box as if it carried a bank password. It also makes no sense to leave your name, address, CPF or purchase information exposed when removing them costs just a few minutes.

The most defensible practice is to identify what is visible, distinguish each type of document, and reduce the data before discarding. The goal is not to promise complete protection, but to prevent an unnecessary source of context from being available to anyone who finds the packaging.
