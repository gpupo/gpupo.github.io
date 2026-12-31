# What does it cost to run Pentaho in production?

Published: 2015-08-07
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/pentaho-as-a-bi-platform-evaluate-the-architecture-not-just-the-license/
Language: en
Portuguese original: https://www.gpupo.com/artigos/sobre-o-uso-da-suite-pentaho-nas-organizacoes-como-solucao-de-bi/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-12-07
Tags: Data, BI

---

If dozens of jobs share a database connection and the password changes, how many places will I have to update?

When I first wrote this article in 2015, I put too much weight on the prospect of using Pentaho without buying a commercial license. I blurred the distinctions between the suite, its open source projects and what the vendor offered under contract. I left out who would keep it all running.

Take that password. The [connection guide](https://docs.pentaho.com/install/pentaho-configuration) explains how to configure a JDBC connection and how to use JNDI to manage connection settings centrally on the application server. The answer depends on where each job gets its credentials.

## Which parts of the job will Pentaho handle?

I’d start by following the data from its source to the report. Here’s what I’d expect the team to do along the way.

1. Extract data from databases, files or APIs.
2. Validate and transform the data.
3. Write the results to an analytics database.
4. Set access permissions for each dataset.
5. Publish reports or datasets.
6. Monitor runs for delays and failures.
7. Fix the pipeline and keep a record of what changed.

<figure class="editorial-photo">
  <a href="https://commons.wikimedia.org/wiki/File:Etl-prozess.svg">
    <img src="/assets/images/referencias-wikipedia/etl-processo.svg" alt="ETL diagram in three stages: source systems, data transformation and target system, joined by arrows." width="744" height="337" loading="lazy" decoding="async">
  </a>
  <figcaption>Extraction, transformation and loading. Diagram by JakobVoss based on work by Clemens Kynast. The labels were translated into Portuguese and the alignment adjusted. The original flow is unchanged. <a href="https://commons.wikimedia.org/wiki/File:Etl-prozess.svg">Wikimedia Commons</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.en">CC0</a>. Optimized copy.</figcaption>
</figure>

Pentaho Data Integration (PDI, also known as Kettle) can handle extraction, transformation and loading. For multidimensional analysis, the [Pentaho 11 documentation](https://docs.pentaho.com/install) describes how Analyzer and Report Designer use Mondrian, the OLAP engine behind those models.

The [PDI repository](https://github.com/pentaho/pentaho-kettle) has the source code and instructions for building the Community Edition client. That tells me how to package the client. I still need to check what ships with the commercial distribution and which features require the server.

To compare Community and Enterprise, I’d record each component’s version, where the package came from, the license for each component and plug-in, who supplies patches and the exact configuration the team tested.

## Where will the team spend time and money?

| Stage | What to budget for |
| --- | --- |
| Acquisition | Licenses, subscriptions, plug-ins and development and test environments |
| Deployment | Architecture, migration, connectors, security and automation |
| Operations | Infrastructure, monitoring, support and recovery |
| Changes | Upgrades, compatibility testing, training and eventual replacement |

I’d also drop the assumption that the vendor charges “per processor.” The [PDI client startup guide](https://docs.pentaho.com/pdia-data-integration/start-the-pdi-client) covers license server setup. To find out what the vendor charges and how it calculates the fee, I need a quote for the version I plan to run.

What I’d test first depends on who will use the platform.

- **Data integration team.** If the team can maintain the runtime, I’d test PDI Community’s connectors, monitoring and recovery after a failed load.
- **Business analysts.** I’d ask analysts to build an analysis on the server and share it with an authorized group. I’d also check the support response times in the contract.
- **New project.** With no existing dependencies, I’d weigh the work of upgrading the suite against the effort of integrating and maintaining specialized tools.

## What I’d test before committing

1. Pick a real source and a transformation rule that affects the report.
2. Set the load volume, frequency and maximum recovery time.
3. Move the pipeline from development through staging to production.
4. Simulate a dropped connection and feed in a bad record in the test environment.
5. Change a password and upgrade a dependency.
6. Restore the environment and repository from backup.
7. Track deployment and operating hours separately.

Did the connectors work with the database versions running in production? Did the logs identify the failed step and the offending record? Could the team resume the load without duplicating data? Could anyone see sensitive data without permission?

I’d come back to the password. Did it stay out of the transformation files? How many jobs did the team have to edit to change it? Alongside the hours logged and the recovery time, that count helps me explain what we’ll install, who will maintain each part and what it costs to get the service running again.
