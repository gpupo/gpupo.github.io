# 3D packing with BRKGA: the algorithm depends on the decoder

Published: 2023-03-18
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/3d-packing-with-brkga-the-algorithm-depends-on-the-decoder/
Language: en
Portuguese original: https://www.gpupo.com/artigos/packingh-biased-random-key-genetic-algorithm-e-o-problema-de-empacotamento-3d/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Algorithms, Optimization, Logistics

---

Choosing a box for a set of products seems like a volume problem: add up the volume of the items and look for a larger container. This calculation is necessary, but not sufficient.

<figure class="editorial-photo">
  <img src="/assets/images/packingh-biased-random-key-genetic-algorithm-e-o-problema-de-empacotamento-3d/cardboard-box.webp" alt="An empty cardboard box viewed from above with all four flaps open." width="1280" height="1012" loading="lazy" decoding="async">
  <figcaption>A cardboard shipping box. ArnoldReinhold / <a href="https://commons.wikimedia.org/wiki/File:Box.agr.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Uncropped WebP copy.</figcaption>
</figure>

A box can have available volume and still not accommodate an item because of one of its dimensions. It is also necessary to prevent overlaps, decide which rotations are allowed and, in real applications, consider weight, stability, fragility and load distribution.

The **three-dimensional packing problem**, or 3D bin packing, brings together these decisions. A Biased Random-Key Genetic Algorithm, BRKGA, can look for good solutions for certain formulations of this problem. It does not, however, transform a list of dimensions into a correct answer on its own.

The most important component of this application is the **decoder**: the rule that converts random numbers into a valid geometric arrangement.

## First, define what problem needs to be solved

“3D packing” describes a family of problems. Before choosing the algorithm, it is necessary to define at least:

- whether the available boxes have the same or different dimensions;
- if the objective is to reduce the number of boxes, shipping costs or empty space;
- whether items can be rotated on all axes;
- if there is a weight limit per box;
- whether one item can support another;
- if there are orientation restrictions, fragility or separation;
- whether all items need to be loaded;
- whether the solution needs to be optimal or just good enough within a time limit.

These variations are not implementation details. They change the representation of the solution, the constraints and the objective function.

The example of [bin packing from Google OR-Tools](https://developers.google.com/optimization/pack/bin_packing) deals with a one-dimensional formulation: items have weights and containers have capacity. In the three-dimensional case, the sum of volumes does not replace the geometric constraints of position and non-overlap.

## What BRKGA does

A BRKGA represents each individual in the population as a vector of real numbers, normally in the range between 0 and 1. These are the *random keys*.

The algorithm keeps a portion of the best solutions, introduces random individuals, and produces offspring by combining an individual from the elite group with another individual. During crossing, each key is more likely to come from the elite parent; hence the term *biased*.

Keys alone do not tell you where a box should be placed. The decoder needs to transform them into a solution to the problem. In a packing application, it may use part of the keys to sort items and another part to choose orientation or positioning strategy.

The process can be summarized as follows:

```text
gerar população de vetores aleatórios

enquanto o critério de parada não for atingido:
    decodificar cada vetor como uma solução de empacotamento
    verificar as restrições
    calcular o custo de cada solução
    preservar a elite
    gerar mutantes aleatórios
    cruzar indivíduos de elite e não elite com viés para a elite
    formar a próxima população

retornar a melhor solução válida encontrada
```

In the work by José Fernando Gonçalves and Mauricio Resende on [BRKGA for 2D and 3D bin packing](https://doi.org/10.1016/j.ijpe.2013.04.019), the method combines the genetic algorithm with a representation of maximum free spaces and specific positioning heuristics. BRKGA evolves the order of items and parameters used by these heuristics. Therefore, reproducing only selection, crossover and mutation does not reproduce the method presented in the article.

## The decoder needs to construct valid solutions

Consider a chromosome with two keys per item:

```text
[ordem_1, ordem_2, ..., ordem_n, orientação_1, ..., orientação_n]
```

One decoding possibility would be:

1. Sort the items by the first keys `n`;
2. convert the other `n` keys into allowed orientations;
3. for each item, look for candidate positions in the spaces that are still free;
4. reject positions that exceed the box or cause overlap;
5. open a new box when no valid position is found;
6. calculate the cost of the resulting solution.

This is just one possible structure. The result depends on the positioning heuristic, the way free spaces are updated and the criteria used to break ties.

A fitness function can prioritize, in this order:

1. violations of restrictions;
2. number or cost of boxes used;
3. empty volume;
4. stability or weight distribution.

Mixing all these objectives into one sum without justifying the weights can hide bad solutions. An alternative is to compare the criteria lexicographically: an invalid solution never surpasses a valid one; Among the valid ones, the main objective is compared first and then the tiebreaker criteria.

## Volume is a limit, not a proof of fit

For the items in the original example:

```python
products = [
    {"name": "Alpha", "quantity": 10, "dimensions": (10, 10, 10)},
    {"name": "Bravo", "quantity": 1, "dimensions": (150, 200, 140)},
    {"name": "Charlie", "quantity": 3, "dimensions": (15, 20, 14)},
]
```

the total volume is `4.222.600` cubic units. This value provides a lower limit for the required capacity, but does not demonstrate that a given box will hold the items.

Before even running a heuristic, it is possible to reject containers in which any item does not fit into any allowed rotation:

```python
from itertools import permutations
from math import prod


def orientations(dimensions):
    return set(permutations(dimensions))


def item_fits(item_dimensions, bin_dimensions):
    return any(
        all(item_axis <= bin_axis for item_axis, bin_axis in zip(option, bin_dimensions))
        for option in orientations(item_dimensions)
    )


def precheck(products, bin_dimensions):
    total_volume = sum(
        product["quantity"] * prod(product["dimensions"])
        for product in products
    )
    bin_volume = prod(bin_dimensions)

    dimensions_fit = all(
        item_fits(product["dimensions"], bin_dimensions)
        for product in products
    )

    return {
        "volume_is_sufficient": total_volume <= bin_volume,
        "each_item_fits": dimensions_fit,
    }
```

This code performs only two necessary checks. It does not position the items and therefore does not prove that the entire set fits in the box. The distinction is important: adding the width, depth and height of all items also does not calculate an “ideal box”; it only describes a possible arrangement in independent columns, which may not even correspond to valid packing.

## How to evaluate the heuristic response

A solution returned by BRKGA must include more than the box name. To be verifiable, it must inform, for each item:

- the chosen box;
- position `(x, y, z)`;
- guidance;
- the dimensions after rotation.

With this data, an independent validator can check limits, overlaps, weight and other restrictions. This validation should not depend on the same function that built the solution, because a shared error between construction and verification could accept an invalid arrangement.

It is also necessary to register:

- value of the objective function;
- execution time;
- random seed;
- algorithm parameters;
- best lower limit or reference solution available;
- number of executions carried out.

As BRKGA is stochastic, a single run does not characterize its performance. Comparisons must use multiple seeds and the same stopping condition. If there is no proof of optimality, the result should be described as **the best solution found**, not as the smallest possible box.

## When to use BRKGA

BRKGA makes sense when the problem has an efficient way of decoding keys into valid solutions, when exact methods do not meet the available time, or when specific constraints make heuristics more practical.

For small instances or high-cost decisions, it is worth comparing the heuristic with an exact model or with lower bounds. For production, it is also necessary to test limit cases: items larger than all containers, equal dimensions, prohibited rotations, excess weight and lack of solution.

The genetic algorithm is just the search engine. The quality of the response continues to depend on the formulation, the decoder, the independent validation, and the way the experiment is measured.
