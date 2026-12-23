# Qwen 3.5 on an RTX 5060 Ti: from minutes to 7.48 seconds

Published: 2026-08-02
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/qwen-3-5-on-an-rtx-5060-ti-from-minutes-to-7-48-seconds/
Language: en
Portuguese original: https://www.gpupo.com/posts/qwen-3-5-rtx-5060-ti-7-48-segundos/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-12-07
Tags: LLMs, Local AI, Benchmarks, Hardware, AI

---

I wanted to find out if Qwen 3.5 9B could go from being just an experiment to being usable for local interaction. In previous runs of my `standard` suite, each run took between 376 and 1,119 seconds. In the most recent round, with an RTX 5060 Ti, the model finished in **7.48 seconds** and passed all three tests with automatic validation.

The most recent round used the model `qwen/qwen3.5-9b` in an OpenAI API-compatible service, identified in the benchmark as **qwen3.5 RTX 5060ti**.

My suite `standard` has five tasks:

- general knowledge;
- compliance with instructions;
- logical reasoning;
- code generation;
- technical summary.

Three tasks have automatic criteria. The other two are recorded for qualitative evaluation. In this text, I compare this result with previous runs and other models, without treating it as a controlled comparison of GPUs.

<figure class="editorial-photo">
  <a href="https://commons.wikimedia.org/wiki/File:Nvidia_GeForce_RTX_5060_Ti_16GB,_PNY_Overclocked_Dual_Fan,_front.jpg">
    <img src="/assets/images/referencias-wikipedia/rtx-5060-ti.jpg" alt="Nvidia GeForce RTX 5060 Ti graphics card from PNY, with two fans and PCIe connector, on a light background." width="1400" height="933" loading="lazy" decoding="async">
  </a>
  <figcaption>A copy of the 16 GB GeForce RTX 5060 Ti, in the PNY version. Reference photo of the hardware, not a record of the machine used in the benchmark. Author: FreeMediaKid!. <a href="https://commons.wikimedia.org/wiki/File:Nvidia_GeForce_RTX_5060_Ti_16GB,_PNY_Overclocked_Dual_Fan,_front.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a>. Optimized copy.</figcaption>
</figure>

## The 7.48 second round

The model processed 271 input tokens and produced 354 response tokens.

| Metric | Result |
|---|---:|
| Total time | **7.48 s** |
| Tests with approved criteria | **3 of 3** |
| Tests with failed criteria | **0** |
| Prompt Tokens | 271 |
| Response Tokens | 354 |

The answers remained objective. The model responded `SIM` in the strict instruction compliance test, correctly solved the logic problem, and produced a working implementation of the Fibonacci sequence.

In the two tests without automatic validation, the answers about Alan Turing and Kubernetes were short and coherent. This does not transform qualitative assessment into automatic approval, but it helps to understand the behavior observed in the round.

## From several minutes to a few seconds

The first `standard` benchmark I logged for Qwen 3.5 9B took **687.92 seconds**, with two passes and one fail. Then, increasing the timeout, the model passed all three criteria, but still took between **376 and 1,119 seconds** and produced thousands of tokens.

Disabling reasoning mode (`thinking`) was the first big jump: **20.73 seconds**, keeping the three passes. Running on the RTX 5060 Ti dropped the time again, now to **7.48 seconds**.

| Configuration | Weather | Approved/failed | Response Tokens |
|---|---:|:---:|---:|
| Qwen 3.5 9B — first round | 687.92 s | 2/1 | 2,325 |
| Qwen 3.5 9B — best previous round with timeout | 376.08 s | 3/0 | 12,293 |
| Qwen 3.5 9B — without `thinking` | 20.73 s | 3/0 | 442 |
| **Qwen 3.5 9B — RTX 5060 Ti** | **7.48 s** | **3/0** | **354** |

Compared to the previous best run of Qwen 9B with timeout, the new run was approximately **50 times faster**. Even against the configuration without `thinking`, which was already much more efficient, it was about **2.8 times faster** and produced approximately 20% fewer response tokens.

## Comparing with other models

This was also the shortest time between `standard` runs with three passes recorded in the benchmark repository.

| Model or configuration | Weather | Approved/failed | Response Tokens |
|---|---:|:---:|---:|
| **Qwen 3.5 9B — RTX 5060 Ti** | **7.48 s** | **3/0** | **354** |
| MiMo v2.5 optimized | 19.62 s | 3/0 | 734 |
| Qwen 3.5 9B without `thinking` | 20.73 s | 3/0 | 442 |
| Gemma 4 12B — best round | 158.21s | 3/0 | 3,096 |
| Qwen 3.5 4B — best round | 190.65 s | 3/0 | 10,005 |

In this cut, Qwen on the RTX 5060 Ti was about **2.6 times faster** than the optimized MiMo v2.5 and **21 times faster** than the best recorded run of the Gemma 4 12B. I'm only comparing runs of the same suite that pass all three automatic criteria.

## The gain came from the complete inference system

The numbers reflect the complete inference system, not just the model. The simultaneous reduction in time and number of tokens reinforces something that I have observed in tests: generation configuration, chat template, reasoning mode and inference server can be as important as the hardware.

Increasing the timeout resolved the completion of the first rounds, but did not resolve efficiency. The model arrived at the correct answer while producing very long chains. The subsequent leap came from more controlled responses and an infrastructure capable of delivering them with low latency.

## What this test does not prove

This is not a controlled GPU benchmark. The rounds took place on different dates, services and configurations. The run ID records the RTX 5060 Ti, but the benchmark still doesn't collect it automatically:

- driver and inference backend;
- quantization;
- VRAM consumption;
- tokens per second;
- latency of the first token;
- electrical power;
- cache state.

The total number of prompt tokens also varies between some rounds, indicating differences in template or tokenization. I can compare the observed experience in each configuration, but not attribute all of the gain solely to the GPU.

A rigorous hardware comparison needs to repeat each round with the same model, quantization, server, template, generation parameters and cache state. It also needs to record throughput, first token latency, memory, and power consumption.

## What remains of this experiment

For my use, completing the suite in **7.48 seconds**, passing all three criteria tests, makes Qwen 3.5 9B viable for local and interactive tasks.

Before comparing GPUs, I would repeat the suite keeping the model, quantization, server, template, generation parameters and cache state constant. It would also record tokens per second, first token latency, memory, and power consumption.

For now, I treat the **7.48 seconds** as an operational result: it shows that this configuration made the Qwen 3.5 9B suitable for local interaction, but it does not prove that the RTX 5060 Ti alone explains all the gain.
