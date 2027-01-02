# Beyond copilots: how to think about AI agents

Published: 2025-07-16
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/beyond-copilots-how-to-think-about-ai-agents/
Language: en
Portuguese original: https://www.gpupo.com/posts/agentes-de-ia-alem-dos-copilotos/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-12-07
Tags: AI, Agents, Automation, Architecture

---

If I ask a copilot to draft a reply to a support ticket, I decide what to do with the draft. What if I ask the system to track the ticket, check its history, and decide whether to route it to someone else?

I’d call it an *agent* when it observes the outcome of an action and uses that information and its goal to decide what to do next. That changes what I need to log and which permissions I’m willing to grant.

<figure class="editorial-photo">
  <a href="https://commons.wikimedia.org/wiki/File:An_agent_in_its_environment._The_agent_takes_sensory_input_from_the_environment,_and_produces_as_output_actions_that_affect_it._The_interaction_is_usually_an_ongoing,_non-terminating_one..PNG">
    <img src="/assets/images/referencias-wikipedia/agente-ambiente.png" alt="Two boxes, agent and environment, connected by sensory input and action output arrows." width="312" height="196" loading="lazy" decoding="async">
  </a>
  <figcaption>The agent receives input from its environment and acts on it. The diagram shows the loop without specifying an LLM architecture. Diagram by Lyesice. <a href="https://commons.wikimedia.org/wiki/File:An_agent_in_its_environment._The_agent_takes_sensory_input_from_the_environment,_and_produces_as_output_actions_that_affect_it._The_interaction_is_usually_an_ongoing,_non-terminating_one..PNG">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0">CC BY-SA 3.0</a>. Optimized copy.</figcaption>
</figure>

## A simple model

To analyze an agent, I start with four parts.

For context, [CoALA describes agent architectures](https://www.bpstrat.com.br/post/cognitive-architecture-md/) in terms of memory, actions, and decision-making.

### Model

The model interprets the request, plans an approach, and chooses the next step. It needs enough context to make that choice and clear limits on what it can do.

### Perception and state

The agent needs to know when to act and what has already happened. An event, a message, a change to a system, or a created task can start the flow. The state records inputs, decisions, results and pending issues.

If the agent doesn’t record that it routed a ticket, it may route it again on the next run. If its state is out of date, it may treat a resolved ticket as open.

### Tools

These are the interfaces that connect the agent to the real world: APIs, databases, file systems, terminals, CRM systems, and calendars. Each tool should clearly state what it does, what parameters it accepts, and what side effects it produces.

When these integrations need to be discovered and reused by different applications, [Model Context Protocol (MCP)](/en/tech/mcp-connects-agents-to-tools-but-doesn-t-solve-security-alone/) provides a common interface. It standardizes part of the connection, but does not replace authorization, confirmation and auditing.

### Limits

Autonomy does not eliminate governance. I would define permissions, cost limits, maximum time, actions that require confirmation, and a way to stop the flow. I’d also log each tool call so I could audit the decision later.

## Where agents make sense

Agents can help with customer support, triage, data analysis, system maintenance and internal automation. They are most interesting when there are many repetitive decisions and one person does not need to approve each step.

This does not mean that every process must be handed over to a chain of agents. A deterministic rule is easier to test when it solves the problem. I would use AI where the input is variable, the interpretation is relevant, and there is a safe way to check the output.

Multi-agent systems can divide planning, execution and review. Division helps when each role has different context, tools, and success criteria. It also increases the complexity of coordination, observability and diagnosis.

## Start small

I’d start with a low-impact task that’s easy to undo. For support tickets, I’d let the agent suggest a team and ask a person to confirm the assignment. Before dropping that check, I’d want to verify that the workflow ends, that I can reconstruct each decision, and that I can correct mistakes.
