# Code rot and cyclomatic complexity: what the metric shows and what it doesn't show

Published: 2023-03-14
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/code-rot-and-cyclomatic-complexity-what-the-metric-shows-and-what-it-doesn-t-show/
Language: en
Portuguese original: https://www.gpupo.com/artigos/code-rot,-complexidade-ciclomatica-e-a-qualidade-de-codigo/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-12-07
Tags: Software Engineering, Quality, Maintainability

---

A system can continue to work and, at the same time, become progressively more difficult to change. A small change requires reading several modules. A test breaks away from the modified point. The business rule appears duplicated and no one knows which implementation prevails.

“Code rot” is a metaphor for this type of deterioration. It describes the perceived effect, but does not alone identify the cause. Outdated dependencies, coupling, lack of testing, lost knowledge, frequent changes, and incompatible local decisions can produce similar symptoms.

Cyclomatic complexity helps look at one part of the problem: how many independent paths there are in the control flow. It does not measure all code quality.

## What does cyclomatic complexity measure

Thomas McCabe introduced the metric in the 1976 article [A Complexity Measure][1]. For a control flow graph, the formulation uses the relationship between edges, nodes and connected components. In structured code, a common approximation for a function is:

```text
complexidade = 1 + número de pontos de decisão
```

The initial value represents the base path. Conditions and ties add alternatives to the flow. Details vary between tools and languages: Boolean expressions, comprehensions, exception handling, and `match` can all receive specific counts.

Therefore, I would always use the same tool to monitor the evolution of a project, instead of comparing numbers produced by different analyzers.

<figure class="editorial-photo">
  <a href="https://commons.wikimedia.org/wiki/File:Control_flow_graph_of_function_with_loop_and_an_if_statement.svg">
    <img src="/assets/images/referencias-wikipedia/fluxo-controle.svg" alt="Control flow graph with circular nodes, branches, a loop and a link from the blue end node to the red start node." width="400" height="500" loading="lazy" decoding="async">
  </a>
  <figcaption>A control flow graph makes loops and branches visible. The connection of the final node to the initial node is a representation device used in calculating complexity, not an additional instruction in the program. The design does not correspond to the Python function presented below. Author: JulesH. <a href="https://commons.wikimedia.org/wiki/File:Control_flow_graph_of_function_with_loop_and_an_if_statement.svg">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:Control_flow_graph_of_function_with_loop_and_an_if_statement.svg#Licensing">public domain</a>. Optimized copy.</figcaption>
</figure>

## Correcting a simple example

Consider this function in Python:

```python
def classifica_idade(nome, ano_nascimento, ano_atual):
    idade = ano_atual - ano_nascimento

    if idade >= 18:
        return f"{nome} é maior de idade."

    return f"{nome} é menor de idade."
```

It has a decision point: `if`. According to the rule used by [Radon][2], the cyclomatic complexity is **2**:

```text
1 caminho básico + 1 decisão = 2
```

The implicit `else` does not add another decision. Function calls and sequential statements also do not increase the count.

The first version of this article reported complexity 3 for an equivalent example. The calculation was wrong.

## How metrics help with testing

Complexity 2 indicates that there are two independent paths relevant to the flow: true condition and false condition. This provides a clue for testing:

```python
def test_maior_de_idade():
    assert classifica_idade("Ana", 2000, 2026) == "Ana é maior de idade."


def test_menor_de_idade():
    assert classifica_idade("Leo", 2012, 2026) == "Leo é menor de idade."
```

Running two tests does not automatically prove that the function is correct. There are still domain limits: future year, missing data, anniversary dates, and invalid values. The metric describes the implemented flow, not the requirements that were left out of the code.

This is the use I consider most solid: complexity helps to ask whether decision paths have been exercised. It does not replace domain analysis or risk-based coverage.

## A high number does not determine the decision

A function with many branches deserves attention, but the isolated number does not tell you whether it should be split.

A parser, a state machine or a tax rule can have complex flow because the domain is complex. Extracting each condition for a different function may reduce the local metric and increase the cost of navigating the system.

Before refactoring I would check:

* how often the section changes;
* how many defects appear in this region;
* if the tests make the important paths clear;
* how much context is needed to review a change;
* if decisions mix different responsibilities;
* whether the team can explain the expected behavior.

The combination of high complexity, frequent changes, and recurring failures is a more useful signal than a universal limit applied to every method.

## Flow complexity is not reading difficulty

Two functions can have the same cyclomatic complexity and require very different efforts to understand. Bad names, shared state, side effects, remote calls, and scattered rules increase cognitive load without necessarily creating new branches.

The [SonarQube documentation distinguishes cyclomatic complexity from cognitive complexity][3]: the former counts paths in the flow; the second tries to represent the difficulty of following this flow. Even this second metric remains an indicator, not a complete assessment made by those who maintain the code.

Lines per function also don't solve the problem. The old recommendation to limit code to a “box” of 80 columns by 24 lines mixes historical screen constraints with structural quality. Width and size can guide readability, but there is no basis for treating 80/24 as a general maintenance rule.

## A practical review process

I would use metrics to reduce the investigation space:

1. Measure the base with a language-appropriate tool.
2. Identify functions that combine high complexity and frequent change.
3. Read tests, history and incidents related to these points.
4. Choose a small, reversible change.
5. Confirm whether the change improved reading, coverage or maintenance time.
6. Avoid reducing the number when refactoring only shifts complexity.

In Python, Radon allows you to start from the command line:

```bash
radon cc src/ --show-complexity --average
```

The result establishes a snapshot of the code. To support a decision, it still needs to be combined with change context, testing and maintenance experience.

## The sign that deserves monitoring

Code rot doesn't happen just because a function exceeds a certain number. It appears when the system loses alignment with the changes it needs to receive and the cost of understanding, testing and operating increases.

Cyclomatic complexity helps you find flows that require more test paths. If the goal is to decide where to invest in refactoring, I would combine it with frequency of change, defects, coverage, and domain responsibility.

The number should initiate an investigation. When it becomes an isolated goal, the team learns to satisfy the tool without necessarily making the software easier to maintain.

[1]: https://doi.org/10.1109/TSE.1976.233837 "A Complexity Measure — Thomas J. McCabe"
[2]: https://radon.readthedocs.io/en/stable/intro.html#cyclomatic-complexity "Cyclomatic Complexity — Radon"
[3]: https://docs.sonarsource.com/sonarqube-server/user-guide/code-metrics/metrics-definition "Understanding measures and metrics — SonarQube"
