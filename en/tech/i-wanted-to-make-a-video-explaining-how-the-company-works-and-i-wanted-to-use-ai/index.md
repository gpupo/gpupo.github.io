# I wanted to make a video explaining how the company works. And I wanted to use AI.

Published: 2026-10-09
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/i-wanted-to-make-a-video-explaining-how-the-company-works-and-i-wanted-to-use-ai/
Language: en
Portuguese original: https://www.gpupo.com/posts/remotion-agente-local-video-como-codigo/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Artificial intelligence, AI Agents, Removal, Video as code, Automation, Codex

---

Recently, a very common need arose:

> I wanted to make a video explaining how the company works. Show the
> processes, how things connect, who does what. And I wanted to use
> artificial intelligence to produce this video.

Given this request, it's tempting to look for an AI video generation tool: write a prompt, describe some scenes, and receive a video.

But explaining how a company works requires correctly representing processes, rules, responsibilities, systems and relationships. If the intention is to show how an order enters, which areas it passes through and how it reaches the customer, images of people working in an office do not explain these connections.

It is necessary to tell a story that corresponds to reality.

My suggestion was to use **Remotion combined with a locally running scheduling agent**.  

<figure class="editorial-photo">
  <img src="/assets/images/remotion-agente-local-video-como-codigo.webp" alt="Black and white illustration of a person planning a video about the flow between customer, commercial, operations, finance and delivery, using Remotion and a local agent" width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>Remotion and a local agent as a proposal to represent and review a company process.</figcaption>
</figure>

## Instead of generating a video, schedule a video

[Remotion](https://www.remotion.dev/docs/the-fundamentals) allows you to programmatically create videos using React and JavaScript. Scenes are described in code: a component receives the current frame number and defines what should appear at that moment.

Text, graphics, diagrams, transitions and images can be organized into components. The advancement of the frames determines when each element appears, moves or disappears.

The result remains a conventional video. The project can be [rendered by Remotion Studio or command line](https://www.remotion.dev/docs/render) and distributed in formats such as [MP4](https://www.remotion.dev/docs/miscellaneous/video-formats). **What changes is the representation of the project: the video is now described by code.**

Imagine an animation explaining a company process. The first scene introduces the client. The second shows the entry of an order. Then the departments involved, the systems used and the steps until delivery appear.

Each department can be a visual component. Connections can be lively, and responsibilities appear with the flow. If a step changes, we can modify that part of the composition, although we still need to render and review the result.

Remotion also allows you to [parameterize videos with data](https://www.remotion.dev/docs/parameterized-rendering). This opens up the possibility of reusing a composition with other texts, bookmarks, or information, rather than maintaining a separate design for each variation.

[Remotion documentation for agents](https://www.remotion.dev/docs/ai/coding-agents) introduces this flow with tools like Codex and Claude Code. Depending on the available tools and permissions, the agent can read files, create components, modify code and execute commands in the development environment.

Remotion also maintains [Agent Skills](https://www.remotion.dev/docs/ai/skills), with guidance for compositions, animation, audio, fonts, timing, and rendering. They help guide the work, but do not replace reviewing the code and the visual result. It's the role of reusable instructions that I discuss in [A Skill is a lot less magical than it seems](/en/tech/a-skill-is-much-less-magical-than-it-seems/).

An initial request could be:

> I want to explain how the company works in approximately three minutes.
>
> Start by introducing the customer and then show how a request goes through
> the commercial, operational and financial areas.
>
> Use animated diagrams, short texts and simple visual language.
>
> I want to review each scene before producing the final version.

The agent can help transform this description into components and scenes. Afterwards, review requests become more specific:

- “This transition is too fast.”
- “I want to highlight the passage between these two areas.”
- “This part needs to show that there are two possibilities.”
- “Let’s replace this text with a diagram.”

We are modifying a project. The change can be concentrated in the corresponding scene code, without requiring a new generation of all images.

**AI helps build the video; animation can be performed by the software without a new model call for each render.** This assumes that the necessary materials are already available and that the project does not rely on external generation during rendering.

The agent may still produce wrong code or inappropriate animation. Predictability of execution does not guarantee that the scene explains the process correctly.

## Why a local agent?

I prefer solutions in which work files are under our control. In this scenario, the agent works in a computer directory, with the code, images, texts and other production materials.

We can version the script and code with Git, compare changes and recover a previous composition. It's the idea of [creating project checkpoints](/en/tech/versioning-means-creating-checkpoints/): preserving a state that has already been reviewed before continuing to modify it.

It would also keep available the fonts, images, audio, and dependency versions needed to reproduce that state. Saving just the code does not preserve an external file that has been overwritten or no longer exists.

Using a local agent allows you to leverage development tools such as Node.js, code editors, and automation scripts. The [separation between model, tools and permissions](/en/tech/how-to-use-a-harness-as-a-note-taking-assistant/) remains relevant: the agent can only operate the project according to the access that the environment offers.

Running the agent locally does not necessarily mean that the AI model is also local. Depending on the tool, requests and snippets of files can be sent to external services. I would check this flow before working with internal or confidential information.

The gain I'm looking for here is to maintain an accessible and reviewable project, with the necessary materials to continue production in other sessions and tools.

## The script remains the main problem

Before producing any animation, we need to figure out **what we really want to explain**.

How a company operates can include exceptions, workarounds, manual activities, shared responsibilities, and processes that no one has fully documented. A beautiful flowchart can hide precisely these particularities.

An AI doesn't know them just because it was named after the company. It can help organize information, identify inconsistencies in the script and propose visualizations. Someone needs to provide and validate knowledge about the operation.

I would start with a simple document describing an important process and the relationships between its steps. Then, I would organize a sequence of scenes.

The first video would not need to show the entire company. This cut would serve to validate the visual language, the level of detail and the effort required to produce new animations. Whoever executes the process should check whether the path and responsibilities are represented correctly.

Once a structure is established, other videos could leverage the same components. An employee integration training, for example, could reuse the representations of departments and systems from an institutional presentation.

## Not every scene needs to be generated by AI

This approach allows you to choose how to produce each part of the material.

To show the facade, we can use a real photograph. To represent the flow of information between two systems, I would start with an animated diagram. To present indicators, I would use graphs constructed from the data we want to explain.

When it makes sense, images, narration or other materials produced with AI can enter the composition. There is no obligation to generate everything this way.

For this type of video, I would reserve imaging for scenes where the illustration does not need to reproduce an operational detail. A diagram with the wrong arrow or a responsibility assigned to the wrong area can teach a process that the company does not execute.

The criterion is to make someone understand the operation presented.

## A production that can continue to evolve

The aspect that interests me most about this combination is keeping the audiovisual material as a project that can evolve.

Processes are reorganized, systems are replaced and departments take on new responsibilities. When these elements are in reusable components, a change can be incorporated at a known point in the project.

This does not eliminate editing, review and validation. A change to a shared component can also affect multiple scenes; I would review compositions that reuse this element.

Remotion requires a development environment and has its learning curve. An agent can reduce the work of writing each component, but you will still need to deal with flaws in execution, pacing, readability, audio, and visual coherence.

I would also evaluate the [licensing conditions](https://www.remotion.dev/license) for the intended use. The license provides for free use and business license situations; Keeping the files locally does not determine which one applies.

For one-off production, an editing tool already familiar to the team may require less preparation. I would consider Remotion mainly when reviewing processes, reusing components and generating variations are recurring parts of the work.

## The tool does not need to do everything

This proposal follows the division of responsibilities that I discuss in the text about [Jev, Clef and decision models in agents](/en/tech/jev-and-clef-when-to-use-decision-models-in-ai-agents/): examining the work of each step before handing it over to an LLM.

Here, the agent interprets instructions and modifies the project. Remotion renders compositions defined in code. One person remains responsible for the narrative and correctness of the information.

That's why my suggestion for that conversation was a local agent and Remotion. For an explainer video that needs to be accurate, reviewable, and reusable, I would start with a process, some scenes, and a review from someone who knows the operation.

### References

- [Remotion — The fundamentals](https://www.remotion.dev/docs/the-fundamentals)
- [Remotion — Render your video](https://www.remotion.dev/docs/render)
- [Remotion — Video formats](https://www.remotion.dev/docs/miscellaneous/video-formats)
- [Remotion — Parameterized videos](https://www.remotion.dev/docs/parameterized-rendering)
- [Remotion — Prompting videos with coding agents](https://www.remotion.dev/docs/ai/coding-agents)
- [Remotion — Agent Skills](https://www.remotion.dev/docs/ai/skills)
- [Remotion — License](https://www.remotion.dev/license)

Sources consulted on October 9, 2026.
