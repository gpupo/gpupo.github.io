# Distributed computing with Spark: from local to cluster mode

Published: 2023-02-27
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/distributed-computing-with-spark-from-local-to-cluster-mode/
Language: en
Portuguese original: https://www.gpupo.com/artigos/computacao-distribuidah-processando-grandes-volumes-de-dados-em-larga-escala/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Data, Architecture, Apache Spark

---

Splitting processing across multiple machines can increase capacity, but it also introduces coordination, data transfer, and new failure modes. For small datasets, a local program often finishes before a cluster can distribute the work.

<figure class="editorial-photo">
  <img src="/assets/images/computacao-distribuidah-processando-grandes-volumes-de-dados-em-larga-escala/computer-cluster.webp" alt="Technicians work in an aisle between rows of connected computer cabinets." width="800" height="543" loading="lazy" decoding="async">
  <figcaption>A MEGWARE computer cluster. MEGWARE Computer GmbH / <a href="https://commons.wikimedia.org/wiki/File:MEGWARE.CLIC.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Uncropped WebP copy.</figcaption>
</figure>

Distributed computing makes sense when the load regularly exceeds the resources of a machine, when the available time requires parallelism or when the data is already stored in a distributed way. It is not automatically synonymous with speed, availability or real-time processing.

Apache Spark helps make these differences visible because the same program can run on one machine or use distributed executors across a cluster.

## What changes when work is distributed

A Spark application has a coordinating process, the **driver**, and processes that execute tasks, the **executors**. In a cluster, a manager such as Kubernetes, YARN or Spark standalone mode allocates these processes. The [architecture documentation][1] describes how the driver sends code and tasks to executors.

```text
                 agenda tarefas
driver ─────────────────────────────────┐
  │                                     │
  │ solicita recursos                   ▼
  ▼                              executors do cluster
cluster manager                 ┌────────┬────────┬────────┐
                                │ part. A│ part. B│ part. C│
                                └────────┴────────┴────────┘
```

The dataset is divided into partitions. Operations can be executed in parallel as long as the necessary data is available for each task.

This design adds costs:

* initiate and coordinate processes;
* serialize data and functions;
* move data between executors;
* record checkpoints and results;
* repeat tasks after failures;
* observe capacity, queues and memory usage.

A distributed architecture needs to justify these costs with volume, processing time, continuity or operational isolation.

## A corrected word counter

This example uses the PySpark DataFrames API:

```python
from pyspark.sql import SparkSession
from pyspark.sql import functions as F


spark = SparkSession.builder.appName("contagem-palavras").getOrCreate()

linhas = spark.read.text("dados/*.txt")

palavras = (
    linhas
    .select(F.explode(F.split(F.col("value"), r"\s+")).alias("palavra"))
    .where(F.col("palavra") != "")
)

contagem = palavras.groupBy("palavra").count().orderBy(F.desc("count"))
contagem.show(20, truncate=False)

spark.stop()
```

The first version of this article imported `SparkContex`, a name that does not exist, and then used `SparkContext`. The example also hardcoded the master as `local`, despite presenting it as a demonstration of a cluster.

The new code leaves the choice of environment to `spark-submit`.

## First in local mode

To validate the program using the machine's own cores:

```bash
spark-submit --master 'local[*]' word_count.py
```

`local[*]` allows local parallelism, but continues to use a single machine. It's useful for development and for loads that fit on that host. It doesn’t test networking, shared storage, cluster permissions, loss of executors, or scaling.

This limit needs to be made explicit: running a distributed library in local mode does not transform the test into a distributed computing experiment.

## Then in a cluster

In the cluster, the same program needs to be submitted to the chosen manager. In addition to the master address, there are decisions that the local example does not cover:

* where the files matching `dados/*.txt` are stored;
* how all executors access the input;
* how many partitions will be created;
* how much CPU and memory each executor receives;
* where logs and results will be persisted;
* how credentials are distributed;
* what happens when the driver or an executor fails.

The [Spark cluster guide][1] shows the supported managers and executor allocation cycle. The exact command depends on the environment. Copying a `--master` without explaining storage, networking, and credentials produces a configuration that appears distributed but may not be operable.

## Fault tolerance has conditions

Spark can recompute lost partitions of an RDD from the transformations that originated them, as documented in the [RDDs guide][2]. This does not mean that any failure will be transparent.

There are different situations:

* a task can be repeated after the loss of an executor;
* if the driver exits, the application can stop;
* the source may not allow rereading;
* retrying a write to an external system can duplicate its effects;
* data that exists only outside the reproducible workflow may be lost;
* a cluster with no available capacity may remain unavailable even with automatic retry.

Guarantees depend on the source, operation, destination, and recovery configuration. “Distributed” describes where the work happens; “fault tolerant” describes how the system reacts to specific failures.

## Streaming does not mean real time

Structured Streaming allows you to handle continuous inputs with the DataFrame APIs. By default, Spark processes this data in micro-batches. The frequency depends on the trigger, volume, cluster capacity and time for each batch.

The [Structured Streaming documentation][3] also distinguishes sources that allow offset recovery from those intended only for testing. The socket source, for example, does not guarantee end-to-end fault tolerance.

Before calling a pipeline “real-time,” I would define an observable goal:

```text
evento disponível na fonte
        → evento processado
        → resultado confirmado no destino
```

A need for seconds, minutes or hours leads to different choices. Distributing processing increases potential capacity, but does not alone define latency.

## When I’d stick with one machine
{:#when-would-i-start-without-cluster}

I would keep processing local while:

* the data fits on one machine with room to spare;
* execution time meets the available window;
* a failure can be resolved by repeating the work;
* the cost of operating the cluster exceeds the cost of the load.

I would migrate when measurements show a recurring bottleneck and I can see a clear way to partition the data. Before that, optimizing reading, format, filters and queries can solve the problem with fewer components.

The next practical step is to run the same job with a representative set, recording duration, volume read, data moved and memory used. These numbers make it possible to decide whether the distribution solves a real limit or just adds infrastructure.

[1]: https://spark.apache.org/docs/latest/cluster-overview.html "Cluster Mode Overview — Apache Spark"
[2]: https://spark.apache.org/docs/latest/rdd-programming-guide.html "RDD Programming Guide — Apache Spark"
[3]: https://spark.apache.org/docs/latest/streaming/apis-on-dataframes-and-datasets.html "Structured Streaming Programming Guide — Apache Spark"
