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

Why did models trained to predict text learn to write code, solve math problems, and draft prose, while predicting video failed to yield a similarly versatile system?

<figure class="editorial-photo">
  <img src="/assets/images/ia-caverna-platao/busto-de-platao.webp" alt="A pale stone head with a full beard and wavy hair against a blue background." width="1000" height="1500" loading="lazy" decoding="async">
  <figcaption>A bust of Plato in the Capitoline Museums in Rome. Marie-Lan Nguyen / <a href="https://commons.wikimedia.org/wiki/File:Plato_Silanion_Musei_Capitolini_MC1377.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/2.5/deed.en">CC BY 2.5</a>. Uncropped WebP copy.</figcaption>
</figure>

Sergey Levine explores this question in the essay [*Language Models in Plato’s Cave*](https://sergeylevine.substack.com/p/language-models-in-platos-cave), published on June 8, 2025. He suggests that language models might pick up patterns of human thought from what people write, without having to learn about the world the way we do.

In the first version of this post, I treated Levine’s hypothesis as an explanation of how LLMs work. I overstated the evidence.

## The hypothesis presented in the essay

Video captures changes in the physical world. Writing records the results of human activity. We explain decisions, write programs, work out proofs, tell stories, and describe problems. Levine suggests that predicting text might let a model learn patterns in those results without going through the experiences that produced them.

In this reading of Plato’s allegory, the world we experience lies outside the cave. What we publish casts shadows on the cave wall. Those shadows are all the model sees.

Levine offers this as a possible explanation for why language models can imitate some skills we express in writing yet struggle to learn new ones by interacting directly with the physical world. The essay offers no experiment that would distinguish this explanation from others.

## The metaphor does not describe the internal mechanism

Saying that a model “reverse engineers human cognition” paints a strong picture, but it does not identify what has been learned within its parameters nor demonstrate equivalence with human mental processes.

The observed behavior is also not enough to answer this question. If a model solves a written problem, we can evaluate the answer, cost, and errors. We cannot conclude from this result alone that the model used the same representation or the same process as a person.

Comparison with video also needs care. “Language model” and “video model” cover different architectures, data, objectives, and evaluations. The performance of specific products does not prove that text is a superior route for every form of learning.

Furthermore, an application can combine text, image, audio, tools, memory and external environments. The boundary between observing text and interacting with the world is not fixed. The argument remains useful as a research question, but it should not become a law about what any system will be able to learn.

## What I’d look for before delegating a task

I look for two kinds of evidence. What have we documented that could guide the model’s answer? How would I know if it got the answer wrong?

Code, documentation, and decision records can help a model propose a change. I can then use tests, types, policies, and code review to see whether the change meets the project’s constraints.

A robot trying to pick up an unfamiliar object needs feedback after each move. And however many product descriptions a model has read, I’d still need compatibility data to say whether a part fits a particular machine.

## A criterion for evaluating projects

Before delegating a task to a model, I would ask four questions:

1. **Representation:** Are the problem and its constraints recorded in accessible text, data or examples?
2. **Feedback:** Is there a test, measurement or person capable of evaluating the result?
3. **Interaction:** Does the task require observing changes in the environment after each action?
4. **Novelty:** Is the system recombining known solutions or does it need to discover a skill that does not appear in the available sources?

The less we’ve documented and the more the task depends on what happens after each action, the less I’d rely on text generation alone. Depending on the risk, I’d add tools, sensors, simulators, or human approval.

In Levine’s metaphor, the danger is mistaking a convincing description of a shadow for evidence of what lies outside the cave.
