# Computación distribuida con Spark: del modo local al modo clúster

Published: 2023-02-27
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/computacion-distribuida-con-spark-del-modo-local-al-modo-cluster/
Language: es-ES
Portuguese original: https://www.gpupo.com/artigos/computacao-distribuidah-processando-grandes-volumes-de-dados-em-larga-escala/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Datos, Arquitectura, Apache Spark

---

La división del procesamiento en varias máquinas puede aumentar la capacidad, pero también introduce la coordinación, la transferencia de datos y nuevos modos de falla. Para grupos pequeños, un programa local a menudo termina antes de que un clúster pueda distribuir el trabajo.

<figure class="editorial-photo">
  <img src="/assets/images/computacao-distribuidah-processando-grandes-volumes-de-dados-em-larga-escala/computer-cluster.webp" alt="Los técnicos trabajan en un pasillo entre filas de gabinetes de ordenador conectados." width="800" height="543" loading="lazy" decoding="async">
  <figcaption>Un clúster de ordenadores MEMWARE. MEMWARE Computer GmbH / <a href="https://commons.wikimedia.org/wiki/File:MEGWARE.CLIC.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

La computación distribuida tiene sentido cuando la carga excede de forma recurrente los recursos de una máquina, cuando el tiempo disponible requiere paralelismo o cuando los datos ya están almacenados de forma distribuida. No es automáticamente sinónimo de velocidad, disponibilidad o procesamiento en tiempo real.

Apache Spark ayuda a hacer visibles estas diferencias porque el mismo programa puede ejecutarse en una máquina o usar ejecutores distribuidos en un clúster.

## Qué cambia cuando se distribuye el trabajo

Una aplicación Spark tiene un proceso de coordinación, el **conductor**, procesos que ejecutan tareas, la **ejecutores**. En un clúster, un gestor como Kubernetes, YARN o Spark asigna estos procesos. El [documentación de arquitectura][1] describe cómo el conductor envía el código y las tareas a los ejecutores.

```text
                 agenda tarefas
driver ─────────────────────────────────┐
  │                                     │
  │ solicita recursos                   ▼
  ▼                              executors do cluster
cluster manager                 ┌────────┬────────┬────────┐
                                │ part. A│ part. B│ part. C│
                                └────────┴────────┴────────┘
```

El conjunto de datos se divide en particiones. Las operaciones se pueden ejecutar en paralelo siempre que los datos necesarios estén disponibles para cada tarea.

Este diseño añade costes:

* iniciar y coordinar procesos;
* serializar datos y funciones;
* mover datos entre ejecutores;
* registrar los puntos de control y los resultados;
* repetir tareas después de fallas;
* observar la capacidad, las colas y el uso de memoria.

Una arquitectura distribuida necesita justificar estos costes con volumen, tiempo de procesamiento, continuidad o aislamiento operativo.

## Un contador de palabras corregido

En este ejemplo se utiliza la API de PySpark DataFrames:

```python
from pyspark.sql import SparkSession
from pyspark.sql import functions as F


spark = SparkSession.builder.appName("contagem-palavras").getOrCreate()

linhas = spark.read.text("dados/*.txt")

palavras = (
    linhas
    .select(F.explode(F.split(F.col("value"), r"\s+")).alias("palavra"))
    .where(F.col("palavra") != "")
)

contagem = palavras.groupBy("palavra").count().orderBy(F.desc("count"))
contagem.show(20, truncate=False)

spark.stop()
```

La primera versión de este artículo importó `SparkContex`, un nombre que no existe, y luego usó `SparkContext`. El ejemplo también corrigió el maestro como `local`, a pesar de presentarlo como una demostración de un clúster.

El nuevo código deja la elección del entorno a `spark-submit`.

## Primero en modo local

Para validar el programa usando los propios núcleos de la máquina:

```bash
spark-submit --master 'local[*]' word_count.py
```

`local[*]` permite el paralelismo local, pero sigue utilizando una sola máquina. Es útil para el desarrollo y para cargas que caben en ese host. No valida redes, almacenamiento compartido, permisos de clúster, pérdida de ejecutores o escalado.

Este límite debe hacerse explícito: la ejecución de una biblioteca distribuida en modo local no transforma la prueba en un experimento de computación distribuida.

## Luego en un cluster

En el clúster, el mismo programa debe enviarse al administrador elegido. Además de la dirección maestra, hay decisiones que el ejemplo local no cubre:

* donde se almacena el archivo `dados/*.txt`;
* cómo acceden todos los ejecutores a la entrada;
* cuántas particiones se crearán;
* Cuánta CPU y memoria recibe cada ejecutor;
* donde se mantendrán los registros y los resultados;
* cómo se distribuyen las credenciales;
* ¿Qué sucede cuando el conductor o el ejecutor falla?

[Guía del clúster de chispas][1] muestra los administradores y el ciclo de asignación del ejecutor compatibles. El comando exacto depende del entorno. Copiar una `--master` sin explicar el almacenamiento, la red y las credenciales produce una configuración que parece distribuida pero puede no ser operable.

## La tolerancia a fallos tiene condiciones

Spark puede recalcular particiones perdidas de un RDD a partir de las transformaciones que las originaron, como se documenta en el [Guía de RDD][2]. Esto no significa que cualquier fallo será transparente.

Existen diferentes situaciones:

* una tarea puede repetirse después de la pérdida de un ejecutor;
* el conductor puede cerrar y llevar la aplicación con él;
* la fuente no puede permitir la relectura;
* escritura externa puede producir efectos duplicados;
* los datos mantenidos justo fuera de la secuencia reproducible pueden perderse;
* un clúster sin capacidad disponible puede no estar disponible incluso con reintento automático.

Las garantías dependen de la fuente, operación, destino y configuración de recuperación. “Distribuido” describe dónde ocurre el trabajo; “tolerante a fallos” describe cómo reacciona el sistema a fallas específicas.

## Streaming no significa tiempo real

El Streaming estructurado le permite manejar entradas continuas con las API de DataFrame. De forma predeterminada, Spark procesa estos datos en microlotes. La frecuencia depende del desencadenador, el volumen, la capacidad del clúster y el tiempo para cada lote.

[La documentación de Structured Streaming][3] distingue las fuentes que permiten recuperar los offsets de las que solo sirven para hacer pruebas. La fuente de socket, por ejemplo, no garantiza la tolerancia a fallos de extremo a extremo.

Antes de decir que un pipeline funciona «en tiempo real», definiría un objetivo que se pudiera medir.

```text
evento disponible en el origen
        → evento procesado
        → resultado confirmado en el destino
```

Según el margen sea de segundos, minutos u horas, elegiría soluciones distintas. Distribuir el procesamiento puede aumentar la capacidad, pero no determina por sí solo la latencia.

## ¿Cuándo empezaría sin el Cluster?

Seguiría procesando localmente mientras:

* los datos encajan con margen en una máquina;
* el tiempo de ejecución cumple con la ventana disponible;
* un fallo puede resolverse repitiendo el trabajo;
* El costo de operación del clúster excede el costo de la carga.

Migraría cuando las mediciones muestren un límite recurrente y haya un límite claro para particionar los datos. Antes de eso, optimizar la lectura, el formato, los filtros y las consultas puede resolver el problema con menos componentes.

El siguiente paso práctico es ejecutar el mismo trabajo con un conjunto representativo, duración de grabación, lectura de volumen, datos movidos y memoria utilizada. Estos números permiten decidir si la distribución resuelve un límite real o simplemente agrega infraestructura.

[1]: https://spark.apache.org/docs/latest/cluster-overview.html "Resumen del modo clúster: Apache Spark"
[2]: https://spark.apache.org/docs/latest/rdd-programming-guide.html "Guía de programación RDD — Apache Spark"
[3]: https://spark.apache.org/docs/latest/streaming/apis-on-dataframes-and-datasets.html "Guía de programación de streaming estructurado — Apache Spark"
