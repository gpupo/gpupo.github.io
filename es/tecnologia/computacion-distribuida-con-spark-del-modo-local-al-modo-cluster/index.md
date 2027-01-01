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

La división del procesamiento en varias máquinas puede aumentar la capacidad, pero también introduce la coordinación, la transferencia de datos y nuevos modos de fallo. Para conjuntos de datos pequeños, un programa local a menudo termina antes de que un clúster pueda distribuir el trabajo.

<figure class="editorial-photo">
  <img src="/assets/images/computacao-distribuidah-processando-grandes-volumes-de-dados-em-larga-escala/computer-cluster.webp" alt="Los técnicos trabajan en un pasillo entre filas de gabinetes de ordenador conectados." width="800" height="543" loading="lazy" decoding="async">
  <figcaption>Un clúster de ordenadores MEGWARE. MEGWARE Computer GmbH / <a href="https://commons.wikimedia.org/wiki/File:MEGWARE.CLIC.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

La computación distribuida tiene sentido cuando la carga excede de forma recurrente los recursos de una máquina, cuando el tiempo disponible requiere paralelismo o cuando los datos ya están almacenados de forma distribuida. No es automáticamente sinónimo de velocidad, disponibilidad o procesamiento en tiempo real.

Apache Spark ayuda a hacer visibles estas diferencias porque el mismo programa puede ejecutarse en una máquina o usar ejecutores distribuidos en un clúster.

## Qué cambia cuando se distribuye el trabajo

En una aplicación de Spark, el **driver** coordina el trabajo y los **executors** ejecutan las tareas. En un clúster, Kubernetes, YARN o el gestor integrado de Spark en modo standalone asignan los recursos para estos procesos. La [documentación de arquitectura][1] explica cómo envía el driver el código y las tareas a los ejecutores.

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
* repetir tareas después de fallos;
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

La primera versión de este artículo importó `SparkContex`, un nombre que no existe, y luego usó `SparkContext`. El ejemplo también fijaba el valor de master en `local`, a pesar de presentarlo como una demostración de un clúster.

El nuevo código deja la elección del entorno a `spark-submit`.

## Primero en modo local

Para validar el programa usando los propios núcleos de la máquina:

```bash
spark-submit --master 'local[*]' word_count.py
```

`local[*]` permite el paralelismo local, pero sigue utilizando una sola máquina. Es útil para el desarrollo y para cargas que caben en ese host. No valida redes, almacenamiento compartido, permisos de clúster, pérdida de ejecutores o escalado.

Este límite debe hacerse explícito: la ejecución de una biblioteca distribuida en modo local no transforma la prueba en un experimento de computación distribuida.

## Luego en un cluster

En el clúster, el mismo programa debe enviarse al administrador elegido. Además de la dirección del master, hay decisiones que el ejemplo local no cubre:

* dónde se almacenan los archivos que coinciden con `dados/*.txt`;
* cómo acceden todos los ejecutores a la entrada;
* cuántas particiones se crearán;
* cuánta CPU y memoria recibe cada ejecutor;
* dónde se guardarán los registros y los resultados;
* cómo se distribuyen las credenciales;
* qué ocurre si falla el driver o un ejecutor.

La [guía de clústeres de Spark][1] describe los gestores compatibles y el ciclo de asignación de los ejecutores. El comando exacto depende del entorno. Copiar un `--master` sin explicar el almacenamiento, la red y las credenciales produce una configuración que parece distribuida pero puede no ser operable.

## La tolerancia a fallos tiene condiciones

Spark puede recalcular particiones perdidas de un RDD a partir de las transformaciones que las originaron, como se documenta en la [guía de RDD][2]. Esto no significa que cualquier fallo será transparente.

Existen diferentes situaciones:

* una tarea puede repetirse después de la pérdida de un ejecutor;
* si el driver se detiene, puede terminar la aplicación;
* es posible que la fuente no permita volver a leer los datos;
* repetir una escritura en un sistema externo puede producir efectos duplicados;
* los datos que solo se conservan fuera del proceso reproducible pueden perderse;
* un clúster sin capacidad disponible puede no estar disponible incluso con reintento automático.

Las garantías dependen de la fuente, operación, destino y configuración de recuperación. “Distribuido” describe dónde ocurre el trabajo; “tolerante a fallos” describe cómo reacciona el sistema a fallos específicos.

## Streaming no significa tiempo real

Structured Streaming permite manejar entradas continuas con las API de DataFrame. De forma predeterminada, Spark procesa estos datos en microlotes. La frecuencia depende del desencadenador, el volumen, la capacidad del clúster y el tiempo para cada lote.

[La documentación de Structured Streaming][3] distingue las fuentes que permiten recuperar los offsets de las que solo sirven para hacer pruebas. La fuente de socket, por ejemplo, no garantiza la tolerancia a fallos de extremo a extremo.

Antes de decir que un pipeline funciona «en tiempo real», definiría un objetivo que se pudiera medir.

```text
evento disponible en el origen
        → evento procesado
        → resultado confirmado en el destino
```

Según el margen sea de segundos, minutos u horas, elegiría soluciones distintas. Distribuir el procesamiento puede aumentar la capacidad, pero no determina por sí solo la latencia.

## ¿Cuándo empezaría sin un clúster?
{: id="cuándo-empezaría-sin-el-cluster"}

Mantendría el procesamiento local mientras se cumplan estas condiciones:

* los datos quepan con margen en una máquina;
* el tiempo de ejecución cumpla con la ventana disponible;
* un fallo pueda resolverse repitiendo el trabajo;
* el coste de operar el clúster supere el coste de la carga.

Migraría cuando las mediciones muestren un límite recurrente y haya un límite claro para particionar los datos. Antes de eso, optimizar la lectura, el formato, los filtros y las consultas puede resolver el problema con menos componentes.

El siguiente paso es ejecutar el mismo trabajo con datos representativos y registrar cuánto tarda, qué volumen de datos lee y mueve y cuánta memoria consume. Con esas cifras puedes decidir si distribuir el trabajo resuelve un problema de capacidad o solo añade infraestructura.

[1]: https://spark.apache.org/docs/latest/cluster-overview.html "Resumen del modo clúster: Apache Spark"
[2]: https://spark.apache.org/docs/latest/rdd-programming-guide.html "Guía de programación RDD — Apache Spark"
[3]: https://spark.apache.org/docs/latest/streaming/apis-on-dataframes-and-datasets.html "Guía de programación de streaming estructurado — Apache Spark"
