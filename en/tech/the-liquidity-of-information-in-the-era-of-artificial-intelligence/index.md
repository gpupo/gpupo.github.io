# The liquidity of information in the era of artificial intelligence

Published: 2026-12-09
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/the-liquidity-of-information-in-the-era-of-artificial-intelligence/
Language: en
Portuguese original: https://www.gpupo.com/posts/a-liquidez-da-informacao-na-era-da-inteligencia-artificial/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-12-09
Tags: Artificial intelligence, Information systems, Software engineering, Structured data, User experience

---

**What if information didn't need to be born organized to end up organized?**

In many information systems, we start by identifying the necessary data, define structures to store it, and build interfaces for people to feed these structures. The form represents this logic: before delivering the information to the computer, the user needs to distribute it among the expected fields.

This approach has a legitimate purpose. We need information that can be related, verified and used in administrative, financial or operational processes. But the organization required at the entrance can also make collection difficult.

A recent consulting conversation about field technicians led me to reconsider where this effort should happen. My proposal is to explore AI to receive information close to its original form and structure what is necessary afterwards, maintaining confirmation criteria. This is not a solution that I have already implemented and evaluated in this company.

<figure class="editorial-photo">
  <img src="/assets/images/a-liquidez-da-informacao-na-era-da-inteligencia-artificial.webp" alt="A waveform, a photo of an industrial board and a notebook are connected by blue lines to a table with marked and pending fields." width="1600" height="900" loading="eager" decoding="async">
  <figcaption>AI-generated editorial illustration for this article.</figcaption>
</figure>

## When recording work competes with performing work

In the conversation, we discussed a company's difficulties in organizing the information produced by its field technicians.

To examine the problem, imagine a professional responsible for maintaining an industrial machine. During a service, he needs to diagnose the failure, identify components, carry out procedures, record hours, photograph the equipment and produce a report.

For the organization, these records can feed cost monitoring, maintenance planning, equipment history and service billing.

For the technician, recording all of this requires additional work: stopping execution, accessing systems, filling in fields, classifying photos and preparing documents.

In this scenario, registration may end up being delayed. Photographs remain on cell phones, information circulates through messages and reports await preparation. Part of the knowledge remains in the memory of those who performed the service.

It's the contradiction that interests me: the way the system requires the organization of information can make it difficult to obtain.

## The structure as an input condition

When we design a system from entities, attributes, relationships and constraints, its interfaces often reflect these decisions.

If we need to store the serial number, we create a field. If we need to identify a component, we provide a list. If we need to register a procedure, we ask for a description on a form.

The user starts to do two things: communicate what happened and classify this communication according to the system's categories. You need to recognize the corresponding fields and adapt your report to the model defined during development.

This effort may be adequate for one operation and unnecessarily laborious for another. My question is whether we need to require all this transformation at the time of registration.

## The liquidity of information

I've been thinking about a concept I call **information liquidity**. I use the expression, in this text, to describe the ability of information to move between representations before acquiring the structure required for a given purpose.

A report can begin as audio, become a transcription, be interpreted as a set of events, feed records into a database and then compose a report. It does not need to remain tied to the format in which it was born.

With the help of AI, we can experience inputs that are closer to the communication used during work: audios, photos, notes and messages. In the end, the process may still require structured data.

Information can be born unstructured without remaining that way. What I propose to change is the moment in which we demand your organization and who takes on each part of this effort.

## Same work, different interface

In the technician's scenario, instead of filling out the entire form after maintenance, he could record a voice message like this:

> I identified a failure in the refrigeration system. I replaced the damaged component, checked the connections and carried out functional tests. The equipment returned to normal operation.

This is a hypothetical example, not a transcript of the service discussed in the consultation. The technician could add a photo of the component label and images of the equipment.

An agent could propose a record separating:

- reported diagnosis;
- replaced component, when identified in the report or images;
- informed procedures;
- attached evidence;
- reported test results;
- reported operational condition;
- data still pending identification or confirmation.

The message does not identify the machine, component, tests performed, or time spent. The agent would need to request this information or consult an authorized source, rather than filling in the blanks for plausibility.

The technician reported that he carried out tests and that the equipment was back in operation. The registry must attribute this information to the report. If the process requires confirmation of the test results, the agent still needs to ask for the corresponding evidence.

The technician would remain responsible for communicating the work accurately. Part of the task of distributing the report between fields would be taken over by the system.

## From static interface to adaptive interface

A form defines in advance what you expect to receive. It can offer autocomplete, conditional fields, and queries to other records; these capabilities do not necessarily depend on AI.

What an agent would add, in this proposal, is the possibility of interpreting varied materials before deciding what to ask. With authorized access to the equipment registration, documents and the context of the service, you could compare what you received with what the process requires.

If the serial number is already confirmed on a linked work order, there would be no reason to request it again. If there are two possible machines, the interaction should focus on this ambiguity.

Different people could follow different paths to reach records compatible with the same structure. The interface can adapt without the data model losing rigor.

## Information as reusable raw material

A maintenance description can contain useful elements for different processes:

| Purpose | Information that can be used, when available |
|---|---|
| Technical support | Diagnosis and procedures performed |
| Financial management | Explicitly recorded hours and materials |
| Asset Management | Failures and replaced components |
| Engineering | Operating conditions and occurrences for further analysis |
| Customer service | Confirmed information for service report |
| Knowledge management | Experiences that can guide other services |

Preserving the original material allows you to consider other representations without asking the person to rewrite everything for each department.

This does not mean that the initial report contains all the data. You cannot extract working time from a message that does not inform you, nor transform an isolated occurrence into a pattern of defects. Some data needs to be supplemented; some conclusions require other records.

The opportunity is to reduce the repeated recording of what has already been communicated, respecting the access permissions of each process. The destination also matters. A sufficient account of the machine's history may leave the finance officer waiting for hours worked.

## Late structure does not mean no structure

Interpreting free content does not eliminate the need for schemas, business rules, integrity restrictions and validation.

A photo may be read incorrectly. An audio can be ambiguous. The model may produce an inappropriate interpretation and present it in a perfectly valid format. [OpenAI's structured outputs documentation][structured-outputs], for example, distinguishes schema conformance from the possibility of errors in the values produced.

Therefore, I find it useful to separate four states:

- **Original:** what was actually communicated or recorded.
- **Interpreted:** what the agent understood from this material.
- **Structured:** what was organized according to the data model.
- **Validated:** what passed the process confirmation criteria.

These states do not need to be a rigid sequence for the entire document. A record may have the equipment identification validated and the component replaced still pending. The confirmation must accompany each relevant information, with its criteria and origin.

A valid structure does not make its content true.

## Preserve the origin of information

I would design this transformation to maintain the relationship between the record and the source that originated it, within the organization's access and retention policies.

If a message becomes a technical record, it must be possible to discover which snippets support its fields, what was inferred, and what someone later confirmed. The [W3C family of PROV specifications][prov] provides a reference to represent the provenance of data and the activities involved in its production. It is not necessary to adopt this entire specification to recognize the need to track transformations.

This relationship allows reviewing interpretations, correcting classifications and producing other representations. It also helps prevent revising a model from erasing the previous record without leaving history.

Preserving the source does not mean saving all audio and photos forever. I would define what materials need to be retained, for how long, and who can access them. Traceability also needs to respect these limits.

An unknown value must be identified as such. If it is mandatory to complete the operation, the system needs to keep the service pending and direct the question to whoever can answer it.

## Not everything needs to be a conversation

I don't think forms should disappear. Selecting an option, filling in a field, or pressing a button can be faster and more reliable than talking to an agent.

Some information needs to be captured accurately at the source. Sensor readings, barcode identification, and choices between known options may be better inputs than a free description.

The proposal is to expand the repertoire: combine forms, sensors, documents, conversations, photographs, APIs and agents according to the task.

To try this path, I would choose a type of service and compare the current process with assisted registration. I would observe the technician's effort, the corrections required, the data that remains missing, and the validation work transferred to others. Reducing padding doesn't help if the effort just reappears, greater, in the review.

## Human beings do not need to think like a database

If the system accepts a free report, engineering takes care of how to interpret it, confirm what matters and record its origins. It also needs to offer a path when the model makes mistakes, an integration fails or the technician prefers to fill in the fields directly.

Before asking the technician for another form, I would check how much of what we need he has already communicated and what is still needed to transform this material into a reliable record.

[structured-outputs]: https://developers.openai.com/api/docs/guides/structured-outputs "OpenAI — Structured model outputs: conformidade ao esquema e limites de correção dos valores"
[prov]: https://www.w3.org/TR/prov-overview/ "W3C — PROV: representação e intercâmbio de informações de proveniência"
