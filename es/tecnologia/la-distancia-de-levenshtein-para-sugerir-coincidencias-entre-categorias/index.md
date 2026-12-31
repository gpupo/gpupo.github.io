# La distancia de Levenshtein para sugerir coincidencias entre categorías

Published: 2023-06-17
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/la-distancia-de-levenshtein-para-sugerir-coincidencias-entre-categorias/
Language: es-ES
Portuguese original: https://www.gpupo.com/lessons/uso-de-distancia-de-levenshtein-para-calcular-a-similaridade-entre-as-categorias-entre-dois-arquivos-csv/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Gists, Datos

---

ID de la lista: 15d7634f81ced00d26423841bac9efc3

Cuando dos catálogos usan nombres diferentes para categorías similares, la distancia Levenshtein puede ayudarte a clasificar posibles coincidencias. Mide cuántas inserciones, eliminaciones y sustituciones son necesarias para transformar una secuencia en otra.

<figure class="editorial-photo">
  <img src="/assets/images/uso-de-distancia-de-levenshtein-para-calcular-a-similaridade-entre-as-categorias-entre-dois-arquivos-csv/database.webp" alt="Una terminal lista los títulos y precios de las películas en columnas sobre un fondo oscuro." width="968" height="839" loading="lazy" decoding="async">
  <figcaption>Una consulta de ejemplo contra un catálogo de alquiler de películas. BernardoSulzbach / <a href="https://commons.wikimedia.org/wiki/File:DVD_Rental_Query.png">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

Esto produce un **similitud textual**, no una confirmación de equivalencia. “Aceite del motor” y “filtro de aceite” comparten caracteres pero representan diferentes categorías. El resultado de este ejemplo debe entrar en una cola de revisión, nunca se aplicará automáticamente al catálogo.

## El primer problema de script

La versión anterior siempre elegía la categoría con la puntuación más alta y registraba su identificador como resultado. No registraba la puntuación, no comparaba la primera opción con la segunda y no predecía un estado no concluyente. Por lo tanto, incluso se presentaba una mala coincidencia como respuesta.

También había supuestos implícitos sobre la posición de las columnas en los archivos CSV. La revisión a continuación usa nombres de columna, normaliza solo las diferencias tipográficas simples y retiene suficiente evidencia para la revisión.

## Una versión que genera candidatos

El script solo utiliza la librería estándar Python. Los límites mínimos de puntuación y diferencia para la segunda opción son parámetros obligatorios: deben calibrarse con ejemplos ya clasificados en el catálogo, no elegidos por conveniencia.

```python
from __future__ import annotations

import argparse
import csv
import unicodedata
from dataclasses import dataclass
from pathlib import Path


@dataclass(frozen=True)
class Category:
    identifier: str
    breadcrumb: str
    normalized: str


def normalize(value: str) -> str:
    """Normaliza Unicode, caixa e espaços sem remover palavras."""
    value = unicodedata.normalize("NFKC", value).casefold()
    return " ".join(value.split())


def levenshtein_distance(left: str, right: str) -> int:
    """Calcula a distância com memória proporcional à menor string."""
    if len(left) < len(right):
        left, right = right, left

    previous = list(range(len(right) + 1))
    for left_index, left_character in enumerate(left, start=1):
        current = [left_index]
        for right_index, right_character in enumerate(right, start=1):
            insertion = current[right_index - 1] + 1
            deletion = previous[right_index] + 1
            substitution = previous[right_index - 1] + (
                left_character != right_character
            )
            current.append(min(insertion, deletion, substitution))
        previous = current

    return previous[-1]


def similarity(left: str, right: str) -> float:
    """Converte a distância em uma escala de 0 a 1."""
    maximum_length = max(len(left), len(right))
    if maximum_length == 0:
        return 1.0
    return 1 - levenshtein_distance(left, right) / maximum_length


def require_columns(reader: csv.DictReader, columns: set[str]) -> None:
    available = set(reader.fieldnames or [])
    missing = columns - available
    if missing:
        raise ValueError(f"Colunas ausentes: {', '.join(sorted(missing))}")


def load_categories(
    path: Path,
    id_column: str,
    breadcrumb_column: str,
) -> list[Category]:
    with path.open(encoding="utf-8", newline="") as source:
        reader = csv.DictReader(source)
        require_columns(reader, {id_column, breadcrumb_column})

        categories = []
        for line_number, row in enumerate(reader, start=2):
            breadcrumb = row[breadcrumb_column].strip()
            if not breadcrumb:
                raise ValueError(f"Breadcrumb vazio na linha {line_number}")
            categories.append(
                Category(
                    identifier=row[id_column].strip(),
                    breadcrumb=breadcrumb,
                    normalized=normalize(breadcrumb),
                )
            )

    if not categories:
        raise ValueError("O catálogo de referência está vazio")
    return categories


def rank_candidates(
    source_name: str,
    categories: list[Category],
) -> list[tuple[float, Category]]:
    normalized_source = normalize(source_name)
    ranked = [
        (similarity(normalized_source, category.normalized), category)
        for category in categories
    ]
    return sorted(ranked, key=lambda item: item[0], reverse=True)


def process(args: argparse.Namespace) -> None:
    categories = load_categories(
        args.reference,
        args.reference_id_column,
        args.reference_name_column,
    )

    with args.source.open(encoding="utf-8", newline="") as source_file:
        reader = csv.DictReader(source_file)
        require_columns(reader, {args.source_name_column})
        source_fields = list(reader.fieldnames or [])
        extra_fields = [
            "candidate_id",
            "candidate_breadcrumb",
            "candidate_score",
            "runner_up_score",
            "score_margin",
            "status",
        ]
        collisions = set(source_fields) & set(extra_fields)
        if collisions:
            raise ValueError(
                f"A origem já contém colunas de saída: {sorted(collisions)}"
            )

        # O modo "x" evita sobrescrever uma revisão anterior.
        with args.output.open("x", encoding="utf-8", newline="") as output_file:
            writer = csv.DictWriter(
                output_file,
                fieldnames=source_fields + extra_fields,
            )
            writer.writeheader()

            for row in reader:
                source_name = row[args.source_name_column].strip()
                if not source_name:
                    writer.writerow(
                        row
                        | {
                            "candidate_id": "",
                            "candidate_breadcrumb": "",
                            "candidate_score": "",
                            "runner_up_score": "",
                            "score_margin": "",
                            "status": "empty_source",
                        }
                    )
                    continue

                ranked = rank_candidates(source_name, categories)
                best_score, best_category = ranked[0]
                runner_up_score = ranked[1][0] if len(ranked) > 1 else 0.0
                margin = best_score - runner_up_score

                status = "candidate"
                if (
                    best_score < args.minimum_score
                    or margin < args.minimum_margin
                ):
                    status = "review"

                writer.writerow(
                    row
                    | {
                        "candidate_id": best_category.identifier,
                        "candidate_breadcrumb": best_category.breadcrumb,
                        "candidate_score": f"{best_score:.4f}",
                        "runner_up_score": f"{runner_up_score:.4f}",
                        "score_margin": f"{margin:.4f}",
                        "status": status,
                    }
                )


def unit_interval(value: str) -> float:
    number = float(value)
    if not 0 <= number <= 1:
        raise argparse.ArgumentTypeError("use um valor entre 0 e 1")
    return number


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Gera candidatos de categorias para revisão humana."
    )
    parser.add_argument("source", type=Path)
    parser.add_argument("reference", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--source-name-column", required=True)
    parser.add_argument("--reference-id-column", required=True)
    parser.add_argument("--reference-name-column", required=True)
    parser.add_argument("--minimum-score", type=unit_interval, required=True)
    parser.add_argument("--minimum-margin", type=unit_interval, required=True)
    return parser.parse_args()


if __name__ == "__main__":
    process(parse_args())
```

Una posible ejecución, después de calibrar los límites, sería:

```bash
python match_categories.py \
  categorias.csv \
  categorias_referencia.csv \
  resultado.csv \
  --source-name-column categoria \
  --reference-id-column id \
  --reference-name-column breadcrumb \
  --minimum-score 0.80 \
  --minimum-margin 0.10
```

Los valores `0.80` y `0.10` son solo ejemplos de uso de la interfaz. No constituyen límites recomendados para ningún catálogo.

## Cómo interpretar el resultado

`candidate_score` es la similitud calculada por esta implementación, no una probabilidad de éxito. `runner_up_score` muestra la fuerza de la segunda opción y `score_margin`, Un margen pequeño indica ambigüedad incluso cuando la puntuación más alta parece alta.

El estado `candidate` solo significa que el registro ha excedido los límites configurados. La aprobación sigue siendo una decisión de catálogo. Para medir la calidad del proceso, separe un conjunto de pares revisados previamente y calcule cuántas sugerencias correctas e incorrectas produce cada configuración.

## Limitaciones

La comparación considera la ortografía, no el significado de las categorías. Los sinónimos pueden recibir puntuaciones bajas; Las categorías semánticamente distintas pueden tener ortografías similares. Además, comparar cada fuente con todas las categorías de referencia se vuelve costoso a medida que crecen los archivos. Los catálogos grandes requieren un paso anterior de bloqueo por idioma, rama de taxonomía u otros atributos.

El módulo [`csv`](https://docs.python.org/3/library/csv.html) documenta las clases `DictReader` y `DictWriter` La definición histórica de distancia puede ser consultada en el artículo de Vladimir Levenshtein, que se encuentra en el artículo anterior. [*Códigos binarios capaces de corregir deleciones, inserciones y reversiones*](https://www.mathnet.ru/eng/dan31411).
