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

My son and I were looking at 3D objects that language models had built. As a content creator, I could already see a story in it. My son frowned at the idea of using AI to make 3D art.

<figure class="editorial-photo">
  <img src="/assets/images/o-codigo-rodou-mas-a-arte-ficou-ruim-3dcodebench/utah-teapot.webp" alt="A gray 3D teapot sits on a reflective surface." width="1280" height="847" loading="lazy" decoding="async">
  <figcaption>The Utah teapot, a reference model in computer graphics. Dhatfield / <a href="https://commons.wikimedia.org/wiki/File:Utah_teapot_simple_2.png">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Uncropped WebP copy.</figcaption>
</figure>

We opened [3DCodeBench](https://www.3dcodebench.com/), a benchmark from researchers at Google DeepMind, Google Research and the University of Southern California. Some objects looked like the reference at first glance, but parts floated loose as if each had been drawn in isolation.

I was starting to see the point of that frown. How would the benchmark score an object like that?

## What 3DCodeBench measures

In procedural modeling, I can set the seat height of a chair in code and use that value to calculate the length of its legs. When I change the height and rerun the program, the legs adjust with it.

In the [3DCodeBench study](https://arxiv.org/abs/2606.01057), the model gets a description or reference images and writes a Python script to build the object in Blender 5.0. The benchmark covers 212 categories, from utensils to animals. The reference scripts have a median length of 387 lines and a mean of 531.

The project also offers 3DCodeData, with 12,720 instances, Blender code, GLB files and four renders per instance. The [GitHub repository](https://github.com/gaoypeng/3dcodebench) contains the benchmark code and instructions for reproducing the tests.

A fish with detached fins can still pass the first of the four checks.

- **Execution:** does the code run in Blender and produce a nonempty mesh?
- **Visual similarity:** do the renderings look like the reference images according to SigLIP-2 and DINOv3?
- **Geometric similarity:** is the mesh close to the reference according to Chamfer Distance and Uni3D?
- **Human preference:** which result do people prefer when comparing two alternatives in 3DCodeArena?

## What changes when people vote

I checked the single-shot text-to-3D leaderboard on August 6, 2026. These Elo ratings change as people cast new votes.

| Model | Execution in Blender | Human preference (Elo) |
| --- | ---: | ---: |
| GPT-5.5 | 87.3% | 1167 |
| Gemini 3.1 Pro | 69.3% | 1149 |
| Gemini 3.5 Flash | 41.0% | 1112 |
| Claude Opus 4.7 | 88.1% | 1008 |

Claude Opus 4.7 had a slightly higher execution rate than GPT-5.5 and a lower Elo rating. Gemini 3.5 Flash ranked ahead of Claude in the vote even though fewer than half its scripts ran. When I read those ratings, I have to remember that voters can only compare objects the scripts actually produced.

## What improved on a second try

In one experiment, whenever a script failed, the model received its previous code and the Blender traceback. With up to two retries, the overall execution rate rose from 70.2% to 97.4%, a gain of 27.2 percentage points. Many fixes involved calls that were incompatible with the Blender 5.0 API.

In a separate experiment, the researchers used Codex CLI, Claude Code, Gemini CLI and Antigravity to write, run and edit scripts. What happened in cases where the code ran both with and without an agent? The average changes were small. SigLIP-2 visual similarity changed by −0.010, Chamfer distance by +0.001 and Uni3D similarity by −0.003.

## What I’d check once the script runs

I’d turn the chair around. From the front, a leg might look firmly attached to the seat. From the side, I might see a gap. The authors show examples of disconnected parts and report inconsistent gains beyond the first few views when they supplied up to four reference images.

I’d use the generated code to try different proportions and automate repetitive work. Before using the object in a scene, I’d inspect the joints from several angles.

The reference objects come from Infinigen’s procedural generators. Reconstructing them is a narrowly defined task. A vote between two shapes tells me little about artistic intent, style or the part an object plays in a scene.

I thought back to my son’s frown. I’d been following what the program could do. He was already looking at what it had left on the screen. And the art could still look bad.

### References

- [3DCodeBench — project page](https://www.3dcodebench.com/)
- [Paper on arXiv: 3DCodeBench: Benchmarking Agentic Procedural 3D Modeling Via Code](https://arxiv.org/abs/2606.01057)
- [Source code and reproduction instructions](https://github.com/gaoypeng/3dcodebench)
- [3DCodeArena and leaderboard](https://www.3dcodebench.com/leaderboard)
