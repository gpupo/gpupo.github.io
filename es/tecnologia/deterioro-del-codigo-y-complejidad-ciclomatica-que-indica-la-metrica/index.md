# Deterioro del código y complejidad ciclomática. ¿Qué indica la métrica?

Published: 2023-03-14
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/deterioro-del-codigo-y-complejidad-ciclomatica-que-indica-la-metrica/
Language: es-ES
Portuguese original: https://www.gpupo.com/artigos/code-rot,-complexidade-ciclomatica-e-a-qualidade-de-codigo/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-07
Tags: Ingeniería de software, Calidad, Mantenimiento

---

Un sistema puede seguir funcionando y, al mismo tiempo, volverse progresivamente más difícil de cambiar. Un pequeño cambio requiere leer varios módulos. Una prueba se separa del punto modificado. La regla de negocio aparece duplicada y nadie sabe qué implementación prevalece.

La “podredumbre del código” es una metáfora de este tipo de deterioro. Describe el efecto percibido, pero no solo identifica la causa. Dependencias obsoletas, acoplamiento, falta de pruebas, pérdida de conocimiento, cambios frecuentes y decisiones locales incompatibles pueden producir síntomas similares.

La complejidad ciclomática ayuda a ver una parte del problema: cuántas rutas independientes hay en el flujo de control. No mide toda la calidad del código.

## Qué mide la complejidad ciclomática

Thomas McCabe introdujo la métrica en el artículo de 1976 [A Complexity Measure][1]. Para un gráfico de flujo de control, la formulación utiliza la relación entre bordes, nodos y componentes conectados. En código estructurado, una aproximación común para una función es:

```text
complexidade = 1 + número de pontos de decisão
```

El valor inicial representa la ruta base. Las condiciones y los lazos añaden alternativas al flujo. Los detalles varían entre herramientas e idiomas: expresiones booleanas, comprensiones, manejo de excepciones y `match` pueden recibir recuentos específicos.

Por lo tanto, siempre usaría la misma herramienta para monitorear la evolución de un proyecto, en lugar de comparar números producidos por diferentes analizadores.

<figure class="editorial-photo">
  <a href="https://commons.wikimedia.org/wiki/File:Control_flow_graph_of_function_with_loop_and_an_if_statement.svg">
    <img src="/assets/images/referencias-wikipedia/fluxo-controle.svg" alt="Gráfico de flujo de control con nodos circulares, ramas, un bucle y un enlace desde el nodo final azul al nodo de inicio rojo." width="400" height="500" loading="lazy" decoding="async">
  </a>
  <figcaption>Un gráfico de flujo de control hace visibles los bucles y las ramas. La conexión del nodo final al nodo inicial es un dispositivo de representación utilizado para calcular la complejidad, no una instrucción adicional en el programa. El diseño no corresponde a la función Python presentada a continuación. Autor: JulesH. <a href="https://commons.wikimedia.org/wiki/File:Control_flow_graph_of_function_with_loop_and_an_if_statement.svg">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:Control_flow_graph_of_function_with_loop_and_an_if_statement.svg#Licensing">dominio público</a>. Copia optimizada.</figcaption>
</figure>

## Corregir un ejemplo sencillo

Considere esta función en Python:

```python
def classifica_idade(nome, ano_nascimento, ano_atual):
    idade = ano_atual - ano_nascimento

    if idade >= 18:
        return f"{nome} é maior de idade."

    return f"{nome} é menor de idade."
```

Tiene un punto de decisión: `if`. De acuerdo con la regla utilizada por [Radón][2], La complejidad ciclomática es **2**:

```text
1 caminho básico + 1 decisão = 2
```

El `else` implícito no añade otra decisión. Las llamadas a funciones y las sentencias secuenciales tampoco aumentan el recuento.

La primera versión de este artículo informó de la complejidad 3 para un ejemplo equivalente. El cálculo fue incorrecto.

## Cómo ayudan las métricas con las pruebas

La complejidad 2 indica que hay dos caminos independientes relevantes para el flujo: condición verdadera y condición falsa. Esto proporciona una pista para la prueba:

```python
def test_maior_de_idade():
    assert classifica_idade("Ana", 2000, 2026) == "Ana é maior de idade."


def test_menor_de_idade():
    assert classifica_idade("Leo", 2012, 2026) == "Leo é menor de idade."
```

La ejecución de dos pruebas no prueba automáticamente que la función sea correcta. Todavía hay límites de dominio: año futuro, datos faltantes, fechas de aniversario y valores no válidos. La métrica describe el flujo implementado, no los requisitos que se dejaron fuera del código.

Este es el uso que considero más sólido: la complejidad ayuda a preguntar si se han ejercido rutas de decisión. No reemplaza el análisis de dominio o la cobertura basada en el riesgo.

## Un número alto no determina la decisión

Una función con muchas ramas merece atención, pero el número aislado no le dice si debe dividirse.

Un analizador sintáctico, una máquina de estados o una regla de impuestos pueden tener un flujo complejo porque el dominio es complejo. Extraer cada condición para una función diferente puede reducir la métrica local y aumentar el coste de navegar por el sistema.

Antes de refactorizar, comprobaría:

* con qué frecuencia cambia la sección;
* cuántos defectos aparecen en esta región;
* si las pruebas despejan los caminos importantes;
* cuánto contexto se necesita para revisar un cambio;
* si las decisiones combinan diferentes responsabilidades;
* Si el equipo puede explicar el comportamiento esperado.

La combinación de alta complejidad, cambios frecuentes y fallos recurrentes es una señal más útil que un límite universal aplicado a cada método.

## La complejidad de flujo no es dificultad de lectura

Dos funciones pueden tener la misma complejidad ciclomática y requieren esfuerzos muy diferentes para entender. Los nombres incorrectos, el estado compartido, los efectos secundarios, las llamadas remotas y las reglas dispersas aumentan la carga cognitiva sin necesariamente crear nuevas ramas.

Los [La documentación de SonarQube distingue la complejidad ciclomática de la complejidad cognitiva][3]: el primero cuenta las rutas en el flujo; el segundo intenta representar la dificultad de seguir este flujo. Incluso esta segunda métrica sigue siendo un indicador, no una evaluación completa realizada por aquellos que mantienen el código.

Las líneas por función tampoco resuelven el problema. La antigua recomendación de limitar el código a una “caja” de 80 columnas por 24 líneas mezcla las restricciones históricas de la pantalla con la calidad estructural. El ancho y el tamaño pueden guiar la legibilidad, pero no hay base para tratar 80/24 como una regla de mantenimiento general.

## Un proceso de revisión práctico

Utilizaría métricas para reducir el espacio de investigación:

1. Mide la base con una herramienta apropiada para el idioma.
2. Identificar funciones que combinen alta complejidad y cambios frecuentes.
3. Lee las pruebas, la historia y los incidentes relacionados con estos puntos.
4. Elige un cambio pequeño y reversible.
5. Confirme si el cambio mejoró el tiempo de lectura, cobertura o mantenimiento.
6. Evite reducir el número cuando la refactorización solo cambia la complejidad.

En Python, Radon le permite comenzar desde la línea de comandos:

```bash
radon cc src/ --show-complexity --average
```

El resultado establece una instantánea del código. Para respaldar una decisión, aún debe combinarse con el contexto de cambio, las pruebas y la experiencia de mantenimiento.

## La señal que merece ser monitoreada

La podredumbre del código no ocurre solo porque una función exceda un cierto número, sino porque aparece cuando el sistema pierde la alineación con los cambios que necesita recibir y el coste de comprensión, prueba y operación aumenta.

La complejidad ciclomática le ayuda a encontrar flujos que requieren más rutas de prueba. Si el objetivo es decidir dónde invertir en refactorización, lo combinaría con la frecuencia de cambio, defectos, cobertura y responsabilidad de dominio.

El número debe iniciar una investigación. Cuando se convierte en un objetivo aislado, el equipo aprende a satisfacer la herramienta sin necesariamente hacer que el software sea más fácil de mantener.

[1]: https://doi.org/10.1109/TSE.1976.233837 Una medida de complejidad – Thomas J. McCabe
[2]: https://radon.readthedocs.io/en/stable/intro.html#cyclomatic-complexity "Complejidad Ciclómática - Radón"
[3]: https://docs.sonarsource.com/sonarqube-server/user-guide/code-metrics/metrics-definition "Entender las medidas y métricas — SonarQube"
