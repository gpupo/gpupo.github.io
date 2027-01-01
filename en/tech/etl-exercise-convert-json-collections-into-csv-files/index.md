# ETL exercise: convert JSON collections into CSV files

Published: 2023-06-26
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/etl-exercise-convert-json-collections-into-csv-files/
Language: en
Portuguese original: https://www.gpupo.com/lessons/desafios-para-estudantes-de-etl/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-12-07
Tags: Gists, Data

---

Gist ID: 7e934be8ddfbe7642a9ce43182f34684

This introductory exercise takes a JSON file with two collections and generates a CSV for each. The goal is not just to convert formats, but to make the three decisions of a small ETL process explicit:

- **extraction:** how the JSON will be read;
- **transformation:** which structures are accepted and how the columns will be defined;
- **load:** where the CSVs will be written and how to avoid overwriting existing files.

<figure class="editorial-photo">
  <a href="https://commons.wikimedia.org/wiki/File:Etl-prozess.svg">
    <img src="/assets/images/referencias-wikipedia/etl-processo.svg" alt="ETL diagram in three stages: source systems, data transformation and target system, joined by arrows." width="744" height="337" loading="lazy" decoding="async">
  </a>
  <figcaption>The three steps of ETL: extraction, transformation and loading. Translation of labels into Portuguese and alignment adjustment; the flow of the original diagram has been preserved. Authorship: JakobVoss, after Clemens Kynast. <a href="https://commons.wikimedia.org/wiki/File:Etl-prozess.svg">Wikimedia Commons</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.en">CC0</a>. Optimized copy.</figcaption>
</figure>

Use this content in `dados.json`:

```json
{
  "pessoas": [
    {
      "nome": "João",
      "idade": 25,
      "cidade": "São Paulo"
    },
    {
      "nome": "Maria",
      "idade": 30,
      "cidade": "Rio de Janeiro"
    },
    {
      "nome": "Carlos",
      "idade": 35,
      "cidade": "Belo Horizonte"
    }
  ],
  "veiculos": [
    {
      "marca": "Toyota",
      "modelo": "Corolla",
      "ano": 2018
    },
    {
      "marca": "Honda",
      "modelo": "Civic",
      "ano": 2020
    },
    {
      "marca": "Volkswagen",
      "modelo": "Golf",
      "ano": 2017
    }
  ]
}
```

## Before programming

Define the exercise contract. In this case:

1. the JSON root must be an object;
2. each root key identifies a collection;
3. each collection must be a list of objects;
4. the values of each record must be scalar or null;
5. an empty collection generates an empty file, as there are no columns to infer;
6. an existing file should not be silently overwritten.

These rules are choices of this implementation. Another pipeline could take a separate schema, serialize nested objects, or allow overwriting.

## Implementation

```python
from __future__ import annotations

import argparse
import csv
import json
import re
from pathlib import Path
from typing import Any


SAFE_DATASET_NAME = re.compile(r"^[A-Za-z0-9_-]+$")
SCALAR_TYPES = (str, int, float, bool, type(None))


def extract(path: Path) -> dict[str, Any]:
    with path.open(encoding="utf-8") as source:
        data = json.load(source)

    if not isinstance(data, dict):
        raise ValueError("A raiz do JSON deve ser um objeto")
    return data


def validate_records(dataset_name: str, value: Any) -> list[dict[str, Any]]:
    if not SAFE_DATASET_NAME.fullmatch(dataset_name):
        raise ValueError(f"Nome de coleção inválido: {dataset_name!r}")
    if not isinstance(value, list):
        raise ValueError(f"{dataset_name!r} deve conter uma lista")

    records: list[dict[str, Any]] = []
    for index, record in enumerate(value):
        if not isinstance(record, dict):
            raise ValueError(
                f"{dataset_name}[{index}] deve ser um objeto"
            )
        for field, field_value in record.items():
            if not isinstance(field, str):
                raise ValueError("Todo nome de campo deve ser uma string")
            if not isinstance(field_value, SCALAR_TYPES):
                raise ValueError(
                    f"{dataset_name}[{index}].{field} contém um valor aninhado"
                )
        records.append(record)
    return records


def collect_headers(records: list[dict[str, Any]]) -> list[str]:
    """Preserva a ordem da primeira ocorrência de cada campo."""
    headers: list[str] = []
    seen: set[str] = set()
    for record in records:
        for field in record:
            if field not in seen:
                seen.add(field)
                headers.append(field)
    return headers


def load_csv(
    output_path: Path,
    records: list[dict[str, Any]],
) -> None:
    headers = collect_headers(records)

    # O modo "x" interrompe a execução se o arquivo já existir.
    with output_path.open("x", encoding="utf-8", newline="") as target:
        if not headers:
            return
        writer = csv.DictWriter(
            target,
            fieldnames=headers,
            extrasaction="raise",
        )
        writer.writeheader()
        writer.writerows(records)


def run(input_path: Path, output_directory: Path) -> None:
    data = extract(input_path)
    output_directory.mkdir(parents=True, exist_ok=True)

    for dataset_name, value in data.items():
        records = validate_records(dataset_name, value)
        output_path = output_directory / f"{dataset_name}.csv"
        load_csv(output_path, records)
        print(f"{output_path}: {len(records)} registro(s)")


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Converte coleções de um JSON em arquivos CSV."
    )
    parser.add_argument("input", type=Path)
    parser.add_argument("output_directory", type=Path)
    return parser.parse_args()


if __name__ == "__main__":
    arguments = parse_args()
    run(arguments.input, arguments.output_directory)
```

Save the code as `json_to_csv.py` and run:

```bash
python json_to_csv.py dados.json saida
```

The directory `saida` will receive `pessoas.csv` and `veiculos.csv`.

## Why use `DictWriter`

The first example of this exercise got the header with the keys from the first record and then wrote `item.values()`. This assumed that all objects had exactly the same fields, in the same order. A missing, additional, or reordered field could shift values to the wrong column.

`csv.DictWriter` associates each value with the field name. The `collect_headers` function cycles through all records to include fields that only appear after the first. When a record does not contain one of these keys, the module writes an empty cell.

## Cases that the exercise should test

Once the example works, try the following changes one at a time:

- change the order of fields in a record;
- remove `cidade` from a person;
- add a field only to the last vehicle;
- insert a list in place of a scalar value;
- leave an empty collection;
- run the program twice in the same directory.

In the first three cases, check that each value lands in the right column. The other tests should produce a clear error for a nested list, an empty file for an empty collection and a refusal to overwrite existing files.

## Limitations

CSV is tabular; JSON can represent trees. This example rejects lists and objects within records so as not to silently decide how to flatten them. In a real pipeline, the output schema, types, date encoding, error handling, and reprocessing policy should be defined before loading.

The APIs used are documented in the Python modules [`json`](https://docs.python.org/3/library/json.html) and [`csv`](https://docs.python.org/3/library/csv.html).
