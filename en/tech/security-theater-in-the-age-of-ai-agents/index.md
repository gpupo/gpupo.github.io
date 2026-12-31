# Security theater in the age of AI agents

Published: 2026-12-09
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/security-theater-in-the-age-of-ai-agents/
Language: en
Portuguese original: https://www.gpupo.com/posts/o-teatro-da-seguranca-na-era-dos-agentes-de-ia/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-12-09
Tags: AI Agents, Information security, Governance, Software engineering, Automation

---

**When everything requires authorization, authorizing can stop being a decision and become a habit.**

In a recent information security consulting conversation, we discussed mechanisms for controlling connections established by a company's servers.

One possibility would be to adopt a restrictive policy: inventory necessary connections, establish explicit permissions, and block unauthorized behavior. From a technical point of view, the proposal made sense.

But imagine the administrator responsible for evaluating each exception. A server needs to update a dependency. An application needs to consult an external service. An integration needs to access another address.

The first request receives attention. After many interruptions, there is a risk that the administrator will pass approval only to return to the previous work. This is a scenario that the proposal needs to consider, not a behavior that I observed or measured at that company.

The mechanism can continue producing approval records while losing precisely what it depends on: the quality of human decision-making.

<figure class="editorial-photo">
  <img src="/assets/images/o-teatro-da-seguranca-na-era-dos-agentes-de-ia.webp" alt="Operator with headset in front of the computer, with notifications turned off in the background and a triangular alert card highlighted on the table." width="1600" height="900" loading="eager" decoding="async">
  <figcaption>AI-generated editorial illustration for this article.</figcaption>
</figure>

## The security theater

Bruce Schneier uses the expression *security theater* to describe measures that appear to offer security without producing the protection they suggest. In a [concept talk][schneier], he distinguishes the appearance from the actual result.

A block can reduce risks even though it is laborious. The problem arises when we treat the presence of control as sufficient evidence of its effectiveness.

In technology, I consider signals for investigation:

- alerts ignored on a recurring basis;
- authorizations approved without analysis;
- reports that do not guide decisions;
- policies that encourage shortcuts;
- audits that verify formalities without examining their effects;
- indicators that count activities without evaluating results.

There are records, confirmations and responsible parties. But how do people behave in front of the mechanism? And what protection does it continue to offer when they fail to analyze each request?

## The concierge that asks too many questions

Imagine a concierge that requests authorization from the resident for each entrance. Initially, it checks the requests.

Now include the usual employee movements, previously authorized deliveries and recurring maintenance. The phone rings several times a day. To reduce interruptions, the resident can start authorizing without checking or asking them to stop calling.

In this example, the concierge asks the resident to make the same effort to check a scheduled delivery as an unexpected visit.

It is not enough to attribute the result to the resident’s lack of care. It is necessary to evaluate the volume, relevance and context of each request.

## Human behavior is part of architecture

We can design a mechanism assuming that all alerts will be analyzed and all authorizations will be understood. In operations, these tasks compete with other responsibilities.

Habituation to security warnings has experimental evidence. The study [*The Fog of Warnings*, presented at SOUPS 2019][fog-warnings], investigated how non-essential notifications can interfere with attention given to security warnings. It helps understand the risk of repetition, but does not directly measure approval of agent commands.

It would also be inappropriate to explain every bad decision by fatigue. A [study of reactions to browser warnings][browser-warnings] found varying reasons for following or ignoring alerts, with no single dominant cause.

My interpretation for agents is that we should consider both repetition and understanding of the request. Reducing the number of confirmations does not solve an authorization that remains impossible to evaluate.

## My own behavior towards agents

I encounter this contradiction in everyday work with AI agents. Depending on the tool and its configuration, a session may include requests to access resources, run commands, install dependencies, or use the network.

Individually, a request may seem reasonable. Subsequently, confirmations can transform the operator into a kind of professional approver.

I've found myself using agents in unrestricted execution modes, informally called *YOLO mode*, to avoid this sequence. The name does not describe a universal setting: effective permissions depend on the tool and environment.

I do not interpret my experience as proof that controls are unnecessary. It shows an incentive that I find worrying: removing interruptions can be accompanied by granting capabilities that are much higher than necessary.

This exchange needs to be explicit. I want to preserve fluidity without giving the agent access to resources that do not belong to the activity.

## Approval is not necessarily supervision

A command can be presented correctly and still provide little context about its consequences. To evaluate it, you may need to know the available credentials, the state of the application, the files reached, and the indirect effects of the executed programs.

If the request only shows a command line, does the operator have enough information to decide?

The agent requested, the human authorized and the record was produced. This demonstrates that there was a confirmation, but not necessarily an informed decision.

Human presence needs to be accompanied by context, knowledge, authority and time to exercise judgment. A useful approval shows the target, scope, relevant consequences and possibilities for recovery. There are also occasions when the person enters the flow to provide information or specialized knowledge.

## Security needs to be in the architecture

Part of the decisions can take place before execution, by defining the environment and authorized capabilities.

A development agent can modify a repository, run tests, and install dependencies within known limits, without receiving production credentials or access to the operator's personal documents.

[OWASP treats excess functionality, permissions, and autonomy as components of excessive-agency risk][excessive-agency]. Its guidance includes limiting capabilities and enforcing authorizations on the systems that perform the actions, rather than relying solely on the model's judgment.

I would use mechanisms like these according to the project exposition:

| Mechanism | Purpose and relevant limit |
|---|---|
| Insulation | Limit the scope of execution; mounted files and credentials still need to be controlled |
| Least privilege | Grant only the capabilities required by the task |
| Network Segmentation | Restrict access to other systems |
| Exit Policies | Delimit external destinations and exceptions |
| Temporary and restricted credentials | Limit the duration and scope of access |
| Disposable environments | Recreate the environment after unwanted changes; this does not undo data already transmitted |
| Protected Execution Records | Support investigation and further review |
| Selective approvals | Reserve human intervention for relevant decisions |

No single mechanism offers absolute protection. Even a test or installation can execute arbitrary code; the name of the operation does not define its risk. The set needs to limit accessible files, secrets, network, and services.

Freedom of execution can exist within a restricted access boundary.

## It’s not enough to control who enters

In the conversation about servers, the interest was in the connections initiated by them. This side of traffic matters because a system can transmit data or access external services even when incoming connections are well delimited.

In an agent environment, querying APIs, downloading dependencies, and fetching documents can be part of the task. It would not be useful to treat every output as an incident, nor to authorize any destination by default.

I would start by identifying expected communications and defining how to evaluate exceptions. A recurring update should not require the same investigation as sending data to an unknown destination.

Authorizing a domain is also not enough to validate every operation carried out on it. Legitimate services may receive information that the agent was not authorized to transmit. Destination, purpose, identity used and data involved need to enter the decision.

The goal is to have visibility and constraints on behavior, not just a longer queue of requests.

## When an agent supervises another agent

I see a possibility of using agents to organize evidence, correlate events, and explain why a situation deserves attention. Instead of hundreds of isolated notifications, the administrator could receive a contextualized set to investigate.

Still, the supervisor may interpret an event incorrectly or be influenced by the material analyzed. [OWASP describes indirect injection of instructions by external content][prompt-injection]. My application of this risk here is to treat messages, documents, and execution records as potentially hostile data, including to the agent reviewing them.

I would separate the interpretation of evidence from the application of constraints. Mandatory policies must be enforced outside the model, on components that the model cannot modify. Nor should the supervisor be able to grant himself new privileges.

It would be necessary to evaluate what it detects, what it misses and the quality of the justifications. Replacing a person who approves everything with a model who does the same does not solve the problem.

## Design different levels of autonomy

I don't consider it sufficient to choose between blocked execution and unrestricted access. I prefer to classify operations by impact, reversibility, scope and resources involved.

| Operation | Possible policy, within a previously delimited environment |
|---|---|
| Read authorized files | Automatic execution, respecting data classification |
| Run isolated tests | Automatic execution, without secrets or unnecessary access |
| Change code in a workspace | Execution with registration and possibility of review |
| Install dependencies | According to environment origins and execution policy |
| Open external connections | Depending on destination, purpose and data transmitted |
| Access sensitive information | Specific authorization for the purpose |
| Change production | Explicit review and approval |
| Perform irreversible operations | Reinforced control and informed confirmation |
| Change security policies | Independent authorization of the executing agent |

These are examples, not a ready-made policy for every organization. A reading can expose a secret; an apparently reversible change can trigger an integration with external effects.

The principle is to avoid subjecting different consequences to the same ritual. The intervention needs to correspond to what the operator can assess and what is at stake.

## How to assess whether a control works?

I would watch what happens after an alert or authorization request.

- Which alerts led to relevant interventions?
- Which requests could be resolved by a prior policy?
- How much context and time is needed to understand a request?
- How often do users bypass or disable the control, and why?
- What is the scope of an improper execution within the authorized environment?
- How long does it take to detect, contain and recover from an incident?

It would also evaluate failures that did not generate an alert. The absence of notifications does not demonstrate security, and reducing their volume may hide relevant events.

An evaluation also needs to track what was done with the confirmed findings. I discuss how to measure this work, from decision to verified fix, in [Finding problems is no longer the problem](/en/tech/finding-problems-is-no-longer-the-problem/).

## The automation dilemma

As we automate execution, we can shift work to supervision. In the scenario I am discussing, it requires understanding exceptions and consequences of actions that the operator does not follow step by step.

If an agent can perform many operations in sequence, it makes no sense to assume that a person will be able to individually analyze all of them with the same speed. It's a bottleneck hypothesis that I would check when evaluating the actual workflow.

The alternative is not to simply remove the human. It's about delimiting what can happen automatically, offering useful information in exceptions and testing whether the review process remains viable.

## Human attention as a security resource

In engineering, we manage processing, memory, storage, bandwidth and availability. I consider it necessary to treat human attention as another limited resource.

A request has a cost. An irrelevant alert competes with an important situation. Therefore, I would automate policy-bound operations and reserve human intervention for decisions where your judgment could change the outcome.

Some interruptions are necessary. Some operations need to be blocked regardless of quick approval.

The goal is to make each interruption carry an understandable decision. Before adding another confirmation to the flow, I would ask: what can the person verify here that the system has not yet been able to limit by architecture?

[schneier]: https://www.schneier.com/news/archives/2021/07/going-meta-a-conversation-and-ama-with-bruce-schneier.html "Bruce Schneier — conversa sobre segurança e security theater"
[fog-warnings]: https://www.usenix.org/conference/soups2019/presentation/vance "The Fog of Warnings — SOUPS 2019"
[browser-warnings]: https://blues.cs.berkeley.edu/publications/an-experience-sampling-study-of-user-reactions-to-browser-warnings-in-the-field-chi-18/ "An Experience Sampling Study of User Reactions to Browser Warnings in the Field — CHI 2018"
[excessive-agency]: https://genai.owasp.org/llm2026/llm032026-excessive-agency/ "OWASP Gen AI Security Project — Excessive Agency"
[prompt-injection]: https://genai.owasp.org/llm2026/llm012026-prompt-injection/ "OWASP Gen AI Security Project — Prompt Injection"
