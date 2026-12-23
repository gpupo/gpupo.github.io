# MCP connects agents to tools, but doesn't solve security alone

Published: 2025-06-18
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/mcp-connects-agents-to-tools-but-doesn-t-solve-security-alone/
Language: en
Portuguese original: https://www.gpupo.com/artigos/mcp/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: AI, Agents, MCP

---

An agent needs to query data or perform actions on other systems. Without a common interface, each integration requires its own connector, with different formats, authentication and error handling.

<figure class="editorial-photo">
  <img src="/assets/images/mcp/lock-and-key.webp" alt="A brass padlock and two keys lie on a wooden table." width="1264" height="1150" loading="lazy" decoding="async">
  <figcaption>Controlling access with a physical key. Trougnouf / <a href="https://commons.wikimedia.org/wiki/File:Solex_99_30_padlock_with_keys_%28DSCF2659%29.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Uncropped WebP copy.</figcaption>
</figure>

The Model Context Protocol (MCP) attempts to standardize part of this path. It defines how an application can discover resources and tools offered by a server and exchange messages with it.

This definition needs a clear limit: **MCP is a context switching protocol. It is not the agent, it does not decide when an action should be performed, and it does not make an integration secure by itself.** [Architectural overview](https://modelcontextprotocol.io/docs/learn/architecture) itself states that the protocol does not determine how the application uses the model nor how it manages the received context.

## Host, client and server have different responsibilities

The architecture has three participants:

- **MCP host:** the AI application that coordinates connections, presents tools to the model and applies product rules;
- **MCP client:** the component created by the host to maintain communication with a specific server;
- **MCP server:** the program that offers data or operations through the protocol primitives.

A host may maintain multiple clients, typically one for each server. A server can run on the same machine or in a remote service.

```text
Pessoa
  │
  ▼
Aplicação de IA — host MCP
  │
  ├── cliente MCP ── servidor de arquivos
  ├── cliente MCP ── servidor de observabilidade
  └── cliente MCP ── servidor de CRM
```

This separation matters because the model should not be given unrestricted access to the operating system or an API. The host chooses which servers to connect, which primitives to expose to the model, which calls to allow, and when to request human confirmation.

## What a server can offer

In the documentation in effect as of August 2026, the three core primitives offered by servers are:

- **tools:** executable functions, such as querying an API, creating a record or operating a file;
- **resources:** context sources, such as the content of a document, a database schema, or an API response;
- **prompts:** reusable templates to structure an interaction.

The client can find out which primitives are available before using them. A tool declares name, description, and input schema; This helps the host validate the format and present it to the model.

The scheme reduces integration ambiguities, but does not prove that the call is correct. A request can be well formed and still try to delete the wrong record, query data that the person should not access, or repeat a non-idempotent operation.

## The flow of a call

Consider a request to reschedule a meeting:

1. the host receives the request;
2. the model identifies that it needs to consult the agenda;
3. the host associates the intention with an available tool;
4. the client sends the call to the MCP server;
5. the server validates the arguments and performs the authorized operation;
6. the result returns to the host and enters the context of the conversation.

A product policy might stop the flow before the fifth step and ask for confirmation. I would do this when there is a relevant external effect: sending a message, modifying a schedule, moving money, deleting data, or changing a production configuration.

The protocol organizes discovery and calling. The decision about confirmation, reversibility and impact belongs to the application.

## MCP doesn't just mean HTTP

The previous text said that communication took place via JSON-RPC over HTTP. The description was incomplete.

The [transport specification](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports) published on July 28, 2026 defines two standardized transports:

- **stdio:** line-delimited messages in the standard streams of a client-initiated process, common on local servers;
- **Streamable HTTP:** each message is sent to an HTTP endpoint, with a response in JSON or an SSE stream associated with the request.

Customized transport is also possible. JSON-RPC defines the encoding and structure of messages; transport defines how they are delivered. Neither JSON-RPC nor HTTP alone is a security property.

## Where security really comes in

The original post called MCP a “safe bridge.” This formulation hid decisions that the implementation still needs to make.

The [authorization specification](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization) defines a flow based on OAuth standards for HTTP transports, but adopting authorization is optional in the protocol. For `stdio`, the specification itself directs that credentials be obtained from the environment, outside of that OAuth flow.

In practice, I would evaluate at least:

1. **Identity:** which person, application or process originated the request?
2. **Authorization:** Can this identity run this tool on this resource?
3. **Scope:** does the token only allow necessary operations?
4. **Validation:** does the server check the domain schema, values and rules?
5. **Confirmation:** which effects require human decision before execution?
6. **Audit:** input, identity, tool and result are recorded?
7. **Containment:** are there limits on time, quantity, cost and repetition?
8. **Recovery:** can the action be reversed or compensated?

For remote servers, TLS, origin validation, token protection and network restrictions also come into play. For local servers, process permissions, accessible directories, and environment variables limit the possible impact. The official [security practices](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices) guide details risks such as token theft, *confused deputy* and improper credential forwarding.

## When would I use MCP

MCP tends to make sense when:

- the application needs to connect tools from different sources;
- more than one host must reuse the same integrations;
- capability discovery at runtime is useful;
- the team wants to separate the interface offered to the agent from the external system implementation.

I wouldn't automatically adopt the protocol for an application that calls a single stable API. In this case, a direct client may be simpler to test, operate, and secure. Adding an MCP server creates another process or service, plus an authorization boundary and a compatibility dependency.

It also wouldn't turn every existing endpoint into a tool. The set exposed to the agent must be smaller than the total surface of the API. Tools with a specific purpose, restricted arguments and clear effects are easier to review than a generic operation capable of executing any request.

## An architectural decision, not a stamp

The gain of MCP is in making discovery, description and calling capabilities more interoperable. It reduces repeated integration work when multiple clients and servers need to collaborate.

The protocol does not eliminate the rest of the architecture. The host still needs to decide what the model can see, what actions it can propose, what calls are authorized, and how a failure will be contained.

My recommendation is to start with a reading tool, limited scope and verifiable result. After observing authentication, logs, errors, and host behavior, a reversible operation can be added. Autonomy must grow after controls, not before them.

> Version note: This text was revised on August 7, 2026 based on
> documentation of the `2026-07-28` protocol. MCP continues to evolve; before
> implement, check the version supported by the host, the SDK and the server.
