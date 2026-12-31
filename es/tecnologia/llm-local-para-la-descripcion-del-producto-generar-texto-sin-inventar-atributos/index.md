# LLM local para la descripción del producto: generar texto sin inventar atributos

Published: 2024-05-09
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/llm-local-para-la-descripcion-del-producto-generar-texto-sin-inventar-atributos/
Language: es-ES
Portuguese original: https://www.gpupo.com/lessons/uso-de-um-llm-pequeno-para-melhoria-de-descricao-de-produto/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Gists, AI, LLMs, Producto

---

ID de la lista: 4bf43c9e0ab47b6afc845dcb1312eedd

En 2024, probé una pequeña ejecución de modelo con Ollama para reescribir la descripción de un ventilador de enfriamiento. El mensaje contenía el nombre, dos características y listas de compatibilidad e incompatibilidad. La respuesta agregó declaraciones que no estaban en la entrada.

<figure class="editorial-photo">
  <img src="/assets/images/uso-de-um-llm-pequeno-para-melhoria-de-descricao-de-produto/computer-fan.webp" alt="Ventiladores cuadrados de refrigeración negros con rejillas y cables sobre fondo blanco." width="1280" height="720" loading="lazy" decoding="async">
  <figcaption>Ejemplos de ventiladores de 80 mm para ordenador. cappie2000 / <a href="https://commons.wikimedia.org/wiki/File:80mm_fan.jpg">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:80mm_fan.jpg#Licensing">dominio público</a>. Copia WebP sin recortar.</figcaption>
</figure>

El resultado generado no se conservó en el post original. Por lo tanto, puedo registrar que observé información no soportada, pero no reconstruí lo que era o midí la frecuencia del problema. Este texto revisa el diseño del experimento, no compara modelos.

## El error no fue la falta de contexto

Mi primera nota sugirió aplicar RAG como el siguiente paso. Para este caso, esta no es la solución inicial: los hechos necesarios ya estaban en el acto.

[RAG combina la generación con la recuperación de documentos externos](https://www.bpstrat.com.br/post/rag-md/). La técnica es útil cuando el sistema necesita localizar información que no encaja o no se proporcionó directamente en la solicitud. Lewis et al. [*Generación de recuperación aumentada para tareas de PNL intensivas en conocimiento*](https://papers.neurips.cc/paper/2020/hash/6b493230205f780e1bc26945df7481e5-Abstract.html), Es una referencia principal para esta arquitectura.

Recuperar más texto no garantiza que la respuesta se limite a las fuentes. En este experimento, el problema inmediato fue diferente: una salida libre se estaba tratando como una descripción publicable.

## Separar los hechos del texto generado

Un enfoque más seguro mantiene los datos del producto en una estructura controlada y pide al modelo una sola sugerencia de resumen. La compatibilidad, la incompatibilidad y las características se representan directamente desde la fuente, sin pasar por la reescritura del modelo.

El ejemplo siguiente también solicita una salida estructurada. Ollama acepta un esquema JSON en el `format` según el método de [`Structured Outputs`](https://docs.ollama.com/capabilities/structured-outputs) documentación.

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

Para ejecutar, instale el cliente, elija un modelo disponible en su máquina e inicie Ollama:

```bash
python -m pip install ollama
export OLLAMA_MODEL='nome-do-modelo-instalado'
python product_description.py
```

El código no corrige un modelo porque los nombres, versiones y requisitos de hardware disponibles cambian. [`ollama-python`](https://github.com/ollama/ollama-python) el repositorio documenta el cliente y establece que Ollama debe estar instalado y en ejecución.

## Lo que controla esta versión

Los campos críticos se copian desde `FACTS` hasta la salida final. La plantilla no puede cambiar las listas de compatibilidad e incompatibilidad. El esquema JSON limita el formato de la respuesta y `facts_used` hace explícita la afirmación de qué hechos respaldan el resumen.

Esto mejora la trazabilidad, pero no prueba que la oración sea precisa. Un modelo puede producir JSON válido, citar un identificador permitido y aún así escribir una conclusión que los datos no admiten. La temperatura cero reduce la variación; no es una garantía de veracidad.

## Validación antes de publicar

Mi recomendación para este flujo es:

1. conservar la entrada original y la identificación del modelo;
2. validar la estructura de respuesta;
3. renderizar atributos críticos directamente desde la fuente
4. comparar el resumen con los hechos presentados;
5. desaprobar cualquier beneficio o especificación sin evidencia;
6. mantener la revisión humana antes de la publicación;
7. evaluar el sistema con un conjunto de productos y criterios registrados.

Si los hechos están dispersos en manuales, hojas de datos y bases de datos, se puede agregar un paso de recuperación. En este caso, cada sección recuperada debe preservar su origen y la evaluación debe medir tanto la recuperación como la fidelidad de generación.

El aprendizaje del experimento es limitado pero útil: un LLM puede sugerir la escritura; por lo tanto, no debe convertirse en la fuente de los atributos del producto.
