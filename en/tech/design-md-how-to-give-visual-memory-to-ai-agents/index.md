# DESIGN.md: how to give visual memory to AI agents

Published: 2026-08-06
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/design-md-how-to-give-visual-memory-to-ai-agents/
Language: en
Portuguese original: https://www.gpupo.com/artigos/design-md-memoria-visual-agentes-ia/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Documentation for agents, Design, Design systems, AI Agents, Interfaces, Artificial intelligence

---

AI tools can already generate interfaces and front-end code from a natural language description. The problem appears after the first screen.

<figure class="editorial-photo">
  <img src="/assets/images/design-md-memoria-visual-agentes-ia/color-wheel.webp" alt="A continuous circle of red, yellow, green, blue, and magenta." width="670" height="670" loading="lazy" decoding="async">
  <figcaption>The RGB color wheel. 8-leaf clover / <a href="https://commons.wikimedia.org/wiki/File:Linear_RGB_color_wheel.png">Wikimedia Commons</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>. Uncropped WebP copy.</figcaption>
</figure>

You ask for a home page. Then request a dashboard. Then, add a form, an administrative area and a new registration journey.

Little by little, the product loses coherence. The main button changes color. Cards get different shadows. Spacing varies between pages. Some screens look minimalist; others are filled with decorative elements.

This does not necessarily mean that the model has failed. Without a persistent reference, the agent returns to making visual decisions with each interaction.

`DESIGN.md` is a way of registering this reference within the project.

## What is DESIGN.md

`DESIGN.md` is a Markdown file with the visual rules and interface principles of a product. It functions as design memory for AI agents, as long as the design instructions dictate that the file be consulted.

Instead of repeating at each prompt which colors, fonts, spacing and components should be used, the team records these decisions in the repository.

The file may contain:

* color palette;
* typography;
* spacing scale;
* edge radii;
* button behavior;
* organization of cards;
* layout principles;
* responsiveness rules;
* component states;
* visual practices that should be avoided.

The Google Stitch ecosystem provides a public example of this flow. An [official Google codelab][1] guides the agent to search for a project through Stitch's MCP, extract palette and typography and generate a `DESIGN.md` at the root of the project. This demonstrates a possible use of the file, not the existence of a universal specification for its format.

## Defining colors is not enough

A first version of a `DESIGN.md` could look like this:

```md
---
colors:
  primary: "#F97316"
  background: "#FFFFFF"
  surface: "#F8FAFC"
  text: "#172033"

rounded:
  sm: 4px
  md: 8px
---
```

This already reduces some choices, but it still leaves an important question: when should each value be used?

The agent knows the primary color, but can apply it to buttons, titles, icons, borders, graphics and backgrounds at the same time. Technically, he respected the palette. Visually, it may have destroyed the hierarchy.

Therefore, a useful `DESIGN.md` combines objective values with usage criteria.

The first layer records color codes, font sizes, typographic weights, spacing, widths, borders and breakpoints. The second explains the meaning of these decisions:

> Use the primary color only on main actions, active states, and elements that need to direct attention.

> Operational cards must prioritize density and readability, avoiding large empty areas.

> Do not use more than one primary action per section.

> Avoid decorative gradients and exaggerated shadows.

This second layer transforms tokens into design guidance.

## Tokens tell the value; DESIGN.md explains the decision

Design tokens maintain consistent values across code:

```css
--color-primary: #f97316;
--space-md: 16px;
--radius-md: 8px;
```

They do not alone explain how the interface should behave. `DESIGN.md` can record that the primary color should be used sparingly, that dashboards need more density than institutional pages and that secondary information should lose visual contrast without compromising readability.

The code controls what will be rendered. `DESIGN.md` guides some of the decisions made before the code is written.

This separation also avoids placing implementation responsibility on Markdown. The file may say that a button needs focus, loading, and disabled states. The component remains the source of the actual behavior.

## A more complete example

A starter file for a B2B product could have this structure:

```md
---
name: BP Stack

colors:
  primary: "#F97316"
  background: "#FFFFFF"
  surface: "#F8FAFC"
  text: "#172033"
  muted: "#64748B"
  border: "#E2E8F0"

typography:
  fontFamily: "Inter, sans-serif"

rounded:
  sm: 4px
  md: 8px
  lg: 12px

spacing:
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
---

# Identidade visual

A interface deve parecer técnica, clara e operacional.

O produto deve transmitir confiabilidade sem parecer excessivamente
corporativo ou burocrático.

## Cores

Use laranja somente para:

- ações principais;
- estados ativos;
- indicadores que exigem atenção.

Não use a cor primária como decoração.

## Layout

Dashboards devem priorizar leitura rápida e boa densidade de informação.

Evite grandes áreas vazias em telas operacionais. Use largura máxima em
páginas de conteúdo; dashboards devem aproveitar melhor a área disponível.

## Cards

Cards devem ter bordas discretas e pouco relevo.

Use sombras somente quando forem necessárias para indicar sobreposição
ou hierarquia.

## Botões

Cada seção deve ter no máximo uma ação primária.

Ações secundárias devem usar menor contraste visual.

## Evitar

- gradientes decorativos;
- excesso de sombras;
- múltiplas cores de destaque;
- textos longos dentro de botões;
- cards dentro de cards sem necessidade;
- ícones meramente decorativos.
```

This file does not eliminate ambiguities. It reduces the space for interpretation and provides criteria for reviewing the result.

## An AGENTS.md for the visual layer

A [`AGENTS.md`](/en/tech/how-agents-md-guides-agents-within-a-repository/) tells the agent how to work in the repository: file organization, validation commands, code patterns and change limits.

`DESIGN.md` fulfills a similar role in the visual layer. It informs which language to follow, how to prioritize elements, which components to reuse and which decisions should not be reinvented.

The two files also need to connect. The repository instruction can dictate that any interface changes refer to `DESIGN.md`, reuse existing tokens and components, and update the document when a visual decision changes intentionally.

Without this instruction, the file may exist and remain ignored by the agent.

## Where the file enters the workflow

A simple flow might follow this sequence:

1. The team identifies or extracts visual patterns already used in the product.
2. Record principles, restrictions and technical sources in `DESIGN.md`.
3. Version the file along with the code.
4. Instructs agents to consult you before changing interfaces.
5. Reviews changes to the visual language along with implementation.
6. Updates the document when a new decision becomes effective for the product.

The operational gain is to take these decisions from isolated prompts and the team's informal knowledge. A visual change appears in the repository history and can be discussed in the same pull request that changes the interface.

This flow, however, only works when the document describes the actual state of the product. An outdated rule can guide the agent with the same confidence as a correct rule.

## What DESIGN.md does not replace

`DESIGN.md` does not replace an implemented design system. It also does not replace:

* components;
* CSS variables;
* Tailwind configuration;
* interface libraries;
* Storybook;
* Figma files;
* visual regression tests;
* design review;
* validation with users.

A button documented in Markdown does not guarantee that all rendered buttons will be identical. Consistency still depends on implementation and validation.

The role of the file is to guide the agent to find and reuse existing decisions before proposing another solution.

## Start with recurring conflicts

Trying to document the entire design system before using the file tends to produce a long, difficult-to-maintain document. I would start with the points that cause the most inconsistency:

* palette and semantic use of colors;
* typography;
* spacing;
* buttons and hierarchy of actions;
*cards;
* page layout;
* responsiveness and interaction states;
* components that should already be reused;
* prohibited practices.

Afterwards, the document can evolve based on observed problems. If the agent creates too many shadows, record the criteria for using shadows. If each dashboard appears with a different density, document the density principle. If several actions compete for attention, make the hierarchy explicit.

Concrete constraints are often more useful than adjectives. “Modern and clean interface” accepts too many interpretations. “Not using gradients, not creating a component when an equivalent already exists and not placing more than one primary action in the same block” eliminates decisions that are incompatible with the product.

## The risk of creating another source of truth

The project may end up with different versions of the same decision in Figma, `DESIGN.md`, tokens, Tailwind, components, and agent prompts.

In this scenario, the file fails to reduce inconsistency and creates another layer of divergence.

A possible division is:

| Artifact | Responsibility |
| --- | --- |
| Figma | Exploration and visual reference |
| Tokens | Reusable values |
| Components | Implemented appearance and behavior |
| `DESIGN.md` | Principles, criteria and instructions for agents |
| Visual tests | Checking the rendered result |

This division need not be universal. The important thing is to define which artifact prevails in case of conflict and make `DESIGN.md` point to the existing technical sources, instead of copying them unnecessarily.

## Memory needs to remain verifiable

As agents participate more in the construction of interfaces, generating correct code is no longer the only criterion. They also need to recognize the product they are working on.

Files like `AGENTS.md`, ADRs, and `DESIGN.md` make part of this context readable within the repository. The practical effect is not to give the model permanent memory, but to provide a reference that can be consulted and revised for each task.

I would start with a short file, linked to the actual tokens and components, and an explicit instruction for the agent to read it before modifying the interface. The first review should look for contradictions between document and code.

Without this maintenance, `DESIGN.md` ages like any documentation. With clear responsibilities, it becomes a versionable contract between design, product, engineering and the agents who change the interface.

[1]: https://codelabs.developers.google.com/design-to-code-with-antigravity-stitch?hl=pt_br "Design para código com Antigravity e Stitch MCP"
