# Pentaho as a BI platform: evaluate the architecture, not just the license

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

Choosing a BI platform because there is a Community edition can reduce the acquisition cost and, at the same time, create an operational cost that the project cannot sustain.

This risk was barely visible in the first version of this text, published in
2015. It described Pentaho as an integrated suite and treated the lack of a commercial license as a core advantage. The description of the components was useful in that context, but it was not sufficient for an architectural decision. It also mixed product, open source projects and commercial model as if they were one and the same.

Today I would start with another question: **what part of the data problem needs to be solved and who will be responsible for operating it?**

## Pentaho is not a one-time decision

The name Pentaho can refer to different components and capabilities. These include Pentaho Data Integration (PDI, also known as Kettle), the server, analysis and reporting tools, and the Mondrian OLAP engine.

Version 11 documentation introduces installation, server, design tools, relational and multidimensional modeling. It also states that Pentaho Analyzer and Report Designer use Mondrian for multidimensional models. This confirms the technical makeup of the platform, but does not mean that all components have the same license, the same delivery cycle or the same support. The production documentation itself treats activation and licenses as part of the installation. ([Pentaho 11 installation documentation](https://docs.pentaho.com/install))

At the same time, the PDI public repository continues to contain the code and instructions for generating a Community Edition client package. This is a fact about the component and its build process, not a guarantee of equivalence with the full commercial distribution. ([official Pentaho Data Integration repository](https://github.com/pentaho/pentaho-kettle))

Before comparing “Community” and “Enterprise”, therefore, I would record:

- the exact component and version;
- the source of the package that will be installed;
- the license of each component and plugin;
- which functions depend on the commercial server;
- where corrections and updates will be obtained;
- which configuration was actually tested.

Without this list, the comparison risks using the 2015 architecture to decide a current deployment.

## Start with the flow that needs to work

A data platform only produces value when the entire flow works. A typical case involves:

1. extract data from banks, files or APIs;
2. validate and transform this data;
3. record them in an analytical layer;
4. apply access rules;
5. publish reports or datasets;
6. monitor execution, delays and failures;
7. Correct the flow without losing traceability.

<figure class="editorial-photo">
  <a href="https://commons.wikimedia.org/wiki/File:Etl-prozess.svg">
    <img src="/assets/images/referencias-wikipedia/etl-processo.svg" alt="ETL diagram in three stages: source systems, data transformation and target system, joined by arrows." width="744" height="337" loading="lazy" decoding="async">
  </a>
  <figcaption>The three steps of ETL: extraction, transformation and loading. Translation of labels into Portuguese and alignment adjustment; the flow of the original diagram has been preserved. Authorship: JakobVoss, after Clemens Kynast. <a href="https://commons.wikimedia.org/wiki/File:Etl-prozess.svg">Wikimedia Commons</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.en">CC0</a>. Optimized copy.</figcaption>
</figure>

PDI can handle the integration and transformation part. Mondrian can be part of a multidimensional analysis solution. Server and reporting tools cover other steps. But the presence of these parts does not demonstrate that the complete solution meets your environment.

For example, the current documentation provides connections via JDBC and JNDI and explains that the use of JNDI centralizes configuration on the application server. This choice seems small until you need to change a credential used by dozens of flows. ([connection configuration on Pentaho](https://docs.pentaho.com/install/pentaho-configuration))

The test should reproduce a realistic load and respond at least:

- do the necessary connectors work with the versions of the banks in production?
- can an interrupted execution be safely resumed?
- credentials are left out of the transformation files?
- logs allow you to find the failed step and record?
- is there sufficient access control for sensitive data?
- Can the team promote changes between environments?
- have backup and recovery of the repository been tested?

A successful demo answers whether the tool can execute a flow. These questions show whether the organization can maintain it.

## Open source does not mean cost-free operation

When a component can be obtained without paying for a license, the initial cost can drop. The conclusion must stop there.

There are still costs for infrastructure, implementation, updating, security, observability, training and incident response. There is also the cost of integrating components that a commercial distribution might otherwise deliver. The correct comparison is **total cost to maintain the service at the required level**, not just the installer's price.

I would separate the costs into four groups:

| Group | What to estimate |
| --- | --- |
| Acquisition | licenses, subscriptions, plugins and non-production environments |
| Implementation | architecture, migration, connectors, security and automation |
| Operation | infrastructure, monitoring, support and recovery |
| Change | upgrades, compatibility, enablement and future replacement |

These values depend on the contract and version. It is not safe to repeat the old statement that the commercial edition is licensed “per processor” without consulting the current proposal. Current documentation shows that there are licensed features and guides installing a license server, but pricing and business metrics need to be confirmed with the vendor. ([PDI client start](https://docs.pentaho.com/pdia-data-integration/start-the-pdi-client))

## Three scenarios produce different decisions

### Data integration operated by a technical team

If the main problem is building transformations and the team agrees to maintain the runtime, PDI Community may deserve a proof of concept. The criterion is not to be free: it is to meet connectors, execution, observability and recovery with an acceptable operational cost.

### BI delivered directly to business users

If users need to create analytics, manage permissions, and get time-bound support, the assessment should include server, user experience, governance, and contract. Testing just the integration client does not represent this scenario.

### New data platform

If the project starts with no prior dependency on Pentaho, I would compare the platform to smaller, specialized alternatives. A suite reduces some integrations, but expands the update surface. A set of independent tools does the opposite. The choice depends on team capacity and operation requirements; There is no automatic advantage to having more components.

## Do a test run, not a demonstration

Before adoption, I would use a flow that was small but cumbersome enough to expose the risks:

1. choose a real source and a relevant transformation rule;
2. set volume, frequency and maximum recovery time;
3. implement development, approval and production;
4. Cause connection failure and invalid input;
5. update a credential and a dependency;
6. restore the environment from backup;
7. record deployment and operating hours.

The result does not need to prove that Pentaho is “good” or “bad”. It needs to show whether that combination of version, components and responsibilities fits in the evaluated environment.

The main correction in relation to the 2015 text is this: the community and the available code are relevant signals, but they do not end the analysis. The decision should record exactly what will be used, who maintains each part, and how much it costs to recover service when something fails.
