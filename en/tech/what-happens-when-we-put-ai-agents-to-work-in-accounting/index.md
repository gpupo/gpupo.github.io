# What happens when we put AI agents to work in accounting?

Published: 2026-12-23
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/what-happens-when-we-put-ai-agents-to-work-in-accounting/
Language: en
Portuguese original: https://www.gpupo.com/posts/agentes-de-ia-na-rotina-contabil/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-23
Tags: Artificial Intelligence, AI Agents, Codex, Automation, OCR, Security, Knowledge management

---

I’ve been helping people at small and medium-sized companies bring AI agents into their administrative and financial routines, using tools such as Codex in the terminal.

The work includes organizing documents, reviewing bills, classifying tax invoices and checking the details against records in business management systems.

As I follow these experiments, I keep wondering how much of the work we can delegate, how to protect each company’s information and how to reuse what we learn each time.

<figure class="editorial-photo">
  <a href="https://commons.wikimedia.org/wiki/File:Adler_Rechnung_Stephenson_27081835.jpg">
    <img src="/assets/images/agentes-de-ia-na-rotina-contabil/fatura-adler-1835.webp" alt="Manuscript invoice of 1835, with engraving of a locomotive on the header, description of the items and values to the right." width="1200" height="1508" loading="lazy" decoding="async">
  </a>
  <figcaption>Invoice of the Adler locomotive, issued by Robert Stephenson and Company on August 27, 1835. Document reproduced by <a href="https://commons.wikimedia.org/wiki/File:Adler_Rechnung_Stephenson_27081835.jpg">Urmelbeauftragter, Wikimedia Commons</a>, in <a href="https://creativecommons.org/publicdomain/mark/1.0/">public domain</a>. Resized and converted to WebP.</figcaption>
</figure>

## Can the agent access more than it should?

Unrestricted access to WhatsApp, for example, can make conversations, audios and documents that extrapolate the context of the administrative task available to an agent.

This changes our relationship with software. For decades we learned to operate applications with a fairly predictable set of features. Now we’re giving tools to systems that can decide how to use them.

At the terminal, this difference is quite evident.

As we expand an agent's permissions to facilitate your work, we can put you in touch with information that is not part of the task.

This led us to discuss five aspects of permissions.

- Keeping personal and work environments separate.
- Restricting access to files and applications.
- Read and write permissions.
- Authentication with external services.
- Authorization for sensitive operations.

My concern is to decide which permissions make sense for each task.

## The work hidden in a folder

There is a considerable amount of administrative work hidden in file folders.

In one exercise the agent processed more than 750 scanned pages and 200 individual images using the operating system’s built-in optical character recognition (OCR). We didn’t have to install any additional tools.

<figure class="editorial-photo">
  <a href="https://commons.wikimedia.org/wiki/File:Dokumentenscanner.jpg">
    <img src="/assets/images/agentes-de-ia-na-rotina-contabil/scanner-fujitsu.webp" alt="Fujitsu fi-4110CU white document scanner with sheet feeder and output tray." width="900" height="1073" loading="lazy" decoding="async">
  </a>
  <figcaption>Document scanner Fujitsu fi-4110CU, photographed in 2005. Scanning generates the image of the document, on which the OCR can operate. Photo by Clemens Pfeiffer, <a href="https://commons.wikimedia.org/wiki/File:Dokumentenscanner.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/1.0/">CC BY 1.0</a>. Resized and converted to WebP.</figcaption>
</figure>

Among the activities I've been exploring are:

- Organize credit card statements.
- Classify scanned tax documents.
- Identify companies and accounting periods.
- Standardize file names.
- Unlock protected documents using known passwords.
- Convert Markdown reports to PDF.
- Identify missing, duplicate or unreadable documents.

The agent couldn’t find one January 2026 bill. It flagged an image file as empty.

In many cases, identifying an outstanding issue, collecting evidence and passing it on to a person is already useful.

## How does the agent know where it left off yesterday?

An interesting question came up in conversation. How does the agent know what it was doing yesterday?

I've been recording in files part of the context needed to continue the work.

Markdown documents can store:

- The objective.
- Rules for organizing the work.
- Decisions made.
- Tasks completed.
- Outstanding issues.
- Next steps.

When a new session is started, the agent can consult these records to reconstruct the necessary context.

This also allows another agent to continue the work, as long as you have access to the same files and instructions.

The interface through which we talk with artificial intelligence becomes less important than the way we organize the knowledge produced during the work.

## The problem of teaching the same thing every month

A recurring issue is how to turn monthly accounting closure into a process that can be replicated.

One of the structures we have discussed divides documentation into two groups.

### Month-end close

- Incoming invoices.
- Invoices for goods sold.
- Invoices for services provided.
- Import documents.

### Statements and reports

- Bank statements.
- Transactions and supporting documents.
- Accounts receivable reports.
- Credit card statements.

These documents also give us a basis for checking the taxes calculated by the accounting team.

What interests me in particular is the possibility of transforming these guidelines into permanent instructions for agents.

If an activity happens every month, why should we start a new conversation with artificial intelligence again explaining how it should be performed?

We can document the procedure, set review criteria, create specialized *skills* and refine them with each run.

## Two terminal tabs, two different jobs

One of the possibilities I have explored is the use of different Codex instances to carry out complementary activities.

While one agent organises and classifies documents, another can verify whether the respective invoices have been properly launched into a financial management system such as the Conta Azul.

A third agent could analyze discrepancies and consolidate outstanding issues.

I am interested in this approach because it allows for the distribution of responsibilities, the establishment of smaller contexts and the limitation of the permissions of each agent.

An agent in charge of identifying differences can work only with permission to read. Corrections may depend on a person's approval.

<figure class="editorial-photo">
  <a href="/assets/images/agentes-de-ia-na-rotina-contabil/fluxo-contabil-agentes.webp">
    <img src="/assets/images/agentes-de-ia-na-rotina-contabil/fluxo-contabil-agentes.webp" alt="Monthly closing diagram with AI agents. Conta Azul documents and records go through screening, consultation, reconciliation and reporting, followed by human supervision and validation of the closing." width="1440" height="1200" loading="lazy" decoding="async">
  </a>
  <figcaption>Flow proposal for monthly closing, with company permissions, human supervision and re-use of procedures the following month. Click on the image to enlarge it.</figcaption>
</figure>

## A thousand records and a menu

In one reconciliation exercise, the agent accessed the bank through an automated browser, cross-checked more than a thousand records and spotted a discrepancy of a few cents.

Then it ran into a seemingly trivial problem. It couldn’t switch companies.

Someone had to step in to complete the interaction with the menu.

An agent capable of analyzing hundreds of documents, crossing over a thousand records and identifying small financial differences found its limit in a graphical interface component.

The episode shows how tools and interfaces available influence the agent's work. A simple task for a person may require human intervention even after an extensive analysis performed automatically.

## The knowledge that remains after the conversation

I've been thinking more and more about the instructions we give to agents as a way to record operational knowledge.

An explanation that would be transmitted verbally between two persons may give rise to:

- Documented procedures.
- Business rules.
- Specialized agents.
- Reusable skills.
- Memory files.
- Execution checklists.
- Review criteria.
- Records of decisions and exceptions.

This knowledge can be preserved, versioned, tested and improved.

A poorly understood procedure can also be automated, so the review of the agents' work needs to be part of the procedure itself.

## Before automating, make the operation understandable

These experiences relate to an idea I have written about: making a company readable for artificial intelligence agents.

The agent needs to understand what information exists, where it is stored, what rules need to be respected, how to interact with the systems, and what decisions depend on a person.

You also need to know when to stop.

The experiments show we can process hundreds of documents and cross-check more than a thousand records. I don’t yet have an overall measure of time saved or errors prevented.

I already see value in spelling out processes that lived in people’s heads for years. Documenting the rules and review criteria for an agent also gives us a chance to reconsider how we do the work.
