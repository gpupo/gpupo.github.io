# What can AI agents find in my inbox?

Published: 2026-12-25
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/what-can-ai-agents-find-in-my-inbox/
Language: en
Portuguese original: https://www.gpupo.com/posts/o-que-agentes-de-ia-podem-descobrir-na-minha-caixa-de-email/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-28
Tags: AI Agents, Thunderbird, Obsidian, Codex, Automation, Knowledge management

---

On December 25, 2026, I built a Thunderbird extension with Codex. I called it **Thunderbird Agent Bridge**. I wanted to organize my inbox and automate some tasks I usually do by hand.

During the first tests, I opened the directory where I keep my diary and [my Obsidian notes](/en/tech/obsidian-bases-for-organizing-notes-and-working-with-ai-agents/). I asked the agent a question. Which gaps in my past could we fill in with the messages I’d kept?

The result changed the way I looked at my inbox. I’d set out to build an organizing tool and stumbled upon a way to [explore my own digital archive](/en/writing/the-diary-i-didnt-know-i-was-keeping/).

<figure class="editorial-photo">
  <a href="/assets/images/o-que-agentes-de-ia-podem-descobrir-na-minha-caixa-de-email/fichario.webp">
    <img src="/assets/images/o-que-agentes-de-ia-podem-descobrir-na-minha-caixa-de-email/fichario.webp" alt="File drawer on a wooden table, with a tilted index card between two rows of cards." width="1200" height="800" loading="eager" decoding="async">
  </a>
  <figcaption>Catalogue of copyright records of the Library of Congress of the United States. Before 1978, the indexes were filled by hand. Photo by <a href="https://commons.wikimedia.org/wiki/File:Copyright_Card_Catalog_Drawer.jpg">Michael Holley, Wikimedia Commons</a>, in public domain. Image resized and converted to WebP.</figcaption>
</figure>

## The Archaeology of Digital Life

For years, I treated the e-mail primarily as a communication tool. A notice of deadline, for example, loses much of its usefulness as soon as the deadline ends. Fifteen years later, however, that same notice may help to place an event in a timeline.

In the first experiments, we crossed dozens of old messages with documents and personal notes. The result was two notes that helped rebuild part of a period of my academic life. Each information extracted was associated with the original message, allowing me to check out their sources.

The agent also found a conversation whose subject suggested that there would be a record of a work that I had done. When looking at the content, we found that the message was about someone else's research. If we had considered only the subject of the email, we would have incorporated incorrect information into my history.

There is a difference between finding records and finding evidence. Emails help establish what was happening at a certain time, but they don't always allow you to know what really happened afterwards.

## A bridge between Thunderbird and the agents

Thunderbird Agent Bridge allows you to view messages, search for senders and topics, retrieve conversations, and list attachments. It is also possible to export information in Markdown, JSON and in the original email format. The agent can return summaries, ratings, and feedback suggestions for my review.

The extension does not have a built-in artificial intelligence model. It communicates with a Python program through the native Thunderbird integration mechanism. The agent accesses this interface via a local Linux channel.

I can select messages individually, restrict queries to certain folders or authorize reading an entire account. The label application has its own permission, as well as other organization operations. Sending or deleting messages are not operations made available by the bridge.

This distinction between access to data and ability to act is important. A tool that helps to investigate an email box does not need, by definition, permission to modify it.

## E-mail as a data source

Within an email box are negotiations, decisions, commercial proposals, documents, requests and project records that may not exist in any other system.

By making this material available for consultation by agents, a set of possibilities is opened that goes beyond the experiment with my diary. Some of the routines I want to explore are the following.

### Follow up on commitments

An agent could consult messages received and sent to identify questions that were left unanswered, proposals awaiting a reply and commitments made during the conversations.

Today, the organization of an email box revolves around the unread messages. But reading a message does not mean solving the subject it presents. A follow-up routine would need to consider subsequent conversations and distinguish confirmed pendings from those that still require verification.

The result could be a daily report on open issues, regardless of the number of unread messages.

### Organizing administrative documents

Tax notes, vouchers, contracts, purchase orders and receipts arrive daily by email.

An agent could [identify these documents](/en/tech/what-happens-when-we-put-ai-agents-to-work-in-accounting/), sort them by company and period, link them to earlier conversations and queue them for review. The arrival of a receipt, for example, would hardly be enough to conclude that an obligation had been settled.

The e-mail would remain an input channel, but part of the organization work would no longer be manual.

### Curating information

I get messages about technology, music, business and other subjects I follow. Much of that material arrives when I have no time to give it the attention it deserves.

A [weekly digest](/en/tech/a-local-pipeline-for-filtering-technical-noise/) could take into account the messages themselves, my ongoing projects and the research I keep in Obsidian. Something new might shed light on a subject I started studying months ago. Another item might give me an idea for this blog.

More than receiving newsletter summaries, I would like to discover relationships between information already in my collection.

### Retrieving the memory of projects

How many times have we discussed a problem without remembering that we had discussed it before?

Looking through old emails could help [recover technical decisions](/en/tech/handoff-a-simple-memory-for-agents-who-don-t-need-to-remember-everything/), the alternatives considered and the reasons we abandoned certain approaches. That’s particularly interesting when formal project documentation is incomplete.

In a company, part of this memory may also be scattered in the correspondence of people who have changed their function or left the organization. Authorized access to this history can help to locate evidence and reconstruct the context of decisions, without assuming that the email contains the whole story.

### Complement the diary

I want to try a weekly routine in which an agent compares recent messages with the records I keep in my diary.

For each event the agent suggests recording, I’d like a date, the passage that supports the suggestion and a reference to the original conversation. I still decide [what’s worth keeping](/en/writing/the-extraordinary-value-of-ordinary-things/).

That’s one way to use AI to [jog my memory](/en/tech/from-delegated-memory-to-delegated-cognition/) while keeping authorship of my story.

## Specialized agents, different permissions

The same infrastructure could support one agent for shopping, another for technical research and another for personal memories. Their instructions and [access permissions](/en/tech/don-t-create-an-agent-who-knows-the-entire-company/) would define their specialties. They might all use the same AI model.

<figure class="editorial-photo">
  <a href="/assets/images/o-que-agentes-de-ia-podem-descobrir-na-minha-caixa-de-email/caixas-postais.webp">
    <img src="/assets/images/o-que-agentes-de-ia-podem-descobrir-na-minha-caixa-de-email/caixas-postais.webp" alt="Grey mailboxes and blue cabinets occupy three walls of a post office in Vermont." width="1200" height="900" loading="lazy" decoding="async">
  </a>
  <figcaption>Mailboxes in Manchester Center, Vermont, USA. On the bridge with Thunderbird, I can restrict the query to a folder. Individual authorization per agent is still a plan. Photo by <a href="https://commons.wikimedia.org/wiki/File:Post_office_boxes.jpg">MarkBuckawicki, Wikimedia Commons</a>, under <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.pt-br">CC0 1.0</a>. Image resized and converted to WebP.</figcaption>
</figure>

The current version does not yet distinguish agents that run under the same Linux user. Other processes of this user can access the local channel while it is active. I want to evolve the extension to allow individual authorizations.

There is also a difference between conducting local queries and processing information locally. If the agent uses a remote model, parts of the content consulted can be transmitted to that service. Revoking a permission prevents further queries, but does not recover copies already exported.

These limits need to guide the choice of what information will be made available, to whom and for what purpose.

## Building capabilities instead of looking for applications

What interests me most in this development is not having to build a complete application for each of these possibilities.

Thunderbird is still my email client. Obsidian is still the place where I keep my notes. Agent Bridge adds an integration capability between these tools and the agents.

I can define new working procedures, test them and modify them without necessarily changing the extension. I can also use different agents and models on the same interface.

This experiment changes the way I think about [personal software](/en/tech/the-age-of-apps-built-by-end-users/). I can build small, reusable capabilities into tools I already use instead of looking for one app that meets every need.

I still have plenty of routines to test. But that first result changed how I see something I’ve had access to for years. My inbox is also a historical archive I can return to and explore.
