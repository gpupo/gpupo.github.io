# ¿Para qué voy a instalar otro servicio si ya tengo PostgreSQL?

Published: 2026-10-26
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/solo-postgres-hasta-que-deja-de-bastar/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/postgresql-primeiro-outro-servico-quando-houver-um-motivo/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-15
Tags: PostgreSQL, Arquitectura, Base de datos, Homelab, Ingeniería de software

---

Cada vez que se me ocurre instalar otro servicio en mi *homelab*, procuro acordarme de quién va a tener que averiguar por qué ha dejado de funcionar.

El departamento de operaciones soy yo.

También me toca configurarlo, hacerle sitio en el disco, gestionar las credenciales y ocuparme de las actualizaciones, la supervisión y las copias de seguridad. Así que, antes de instalar Elasticsearch, Pinecone, Redis, MongoDB o Kafka, me pregunto si puedo apañarme con el PostgreSQL que ya tengo en casa.

Me gusta cómo suena `Postgres-only`. Eso sí, con Redis y ClickHouse en casa, me cuesta un poco defender lo de «only».

Con PostgreSQL puedo buscar texto, guardar documentos JSON, trabajar con vectores, particionar tablas y comunicar procesos entre sí. Que dos productos permitan hacer algo parecido me dice más bien poco sobre cómo se van a comportar con mis datos y mis consultas.

Por eso empiezo por PostgreSQL y, si me basta, ahí me quedo.

En el caso de las noticias que leo por RSS, me bastó con añadir una tabla. En el de los vídeos, preferí guardar parte de los datos fuera. Y con Langfuse, la decisión ya venía tomada.

<figure class="editorial-photo">
  <img src="/assets/images/postgres-only-arquitetura-modular-editorial.webp" alt="Un cilindro iluminado en el centro de una estructura modular sobre un plano. Unas flechas azules lo conectan con cinco módulos." width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>Cada módulo que añado al esquema es otro componente del que me tengo que ocupar.</figcaption>
</figure>

## Qué pasa con el resumen cuando Miniflux borra la noticia

En junio de 2026 trabajaba en una automatización que lee las noticias de mis canales RSS en Miniflux y las resume con IA.

De cada noticia quería guardar el resumen en el idioma original y su traducción.

Dos textos. Parece mentira lo que puede uno complicarse la vida para guardar dos textos.

Podía crear otra base de datos para los resúmenes, meterlos en el HTML de la propia noticia o montar un sistema de almacenamiento para todo lo que produjera la automatización.

Miniflux ya guardaba las noticias en la tabla `entries` de PostgreSQL.

¿Y si guardaba los resúmenes en la misma base de datos?

Creé una tabla para los dos textos sin tocar las de Miniflux.

```sql
CREATE TABLE entries_summaries (
    entry_id bigint PRIMARY KEY
        REFERENCES entries(id) ON DELETE CASCADE,
    summary_original text,
    summary_translation text,
    created_at timestamptz DEFAULT now()
);
```

Lo que más me gusta de esta solución es que apenas necesita explicación.

La automatización guarda los dos textos en una fila. Para preparar el boletín, la aplicación los recupera junto con la noticia mediante un `JOIN`. Cuando Miniflux borra la noticia, PostgreSQL borra también la fila con los dos textos.

Me ahorré escribir una rutina para cuadrar los identificadores de un sistema con los del otro. Y, si tengo que restaurar una copia de seguridad, la noticia y el resumen van juntos.

Para mantener ese vínculo entre la noticia y su resumen me bastó una clave foránea con `ON DELETE CASCADE`.

Eso sí, he añadido una tabla a la base de datos de una aplicación ajena. La mía depende de `entries(id)` y nadie en Miniflux me garantiza que mi extensión vaya a funcionar con la siguiente versión.

Cada vez que actualizo Miniflux, me toca comprobarlo.

En su día preferí hacer esa comprobación a encargarme de otro servicio y de sus copias de seguridad.

## Dónde guardo el catálogo de vídeos y dónde las transcripciones

En [Video Data Product](/es/tecnologia/como-converti-videos-y-podcasts-en-una-biblioteca-de-investigacion-personal/) organizo y proceso información sobre vídeos.

Aquí era fácil caer en el extremo opuesto. Si PostgreSQL admite documentos JSON y textos largos, ¿por qué no guardarlo todo ahí?

Para decidir qué guardar en cada sitio, me fijé en cómo iba a consultarlo.

En PostgreSQL tengo el catálogo, las colecciones y las valoraciones. Ahí consulto también dónde está cada vídeo y en qué punto del procesamiento se encuentra.

La tabla principal combina las columnas relacionales con dos campos `jsonb` para los metadatos y los estados que varían según el proceso.

También necesitaba buscar los vídeos por el título, el canal o el identificador.

Antes de instalar un buscador aparte, probé con la búsqueda de texto de PostgreSQL. Di más peso al título y al identificador que al nombre del canal.

```sql
search_vector tsvector GENERATED ALWAYS AS (
    setweight(to_tsvector('simple', coalesce(video_id, '')), 'A')
    || setweight(to_tsvector('simple', coalesce(title, '')), 'A')
    || setweight(to_tsvector('simple', coalesce(channel, '')), 'B')
) STORED
```

Creé un índice GIN sobre la columna `search_vector` y ya podía hacer las búsquedas en la misma base de datos que alojaba el catálogo.

Con [`jsonb`](https://www.postgresql.org/docs/current/datatype-json.html) y la [búsqueda de texto completo](https://www.postgresql.org/docs/current/textsearch-controls.html) de PostgreSQL me bastó para las consultas que necesitaba hacer en este proyecto.

Ahora bien, una vez localizado un vídeo, a menudo quiero leer la transcripción entera.

Las transcripciones pueden ocupar bastante, igual que las descripciones y los archivos que genero para el análisis semántico. Por lo general, cuando necesito uno de esos archivos, lo recupero de una pieza.

Esos archivos los guardo en un servicio de almacenamiento de objetos compatible con S3.

En PostgreSQL consulto qué archivos corresponden a cada vídeo y dónde encontrarlos. Puedo borrar la caché local sin perder los originales.

Mantener los dos sistemas me obliga a coordinar las copias de seguridad.

Y si la transcripción que quiero leer no está en la caché, me toca esperar a que se descargue.

En este caso sí me compensó añadir un servicio. Sé qué tengo que conservar y de qué puedo prescindir.

Si mañana pierdo la caché, vuelvo a descargar los archivos. Si pierdo los originales, más me vale tener una buena copia de seguridad.

## ¿Cuánto código cuesta ahorrarse un servicio?

Me divierte descubrir que un programa que conozco de sobra hace algo para lo que se me habría ocurrido instalar otro.

Con PostgreSQL tengo para rato.

Ya he usado `jsonb` para guardar documentos semiestructurados.

En una búsqueda de texto puedo combinar `tsvector`, `tsquery` e índices GIN.

Si quiero buscar vectores por similitud, puedo probar [pgvector](https://github.com/pgvector/pgvector).

Si una tabla crece mucho, puedo estudiar si me conviene el [particionamiento declarativo](https://www.postgresql.org/docs/current/ddl-partitioning.html).

Con esa lista delante, casi parece que puedo ahorrarme el buscador, la base de datos vectorial y cualquier otro servicio que se me ocurra. Luego toca probarlo con mis consultas.

Por defecto, pgvector hace una búsqueda exacta. También ofrece dos tipos de índices para búsquedas aproximadas, HNSW e IVFFlat. Por lo general, construir un índice HNSW lleva más tiempo y consume más memoria que construir uno IVFFlat.

Para elegir, probaría con el volumen de datos y los filtros de la aplicación. Mediría la latencia y compararía los resultados con los de la búsqueda exacta. ¿Qué proporción de los vecinos más cercanos sigo encontrando? Eso es lo que mide el *recall*.

Con las tablas grandes, antes de crear particiones me gustaría saber qué consultas podrían saltarse algunas de ellas. Si aún no sé cómo voy a acceder a los datos, lo único seguro es que tendré particiones que mantener.

Otras veces, antes de medir cuánto tarda una consulta, me interesa saber qué datos seguirán ahí después de un fallo.

Una tabla `UNLOGGED` puede reducir el coste de escritura, pero [no ofrece las mismas garantías de recuperación y replicación](https://www.postgresql.org/about/featurematrix/detail/unlogged-tables/) que una tabla convencional. Para decidir si me serviría en lugar de Redis o Valkey, tendría que saber, entre otras cosas, qué datos puedo permitirme perder.

Con `LISTEN` y `NOTIFY` [un proceso puede avisar a otro](https://www.postgresql.org/docs/current/sql-notify.html) de que ha ocurrido algo. ¿Y si el segundo estaba desconectado cuando llegó el aviso?

Si necesito conservar los eventos para que cada consumidor pueda volver a leerlos por su cuenta, podría guardarlos en una tabla y anotar hasta dónde ha leído cada uno. También podría usar un *broker* de mensajes que ya ofrezca esas garantías.

Si me quedo con la tabla, me ahorro instalar y mantener el *broker*.

¿Y cuánto me va a costar programar y mantener todo eso en mi aplicación?

Con los resúmenes de Miniflux me bastó con definir la tabla. Aquí tendría que resolver también cómo reanudar la lectura después de una interrupción.

Puedo quitar el *broker* del diagrama y acabar con buena parte de su complejidad repartida por el código de la aplicación.

## Cómo acabé instalando ClickHouse

Con el catálogo de vídeos pude elegir qué guardar en cada sitio. Hace poco, en el mismo *homelab*, tuve bastante menos margen.

Quería actualizar [Langfuse](/es/tecnologia/como-usar-langfuse-v4-para-transformar-trazas-en-pruebas-para-la-proxima-version/).

La versión 2 guardaba las trazas en PostgreSQL. Para alojar la versión 3 en mis propios servidores, además de PostgreSQL necesitaba ClickHouse para los eventos analíticos, Redis para las colas y la caché, y almacenamiento de objetos compatible con S3.

Si el equipo de Langfuse me hubiera recomendado instalar ClickHouse para mejorar el rendimiento, habría podido dejarlo para más adelante. Pero la versión 3 lo requería.

En mi instalación, la aplicación web, el *worker*, ClickHouse y Redis pasaron a ejecutarse en el mismo *job*. PostgreSQL y Garage siguieron fuera de él.

Tuve que configurar volúmenes, credenciales y comprobaciones de estado, decidir qué datos debían persistir y seguir un orden concreto para migrarlos.

Justo el trabajo que trato de ahorrarme cada vez que se me ocurre instalar algo.

¿Para qué necesitaba yo ClickHouse?

Según la [guía de migración de Langfuse](https://langfuse.com/self-hosting/upgrade/upgrade-guides/upgrade-v2-to-v3), cuando las tablas llegaban a tener millones de trazas, el equipo se encontraba con cuellos de botella tanto al incorporar datos como al consultarlos. De ahí que eligieran ClickHouse.

El equipo llegó a plantearse un adaptador para que las instalaciones pequeñas pudieran seguir solo con PostgreSQL. Lo descartó por el coste de mantener dos arquitecturas.

Yo no tenía millones de trazas en casa.

Lo que quería era tener Langfuse al día y usar una configuración que el proyecto admitiera.

Para seguir solo con PostgreSQL siempre podía quedarme en la versión 2.

Pero si ni siquiera el equipo de Langfuse estaba dispuesto a mantener dos arquitecturas, ¿qué sentido tenía empeñarme en que la nueva versión funcionase como la anterior?

Preferí actualizar. Así acabé instalando ClickHouse sin tener el problema de rendimiento que había llevado al equipo de Langfuse a elegirlo.

Con la actualización vinieron también Redis y el almacenamiento de objetos compatible con S3.

No me hizo ninguna gracia tener que mantener más servicios. Quedarme en la versión 2 me apetecía aún menos.

## Qué pasa si paro PostgreSQL

¿Me simplifica la vida tener tantas aplicaciones en una misma instancia de PostgreSQL? Depende de lo que me toque hacer ese día.

Si voy a poner en marcha otra aplicación, casi siempre sí.

Conozco PostgreSQL. Ya lo superviso, hago copias de seguridad y sé por dónde empezar a buscar cuando falla. Crear otra base de datos suele llevarme menos trabajo que aprender a instalar y mantener otro producto.

Para hacer una parada de mantenimiento, en cambio, tengo que mirar cuántas aplicaciones dependen de esa instancia.

Puedo asignarle a cada una su propia base de datos y su propio usuario. Así separo los permisos. Si la instancia se cae o se satura, el problema puede afectar a todas a la vez.

También hay un límite a la cantidad de trabajo que le puedo pedir a un solo servidor.

En casa las cargas son pequeñas, los recursos limitados y el departamento de operaciones sigue siendo el mismo.

En esas condiciones suele compensarme tener pocos servicios. Con otras cargas, la cuenta podría salir al revés.

Antes de buscar otro servicio, prefiero averiguar si alguna de las aplicaciones que ya tengo está dejando a las demás sin recursos.

## Primero pruebo con PostgreSQL

Cuando necesito algo nuevo, miro cómo representaría los datos en PostgreSQL, qué consultas tendría que hacer y qué garantías me ofrece si algo falla.

Si encaja, empiezo por ahí.

Luego me fijo en el volumen de datos y en cuánto crece. Vigilo la concurrencia y la latencia de las consultas, y tengo en cuenta qué haría falta para recuperar el servicio. Si me cuesta demasiado cumplir alguno de esos requisitos, vuelvo a estudiar las alternativas.

A veces dos servicios bastan para hacer el trabajo de cinco. Otras veces, empeñarme en hacerlo todo con PostgreSQL me obligaría a escribir buena parte del servicio que me quiero ahorrar.

De poco me sirve contar los logotipos del diagrama de arquitectura.

Lo que quiero poder explicar es para qué está ahí cada servicio y qué trabajo me va a dar.

Me sigue haciendo más gracia `Postgres-only`, pero `Postgres-first` describe mejor lo que hago.

Si mañana Miniflux borra una noticia, PostgreSQL se encargará de borrar el resumen. La próxima actualización de ClickHouse me toca a mí.
