# The code ran, but the art was bad: what 3DCodeBench reveals about AI and 3D modeling

Published: 2026-08-06
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/the-code-ran-but-the-art-was-bad-what-3dcodebench-reveals-about-ai-and-3d-modeling/
Language: en
Portuguese original: https://www.gpupo.com/artigos/o-codigo-rodou-mas-a-arte-ficou-ruim-3dcodebench/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Artificial intelligence, Language models, AI Agents, Blender, 3D, Benchmarks

---

I was with my son looking at the performance of language models in building 3D objects. As a content creator, I saw an interesting subject there. He looked unenthusiastic about the idea of using artificial intelligence to make 3D art.

<figure class="editorial-photo">
  <img src="/assets/images/o-codigo-rodou-mas-a-arte-ficou-ruim-3dcodebench/utah-teapot.webp" alt="A gray 3D teapot sits on a reflective surface." width="1280" height="847" loading="lazy" decoding="async">
  <figcaption>The Utah teapot, a reference model in computer graphics. Dhatfield / <a href="https://commons.wikimedia.org/wiki/File:Utah_teapot_simple_2.png">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Uncropped WebP copy.</figcaption>
</figure>

So we opened [3DCodeBench](https://www.3dcodebench.com/), a benchmark created by researchers at Google DeepMind, Google Research and the University of Southern California. Among tables, models and metrics, we also saw visually bad examples: overly simplified shapes, disconnected parts and objects that even resembled the reference, but seemed assembled without understanding how their parts should occupy the same space.

His ugly face won an argument.

But the benchmark also helps make the conversation more precise. The question is not just whether an AI can “make 3D art”. The test evaluates whether multimodal models can write Python code for Blender, execute that code, observe errors, and produce reference-like procedural geometry.

This involves programming, visual perception, spatial reasoning and tool use. Art is an even bigger discussion.

## What 3DCodeBench actually measures

In procedural modeling, the object is not just born from a manually manipulated mesh. It is described by rules and code: dimensions, proportions, repetitions, transformations, materials and relationships between parts.

This approach has important advantages. The result can be deterministic, editable and reproducible. Instead of receiving a closed form produced by a neural generator, the artist or developer receives a program that they can change and run again.

[3DCodeBench paper](https://arxiv.org/abs/2606.01057) uses Blender 5.0 as the runtime environment. Given text or a set of reference images, the model needs to generate a Python script that builds the object from scratch. The benchmark brings together 212 categories, including animals, plants, furniture, utensils and architectural fragments.

It's not just stacked cubes. The paper reports a median of 387 lines per reference script and an average of 531. Categories such as birds, crabs, and dragonflies require hundreds of lines of code and more difficult geometric relationships than combining simple primitives.

The project also provides a larger corpus, 3DCodeData, with 12,720 procedural instances, Blender code, GLB objects and 52 thousand renderings at multiple angles. The [benchmark code is available on GitHub](https://github.com/gaoypeng/3dcodebench), along with the tasks and metrics used in the evaluation.

## Executing is not modeling well

The first metric is objective: does the script run in Blender and produce a non-empty mesh?

This question is necessary, but insufficient. A code can run perfectly and produce a fish with floating parts, a structurally strange sink, or a lobster made up of volumes that don't appear to belong to the same body.

Therefore, the benchmark combines different assessments:

- **Execubility:** does the code run in Blender and produce a mesh?
- **Visual similarity:** do the renderings look like the reference images according to SigLIP-2 and DINOv3?
- **Geometric similarity:** is the mesh close to the reference according to Chamfer Distance and Uni3D?
- **Human preference:** which result do people prefer when comparing two alternatives in 3DCodeArena?

This separation explains some of the bad art we saw. The model can know Python, remember Blender API names, and produce a valid scene without understanding anatomy, support, continuity, thickness, or structural alignment well.

In other words: passing the compiler does not mean passing the look.

## The ranking shows different skills

In the public table of *single-shot* results for 3D text, consulted on August 6, 2026, some numbers caught attention:

| Model | Execution in Blender | Human Preference Link |
| --- | ---: | ---: |
| GPT-5.5 | 87.3% | 1167 |
| Gemini 3.1 Pro | 69.3% | 1149 |
| Gemini 3.5 Flash | 41.0% | 1112 |
| Claude Opus 4.7 | 88.1% | 1008 |

The arena's Elo is dynamic and can change with new votes, which is why this table is a portrait, not an eternal ranking.

Still, it shows something important. Claude Opus 4.7 had a slightly higher execution rate than GPT-5.5 in this cutoff, but was well below human preference. Gemini 3.5 Flash executed less than half of the cases in a single attempt, but the results that reached the arena were relatively well evaluated.

The metrics are not measuring the same competence. A talk about code reliability. Another attempts to capture similarity and perceived quality. Comparing execution rate alone would reward models capable of building something, even when that thing is visually weak.

There is also a statistical caution: quality comparisons typically consider cases that were successfully executed. A model may produce few objects, but have good results among survivors. Another can perform almost anything and also expose a larger tail of mediocre geometries.

## Agents fix the code, not necessarily the form

The most useful aspect of the study is that it does not stop at one-shot generation.

In one of the experiments, when the script fails, the model receives the previous code and traceback from Blender. The model gets up to two retries. This cycle increased aggregate executability from approximately 70% to 97%, a gain of more than 27 percentage points.

Most of the improvement came from localized bugs in the Blender 5.0 API. With access to traceback, models can exchange an incompatible call, correct a parameter or adjust a piece of code. It's a familiar scenario for those who work with programming agents: the tool provides objective evidence, and the model uses that evidence to repair the implementation.

The benchmark also placed the models within code agents such as Codex CLI, Claude Code, Gemini CLI and Antigravity. With the autonomy to write the file, run Blender and edit the result, the success rate was close to the ceiling.

But here the decisive difference appears: among the scripts that were already executed, the agent practically did not improve the conditional quality of the forms. In the paper, the average change was just -0.010 in SigLIP-2 visual similarity, +0.001 in Chamfer Distance, and -0.003 in Uni3D similarity.

The agent resolved software errors. He didn't come to understand the object much better.

This result is a good vaccine against superficial demonstrations. Seeing an agent opening Blender, executing commands and ending up with a mesh on the screen is impressive. But the visible activity of automation does not prove that the result has geometric coherence, aesthetic quality or professional usefulness.

## Why some art looks so bad

The authors point to physical plausibility as the main bottleneck after executability. In qualitative examples, models capture basic silhouettes but produce disconnected parts, geometric fragments, and floating primitives.

This makes sense because a 3D object requires relationships that an isolated image can hide.

One leg needs to actually find the seat. A faucet needs to be connected to the tub. The parts of an animal need to work from various angles, not just the view that favors the illusion. Thickness, symmetry and center of mass need to remain coherent when the camera rotates.

The benchmark provides up to four reference views in some experiments. Even so, increasing from one to four images did not bring consistent gains after the first few views. More pixels did not automatically solve the lack of a robust internal model about three-dimensional structure.

There is also a difference between recognizing and building. A model can immediately identify that an image shows a lobster. Building it by code requires decomposing the body into volumes, defining joints, preserving proportions and writing valid operations for Blender. The name of the object fits in one word; its geometry does not.

## Where AI can help a 3D artist

The limitations of the benchmark do not make the technology useless. They help her choose tasks that are compatible with what she knows how to do today.

A system of this type can be useful for:

- create a first editable procedural structure;
- generate parametric variations of an object;
- automate repetitive elements;
- convert a description into a starting point in Blender;
- experiment with proportions before manual refinement;
- produce code that a technical artist can review;
- accelerate prototypes and secondary objects in a scene.

The error starts when “starting point” becomes “work completed” just because the process ended without red messages.

For a creator, the most interesting possibility may not be asking the model to replace authorship. It's using the generated code as intermediate material: something that can be inspected, corrected, parameterized and incorporated into a larger process.

This is different from pressing a button and accepting any mesh that appears.

## The benchmark does not measure entire artwork

It would also be unfair to use 3DCodeBench as a definitive ruling on AI and art.

The test measures the procedural reconstruction of specific categories in Blender. It does not measure artistic intent, originality, narrative, style, art direction, or the relationship of a piece to the rest of a work. The arena records human preferences over generated forms, but does not transform taste and meaning on a full scale.

The reference set itself is born from Infinigen's procedural factories and is curated with agents, validation tools and human review. It's a much more controlled environment than the open work of an artist faced with a new idea.

Therefore, there are two bad conclusions that we should avoid:

1. “Some results were ugly, so AI will never be useful in 3D.”
2. “Almost all scripts ran with agents, so 3D artists will be replaced.”

The benchmark does not support either of them.

## The ugly face continues to be important

In the end, my son's reaction seemed more valuable to me than an automatic acceptance of technology.

AI tools arrive accompanied by a pressure to admire the process: the prompt, the agent opening programs, the code appearing, the rendering ready in a few minutes. Those who first look at the quality of the object may seem resistant, but they are asking an essential question: is it good?

3DCodeBench shows that the models have made significant progress in the measurable part of engineering. They write complex scripts, fix bugs when they receive feedback, and can produce executable objects in a wide variety of categories.

It also shows that there is still a distance between mastering a tool's interface and understanding form, structure and intention.

For me, this is the most interesting part of the conversation between creation and artificial intelligence. The code can run. Automation may end. The benchmark may register success.

And the art can still be bad.

### References

- [3DCodeBench — project page](https://www.3dcodebench.com/)
- [Paper on arXiv: 3DCodeBench: Benchmarking Agentic Procedural 3D Modeling Via Code](https://arxiv.org/abs/2606.01057)
- [Source code and reproduction instructions](https://github.com/gaoypeng/3dcodebench)
- [3DCodeArena and leaderboard](https://www.3dcodebench.com/leaderboard)
