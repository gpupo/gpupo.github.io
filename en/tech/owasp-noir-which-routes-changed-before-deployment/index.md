# OWASP Noir: which routes changed before deployment?

Published: 2026-12-12
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/owasp-noir-which-routes-changed-before-deployment/
Language: en
Portuguese original: https://www.gpupo.com/posts/owasp-noir-e-governanca-de-apis/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-12-12
Tags: APIs, Information security, Governance, Software engineering, OWASP, OpenAPI

---

A team changes the version of an API and updates the contract. The old version disappears from the documentation. This doesn't answer the operational question: did someone turn off the old version in all environments?

The question also applies in the opposite direction. A route may exist in code but not be active in production. It may depend on a configuration, be behind a gateway or belong to a service that is not even deployed in that environment.

[OWASP Noir](https://owasp.org/projects/noir) caught my attention because it helps investigate this difference before publishing a version. It reads the code and inventories the entry points it can identify: paths, HTTP methods, parameters and, when available, the source files. A crawler depends on what it can discover in the running application. A route without a link in the interface may go unnoticed by it and still appear in the code analysis. [Noir Documentation](https://owasp-noir.github.io/noir/get_started/overview/)

## Three maps of the same API
{: #three-maps-from-the-same-api }

I would separate three things that usually appear mixed in the discussion:

1. **The contract.** What the team says it maintains and for whom. An OpenAPI specification can be part of this registry.
2. **The code.** What a repository review can identify. This is where Noir helps.
3. **The deployment.** What is active on each host and environment, who can access it and under what conditions. I would look for this answer in the deployment records, in the gateway configuration and in the cloud inventory, crossing the deployed version with the access rules for each environment.

[OWASP treats poor inventory management as an API security risk](https://api-security.owasp.org/editions/2023/en/0xa9-improper-inventory-management/). The recommendation includes registering hosts, versions, environments and who should have access to the network. No list pulled from a single repository answers all of this.

The useful work is in the disagreements. If the code has a route that doesn't appear in the contract, I want to know if it is internal, if it was left behind in a migration or if it should be documented. If the route has disappeared from the code, but an older version remains deployed, the retirement is not over yet.

<figure class="editorial-photo">
  <a href="/assets/images/owasp-noir-e-governanca-de-apis-diagrama.webp">
    <img src="/assets/images/owasp-noir-e-governanca-de-apis-diagrama.webp" alt="Diagram with contract, code and deployment converging for review in the pull request. oasdiff, Spectral and Apicurio appear in the contract; Noir in the code; deploy, gateway and access in deployment." width="1440" height="1080" loading="lazy" decoding="async">
  </a>
  <figcaption>Contract, code, and deployment provide different evidence for the review. The diagram represents the flow I would propose, with validation by the team. Click to enlarge.</figcaption>
</figure>

## The report I would put in the pull request

The most interesting feature of Noir, for me, is the [Git revision comparison](https://owasp-noir.github.io/noir/usage/more_features/diff/). It separates added, removed and changed routes. Depending on what the analyzer can recognize, it also signals changes in access requirements. The documentation itself notes that a parsing failure can cause a route to appear as removed. I would treat each change as a clue to review, not a verdict.

Imagine a pull request that adds an export operation. An inventory with hundreds of lines makes this change easy to miss. In the pull request, a new line with the source file allows you to ask: **who needs to export this data and in which environments?** If the requirement was internal access, the reviewer already knows what they need to check in the code and deployment configuration.

For this comparison in CI, the reference revision needs to be available: in GitHub Actions, `fetch-depth: 0` is a way to avoid the shallow checkout. The new side includes untracked files; If the parsed path did not exist in the old revision, all its routes appear as added. I would check these conditions before interpreting the volume of changes. [Git diff caveats](https://owasp-noir.github.io/noir/usage/more_features/diff/#diffing-against-a-git-revision)

I would start with a service that the team knows well. I would use the output `markdown-table`, prepared for pull request comments, without blocking the merge, and review a sample with whoever maintains the API. Before adopting a blocking rule, I would like to know whether the report made changes that the reviewers would have missed, and how much work it took to separate the useful signals from the noise.

## Three projects to complete the review

Noir helps you understand what has changed in the code. I would place three projects alongside it, each answering a different question.

**[oasdiff](https://github.com/oasdiff/oasdiff): Does the change break the contract?** It compares two versions of the OpenAPI specification and flags incompatibilities to existing customers. Making a previously optional field mandatory, for example, can break an integration without adding or removing a single route. It's the first one I would put in the same Noir pull request: one shows what changed in the code; the other, what changed in the commitment to those who use the API.

**[Spectral](https://stoplight.io/open-source/spectral): Does the contract follow team rules?** Spectral applies rules to the specification. I would start with a small rule, like requiring documentation of a deprecated operation to point to its replacement. The team would no longer need to check this convention by hand in every review. The result says whether the document meets the rule, not whether the service behaves as the document promises.

**[Apicurio Registry](https://www.apicur.io/registry/): where is the approved version of the contract?** It is a versioned registry for artifacts such as OpenAPI specifications, event schemas, and MCP tool definitions. [Agent discovery features and MCP tools are experimental and disabled by default](https://www.apicur.io/registry/docs/apicurio-registry/3.5.x/getting-started/assembly-agent-registry-quickstart.html#agent-data-and-feature-flags_registry). This matters when several teams, services and agents need to consult the same version without relying on scattered files. The record can tell you which contract was published; Linking that contract to the running version is still the deployment's work.

I wouldn't install all four from the start. I would start with **Noir and oasdiff** in a service that already has OpenAPI. I would add Spectral when there are rules that the team repeats in every review, and the registry when finding the right contract starts to take time.

## Where would I use an agent

In [When the attacker also has an AI agent](/en/tech/when-the-attacker-also-has-an-ai-agent/), I wrote about the perspective of someone looking at a system from the outside. Here I'm interested in what the team can do with the information they already have: the code, reviews and deployment decisions.

Noir provides structured context for AI-assisted review. I would use an agent to summarize what has changed, point out the file that supports each observation and list what still needs to be confirmed. I would start with static rules, without the optional feature of inferring routes with a model. If I needed this feature for a poorly covered framework, I would keep the inferred results separate from the extracted ones and check what would be sent to the provider before using private code. The documentation [details what is sent to the](https://owasp-noir.github.io/noir/get_started/ai_power/#what-gets-sent) provider, including the full contents of the selected files, and lists the [available providers](https://owasp-noir.github.io/noir/usage/ai_providers/).

My criterion for adopting the tool is simple: it needs to help someone make a better decision about a concrete change. If the result is just more inventory to maintain, the team has gained another queue. If an access change reaches the reviewer with enough evidence to make a decision before deployment, the inventory starts to serve the review.

*This text is based on project and OWASP documentation. I didn't run the tools for this article; the export example is hypothetical.*
