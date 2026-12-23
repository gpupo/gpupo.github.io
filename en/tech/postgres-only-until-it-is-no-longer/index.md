# Postgres-only, until it is no longer

Published: 2026-10-26
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/postgres-only-until-it-is-no-longer/
Language: en
Portuguese original: https://www.gpupo.com/posts/postgresql-primeiro-outro-servico-quando-houver-um-motivo/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-26
Tags: PostgreSQL, Architecture, Database, Homelab, Software engineering

---

In my homelab, each new service brings an account: configuration, credentials, updates, storage, backup, monitoring and something to investigate when it stops working.

And the operations department has exactly one person.

Therefore, before installing Elasticsearch, Pinecone, Redis, MongoDB, Kafka or another specialized service, I ask if the PostgreSQL I already operate solves the problem.

It's tempting to call this rule `Postgres-only`. The name is good, but it promises too much.

PostgreSQL offers textual search, JSON documents, vectors, partitioning, and interprocess communication. This does not make it a direct substitute for every product with a similar capacity. Being able to do something and being able to do it well, under the application conditions, are different questions.

My rule is less ambitious: **PostgreSQL is the first place I look for a solution. Not necessarily the last.**

Three homelab decisions show where this worked and where I needed to add components.

<figure class="editorial-photo">
  <img src="/assets/images/postgres-only-arquitetura-modular-editorial.webp" alt="Illustration of a modular structure on a project plan, with modules connected by blue arrows and an illuminated central cylinder" width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>A central structure and other components: each added part must have a function.</figcaption>
</figure>

## A table solved the RSS problem

In June 2026, I was working on an automation that reads news from Miniflux and produces summaries with AI.

I needed to store two pieces of information associated with each news story: the summary in the original language and its translation.

There was nothing particularly complicated about it. But even a small requirement offers opportunities to scale up the architecture.

I could create another bank for the summaries. You could place the texts directly in the original HTML of the news. You could invent some specific storage for the automation results.

But the news was already in PostgreSQL at Miniflux.

Why not start there?

I created an associative table in the same database, without modifying the tables maintained by the application:

```sql
CREATE TABLE entries_summaries (
    entry_id bigint PRIMARY KEY
        REFERENCES entries(id) ON DELETE CASCADE,
    summary_original text,
    summary_translation text,
    created_at timestamptz DEFAULT now()
);
```

The solution has a feature that I really like: it hardly needs any explanation.

Each summary belongs to a news item. When Miniflux deletes the news, PostgreSQL also deletes the corresponding summary. The automation records the texts and the application that assembles the bulletin retrieves everything with an SQL join.

I didn't need to create a routine to reconcile identifiers between systems. Don't even think about how to recover a second bank separately.

The relationship I needed already had a name: foreign key.

I added a table to the database from a third-party application. Although I didn't change the Miniflux tables, I need to check if this integration continues to work after the updates. There is no product compatibility promise for my extension.

It is a responsibility I have accepted.

The alternative would also have, possibly greater, responsibilities. At that moment, I thought it was more reasonable to assume a known dependency than to put another service into operation.

## The video bank did not need to save the videos

Another experience came from [Video Data Product](/en/tech/how-i-turned-videos-and-podcasts-into-a-personal-research-library/), my project to organize and process information about videos.

In this case, it would be easy to fall into the opposite extreme: since PostgreSQL accepts JSON and long texts, why not store absolutely everything in it?

I preferred to separate things.

PostgreSQL was responsible for the catalog, collections, evaluations, processing status and the information needed to locate the videos.

The main table mixes relational columns with two fields `jsonb`, used for metadata and states that vary depending on processing.

I also needed to search for videos by title, channel, and handle.

Before thinking about a separate search engine, I tried PostgreSQL's own textual search capabilities:

```sql
search_vector tsvector GENERATED ALWAYS AS (
    setweight(to_tsvector('simple', coalesce(video_id, '')), 'A')
    || setweight(to_tsvector('simple', coalesce(title, '')), 'A')
    || setweight(to_tsvector('simple', coalesce(channel, '')), 'B')
) STORED
```

With a GIN index on this column, I now had a search structure within the database that already stored the catalog.

[`jsonb`](https://www.postgresql.org/docs/current/datatype-json.html) and [text search](https://www.postgresql.org/docs/current/textsearch-controls.html) are very mature PostgreSQL capabilities. For the type of information and consultations I needed on that project, it was sufficient.

But there was another type of data in the system.

Descriptions, transcriptions and semantic artifacts can grow a lot. These are contents that I often need to retrieve as complete objects, not query as relational records.

These were for S3 compatible storage. The local cache became disposable.

The breakdown turned out to be simple to understand: PostgreSQL knows the videos, their relationships and the processing state. Object storage stores durable artifacts.

It is not a costless architecture. I need to coordinate backups on both sides, and a cold read may depend on an object being downloaded.

But the separation has a reason.

My preference is to **not multiply components unnecessarily and give each component a responsibility that I can explain**.

It seems like a small difference. For those who later need to operate the system, it is not.

## PostgreSQL does a lot of things. So what?

There is a kind of technical fun in discovering that a well-known piece of software can do something that we normally associate with another product.

PostgreSQL is especially generous on this issue.

Need to store semi-structured documents? It has `jsonb`.

Textual search? `tsvector`, `tsquery` and GIN indices.

Vector similarity? There is [pgvector](https://github.com/pgvector/pgvector).

Tables too big? [Declarative Partitioning](https://www.postgresql.org/docs/current/ddl-partitioning.html).

All of this deserves to be included in the evaluation of an architecture. The error begins when the existence of a functionality becomes enough of an argument to dispense with a specialized tool.

pgvector, for example, does exact search by default and offers approximate HNSW and IVFFlat indexes. There is a trade-off between speed, memory, index construction time and quality of results. HNSW generally requires more memory and more construction time than IVFFlat.

It's not enough to say that PostgreSQL has vector search. It is necessary to check the volume, filters, latency and recall required by the application.

The same happens with partitioning. It can make an important difference in very large tables, but creating partitions in advance, without an access pattern to justify the decision, is also a very efficient way of producing work for the future.

There are even more dangerous comparisons.

A `UNLOGGED` table reduces some of the writing cost, but [does not offer the same recovery and replication guarantees](https://www.postgresql.org/about/featurematrix/detail/unlogged-tables/) as a conventional table. This doesn't make it a replacement for Redis or Valkey.

`LISTEN` and `NOTIFY` enable [inter-process communication](https://www.postgresql.org/docs/current/sql-notify.html), but do not alone deliver the contract of a durable broker with retention, replay and independent consumers.

If I need these properties, I will have to implement them, for example, with an event table and appropriate consumption mechanisms, or adopt a technology that already offers them.

And then a question appears that I consider more interesting than knowing how many features fit into PostgreSQL:

**How much does it cost to reproduce the behavior of another product using the database I already have?**

Because it's one thing to avoid operating another service. Another, quite different, is to transfer all the complexity of this service to the application code.

The second option is not always simpler. Sometimes it just hides the complexity better.

## The time I needed to install more things

So far, the examples favor PostgreSQL. But there was a recent situation where my personal preference didn't make much of a difference.

I needed to update [Langfuse](/en/tech/how-i-use-langfuse-v4-to-transform-traces-into-tests-for-the-next-release/).

In version 2, traces were stored in PostgreSQL. Starting with version 3, the self-hosted architecture started to use ClickHouse for analytical events, Redis for queues and cache and S3-compatible storage for objects, in addition to PostgreSQL.

It wasn't an optimization suggestion that I could leave for later. It was the supported architecture of the new version.

My environment, which previously needed fewer components, now has a job with a web application, worker, ClickHouse and Redis. PostgreSQL and Garage remained outside of it.

Along came new volumes, credentials, health checks, persistence policies and a migration that needed to respect a sequence.

Exactly the kind of increased operational work I was trying to avoid.

But there was an important difference.

According to [Langfuse migration guide](https://langfuse.com/self-hosting/upgrade/upgrade-guides/upgrade-v2-to-v3), the previous architecture presented ingestion and query bottlenecks when tables reached millions of traces. The move to ClickHouse responded to real limitations noted by the maintainers.

The team even considered an adapter that would allow them to continue using PostgreSQL in smaller installations. He discarded the idea due to the cost of maintaining two architectures.

I didn't have millions of traces in homelab.

My situation was much more prosaic: I wanted to continue using an updated version of Langfuse, within the architecture that the project supports.

To do this, I needed to accept its new components.

I could remain in the old version, assuming the consequences of that choice. What I couldn't do was pretend that my preference for PostgreSQL changed the requirements of the new version.

ClickHouse didn't make the cut because I was looking for something new to try. He entered because there was an identifiable reason for his presence.

Redis and object storage came for the same reason: they were part of the operational contract for that architecture.

I wasn't particularly happy with the increase in services. But it also wouldn't make sense to turn a preference for simplicity into resistance to any change.

## Fewer services does not mean fewer problems

One consequence of this story is that I began to suspect another easy conclusion: that concentrating everything on PostgreSQL necessarily produces a simpler architecture.

From an operational point of view, it often produces the same.

I know the bank, I already keep backups, I monitor its operation and I know where to look when something goes wrong. Adding another database is often cheaper than learning, provisioning, and maintaining another entire product.

But concentration also has a price.

If several applications depend on the same instance, a failure, saturation or maintenance on that instance can affect all of them. Separating banks and users helps with organization and isolation of permissions, but does not eliminate this shared fault domain.

There is also a limit to how much different work it makes sense to put on the same server.

In my environment, with relatively small loads and a single person responsible for the operation, the balance tends to favor fewer components.

In another context, perhaps not.

These are decisions made with small loads and limited resources. To choose the next homelab component, concrete requirements are worth more than a list of features.

## PostgreSQL first, when it fits

When a new need arises, I start by asking if the PostgreSQL I already operate can represent the data, execute the queries and offer the necessary guarantees.

If it seems so, I prefer to start there.

Then I look at volume, competition, latency, growth and recovery. If a requirement exceeds what I can reasonably meet, I re-evaluate the alternatives.

There is no special merit in using PostgreSQL for everything. There is also no merit in having five services when two would solve the problem.

The point was never to collect fewer logos on the architecture diagram.

It's being able to explain why each component is there and accepting the work that it brings with it.

`Postgres-only` is a more fun name. `Postgres-first` best describes what I do: I start with what I already know, try to understand the problem and only add another technology when I find a concrete reason for it.

**A new technology needs to solve a problem I have. Not just a problem she knows how to name.**
