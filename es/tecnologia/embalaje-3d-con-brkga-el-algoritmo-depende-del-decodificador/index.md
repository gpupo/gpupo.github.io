# Embalaje 3D con BRKGA: el algoritmo depende del decodificador

Published: 2023-03-18
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/embalaje-3d-con-brkga-el-algoritmo-depende-del-decodificador/
Language: es-ES
Portuguese original: https://www.gpupo.com/artigos/packingh-biased-random-key-genetic-algorithm-e-o-problema-de-empacotamento-3d/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Algoritmos, Optimización, Logística

---

Elegir una caja para un conjunto de productos parece un problema de volumen: sume el volumen de los artículos y busque un contenedor más grande. Este cálculo es necesario, pero no suficiente.

<figure class="editorial-photo">
  <img src="/assets/images/packingh-biased-random-key-genetic-algorithm-e-o-problema-de-empacotamento-3d/cardboard-box.webp" alt="Una caja de cartón vacía vista desde arriba con las cuatro solapas abiertas." width="1280" height="1012" loading="lazy" decoding="async">
  <figcaption>Una caja de cartón para el envío. ArnoldReinhold / <a href="https://commons.wikimedia.org/wiki/File:Box.agr.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

Una caja puede tener volumen disponible y aún no acomodar un artículo debido a una de sus dimensiones. También es necesario evitar superposiciones, decidir qué rotaciones están permitidas y, en aplicaciones reales, considerar el peso, la estabilidad, la fragilidad y la distribución de la carga.

Los **problema de embalaje tridimensional**, Un algoritmo genético de clave aleatoria sesgada, BRKGA, puede buscar buenas soluciones para ciertas formulaciones de este problema. Sin embargo, no transforma una lista de dimensiones en una respuesta correcta por sí sola.

El componente más importante de esta aplicación es el **decodificador**: la regla que convierte números aleatorios en una disposición geométrica válida.

## Primero, defina qué problema necesita ser resuelto

“Empaquetamiento 3D” describe una familia de problemas. Antes de elegir el algoritmo, es necesario definir al menos:

- si las cajas disponibles tienen dimensiones iguales o diferentes;
- si el objetivo es reducir el número de cajas, los gastos de envío o el espacio vacío;
- si los elementos pueden girarse en todos los ejes;
- si hay un límite de peso por caja;
- si un elemento puede soportar otro;
- si hay restricciones de orientación, fragilidad o separación;
- si todos los elementos necesitan ser cargados;
- si la solución debe ser óptima o simplemente lo suficientemente buena dentro de un límite de tiempo.

Estas variaciones no son detalles de implementación, cambian la representación de la solución, las restricciones y la función objetiva.

El ejemplo de [bin packing de Google OR-Tools](https://developers.google.com/optimization/pack/bin_packing) trata de una formulación unidimensional: los artículos tienen pesos y los contenedores tienen capacidad. En el caso tridimensional, la suma de volúmenes no reemplaza las restricciones geométricas de posición y no superposición.

## Lo que BRKGA hace

Un BRKGA representa a cada individuo en la población como un vector de números reales, normalmente en el rango entre 0 y 1. *teclas aleatorias*.

El algoritmo mantiene una parte de las mejores soluciones, introduce individuos aleatorios y produce descendientes combinando un individuo del grupo de élite con otro individuo. Durante el cruce, es más probable que cada clave provenga del padre de élite; de ahí el término *sesgado*.

Las teclas por sí solas no le indican dónde debe colocarse una caja. El decodificador necesita transformarlas en una solución al problema. En una aplicación de embalaje, puede usar parte de las teclas para ordenar los elementos y otra parte para elegir la orientación o la estrategia de posicionamiento.

El proceso se puede resumir de la siguiente manera:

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

En la obra de José Fernando Gonalalves y Mauricio Resende sobre [BRKGA para el embalaje de contenedores 2D y 3D](https://doi.org/10.1016/j.ijpe.2013.04.019), el método combina el algoritmo genético con una representación de máximos espacios libres y heurística de posicionamiento específico. BRKGA evoluciona el orden de los elementos y parámetros utilizados por estas heurísticas. Por lo tanto, reproducir solo la selección, el cruce y la mutación no reproduce el método presentado en el artículo.

## El decodificador necesita construir soluciones válidas

Considere un cromosoma con dos claves por artículo:

```text
[ordem_1, ordem_2, ..., ordem_n, orientação_1, ..., orientação_n]
```

Una posibilidad de decodificación sería:

1. Ordenar los elementos por las primeras teclas `n`;
2. convertir las otras teclas `n` en orientaciones permitidas;
3. para cada elemento, busque posiciones candidatas en los espacios que aún están libres;
4. rechazar posiciones que excedan la caja o causen superposición;
5. abrir una nueva caja cuando no se encuentre ninguna posición válida;
6. calcular el coste de la solución resultante.

Esto es solo una estructura posible. El resultado depende de la heurística de posicionamiento, la forma en que se actualizan los espacios libres y los criterios utilizados para romper los lazos.

Una función de fitness puede priorizar, en este orden:

1. violaciones de las restricciones;
2. número o coste de las cajas utilizadas;
3. volumen vacío;
4. estabilidad o distribución del peso.

Mezclar todos estos objetivos en una sola suma sin justificar los pesos puede ocultar malas soluciones. Una alternativa es comparar los criterios lexicográficos: una solución inválida nunca supera a una válida; Entre los válidos, el objetivo principal se compara primero y luego los criterios de desempate.

## El volumen es un límite, no una prueba de ajuste

Para los elementos del ejemplo original:

```python
products = [
    {"name": "Alpha", "quantity": 10, "dimensions": (10, 10, 10)},
    {"name": "Bravo", "quantity": 1, "dimensions": (150, 200, 140)},
    {"name": "Charlie", "quantity": 3, "dimensions": (15, 20, 14)},
]
```

el volumen total es `4.222.600` unidades cúbicas. Este valor proporciona un límite inferior para la capacidad requerida, pero no demuestra que una caja dada sostendrá los artículos.

Antes de ejecutar una heurística, es posible rechazar contenedores en los que cualquier artículo no encaja en ninguna rotación permitida:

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

Este código realiza solo dos comprobaciones necesarias. No posiciona los elementos y, por lo tanto, no prueba que todo el conjunto encaje en la caja. La distinción es importante: al agregar el ancho, la profundidad y la altura de todos los elementos tampoco se calcula una “caja ideal”; solo describe una posible disposición en columnas independientes, que puede que ni siquiera corresponda a un embalaje válido.

## Cómo evaluar la respuesta heurística

Una solución devuelta por BRKGA debe incluir más que el nombre de la caja. Para ser verificable, debe informar, para cada artículo:

- la caja elegida;
- posición `(x, y, z)`;
- orientación
- dimensiones después de la rotación.

Con estos datos, un validador independiente puede comprobar límites, superposiciones, peso y otras restricciones. Esta validación no debería depender de la misma función que construyó la solución, porque un error compartido entre la construcción y la verificación podría aceptar una disposición inválida.

También es necesario registrarse:

- valor de la función objetivo;
- tiempo de ejecución;
- semillas aleatorias;
- parámetros de algoritmo;
- mejor solución de límite inferior o de referencia disponible;
- número de ejecuciones llevadas a cabo.

Como BRKGA es estocástico, una sola tanda no caracteriza su rendimiento. Las comparaciones deben usar múltiples semillas y la misma condición de detención. Si no hay prueba de optimalidad, el resultado debe describirse como **la mejor solución encontrada**, No como la caja más pequeña posible.

## Cuándo usar BRKGA

BRKGA tiene sentido cuando el problema tiene una manera eficiente de decodificar claves en soluciones válidas, cuando los métodos exactos no cumplen con el tiempo disponible o cuando las restricciones específicas hacen que la heurística sea más práctica.

Para casos pequeños o decisiones de alto costo, vale la pena comparar la heurística con un modelo exacto o con límites más bajos. Para la producción, también es necesario probar casos límite: artículos más grandes que todos los contenedores, dimensiones iguales, rotaciones prohibidas, exceso de peso y falta de solución.

El algoritmo genético es solo el motor de búsqueda, la calidad de la respuesta sigue dependiendo de la formulación, el decodificador, la validación independiente y la forma en que se mide el experimento.
