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

A copilot usually waits for the next instruction. An agent is given a goal, interprets the context, chooses steps and uses tools to move forward. The difference seems small in the interface, but it changes the design of the system a lot.

The mistake is calling any integration with an LLM an agent. An application that sends a prompt and displays the response can be useful without having autonomy. I would use the term agent when there is an explicit cycle of perception, decision and action.

<figure class="editorial-photo">
  <a href="https://commons.wikimedia.org/wiki/File:An_agent_in_its_environment._The_agent_takes_sensory_input_from_the_environment,_and_produces_as_output_actions_that_affect_it._The_interaction_is_usually_an_ongoing,_non-terminating_one..PNG">
    <img src="/assets/images/referencias-wikipedia/agente-ambiente.png" alt="Two boxes, agent and environment, connected by sensory input and action output arrows." width="312" height="196" loading="lazy" decoding="async">
  </a>
  <figcaption>Conceptual scheme of interaction between agent and environment: receives information and produces actions. The drawing helps to visualize the cycle, without specifying an LLM architecture. Author: Lyesice. <a href="https://commons.wikimedia.org/wiki/File:An_agent_in_its_environment._The_agent_takes_sensory_input_from_the_environment,_and_produces_as_output_actions_that_affect_it._The_interaction_is_usually_an_ongoing,_non-terminating_one..PNG">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0">CC BY-SA 3.0</a>. Optimized copy.</figcaption>
</figure>

## A simple model

To analyze an agent, I start with four parts.

As a conceptual reference, [CoALA organizes agent architectures](https://www.bpstrat.com.br/post/cognitive-architecture-md/) into memory, actions and decision process components.

### Model

It is the component that interprets the request, organizes a strategy and decides which step to try. The model does not need to perform everything itself. It needs to be given sufficient context and operate within known limits.

### Perception and state

The agent needs to know when to act and what has already happened. An event, a message, a change to a system, or a created task can start the flow. The state records inputs, decisions, results and pending issues.

Stateless, each execution starts from scratch. With a poorly defined state, the agent may repeat actions or interpret old information as current.

### Tools

These are the interfaces that connect the agent to the real world: APIs, database, file system, terminal, CRM or calendar. Each tool should clearly state what it does, what parameters it accepts, and what side effects it produces.

When these integrations need to be discovered and reused by different applications, [Model Context Protocol (MCP)](/en/tech/mcp-connects-agents-to-tools-but-doesn-t-solve-security-alone/) provides a common interface. It standardizes part of the connection, but does not replace authorization, confirmation and auditing.

### Limits

Autonomy does not eliminate governance. I would define permissions, cost limits, maximum time, actions that require confirmation, and a way to stop the flow. It would also record each call so that a decision could be audited later.

## Where agents make sense

Agents can help with service, triage, data analysis, system maintenance and internal automation. They are most interesting when there are many repetitive decisions and one person does not need to approve each step.

This does not mean that every process must be handed over to a chain of agents. A deterministic rule is easier to test when it solves the problem. I would use AI where the input is variable, the interpretation is relevant, and there is a safe way to check the output.

Multi-agent systems can divide planning, execution and review. Division helps when each role has different context, tools, and success criteria. It also increases the complexity of coordination, observability and diagnosis.

## Start small

Before creating an autonomous agent, I would choose a reversible task, with low impact and a verifiable result. The first objective would not be to appear intelligent. It would prove that the flow ends, leaves traces and can be corrected when it fails.

Copilots help the person work. Agents take over part of the workflow. The choice between the two depends on the risk of the action, the quality of the data, and the cost of overseeing the process.
