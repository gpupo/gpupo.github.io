# Finding problems is no longer the problem

Published: 2026-12-09
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/finding-problems-is-no-longer-the-problem/
Language: en
Portuguese original: https://www.gpupo.com/posts/encontrar-problemas-deixou-de-ser-o-problema/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-12-09
Tags: AI Agents, Consultancy, Software engineering, Information security, Flow management

---

**When the ability to diagnose grows faster than the ability to resolve, artificial intelligence can turn into a to-do factory.**

For much of my career, finding problems in systems required considerable effort: investigating behaviors, understanding architectures, analyzing logs, reproducing failures, and studying dependencies. Part of the value of a consultancy was in identifying what the organization could not yet see.

This work remains relevant. But the possibility of expanding the investigation with agents leads me to another question: what happens when discovery becomes faster than treatment?

I am not saying that every diagnosis has become easy or that agents replace a specialized evaluation. My hypothesis is more limited: in certain situations, the bottleneck can migrate from investigation to decision and execution.

<figure class="editorial-photo">
  <img src="/assets/images/encontrar-problemas-deixou-de-ser-o-problema.webp" alt="A magnifying glass magnifies chips from a high pile. On the right, a conference-marked sheet sits next to a toolbox." width="1600" height="900" loading="eager" decoding="async">
  <figcaption>AI-generated editorial illustration for this article.</figcaption>
</figure>

## The problem starts after diagnosis

In a recent security consulting conversation, we discussed incorporating testing agents into the development routine. We evaluated ARTEX as an automated investigation tool in an environment separate from the real operation.

ARTEX is an AI-driven intrusion testing platform. The conversation focused on evaluating the proposal, without any execution or measurement that I can report. [Microsoft Technical Analysis][artex].

During the conversation, an observation came up: running the tool was perhaps the simplest part. Each discovery would require analysis and decision. Some could require architectural changes; others, code changes, dependencies or infrastructure.

An investigation could produce more work than the team could absorb in the same interval. This possibility, still unmeasured in this case, is the starting point of the reflection.

The ability to identify does not automatically produce the ability to resolve.

## The economics of diagnostics are changing

We can use agents to explore more components, repeat assessments, and organize evidence. The effective gain depends on the tool, the environment and the verification of the findings.

Even as analysis speeds up, modifying a system may continue to require:

- understand business rules;
- review architectural decisions;
- preserve compatibility and historical data;
- coordinate teams;
- test consequences;
- prepare deployment and recovery.

Discovery produces knowledge. The resolution changes a system that already has commitments. These compromises don't go away because the analysis tool has improved.

## The diagnostic debt

I call operational debt the accumulation of postponed activities that make it difficult to complete a process.

Here I use **diagnosis debt** for another perspective: identified problems that have not yet received a decision or treatment compatible with their relevance. It is an analogy of this text, not a standardized metric.

A potential vulnerability, a document inconsistency, and an architectural suggestion add knowledge, but do not have the same nature or urgency. Each discovery needs to be examined: does it actually exist? What is the impact? Does it require intervention? Who can decide?

Fixing it immediately is not the only legitimate outcome. We can rule out a false positive, accept a risk by a competent authority, mitigate its consequences or postpone treatment with conditions for review.

Debt appears when the decision does not happen or when a necessary action remains pending without responsible and without follow-up. I do not consider the mere knowledge of a limitation an automatic obligation to eliminate it.

## The paradox of observability

The same question can be asked of observability. Identifying inefficient queries, redundant operations, or unusual patterns helps you understand the system. But a panel does not, by itself, make the changes that its reading suggests.

An organization can expand visibility without expanding response. There will be more evidence, perhaps even interpretations produced by agents, while decisions continue to wait for space in the team.

I don't see this as an argument for observing less. I see a reason to connect each relevant finding to a decision process, without turning every deviation into an immediate change request.

## A to-do factory

Consider two hypothetical situations, with constant monthly rates and counting unique finds, without duplicates:

| Monthly indicator | Before | After |
|---|---:|---:|
| Problems identified and validated | 20 | 100 |
| Problems resolved | 15 | 30 |
| Net addition to the queue | 5 | 70 |

In this model, there are no other closures, such as risk acceptance or disposal. The monthly balance is the difference between validated and resolved problems: **20 − 15 = 5** and **100 − 30 = 70**. The numbers are not results of the consultancy.

The resolution capacity doubled, but the discovery capacity increased five times. The team resolves more and accumulates issues more quickly.

This does not demonstrate that the system has become less secure. Some of the problems may be old and have only recently been discovered. The increase in the queue reveals a need to manage knowledge, not necessarily an equivalent increase in exposure.

Without prioritization, responsible parties and treatment decisions, the agent starts to produce work faster than the organization can forward it.

## The report as a consultancy product

An independent diagnosis may be exactly what the organization needs. I do not consider that every consultancy should undertake implementation, nor that a report without immediate execution is no longer valuable.

But, when the objective is to modify the system, the quality of the analysis is not enough to demonstrate results. Someone needs to decide, organize capacity and verify the intervention.

My hypothesis is that the abundance of diagnoses may increase the relative relevance of this monitoring:

| Dimension | Diagnostic emphasis | Emphasis on execution |
|---|---|---|
| Objective | Understanding the situation | Bring about a definite change |
| Delivery | Evidence and recommendations | Monitored and verified intervention |
| Unit of work | Finding analyzed | Problem addressed or decision formalized |
| Prioritization | Sort discoveries | Organize intervention capacity |
| Result to be evaluated | Quality and usefulness of the diagnosis | Effect and consequences of change |

These emphases can coexist, with distinct contractual responsibilities. Bringing investigation and execution closer together should not compromise the independence of an assessment that needs to be independent.

## Bring discovery closer to resolution

In the conversation, we discussed an incremental flow: investigating the authorized environment and forwarding relevant findings for validation and treatment before waiting for a final report with all the findings.

After a revised change, the evaluation environment would be updated and the test repeated. The proposal can be represented like this:

1. Investigate the authorized environment and identify a finding.
2. Validate your evidence and its impact.
3. Define the treatment: correct, mitigate, accept, postpone or discard.
4. When there is intervention, prepare, review and test the change.
5. Update the evaluation environment and check the result and possible regressions.
6. If the result is not confirmed, resume treatment; if so, record evidence and residual risks.
7. Continue the investigation, preserving the reference of the evaluated version.

Acceptance and postponement need to register responsible party and review conditions. Descartes need justification. These outcomes also fuel the continuity of the flow, without implementing a correction.

It is a proposed flow, not a description of an already implemented system. The discovery starts to feed a process of decision and change.

This does not require stopping all investigation at every inconsistency. Coverage, criticality, quality of evidence and intervention capacity need to guide referrals. It is also necessary to preserve which version was evaluated: continually changing the target without recording its configuration can make it difficult to reproduce the findings.

## The research environment also needs engineering

In the case of security, the assessment environment needs to have an authorized scope and explicit limits. Separation from the actual operation is part of the proposal discussed, not an automatic guarantee of absence of risk.

I would define targets, credentials, connectivity, test data and recovery. An isolated environment that maintains production access or can reach external systems continues to have effects beyond your machines.

The representation also needs to be appropriate to the question. Different configurations and dependencies can make a test unrepresentative; copying data and secrets indiscriminately creates another exposure.

The tool is a component. Building conditions to investigate, interpret what the test represents and record its limitations also requires engineering.

## Agents that produce work for other agents

We can distribute functions between agents or stages of a flow:

| Function | Proposed liability |
|---|---|
| Research | Produce initial hypotheses and evidence |
| Validation | Examine evidence and reduce false positives |
| Impact analysis | Identify consequences and dependencies |
| Implementation | Prepare a change proposal |
| Review | Evaluate the code and possible side effects |
| Verification | Repeat the tests and examine the result |
| Coordination | Monitor states, responsible parties and priorities |

These are logical responsibilities, not the requirement to execute seven agents. An investigator can create hundreds of finds; an implementer can create dozens of changes; the reviewer may generate new problems to deal with.

Multiplying agents does not solve the ability to complete. It also does not guarantee independence: different models may repeat the same misinterpretation.

I would separate permissions, preserve evidence, and define criteria external to the executing agent for actions that require approval. Audit records and verifiable results need to support the closure, rather than relying solely on the statement of the change agent.

## The importance of limiting work in progress

[Kanban Guide][kanban] deals with controlling work started and not yet completed, within defined flow limits. I apply this perspective to the queues between discovery, triage, and remediation.

It is not enough to limit the number of code changes if discoveries continue to arrive without analysis. We need to look at the queues separately and decide which activities can start with the available capacity.

If the review queue is full, I would reserve capacity to check in for fixes that are already in progress. If the backlog is in triage, I would adjust the frequency of assessments that can be rescheduled.

This should not suspend essential monitoring or prevent escalation of an urgent risk. Controls need to anticipate exceptions and distinguish ongoing detection from assessments that can be scheduled.

The objective is to preserve the ability to finish and prevent the priority from changing with each new report.

## Not everything that can be improved needs to be improved now

A technically correct recommendation is not necessarily the best intervention at that moment. The organization needs to consider impact, possible or observed exploitation, dependencies, cost of change, and recoverability.

[CISA's SSVC methodology][ssvc] provides a reference for prioritizing vulnerability responses according to explicit criteria. It's not a blueprint for all software improvements, but it exemplifies the difference between finding a flaw and deciding your response in context.

I would distinguish unacceptable risk, impact on current objectives, relevant opportunity, justifiable postponement and changes whose cost is not yet sustainable.

Risk acceptance must have an authorized person and conditions for review. “It doesn’t fit now” should not become a permanent classification that no one re-examines.

Agents can organize alternatives. Relevance criteria must come from the organization, not just the technical preference of the model.

## The resolution also needs to be proven

Making a change does not demonstrate that the problem has disappeared. A failure may continue along another path, or the intervention may introduce regressions.

I would maintain distinct states:

| Status | Meaning |
|---|---|
| Identified | There is a hypothesis or initial evidence |
| Validated | The existence was confirmed within the evaluated scope |
| Prioritized | Relevance and routing are defined |
| Under treatment | An intervention is being prepared or implemented |
| Change applied | A change was made with the intention of addressing the problem |
| Verified | There is evidence of the verification result and limits |

I prefer “change applied” to “corrected” before verification, so as not to anticipate the conclusion. Acceptance, mitigation, postponement and false positives require their own records.

A check in the lab does not prove that the same version was deployed in production. Monitoring needs to distinguish environments and confirm the configuration actually used, according to process authorizations.

## Measure resolution, not just discovery

Counting findings, reports or changes helps to understand the activity. To evaluate the result, I would add:

| Indicator | What allows you to investigate |
|---|---|
| Validation fee | Which unique findings are confirmed |
| Time until decision | Waiting between discovery and forwarding |
| Stock and age of backlogs | Accumulation and remaining untreated |
| Resolution time | Duration of the intervention until its result is verified |
| Verification Fee | Which changes have had their effectiveness examined |
| Recidivism | Reappearance of treated problems |
| Regressions | New problems associated with interventions |
| Residual risk | Exhibition that remains, with its uncertainties |

Definitions need to be consistent: duplicates are not new problems, a change in status is not resolution, and residual risk does not necessarily reduce to a count.

It is also possible to improve numbers by closing items without evidence or choosing only the easiest ones. I would look at impact and quality of closures, not just their quantity.

## The automation dilemma

Automating investigation can shift effort to interpretation, prioritization, coordination and oversight. This is the pattern I try to understand: the execution of a step accelerates, while its consequences continue to require work in the following steps.

In [Making software became easy. Maintaining software remains difficult.](/en/tech/making-software-just-got-easier-maintaining-software-remains-difficult/), I discuss the responsibility that remains after creation. In [Security Theater in the Age of AI Agents](/en/tech/security-theater-in-the-age-of-ai-agents/), I examine the limit of treating repeated approvals as sufficient oversight.

Here, the question is how to prevent a greater ability to diagnose from just changing the location of the bottleneck. I do not consider this consequence inevitable; it depends on how we organize the complete process.

## The future of technical consultancy

I believe that part of the value of consultancy can shift towards understanding the context, evaluating alternatives and monitoring changes. It's a hypothesis about the service, not a prediction demonstrated by a tool or conversation.

An organization may only need an independent assessment. Another may need help turning the diagnosis into a small set of viable interventions. Recognizing this difference helps define scope and responsibility.

For execution-oriented work, I would look for a deliverable that relates findings to decisions, responsible parties, interventions and evidence of the outcome. Not every discovery needs to become a correction, but no relevant discovery should go unaddressed just because the report was delivered.

## From the abundance of discoveries to the capacity for transformation

Before increasing the frequency of reviews, I would look at the queue that already exists. What findings are still awaiting decision? Who can refer them? What evidence will be enough to confirm that the treatment worked?

[artex]: https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/ "Microsoft Security — análise da plataforma ARTEX"
[kanban]: https://kanbanguides.org/the-kanban-guide "The Kanban Guide — definição e controle do trabalho em andamento"
[ssvc]: https://www.cisa.gov/sites/default/files/publications/cisa-ssvc-guide%20508c.pdf "CISA — Stakeholder-Specific Vulnerability Categorization Guide"
