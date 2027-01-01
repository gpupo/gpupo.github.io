# Generating Architecture as Code with AI is only the beginning

Published: 2026-08-14
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/generating-architecture-as-code-with-ai-is-only-the-beginning/
Language: en
Portuguese original: https://www.gpupo.com/posts/o-que-acontece-depois-que-a-ia-produz-alguma-coisa/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Architecture as Code, Architecture, Governance, Artificial intelligence, CI/CD, C4

---

This week I wrote about [a question that came up at a lunch with CEOs and CTOs](/en/tech/a-company-can-have-multiple-stages-of-ai-maturity-at-the-same-time/):

**What stage are your company's artificial intelligence projects at?**

The responses showed companies in very different situations. Some were still looking for use cases. Others were experimenting. Some were already putting flows into production. Few treated AI as a structural part of the product or operation.

Then I started thinking that there is another way to observe this maturity.

Instead of just looking at **what the company is doing with AI**, we can look at **what happens when what AI produces needs to go into real operation**.

Architecture as Code is a good example.

<figure class="editorial-photo">
  <img src="/assets/images/architecture-as-code-ia-governanca.png" alt="Architecture as Code flow in which AI interprets code and configurations, an architect reviews the model, and the pipeline applies policies before deployment" width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>AI to interpret, software to verify and people to decide.</figcaption>
</figure>

## The experiment is the easy part

Imagine a relatively simple flow.

A model analyzes:

- source code;
- Infrastructure as Code files;
- OpenAPI specifications;
- deployment configurations;
- dependencies between services.

From there, it produces a first version of the architecture using C4 and Structurizr DSL.

This is already perfectly plausible and quite useful.

I've been using variations of this process for some time, but with one important rule:

**what the AI produces is a good first draft, not necessarily the architectural truth.**

The model finds services, dependencies, and relationships that would be laborious to map manually.

But he also interprets. And, when interpreting, you can make mistakes.

It may infer a non-existent dependency, miss an indirect integration, assign too much responsibility to a component, or simply not have enough context.

As long as we are drawing a diagram, this is manageable.

The problem becomes more interesting when this model stops serving just as documentation and starts to participate in governance.

## When the design enters the pipeline

Suppose the architecture is stored in Git.

From there, we can start automatically checking things like:

> Can this service access this database directly?

> Can this component depend on that domain?

> Can a system classified as internal be publicly exposed?

> Can an application add an external dependency without review?

> Some critical component is being changed without updating your documentation
> architectural?

What was once a diagram now has an executable function.

The pull request changes code. The pipeline analyzes the change. The architecture is updated. Policies are checked.

Some changes go through automatically. Others ask for review. In really important cases, the pipeline can prevent deployment.

At this point, Architecture as Code enters the same operational cycle of code, infrastructure, security and testing.

And this creates an interesting connection with AI maturity.

## Maturity begins when AI stops working alone

An experimental stage company can use AI to generate the diagram.

A more advanced company might use it to compare the diagram to the real system or explain an architectural violation.

But I would be very careful before letting an LLM decide on its own whether a deployment should happen.

For me, there is an important separation.

AI can be great for:

- discover;
- summarize;
- classify;
- suggest;
- explain;
- generate a first model;
- find possible inconsistencies.

The operational decision should, whenever possible, end in something more deterministic:

- AST;
- structural rules;
- real dependencies;
- consultations with the architectural model;
- explicitly defined policies;
- tests;
- schemas.

In other words:

**LLM to interpret. Software to check.**

This distinction seems small, but it changes the reliability of the system.

## Governance cannot mean blocking everything

A common reaction when we talk about putting architecture into CI/CD is:

> “So now the architect will approve all pull requests?”

I hope not.

If Architecture as Code creates yet another manual approval queue, we've probably automated the wrong part.

A good guardrail should distinguish at least three situations.

There are clearly permitted changes that pass automatically.

There are clearly prohibited changes that fail to provide an objective explanation.

And there are changes that are ambiguous or have a relevant architectural impact, which deserve human review.

This changes the role of the architect.

Instead of repeatedly checking to see if each team is obeying the same rules, he can focus his work on defining those rules and the exceptions that really matter.

Architecture begins to depend less on human surveillance, without eliminating human judgment where it is necessary.

## And the diagram?

Perhaps this is one of the most interesting changes.

For a long time we treated the diagram as the final product of architectural work.

Someone opens a tool, draws boxes and arrows, publishes it to a wiki. A few months later, the system changed and the design was left behind.

When the architecture starts to be born from code, configuration, telemetry and versioned models, the diagram changes its function.

It becomes a **view**: a projection of a larger model.

We can generate a vision for development, another for security, another for operations and another for an executive trying to understand which systems support a given business capability.

This also helps with another problem with adopting Architecture as Code: not everyone wants — or should need — to read DSL.

Just because the architecture's source is code doesn't mean its interface needs to be too.

## The company will likely be in several stages at the same time

Here I come back for lunch.

A company can use copilots for virtually all development while its internal agents are still in POC.

Your architecture can continue in manual diagrams. Service can have AI automation in production. And perhaps none of these initiatives are linked to technical governance.

So what is the stage of this company?

It's difficult to answer with a single number.

Architecture as Code exposes this problem well because it crosses several dimensions of maturity.

**AI**, because we can use models to discover and interpret the system.

**Engineering**, because architecture becomes part of the development cycle.

**Governance**, because architectural decisions can become verifiable policies.

**Operation**, because the model needs to represent what is actually running.

**Culture**, because architects, developers, security, product and business need to share representations of the same system.

A company may be advanced in one of these dimensions and quite immature in another.

## Maybe the question is different

Instead of just asking:

**“Do you already use AI?”**

or:

**“What stage are the AI projects at?”**

Maybe it's worth asking:

**What happens after the AI produces something?**

Who validates? Against which source of truth?

Is there a policy? Observability? Rollback?

Who is responsible for the decision?

Does the result go into production automatically or remains just a suggestion?

These questions say a lot about the real maturity of an initiative.

Generating an architecture diagram with AI is interesting.

Keeping an architectural model alive is better. Automatically comparing it with the real system increases its value. Turning some architectural decisions into executable guardrails closes the loop.

But the most important leap doesn't happen when we put more AI into the process.

It happens when we can combine **AI to deal with ambiguity, software to check facts, and people to take responsibility for decisions**.

For me, the test comes the next time someone changes the diagram. If that change breaks a rule, who notices and what happens next?
