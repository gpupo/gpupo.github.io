# Postgres-only, give or take a few services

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

I like the sound of `Postgres-only`. It's a little hard to defend with ClickHouse and Redis running in my homelab.

Every time I add a service, I have to configure it, keep it up to date and find room for its data. I also have to decide what to back up, look after the credentials and figure out what went wrong when it stops working.

The operations department has a staff of one.

So before I install something like Elasticsearch, I try the PostgreSQL instance I already run. Sometimes the data I need is already there.

<figure class="editorial-photo">
  <img src="/assets/images/postgres-only-arquitetura-modular-editorial.webp" alt="Illustration of a modular structure on a project plan, with modules connected by blue arrows and an illuminated central cylinder" width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>Every component I add to my homelab gives me something else to maintain.</figcaption>
</figure>

## What happens to the summary when Miniflux deletes a story?

In June 2026, I was working on a way to use AI to summarize stories from my Miniflux RSS reader. For each story, I wanted to keep both the summary in the original language and a translation.

I could have put the summaries in a separate database. But how would that database know when Miniflux deleted a story?

Miniflux already stored each story in the `entries` table in PostgreSQL. I added a table of my own in the same database.

```sql
CREATE TABLE entries_summaries (
    entry_id bigint PRIMARY KEY
        REFERENCES entries(id) ON DELETE CASCADE,
    summary_original text,
    summary_translation text,
    created_at timestamptz DEFAULT now()
);
```

I particularly like how little there is to explain here. The foreign key ties the summary to the story. With `ON DELETE CASCADE`, PostgreSQL takes care of the cleanup. The application that puts together my news digest can fetch the story and both texts in a single `JOIN`.

That saved me the trouble of matching up story identifiers across systems. It also left me with just one database to restore from backup.

I left the Miniflux tables alone, but my table now depends on `entries(id)`. Miniflux makes no promises about compatibility with my extension. I have to check that it still works after each upgrade. I can live with that.

## Searching the catalog and reading a transcript

In [Video Data Product](/en/tech/how-i-turned-videos-and-podcasts-into-a-personal-research-library/), I need to find videos by title, channel or video ID. Once I find a video, I may want the whole transcript.

I keep the catalog in PostgreSQL, along with my collections and ratings. The main table tells me where to find each video and which processing steps have finished. Two [`jsonb` columns](https://www.postgresql.org/docs/current/datatype-json.html) hold metadata and processing details that vary from one job to the next.

For [full-text search](https://www.postgresql.org/docs/current/textsearch-controls.html), I gave the title and video ID more weight than the channel.

```sql
search_vector tsvector GENERATED ALWAYS AS (
    setweight(to_tsvector('simple', coalesce(video_id, '')), 'A')
    || setweight(to_tsvector('simple', coalesce(title, '')), 'A')
    || setweight(to_tsvector('simple', coalesce(channel, '')), 'B')
) STORED
```

I added a GIN index on that column. That was all the search infrastructure I needed.

The transcripts can get quite large. So can the descriptions and the files I generate for semantic analysis. I usually retrieve each of those files in one piece, so I keep them in S3-compatible object storage. I can throw away the local cache and download the files again.

That leaves me with backups to coordinate across both systems. And if a transcript isn't in the cache, I have to wait for it to download.

## How much code would I have to write?

I enjoy finding out what else PostgreSQL can do. Sometimes it takes a little longer to figure out how much work that leaves me.

Take [`LISTEN` and `NOTIFY`](https://www.postgresql.org/docs/current/sql-notify.html). One process can tell another that something happened. What if the second process was offline at the time?

If each consumer needs to replay events independently, I can keep the events in a table and track where each consumer left off. Before I rule out a durable message broker, I want to know how much code I'll have to write and maintain to make that work.

With Redis or Valkey, my first question would be about what happens after a crash. An `UNLOGGED` table can make writes cheaper, but it [changes what I can count on for recovery and replication](https://www.postgresql.org/about/featurematrix/detail/unlogged-tables/). I need to know which data I can afford to lose.

## Which queries get faster?

One thing I like about [pgvector](https://github.com/pgvector/pgvector) is that it gives me a baseline. By default it does an exact search, so I can compare the results of an approximate search against it.

With the same data volume and filters my application uses, how much faster is the query? What fraction of the nearest neighbors does it still find? That gives me latency and recall. There's also the cost of building the index. HNSW generally takes more memory and longer to build than IVFFlat.

Before I use [declarative partitioning](https://www.postgresql.org/docs/current/ddl-partitioning.html) on a large table, I want to see which partitions my queries could skip. If I can't point to an access pattern that would benefit, I can put off creating and maintaining partitions.

## Sharing a PostgreSQL instance

The workloads in my homelab are small. I already monitor PostgreSQL and back it up. I know where to look when something breaks. Adding a database to that instance is usually cheap for me.

Trouble is, if I take the instance down for maintenance, I take several applications down with it. Giving each application its own database and user helps me keep permissions separate. They still share the same instance, and any one of them could overload it.

That's why I keep an eye on data growth, concurrency and query latency. I also want to know what it'll take to get everything back up after a failure.

## How ClickHouse ended up in my homelab

I wanted to upgrade [Langfuse](/en/tech/how-i-use-langfuse-v4-to-transform-traces-into-tests-for-the-next-release/). Version 2 stored traces in PostgreSQL. In version 3, the self-hosted setup still needed PostgreSQL, but it also needed ClickHouse for analytics events, Redis for queues and caching, and S3-compatible object storage.

The [Langfuse migration guide](https://langfuse.com/self-hosting/upgrade/upgrade-guides/upgrade-v2-to-v3) explains why. Once the tables held millions of traces, the maintainers ran into bottlenecks both writing the data and querying it.

I didn't have millions of traces.

The team had considered an adapter that would let smaller installations keep using PostgreSQL alone. They dropped the idea because they'd have to maintain two architectures. I can see the appeal of running fewer services. I can also see the appeal of maintaining just one architecture.

I wanted to keep Langfuse up to date. That was reason enough to install ClickHouse.

The web application, the worker, ClickHouse and Redis now run together in one job. PostgreSQL and Garage still run separately. I had new volumes to set up, credentials to manage and health checks to configure. I had to decide which data to persist and run the migration steps in the right order.

So I suppose it's `Postgres-first`. The operations department still has a staff of one.
