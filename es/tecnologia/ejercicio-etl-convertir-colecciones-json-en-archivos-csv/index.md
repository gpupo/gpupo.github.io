# Ejercicio ETL: convertir colecciones JSON en archivos CSV

Published: 2023-06-26
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/ejercicio-etl-convertir-colecciones-json-en-archivos-csv/
Language: es-ES
Portuguese original: https://www.gpupo.com/lessons/desafios-para-estudantes-de-etl/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-07
Tags: Gists, Datos

---

ID de Gist: 7e934be8ddfbe7642a9ce43182f34684

Este ejercicio introductorio toma un archivo JSON con dos colecciones y genera un CSV para cada una. El objetivo no es solo convertir formatos, sino hacer explícitas las tres decisiones de un pequeño proceso ETL:

- **extracción:** cómo se leerá el JSON;
- **transformación:** qué estructuras se aceptan y cómo se definirán las columnas;
- **carga:** dónde se escribirán los CSV y cómo evitar sobrescribirlos.

<figure class="editorial-photo">
  <a href="https://commons.wikimedia.org/wiki/File:Etl-prozess.svg">
    <img src="/assets/images/referencias-wikipedia/etl-processo.svg" alt="Diagrama ETL en tres etapas: sistemas fuente, transformación de datos y sistema de destino, unidos por flechas." width="744" height="337" loading="lazy" decoding="async">
  </a>
  <figcaption>Los tres pasos de ETL: extracción, transformación y carga. Traducción de etiquetas al portugués y ajuste de alineación; el flujo del diagrama original se ha conservado. Autor: JakobVoss, después de Clemens Kynast. <a href="https://commons.wikimedia.org/wiki/File:Etl-prozess.svg">Wikimedia Commons</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.en">CC0</a>. Copia optimizada.</figcaption>
</figure>

Guarda este contenido en `dados.json`:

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

## Antes de programar

Define las reglas del ejercicio. En este caso:

1. la raíz JSON debe ser un objeto;
2. cada clave raíz identifica una colección;
3. cada colección debe ser una lista de objetos;
4. los valores de cada registro deben ser escalares o nulos;
5. una colección vacía genera un archivo vacío, ya que no hay columnas que inferir;
6. un archivo existente no debe sobrescribirse silenciosamente.

Estas reglas son opciones de esta implementación. Otra canalización podría tomar un esquema separado, serializar objetos anidados o permitir la sobreescritura.

## Aplicación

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

Guarda el código como `json_to_csv.py` y ejecuta:

```bash
python json_to_csv.py dados.json saida
```

El directorio `saida` recibirá `pessoas.csv` y `veiculos.csv`.

## Por qué usar `DictWriter`

La primera versión tomaba las claves del primer registro como cabecera y luego escribía `item.values()`. Daba por hecho que todos los objetos tenían los mismos campos en el mismo orden. Bastaba con añadir, quitar o mover un campo para que un valor acabara en la columna equivocada.

`csv.DictWriter` asocia cada valor con el nombre del campo. La función `collect_headers` recorre todos los registros para incluir campos que solo aparecen después del primero. Cuando un registro no contiene una de estas claves, el módulo escribe una celda vacía.

## Casos que el ejercicio debe probar

Una vez que funcione el ejemplo, prueba estos cambios de uno en uno:

- cambiar el orden de los campos en un registro;
- eliminar `cidade` de una persona;
- añadir un campo solo al último vehículo;
- insertar una lista en lugar de un valor escalar;
- dejar una colección vacía;
- ejecutar el programa dos veces en el mismo directorio.

En los tres primeros casos, comprueba que cada valor quede en su columna. En los demás, el programa debe rechazar la lista anidada, generar un archivo vacío para la colección vacía y evitar que se sobrescriban archivos existentes.

## Limitaciones

El CSV es tabular; JSON puede representar árboles. Este ejemplo rechaza listas y objetos dentro de los registros para no decidir silenciosamente cómo aplanarlos. En una canalización real, el esquema de salida, los tipos, la codificación de fechas, el manejo de errores y la política de reprocesamiento deben definirse antes de cargarlos.

Las APIs utilizadas están documentadas en los módulos Python [`json`](https://docs.python.org/3/library/json.html) y [`csv`](https://docs.python.org/3/library/csv.html).
