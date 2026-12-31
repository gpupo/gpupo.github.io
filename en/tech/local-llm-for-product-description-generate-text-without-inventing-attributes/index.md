# Local LLM for product description: generate text without inventing attributes

Published: 2024-05-09
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/local-llm-for-product-description-generate-text-without-inventing-attributes/
Language: en
Portuguese original: https://www.gpupo.com/lessons/uso-de-um-llm-pequeno-para-melhoria-de-descricao-de-produto/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Gists, AI, LLMs, Product

---

Gist ID: 4bf43c9e0ab47b6afc845dcb1312eedd

In 2024, I tested a small model run with Ollama to rewrite the description of a cooling fan. The prompt contained name, two characteristics, and compatibility and incompatibility lists. The response added statements that were not in the entry.

<figure class="editorial-photo">
  <img src="/assets/images/uso-de-um-llm-pequeno-para-melhoria-de-descricao-de-produto/computer-fan.webp" alt="Square black cooling fans with grilles and wires on a white background." width="1280" height="720" loading="lazy" decoding="async">
  <figcaption>Examples of 80 mm computer fans. cappie2000 / <a href="https://commons.wikimedia.org/wiki/File:80mm_fan.jpg">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:80mm_fan.jpg#Licensing">public domain</a>. Uncropped WebP copy.</figcaption>
</figure>

The generated result was not preserved in the original post. Therefore, I can record that I observed unsupported information, but not reconstruct what it was or measure the frequency of the problem. This text reviews the design of the experiment, does not compare models.

## The error was not a lack of context

My first note suggested applying RAG as the next step. For this case, this is not the initial fix: the necessary facts were already in the prompt.

[RAG combines generation with retrieval of external documents](https://www.bpstrat.com.br/post/rag-md/). The technique is useful when the system needs to locate information that does not fit or was not provided directly in the request. Lewis et al.'s paper, [*Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks*](https://papers.neurips.cc/paper/2020/hash/6b493230205f780e1bc26945df7481e5-Abstract.html), is a primary reference for this architecture.

Retrieving more text does not guarantee that the answer will be restricted to the sources. In this experiment, the immediate problem was different: a free output was being treated as a publishable description.

## Separate facts from generated text

A safer approach keeps the product data in a controlled structure and asks the model for just one summary suggestion. Compatibility, incompatibility and characteristics are rendered directly from the source, without going through model rewriting.

The example below also requests structured output. Ollama accepts a JSON Schema in the `format` parameter, according to the [`Structured Outputs`](https://docs.ollama.com/capabilities/structured-outputs) documentation.

```python
from __future__ import annotations

import json
import os
from typing import Any

from ollama import Client


FACTS = {
    "product_name": "Khadas 3705 Cooling Fan",
    "features": {
        "high_airflow": "High Airflow",
        "super_quiet": "Super Quiet",
    },
    "compatible_with": [
        "Edge",
        "Edge-V",
        "VIM3",
        "VIM2 v1.4",
        "Edge Heatsink",
        "New VIM Heatsink",
    ],
    "incompatible_with": [
        "VIM1 (all versions)",
        "VIM2 (v1.2 and earlier)",
        "Original VIM Heatsink",
    ],
}

ALLOWED_FACT_IDS = [
    "product_name",
    *[f"feature.{key}" for key in FACTS["features"]],
]

OUTPUT_SCHEMA = {
    "type": "object",
    "properties": {
        "summary_candidate": {"type": "string"},
        "facts_used": {
            "type": "array",
            "items": {"type": "string", "enum": ALLOWED_FACT_IDS},
            "uniqueItems": True,
        },
    },
    "required": ["summary_candidate", "facts_used"],
    "additionalProperties": False,
}


def generate_candidate(client: Client, model: str) -> dict[str, Any]:
    source = {
        "product_name": FACTS["product_name"],
        "features": FACTS["features"],
    }
    prompt = f"""
Crie uma frase curta em português para apresentar o produto.

Regras:
- use somente os fatos presentes em SOURCE;
- não acrescente benefícios, materiais, desempenho ou casos de uso;
- não mencione compatibilidade: ela será renderizada separadamente;
- liste em facts_used os identificadores que sustentam a frase;
- responda conforme OUTPUT_SCHEMA.

SOURCE:
{json.dumps(source, ensure_ascii=False, indent=2)}

OUTPUT_SCHEMA:
{json.dumps(OUTPUT_SCHEMA, ensure_ascii=False, indent=2)}
""".strip()

    response = client.chat(
        model=model,
        messages=[{"role": "user", "content": prompt}],
        format=OUTPUT_SCHEMA,
        options={"temperature": 0},
    )
    return json.loads(response.message.content)


def validate_candidate(candidate: dict[str, Any]) -> None:
    if set(candidate) != {"summary_candidate", "facts_used"}:
        raise ValueError("A resposta contém campos inesperados")
    if not isinstance(candidate["summary_candidate"], str):
        raise ValueError("summary_candidate deve ser uma string")

    facts_used = candidate["facts_used"]
    if not isinstance(facts_used, list):
        raise ValueError("facts_used deve ser uma lista")
    unknown = set(facts_used) - set(ALLOWED_FACT_IDS)
    if unknown:
        raise ValueError(f"Fatos desconhecidos: {sorted(unknown)}")


def render_verified_fields() -> str:
    features = "\n".join(
        f"- {feature}" for feature in FACTS["features"].values()
    )
    compatible = "\n".join(
        f"- {item}" for item in FACTS["compatible_with"]
    )
    incompatible = "\n".join(
        f"- {item}" for item in FACTS["incompatible_with"]
    )
    return f"""Características:
{features}

Compatível com:
{compatible}

Incompatível com:
{incompatible}"""


def main() -> None:
    model = os.environ.get("OLLAMA_MODEL")
    if not model:
        raise RuntimeError("Defina OLLAMA_MODEL com um modelo já instalado")

    client = Client(
        host=os.environ.get("OLLAMA_HOST", "http://localhost:11434"),
        timeout=30.0,
    )
    candidate = generate_candidate(client, model)
    validate_candidate(candidate)

    print("CANDIDATO — REVISÃO HUMANA OBRIGATÓRIA")
    print(candidate["summary_candidate"])
    print()
    print(render_verified_fields())


if __name__ == "__main__":
    main()
```

To run, install the client, choose a model available on your machine and start Ollama:

```bash
python -m pip install ollama
export OLLAMA_MODEL='nome-do-modelo-instalado'
python product_description.py
```

The code does not fix a model because available names, versions, and hardware requirements change. The official [`ollama-python`](https://github.com/ollama/ollama-python) repository documents the client and states that Ollama must be installed and running.

## What this version controls

Critical fields are copied from `FACTS` to the final output. The template cannot change the compatibility and incompatibility lists. The JSON Schema limits the format of the response and `facts_used` makes the claim explicit what facts support the summary.

This improves traceability, but does not prove that the sentence is accurate. A model can produce valid JSON, quote a permitted identifier, and still write a conclusion that the data does not support. Zero temperature reduces variation; is not a guarantee of veracity.

## Validation before publishing

My recommendation for this flow is:

1. preserve the original input and model identification;
2. validate the response structure;
3. render critical attributes directly from the source;
4. compare the summary with the facts presented;
5. disapprove any benefit or specification without evidence;
6. maintain human review before publication;
7. evaluate the system with a set of registered products and criteria.

If facts are scattered across manuals, fact sheets and databases, a retrieval step can be added. In this case, each recovered section must preserve its origin and the evaluation must measure both recovery and generation fidelity.

The learning from the experiment is limited but useful: an LLM can suggest writing; It should not, therefore, become the source of the product’s attributes.
