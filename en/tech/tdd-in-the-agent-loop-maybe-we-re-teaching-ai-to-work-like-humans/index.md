# TDD in the Agent Loop: Maybe We're Teaching AI to Work Like Humans

Published: 2026-08-11
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/tdd-in-the-agent-loop-maybe-we-re-teaching-ai-to-work-like-humans/
Language: en
Portuguese original: https://www.gpupo.com/posts/tdd-no-loop-do-agente/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: TDD, Agents, AI, Tests, Software engineering

---

I read **“TDD inside the agent loop — theater or actual value?”**, by Birgitta Böckeler, and I was left with a question: how many engineering practices are still good when the person executing the entire process is an agent?

<figure class="editorial-photo">
  <img src="/assets/images/tdd-no-loop-do-agente/test-driven-development.webp" alt="Interlocking cycles connect testing, coding, and refactoring." width="1280" height="751" loading="lazy" decoding="async">
  <figcaption>The test-driven development cycle. Xarawn / <a href="https://commons.wikimedia.org/wiki/File:TDD_Global_Lifecycle.png">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Uncropped WebP copy.</figcaption>
</figure>

This is not a question of whether tests are still necessary. The question is more specific: we need to separate tests as evidence from TDD as a sequence of work.

For one person, writing a test that fails, implementing the bare minimum to make it pass, and refactoring reduces the problem space, shortens feedback, and helps manage uncertainty. When an agent receives the entire specification, writes the test and implementation, and observes the result alone, not all of these benefits are automatically preserved.

## What the experiment actually compared

In [experiment published on Martin Fowler's website](https://martinfowler.com/articles/exploring-gen-ai/tdd-in-the-agent-loop.html), Böckeler prepared three greenfield business logic tasks, in small, medium and large sizes. In five batches, he compared solutions produced twice with TDD instructions and twice without them. One of the batches also included two test-first runs, without the full incremental cycle.

All runs called for at least 80% coverage. Claude Sonnet 4.6 generated the solutions and was also used, in a separate evaluation, to verify that the TDD-driven executions had followed the process. Claude Opus 4.8 compared code, design, and testing without knowing which flow had produced each solution. The author also examined coverage, mutation score, shifts, tool calls and tokens.

The [experiment repository](https://github.com/birgitta410/tdd-comparisons/) holds prompts, results, evaluations, and code. This opening allows you to inspect the material, but does not transform the study into a comprehensive benchmark: some solutions without TDD were reused in the three rounds of the average task, the sample is small and part of the notion of quality was left to a rubric created by the evaluator model itself.

## No clear advantage for TDD emerged

In small and medium tasks, solutions without TDD often occupied the top positions in the evaluation. After the prompt gained a more explicit design review and refactoring step, a TDD solution came first. In the same round, another run with the same prompt came in last.

In the larger task, one solution without TDD came first and the other came last; the two TDD solutions were in the middle. Considering all batches, there were good and bad results in both modes, with slightly worse overall performance for TDD in the Opus evaluation. The mutation scores also did not show a consistent difference in favor of the process.

In this set of tasks, requiring TDD did not produce a discernible improvement.

## The most interesting result appeared on the way

After blindly evaluating the solutions, Opus received session records and attempted to explain the differences. In non-TDD and test-first executions, agents tended to design types, contracts, edge cases, and structure before writing code. In TDD executions, the design emerged from local decisions and was not always revised. The first test could fix the shape of the solution too early.

This is a hypothesis generated from the records, not a demonstrated causal relationship. Still, it exposes a possible tension: the instruction to implement only what is necessary for the next test deliberately limits the view of the problem, while the agent has access to the complete specification from the beginning.

I would avoid concluding that a model can keep the entire problem in its “head”. Available context is not memory reliable. Agents ignore requirements, miss file relationships, and confidently make assumptions. But these flaws are not identical to the human limitations that helped shape TDD. Applying the same ritual requires double-checking whether it combats the right problem.

## Test-first does not make the test independent

A case from the experiment makes this difference concrete. In a TDD run, the test [repeated the logic used by the implementation to calculate the expected value](https://github.com/birgitta410/tdd-comparisons/blob/main/tdd-analysis-01-medium-redo/sol-2026-07-10_16-40-51/tdd-analysis-1783694844961.md#potential-issues--observations). The test had been written first, but it remained self-referential.

The cycle could turn green even if the original understanding was wrong. When the same system produces implementation, expectation and confirmation, it can make two compatible errors.

The red step also loses some of its meaning without an independent review point. Seeing a test fail proves that there was a failure, but not that it failed for the expected reason. An agent may skip a step, preempt code, or accept an error message that doesn't match the behavior it should be specifying.

This does not invalidate test-first when one person writes the scenario or reviews the test before implementation. In this arrangement there is a separation between those who set expectations and those who try to meet them. The experiment questions TDD entirely within the autonomous loop, not all uses of TDD in AI-assisted development.

## Cost has increased, but should not be read as an invoice

The TDD flow also produced larger sessions. The average number of tokens recorded was about 8.5 times that of runs without TDD in the small task, 2.96 times in the medium task, and 4.89 times in the large task.

These factors do not equate to increased financial cost. The metric added cache input, output, reading and writing across all shifts. As the accumulated context is re-read, the same material is counted more than once, and cache reads were added without considering that they cost less than new tokens. The author also did not record cache hits separately.

The data supports a directional conclusion: TDD required more turns and moved more context. It does not support the statement that the bill would be exactly 2.96, 4.89 or 8.5 times greater. Even with this limitation, operational costs matter when the expected improvement does not appear in the results.

## What would I change in the loop

My interpretation is not to remove tests or give unrestricted freedom to the agent. It is to shift the emphasis from the reproduction of the process to the independence of verification.

Rather than assuming that the outcome will be better because the agent ran `red → green → refactor`, I would ask for evidence tied to the risk of the change:

- regression tests that already existed before implementation;
- acceptance scenarios written or approved by a person;
- revised new tests against the specification, not just against the code;
- mutation testing to observe whether the suite detects changes in behavior;
- types, static analysis and executable architectural rules;
- separate review of design and edge cases.

The agent can still use TDD if it helps it. The difference is that the ritual is no longer accepted as evidence. The environment evaluates what was delivered using signals that do not depend solely on the narrative of the session itself.

If I needed to give this emphasis a tentative name, it would be **Verification-Driven Development**. Not as a new methodology or a manifesto, but as a reminder: in a flow with agents, the main question is who or what can counter a plausible and wrong solution.

## What this experiment doesn't answer

The tasks were new, relatively small and focused on business logic. The experiment did not cover an extensive legacy base, concurrency, distributed systems, interfaces, security requirements, or a team maintaining the code over months.

It also did not isolate all variables. The model that judged quality is another LLM, the rubric was not fully defined before the executions and none of the agents followed TDD perfectly. Other templates, prompts, and tasks may produce different results.

Therefore, “TDD is dead” would be a conclusion that the data does not support. The most useful reading is another: a practice created and refined for people should not enter the loop of an agent by inheritance. If it adds instructions, shifts and cost, its contribution needs to show up in comparable assessments.

Maybe we're trying to teach agents to work like humans when the real challenge is building a better way to check a system that doesn't work like us. Testing remains central. What is no longer automatic is the idea that the path to them needs to remain the same.
