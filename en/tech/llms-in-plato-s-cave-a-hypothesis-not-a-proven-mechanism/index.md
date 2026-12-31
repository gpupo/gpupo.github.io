# LLMs in Plato's Cave: a hypothesis, not a proven mechanism

Published: 2025-06-22
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/llms-in-plato-s-cave-a-hypothesis-not-a-proven-mechanism/
Language: en
Portuguese original: https://www.gpupo.com/artigos/ia-caverna-platao/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: AI, Philosophy

---

Why have models trained to predict text demonstrated capability in code, math, and writing tasks, while video prediction has not produced the same type of general-purpose system?

<figure class="editorial-photo">
  <img src="/assets/images/ia-caverna-platao/busto-de-platao.webp" alt="A pale stone head with a full beard and wavy hair against a blue background." width="1000" height="1500" loading="lazy" decoding="async">
  <figcaption>A bust of Plato in the Capitoline Museums in Rome. Marie-Lan Nguyen / <a href="https://commons.wikimedia.org/wiki/File:Plato_Silanion_Musei_Capitolini_MC1377.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/2.5/deed.en">CC BY 2.5</a>. Uncropped WebP copy.</figcaption>
</figure>

Sergey Levine explores this question in the essay [*Language Models in Plato’s Cave*](https://sergeylevine.substack.com/p/language-models-in-platos-cave), published on June 8, 2025. The proposed explanation is provocative: instead of learning about the world through the same path used by people, language models could reproduce part of the human cognitive structures present in the texts they produce.

The original text of this post presented this idea as a description of how LLMs work. This went beyond the available evidence. Levine's essay offers a hypothesis and a metaphor; does not demonstrate that models literally reconstruct the human mind.

## The hypothesis presented in the essay

The argument starts with a difference between the data.

Videos record states and changes in the physical world. Texts, on the other hand, record results of human activities: explanations, decisions, programs, proofs, stories, and descriptions of problems. For Levine, predicting text can allow the model to learn regularities from these results without repeating the entire process of experience that led a person to produce them.

Plato's Cave is used as a metaphor. The world and the human experience are outside the cave; published texts are shadows projected on your wall; the model observes these shadows. It can reproduce useful patterns without having direct access to the experiences that gave rise to them.

Levine uses this hypothesis to explain two observations:

- language models can imitate some capabilities expressed in text;
- still have limitations in acquiring new skills directly through interaction with the physical world.

These are the author's conclusions. The essay does not present an experiment that isolates this explanation from other possibilities.

## The metaphor does not describe the internal mechanism

Saying that a model “reverse engineers human cognition” paints a strong picture, but it does not identify what has been learned within its parameters nor demonstrate equivalence with human mental processes.

The observed behavior is also not enough to answer this question. If a model solves a written problem, we can evaluate the answer, cost, and errors. We cannot conclude from this result alone that he used the same representation or the same process as a person.

Comparison with video also needs care. “Language model” and “video model” cover different architectures, data, objectives, and evaluations. The performance of specific products does not prove that text is a superior route for every form of learning.

Furthermore, an application can combine text, image, audio, tools, memory and external environments. The boundary between observing text and interacting with the world is not fixed. The argument remains useful as a research question, but it should not become a law about what any system will be able to learn.

## What the hypothesis helps to decide

My practical interpretation is narrower than the thesis about cognition.

When a task leaves abundant textual traces, a language model can find relevant examples to produce a candidate. Code, documentation, records of decisions, and operational procedures are artifacts that make part of the work observable in training or context.

This does not eliminate validation. A model can reproduce the shape of a solution without respecting design constraints. Testing, types, policies, review, and source data remain necessary to link the response to the real problem.

In tasks that rely on physical interaction or missing information, text alone provides less support. A robot manipulating a new object needs sensors, actions and feedback from the environment. A product description without compatibility data is not correct because the model knows similar descriptions. In these cases, the application needs to obtain evidence outside of generation.

The useful distinction is not “LLM fits” versus “LLM doesn’t.” It's asking where the evidence is that allows us to correct the system.

## A criterion for evaluating projects

Before delegating a task to a model, I would ask four questions:

1. **Representation:** Are the problem and its constraints recorded in accessible text, data or examples?
2. **Return:** is there a test, measurement or person capable of evaluating the result?
3. **Interaction:** does the task require observing changes in the environment after each action?
4. **New:** is the system recombining known solutions or does it need to discover a skill that does not appear in the available sources?

The smaller the representation and the more important the interaction, the less I would rely on text generation alone. I would add tools, sensors, simulators or human approval depending on the effect of the action.

Levine's essay helps formulate this limit. Its value lies less in proving how an LLM thinks and more in remembering that text is a partial record of reality. A system can learn a lot from this record. The risk begins when we confuse a plausible answer about the shadow with evidence of what exists outside the cave.
