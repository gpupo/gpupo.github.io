# How to randomly sample a large CSV without loading it into memory

Published: 2023-06-14
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/how-to-randomly-sample-a-large-csv-without-loading-it-into-memory/
Language: en
Portuguese original: https://www.gpupo.com/lessons/quando-voce-tem-um-arquivo-csv-muito-grande-e-que-gostaria-de-uma-amostragem-de-linhas-aleatorias-esse-script-pode-te-ajudar/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Gists, Data, Python

---

Gist ID: `33b266be0830f76cd3200866788404df`

The original script started by saying it would help with a “very large” CSV and then converted the entire file to a list. It picked random lines correctly in many cases, but the strategy contradicted the problem: memory consumption grew as the file was completed.

<figure class="editorial-photo">
  <img src="/assets/images/quando-voce-tem-um-arquivo-csv-muito-grande-e-que-gostaria-de-uma-amostragem-de-linhas-aleatorias-esse-script-pode-te-ajudar/random-sampling.webp" alt="Lines connect four of twelve numbered items in a population to a smaller sample." width="618" height="476" loading="lazy" decoding="async">
  <figcaption>Simple random sampling. Dan Kernler / <a href="https://commons.wikimedia.org/wiki/File:Simple_random_sampling.PNG">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Uncropped WebP copy.</figcaption>
</figure>

When we do not know the number of records in advance, we can select a uniform sample without replacement in a single pass. To do this, we use **reservoir sampling**.

## What the algorithm keeps in memory

For a sample of size `k`, the algorithm:

1. Store the first `k` records in a reservoir.
2. For each subsequent record, pick a position uniformly at random from the first position through the current one, inclusive.
3. If the chosen position is among the first `k`, replace the record at that position in the reservoir with the current record.
4. Repeat steps 2 and 3 until the end of the file.

Time increases with the total number of records because they all need to be read. The memory used for data grows with `k`, not the CSV total. Very large individual records can still consume relevant memory.

Jeffrey Vitter described and analyzed reservoir sampling algorithms for populations whose size is not known in advance. The paper includes more efficient algorithms than the simple form used here; This example prioritizes readability and steps through each record. ([original article “Random Sampling with a Reservoir”](https://doi.org/10.1145/3147.3165))

## Complete script

The program below:

- treats the first line as header by default;
- maintains a maximum of `k` records in the reservoir;
- preserves the original order of selected records;
- allows you to enter delimiter and encoding;
- accept a seed to repeat the draw in the same environment;
- does not overwrite an existing output file.

```python
#!/usr/bin/env python3

from __future__ import annotations

import argparse
import csv
import random
from collections.abc import Iterable
from pathlib import Path

Row = list[str]


def non_negative_integer(value: str) -> int:
    number = int(value)
    if number < 0:
        raise argparse.ArgumentTypeError("o tamanho deve ser não negativo")
    return number


def reservoir_sample(
    rows: Iterable[Row],
    sample_size: int,
    rng: random.Random,
) -> tuple[list[Row], int]:
    reservoir: list[tuple[int, Row]] = []
    total = 0

    for index, row in enumerate(rows):
        total = index + 1

        if index < sample_size:
            reservoir.append((index, row))
            continue

        selected = rng.randrange(index + 1)
        if selected < sample_size:
            reservoir[selected] = (index, row)

    if total < sample_size:
        raise ValueError(
            f"amostra solicitada ({sample_size}) excede os registros ({total})"
        )

    reservoir.sort(key=lambda item: item[0])
    return [row for _, row in reservoir], total


def create_sample(
    input_path: Path,
    output_path: Path,
    sample_size: int,
    *,
    delimiter: str,
    encoding: str,
    seed: int | None,
    has_header: bool,
) -> int:
    if len(delimiter) != 1:
        raise ValueError("o delimitador deve ter exatamente um caractere")

    if input_path.resolve() == output_path.resolve():
        raise ValueError("origem e destino devem ser arquivos diferentes")

    rng = random.Random(seed)

    with input_path.open("r", encoding=encoding, newline="") as source:
        reader = csv.reader(source, delimiter=delimiter, strict=True)
        header = next(reader, None) if has_header else None

        if has_header and header is None:
            raise ValueError("o CSV está vazio e não contém cabeçalho")

        sample, total = reservoir_sample(reader, sample_size, rng)

    with output_path.open("x", encoding=encoding, newline="") as destination:
        writer = csv.writer(destination, delimiter=delimiter)
        if header is not None:
            writer.writerow(header)
        writer.writerows(sample)

    return total


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        description="Seleciona registros de um CSV com reservoir sampling."
    )
    parser.add_argument("input", type=Path, help="CSV de origem")
    parser.add_argument("output", type=Path, help="novo CSV de saída")
    parser.add_argument("sample_size", type=non_negative_integer)
    parser.add_argument("--delimiter", default=",")
    parser.add_argument("--encoding", default="utf-8")
    parser.add_argument("--seed", type=int)
    parser.add_argument(
        "--no-header",
        action="store_true",
        help="trata o primeiro registro como dado, não como cabeçalho",
    )
    return parser


def main() -> None:
    parser = build_parser()
    args = parser.parse_args()

    try:
        total = create_sample(
            args.input,
            args.output,
            args.sample_size,
            delimiter=args.delimiter,
            encoding=args.encoding,
            seed=args.seed,
            has_header=not args.no_header,
        )
    except (OSError, UnicodeError, csv.Error, ValueError) as error:
        parser.exit(1, f"erro: {error}\n")

    print(
        f"Amostra com {args.sample_size} de {total} registros "
        f"gravada em {args.output}"
    )


if __name__ == "__main__":
    main()
```

The code uses annotations available as of Python 3.10. For earlier versions, type `int | None` needs to be adapted.

## How to execute

To select 1,000 records from a CSV with header:

```bash
python3 sample_csv.py source.csv sample.csv 1000
```

To take a reproducible sample from a semicolon-delimited file:

```bash
python3 sample_csv.py source.csv sample.csv 1000 \
  --delimiter ';' \
  --seed 2026
```

The seed is useful for debugging and comparing experiments. Because the implementation of the generator and its operations may vary between versions, also record the Python version when exact reproduction is a requirement. The documentation for the `random` module describes the generator as pseudorandom and warns that it is not suitable for cryptographic purposes. ([`random` documentation](https://docs.python.org/3/library/random.html))

## Why open with `newline=""`

A CSV record can contain a line break within a quoted field. Counting physical lines with `wc -l` or reading the file as plain text does not necessarily produce the number of records.

The `csv` module recommends opening files with `newline=""` so that it can handle line breaks itself. The example also defines encoding and delimiter explicitly. ([official documentation for `csv`](https://docs.python.org/3/library/csv.html))

The program does not attempt to automatically detect the dialect. Detection is a heuristic and can be wrong; when the format is known, I prefer to receive it as configuration.

## What does “random” mean in this example

Assuming the generator works as expected, each record has the same chance of appearing in a sample of size `k`. The sampling unit is a record.

If the CSV contains ten records for one person, each enters the draw separately. A uniform sample of records may underrepresent certain time periods, regions or minority classes. Depending on the question, you may need to stratify the population or group records by entity before sampling.

The source file may already exclude events, contain duplicates or cover only part of the process. Reservoir sampling cannot correct those biases.

## Minimum validations

Before using the sample in an analysis, I would check:

1. the output file has the expected header;
2. the output contains exactly `k` data records;
3. fields with delimiters, quotation marks and line breaks remain valid;
4. the program reports an error if `k` exceeds the number of available records;
5. the program rejects attempts to use the same file for input and output;
6. two runs with the same seed and version produce the same selection;
7. the unit drawn — record, person, request or event — corresponds to the analysis question.

The gain of this version is limited and verifiable: the file is traversed once and only the sample remains in memory. This allows you to work with larger inputs, but does not turn a simple random sample into representative evidence for any decision.
