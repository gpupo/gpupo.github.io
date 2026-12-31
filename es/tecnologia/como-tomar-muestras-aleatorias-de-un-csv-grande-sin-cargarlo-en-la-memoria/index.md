# Cómo tomar muestras aleatorias de un CSV grande sin cargarlo en la memoria

Published: 2023-06-14
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/como-tomar-muestras-aleatorias-de-un-csv-grande-sin-cargarlo-en-la-memoria/
Language: es-ES
Portuguese original: https://www.gpupo.com/lessons/quando-voce-tem-um-arquivo-csv-muito-grande-e-que-gostaria-de-uma-amostragem-de-linhas-aleatorias-esse-script-pode-te-ajudar/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Gists, Datos, Python

---

ID de Gist: `33b266be0830f76cd3200866788404df`

El script original comenzó diciendo que ayudaría con un CSV “muy grande” y luego convirtió todo el archivo en una lista. Escogió líneas aleatorias correctamente en muchos casos, pero la estrategia contradijo el problema: el consumo de memoria creció a medida que se completó el archivo.

<figure class="editorial-photo">
  <img src="/assets/images/quando-voce-tem-um-arquivo-csv-muito-grande-e-que-gostaria-de-uma-amostragem-de-linhas-aleatorias-esse-script-pode-te-ajudar/random-sampling.webp" alt="Las líneas conectan cuatro de los doce elementos numerados en una población a una muestra más pequeña." width="618" height="476" loading="lazy" decoding="async">
  <figcaption>Muestreo aleatorio simple. Dan Kernler / <a href="https://commons.wikimedia.org/wiki/File:Simple_random_sampling.PNG">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

Cuando no conocemos el número de registros por adelantado, podemos seleccionar una muestra uniforme sin reemplazo en una sola pasada. Para hacer esto, usamos **muestreo de reservorio**.

## Lo que el algoritmo guarda en la memoria

Para una muestra de tamaño `k`, el algoritmo:

1. Guarda los primeros `k` registros en un reservorio.
2. Para cada registro posterior, elige al azar una posición entre la primera y la actual, ambas incluidas.
3. Si la posición elegida está entre las primeras `k`, sustituye el registro de esa posición del reservorio por el registro actual.
4. Repite los pasos 2 y 3 hasta llegar al final del archivo.

El tiempo aumenta con el número total de registros porque todos necesitan ser leídos. La memoria utilizada para los datos crece con `k`, no el total de CSV. Los registros individuales muy grandes aún pueden consumir memoria relevante.

Jeffrey Vitter describió y analizó algoritmos de muestreo de reservorios para poblaciones cuyo tamaño no se conoce de antemano. El documento incluye algoritmos más eficientes que la forma simple utilizada aquí; Este ejemplo prioriza la legibilidad y los pasos a través de cada registro. ([artículo original “Muestreo aleatorio con un reservorio”](https://doi.org/10.1145/3147.3165))

## Script completo

El programa a continuación:

- trata la primera línea como cabecera por defecto;
- mantiene como máximo `k` registros en el reservorio;
- conserva el orden original de los registros seleccionados;
- permite especificar el delimitador y la codificación;
- acepta una semilla para repetir el muestreo en el mismo entorno;
- no sobrescribe un archivo de salida existente.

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

El código utiliza anotaciones disponibles a partir de Python 3.10. Para versiones anteriores, el tipo `int | None` necesita ser adaptado.

## Cómo ejecutar

Para seleccionar 1000 registros de un CSV con encabezado:

```bash
python3 sample_csv.py source.csv sample.csv 1000
```

Para obtener una muestra reproducible de un archivo delimitado por puntos y comas:

```bash
python3 sample_csv.py source.csv sample.csv 1000 \
  --delimiter ';' \
  --seed 2026
```

La semilla es útil para la depuración y comparación de experimentos. Debido a que la implementación del generador y sus operaciones pueden variar entre versiones, también registrar la versión de Python cuando la reproducción exacta es un requisito. La documentación para el módulo `random` describe el generador como pseudoaleatorio y advierte que no es adecuado para fines criptográficos. ([ `random` documentation](https://docs.python.org/3/library/random.html))

## Por qué abrir con `newline=""`

Un registro CSV puede contener un salto de línea dentro de un campo citado. Contar líneas físicas con `wc -l` o leer el archivo como texto sin formato no produce necesariamente el número de registros.

El módulo `csv` recomienda abrir archivos con `newline=""` para que pueda manejar los saltos de línea por sí mismo. El ejemplo también define la codificación y el delimitador explícitamente. ([documentación oficial para `csv`](https://docs.python.org/3/library/csv.html))

El programa no intenta detectar automáticamente el dialecto. La detección es una heurística y puede ser errónea; cuando se conoce el formato, prefiero recibirlo como configuración.

## ¿Qué significa “aleatorio” en este ejemplo?

Si el generador funciona como se espera, cada registro tiene la misma probabilidad de formar parte de la muestra de tamaño `k`. La unidad de muestreo es el registro.

Si el CSV contiene diez registros de una misma persona, cada uno participa por separado en el sorteo. Una muestra uniforme por registro puede representar mal ciertos períodos, regiones o clases minoritarias. Según la pregunta, puede ser necesario estratificar la población o agrupar los registros por entidad antes del muestreo.

El archivo de origen ya puede contener duplicados, excluir eventos o cubrir solo una parte del proceso. El muestreo de reservorio conserva esos posibles sesgos.

## Validaciones mínimas

Antes de usar la muestra en un análisis, comprobaría:

1. el archivo de salida tiene el encabezado esperado;
2. contiene exactamente `k` registros de datos;
3. los campos con delimitadores, comillas y saltos de línea siguen siendo válidos;
4. el programa devuelve un error si `k` supera el número de registros disponibles;
5. el programa rechaza el uso del mismo archivo como entrada y salida;
6. dos series con la misma semilla y versión producen la misma selección;
7. la unidad de muestreo (registro, persona, solicitud o evento) corresponde a la pregunta del análisis.

La ganancia de esta versión es limitada y verificable: el archivo se recorre una vez y solo la muestra permanece en la memoria. Esto le permite trabajar con entradas más grandes, pero no convierte una muestra aleatoria simple en evidencia representativa para cualquier decisión.
