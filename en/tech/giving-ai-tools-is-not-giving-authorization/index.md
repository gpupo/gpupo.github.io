# Giving AI tools is not giving authorization

Published: 2026-10-29
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/giving-ai-tools-is-not-giving-authorization/
Language: en
Portuguese original: https://www.gpupo.com/posts/dar-ferramentas-a-ia-nao-e-dar-autorizacao/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-11-06
Tags: AI Agents, MCP, Security, Software architecture, Authorization

---

Imagine an assistant connected to a company's financial system.

<figure class="editorial-photo">
  <img src="/assets/images/dar-ferramentas-a-ia-nao-e-dar-autorizacao/key-ring.webp" alt="Three keys hang from a ring with a blue “Safe Driving” tag." width="360" height="327" loading="lazy" decoding="async">
  <figcaption>A set of car keys. Mpelletier1, <a href="https://www.atlantictraining.com/">Atlantic Training</a> / <a href="https://commons.wikimedia.org/wiki/File:Car_Keys.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Uncropped WebP copy.</figcaption>
</figure>

The user asks how much they sold in the month. The wizard queries the data and displays the result.

Then, it asks which customers are in default. The assistant makes another query, organizes the information and responds.

So far, we have been using a language model as an interface to query a system.

But then comes a third request:

"Send a charge to all these customers."

The conversation continues to happen in the same interface. To the user, it looks like just another instruction.

From an architectural point of view, however, something important has changed.

The assistant stopped just querying information and started requesting an operation that produces effects outside the conversation.

**It is in this transition, from response to action, that I consider to be one of the most important decisions in agent architecture.**

## An available API is not an authorization

For a long time, we have designed interfaces for people to operate systems. We build screens, forms, buttons and confirmation flows.

Now we can offer these same capabilities directly to AI agents.

Protocols such as [MCP](/en/tech/mcp-connects-agents-to-tools-but-doesn-t-solve-security-alone/) facilitate this integration. An agent can discover tools, query information and request operations without having to navigate through the graphical interface.

But making a tool available does not solve the question of who is authorized to use it.

In the financial example, checking defaults and sending charges are different capabilities.

The first requires access to information. The second can produce commercial, financial and even legal consequences.

I wouldn't want this distinction to rely solely on an instruction telling the model to be careful.

If an agent is not authorized to send charges, the tool responsible for sending must prevent the operation.

The model may decide to request an action. The system needs to decide whether to execute it.

This separation is important because language models are not access control mechanisms.

They interpret instructions, work with context and can make mistakes. Permissions and business rules need to continue to be verified by components that offer more predictable guarantees.

## Not every decision needs an agent

There is also a tendency to transform any automation into an agentic solution.

If the system needs to calculate the total sold in the month, an SQL query solves the problem.

If you need to identify expired titles, conventional rules can do this.

I see no advantage in handing these operations over to a language model so that it can discover, with each execution, how to perform calculations that are already known.

The agent begins to add value when it needs to interpret a request, choose between available capabilities or deal with situations that do not easily fit into a predefined flow.

Even in these cases, I prefer that execution continues to rely on explicit operations.

The agent can interpret the request "I want to understand why defaults have increased" and decide which queries to perform.

But [the calculations, filters and access rules still belong to the system](/en/tech/llms-and-calculations-the-model-interprets-the-software-adds/).

This division prevents the AI from having to reconstruct business rules within the prompt.

It also makes testing easier. I can separately check whether the query produces the correct result and whether the agent chooses the appropriate query.

**Not everything the agent can do needs to be delegated to the model.**

## The information may be wrong

Another problem appears when the agent uses information to decide the next step.

Suppose he finds an overdue charge and recommends contacting the customer.

What if the payment was made a few minutes ago, but has not yet been reconciled?

The agent may have correctly queried the system and reached an inappropriate conclusion because the available data was out of date.

It is not enough to know what information was recovered. It is important to know its origin, its time of update and the conditions under which it can be considered valid.

This care becomes important when the information stops supporting just one answer and starts justifying an operation.

Before sending the charge, for example, the system could check the status of the title again.

The checking does not need to be done by the model. It may be a conventional rule executed at the time of the operation.

This reduces dependence on the agent's ability to realize on its own that information deserves confirmation.

It also helps to separate two responsibilities: interpreting what should be done and ensuring that the conditions for doing that remain valid.

## Autonomy needs to have different limits for different actions

I don't believe that an agent's autonomy should be treated as a single setting: on or off, autonomous or supervised.

It depends on what is being performed.

In the financial example, I would allow the agent to consult information within the granted permissions and prepare charging proposals.

Actual submission could require approval.

In another scenario, the company could authorize automatic charges of certain types, respecting previously defined limits and rules.

The important thing is that the authorization belongs to the operation, not to the trust that someone places in the model.

I also consider the impact of a decision and the difficulty of undoing it.

A mistaken query can produce an incorrect answer. A charge sent incorrectly has already reached another person. Canceling the operation in the system does not mean that the recipient no longer receives the message.

This means that stopping, reversing and compensating are different problems.

An agent can be stopped before the next action. A completed operation may be able to be rolled back. Others will require a compensatory measure.

These possibilities need to be part of the system design.

## Executing is not completing

There is a difference that I consider especially important in integrations: the difference between requesting an operation and confirming its result.

An API can respond that it has accepted the sending of a message.

This does not necessarily mean that the message was delivered.

Likewise, registering a payment request does not mean that the payment has been made.

An agent that receives a success response and immediately tells the user that the operation is finished may be anticipating completion.

Therefore, I prefer to treat operations with external effects as processes whose status needs to be monitored.

Was the request received? Was it executed? Was there confirmation? Can it be repeated without generating duplication?

These questions are familiar in distributed systems engineering.

Agents do not eliminate these problems. In fact, they can make them more frequent, because they decide when to request operations and when to try again.

A reliable integration needs to give the agent ways to verify the result without relying on an optimistic interpretation of the previous response.

## Who is responsible for what the agent does?

When an agent receives a tool, we are creating a new way to activate a capability that already has rules, responsibilities and consequences.

We shouldn't weaken these rules just because the request now comes in natural language.

We also don't need to have a person approving every small operation. This would eliminate some of the benefit of automation.

What we need is to decide in advance which operations can happen automatically, which require confirmation and which should not be available.

And record enough to understand what happened.

Who requested the action? What data was used? What operation was performed? What did the system confirm?

Without these answers, it is difficult to investigate errors and safely expand autonomy.

I believe that much of agent engineering will be less about creating decision-capable prompts and more about building environments in which those decisions can be executed, verified, and constrained.

The interface can continue to be a conversation. But behind it, there continue to be systems with states, permissions, transactions and responsibilities.

**An agent can decide what to request. The architecture determines what it can actually do.**
