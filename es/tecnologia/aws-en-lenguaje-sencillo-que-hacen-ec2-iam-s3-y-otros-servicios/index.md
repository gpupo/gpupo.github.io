# AWS en lenguaje sencillo: qué hacen EC2, IAM, S3 y otros servicios

Published: 2026-08-21
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/aws-en-lenguaje-sencillo-que-hacen-ec2-iam-s3-y-otros-servicios/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/amazon-web-services-in-plain-english/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: AWS, Nube, Infraestructura, Arquitectura de software, Computación en nube

---

Hay una vieja broma sobre AWS que reaparece de vez en cuando en internet. A mí me sigue haciendo gracia.

<figure class="editorial-photo">
  <img src="/assets/images/amazon-web-services-in-plain-english/cloud-storage.webp" alt="Diagrama en inglés que conecta las API públicas con los servidores de cómputo, los grupos de almacenamiento y los servidores de almacenamiento físico en distintas ubicaciones de la nube." width="472" height="436" loading="lazy" decoding="async">
  <figcaption>Un ejemplo de arquitectura de almacenamiento en la nube. Leoinspace / <a href="https://commons.wikimedia.org/wiki/File:Cloud_storage_architecture.png">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

AWS anuncia un servicio llamado **ContainerCache**, **ElastiCast** o **QR72** y por un momento te entra la duda.

> ¿Eso existe de verdad o acaba de inventárselo alguien?

Los tres nombres me los acabo de inventar yo. Lo malo es que podrían existir perfectamente.

Después de tantos años trabajando con infraestructura, nube y arquitectura, me apetecía dejar en el blog mi versión de la broma. **¿Cómo se llamarían los servicios de AWS si el nombre explicara para qué sirven?**

Para consultar la documentación oficial o el catálogo completo tendrás que ir a AWS. Lo que sigue es un pequeño traductor del idioma de AWS al castellano.

## Lo básico para empezar

Estos servicios salen en casi cualquier conversación sobre AWS.

### EC2

Lo llamaría **Servidores virtuales de Amazon**.

Eliges la CPU, la memoria, el disco y el sistema operativo. Arrancas la máquina virtual. Antes de la nube, a eso lo llamábamos **servidor**.

> Necesito un Linux encendido en alguna parte.

EC2.

### IAM

Lo llamaría **Usuarios, permisos y claves de Amazon**.

¿Quién puede entrar? ¿Qué puede hacer? ¿A qué servicio puede acceder cada aplicación? ¿Qué credenciales hay y qué permisos hemos concedido?

> ¿Quién puede pulsar este botón?

IAM. Como casi todo en seguridad, empieza siendo sencillo y puede acabar en una política en JSON que nadie quiere tocar un viernes a las 17:42.

### S3

Lo llamaría **El cubo gigante de archivos de Amazon**.

Aquí guardas imágenes, copias de seguridad, registros, artefactos de compilación, exportaciones, conjuntos de datos, documentos y archivos estáticos. Da la impresión de que, en algún momento, media AWS quiere meter algo en S3 o sacarlo de allí.

> Necesito guardar un archivo y me gustaría ahorrarme la administración de un sistema de archivos.

S3.

### VPC

Lo llamaría **Red privada de Amazon**.

Es tu red virtual dentro de AWS. Con las subredes, las rutas, las puertas de enlace, las direcciones IP y las reglas tienes todos los ingredientes para que cambie tu forma de describir la red. Al principio dices algo así.

> Tengo unas cuantas máquinas en la nube.

Al poco tiempo, la cosa cambia.

> Tengo una arquitectura de red y ahora necesito un diagrama.

Si conoces las redes tradicionales, piensa en conmutadores, segmentos, enrutamiento y cortafuegos, todo definido por software.

### Lambda

Lo llamaría **Amazon, ejecuta esta función por mí**.

Le das a AWS una pequeña función para que la ejecute cuando ocurra algo. Llega un archivo, alguien llama a una API, aparece un mensaje.

> Cuando pase X, ejecuta este código.

Es sencillo hasta que alguien monta una aplicación entera con 137 funciones y 46 disparadores y ya nadie recuerda quién llama a quién.

## Aplicaciones web

En cuanto decides alojar una aplicación en AWS, empiezan a aparecer estos nombres.

### API Gateway

Lo llamaría **La puerta de entrada de Amazon para mi API**.

Se coloca delante de la API. Puede recibir peticiones, gestionar rutas, autenticación, límites y versiones, y reenviar las llamadas a otros componentes.

> Todo lo que llegue a mi API pasa primero por aquí.

### RDS

Lo llamaría **Base de datos SQL de Amazon**.

Quieres PostgreSQL, MySQL u otra base de datos relacional y prefieres que alguien se ocupe de los detalles de la máquina donde se ejecuta.

> Quiero PostgreSQL. También me gustaría dedicar el domingo a algo que no sea actualizar PostgreSQL.

### Route 53

Lo llamaría **DNS de Amazon**.

Es DNS. Dominios, registros, resolución de nombres, comprobaciones de estado y enrutamiento.

El nombre alude al puerto 53 que usa el DNS. Naturalmente, el número de puerto es lo primero que se le pasa por la cabeza a cualquier desarrollador cuando tiene que configurar un dominio.

> Quiero que api.exemplo.com apunte a algún sitio.

Route 53.

### SES

Lo llamaría **Amazon, envía este correo**.

Tu aplicación puede enviar confirmaciones de registro, mensajes para recuperar la contraseña, alertas y notificaciones. Según cómo la montes, también campañas de correo.

> Mi aplicación necesita enviar correos.

### CloudFront

Lo llamaría **La CDN de Amazon**.

AWS distribuye el contenido por distintos puntos de su red para servirlo desde un lugar más cercano al usuario.

> Quiero que este archivo le llegue antes a alguien que está en la otra punta del planeta.

### ElastiCache

Lo llamaría **Caché gestionada de Amazon**.

Redis, Valkey, Memcached y compañía. Te ahorras una consulta a la base de datos cada vez que alguien vuelve a preguntar lo mismo.

> Ya lo he calculado una vez. ¿Puedo guardar el resultado unos minutos?

### DynamoDB

Lo llamaría **Base de datos NoSQL rapidísima de Amazon**.

Una base de datos distribuida y gestionada, diseñada para trabajar a gran escala. AWS se ocupa de administrar los servidores de bases de datos.

> Necesito guardar y recuperar datos muy deprisa. Para esto puedo prescindir de SQL.

## Mensajes e integración

Las aplicaciones distribuidas acaban descubriendo una verdad universal. **A veces es mejor dejar un recado que quedarse esperando a que conteste el otro sistema.**

Ahí entran las colas, los eventos y la mensajería.

### SQS

Lo llamaría **La cola de Amazon**.

Es una cola. Un componente deja un mensaje y otro lo recoge más tarde.

> Haz esto cuando puedas.

Una de las ideas más sencillas y útiles de la arquitectura distribuida. El mensaje es una unidad de trabajo pendiente de que alguien la procese. Aquí puedes olvidarte de WhatsApp, los SMS y el correo electrónico.

### SNS

Lo llamaría **Amazon, publica esto en todas partes**.

Publicas un mensaje una vez y pueden recibirlo varios suscriptores.

> Ha pasado algo. Avisa a quien le interese.

### EventBridge

Lo llamaría **Amazon, ha pasado algo**.

Se ha creado un pedido, se ha procesado un archivo, ha terminado un despliegue o se ha confirmado un pago. Los demás sistemas pueden reaccionar al evento.

> Cuando pase X, quien quiera puede hacer Y.

## Contenedores

Por supuesto, AWS necesitaba varias respuestas distintas para una sola pregunta.

> ¿Dónde ejecuto mi contenedor?

### ECS

Lo llamaría **Amazon, ejecuta mis contenedores**.

Tú pones los contenedores. AWS coordina dónde y cómo se ejecutan.

> Tengo Docker. ¿Puedo ejecutar esto en AWS sin tener que adoptar Kubernetes?

ECS.

### EKS

Lo llamaría **Kubernetes de Amazon**.

Kubernetes gestionado por AWS.

> Quiero Kubernetes.

EKS. Conviene recordar que la frase de arriba y la de abajo significan cosas distintas.

> Quiero sencillez.

### Fargate

Lo llamaría **Contenedores de Amazon sin pensar en servidores**.

Ejecutas los contenedores y te ahorras elegir y administrar los servidores que hay debajo.

> Tú ejecuta mi contenedor y ya está.

## Despliegue e infraestructura

En algún momento alguien se dio cuenta de que hacer cincuenta clics en la consola dejaba bastante que desear como estrategia de operaciones.

### CloudFormation

Lo llamaría **Archivo de definición de infraestructura de Amazon**.

Describes tu infraestructura y AWS intenta montarla. Servidores, redes, bases de datos, balanceadores de carga, permisos y otros servicios.

> Quiero dejar escrito cómo debe ser mi infraestructura para no tener que repetir todos esos clics.

Hay quien ha ido un poco más lejos.

> Ahora mi centro de datos lo administra un YAML.

### CodePipeline

Lo llamaría **El proceso de integración y entrega continuas de Amazon**.

Organiza las etapas de compilación, pruebas y despliegue.

> Cuando alguien haga un commit, quiero que se ponga en marcha una serie de tareas.

### CodeDeploy

Lo llamaría **Amazon, pon esta versión en producción**.

Distribuye nuevas versiones de las aplicaciones en los entornos donde se ejecutan.

> La versión nueva está lista. Llévala a los servidores sin convertir el despliegue en un ritual.

### Elastic Beanstalk

Lo llamaría **Amazon, por favor, despliega mi aplicación**.

Le das tu aplicación y el servicio configura buena parte de la infraestructura necesaria para ejecutarla.

> Tengo una aplicación. Preferiría saltarme la parte de dibujar subredes.

Beanstalk intenta echarte una mano.

## Datos

En cuanto acumulas suficientes datos, AWS tiene otra colección entera de servicios para ti.

### Kinesis

Lo llamaría **El torrente de eventos de Amazon**.

Recibe grandes flujos continuos de datos de telemetría, eventos, registros, clics, lecturas de sensores y transacciones.

> Está llegando una barbaridad de datos. Y siguen llegando.

### Redshift

Lo llamaría **El almacén de datos de Amazon**.

Almacena grandes volúmenes de datos y permite consultarlos para hacer análisis.

> Tenemos muchos datos y ahora alguien quiere un panel de control.

### Glue

Lo llamaría **La fontanería de datos de Amazon**.

Ayuda a localizar, preparar, catalogar y transformar datos.

> Tenemos los datos desperdigados por todas partes y necesitamos hacer algo útil con ellos.

Curiosamente, este es uno de los pocos nombres que tiene sentido. *Glue* significa «pegamento».

### Athena

Lo llamaría **SQL sobre archivos de Amazon**.

Puedes hacer consultas SQL sobre los archivos que tienes en S3.

> ¿Puedo consultar todo este montón de archivos CSV y Parquet sin montar una base de datos?

Sí.

## Copias de seguridad y archivos que quizá no quieras volver a ver

### Glacier

Lo llamaría **Amazon, guarda esto donde salga barato**.

Sirve para archivar datos a largo plazo.

> Tengo que conservar esto durante años, pero dudo que alguien vaya a abrirlo mañana.

El sitio perfecto para `backup_final_final_agora-vai_2019.zip`.

## Redes corporativas

AWS tiene servicios específicos para las empresas que aún tienen centros de datos. Es decir, para casi cualquier empresa lo bastante grande.

### Direct Connect

Lo llamaría **El cable privado a AWS**.

Establece una conexión dedicada entre tu infraestructura y AWS.

> Quiero conectar mi centro de datos a AWS sin depender únicamente de la red pública.

### Storage Gateway

Lo llamaría **Almacenamiento en la nube de Amazon que se hace pasar por almacenamiento local**.

Hace de puente entre los sistemas locales y el almacenamiento de AWS.

> Mis sistemas antiguos esperan encontrar el almacenamiento aquí, pero yo quiero guardar los datos allí.

### WorkSpaces

Lo llamaría **El escritorio remoto de Amazon**.

Un escritorio virtual alojado en AWS.

> Necesito darle a alguien un ordenador de empresa sin entregarle físicamente un ordenador.

## Seguridad

Cuando ya tienes todo esto montado, surge una pequeña pregunta.

> ¿Es seguro?

AWS también vende algunas respuestas.

### WAF

Lo llamaría **El portero de las peticiones web de Amazon**.

Examina las peticiones HTTP y puede bloquear patrones de tráfico indeseados, como los de ciertos bots, ataques, intentos repetidos y peticiones sospechosas.

> Antes de dejar que esa petición llegue a mi aplicación, mira a ver si te parece una pésima idea.

### Inspector

Lo llamaría **El inspector de seguridad de Amazon**.

Aquí los encargados de poner nombres casi acertaron. Inspector busca vulnerabilidades y problemas de seguridad en las cargas de trabajo.

> Échale un vistazo y dime dónde puedo meterme en líos.

### Secrets Manager

Lo llamaría **Amazon, por favor, deja las contraseñas fuera de Git**.

Guarda contraseñas, tokens y otras credenciales.

> ¿Dónde guardamos aquella contraseña que desde luego no debería estar en el archivo `.env.production` que mandamos por Slack?

Aquí.

## Los servicios para gestionar los servicios

Esta quizá sea mi categoría favorita. AWS fue ganando potencia hasta volverse compleja. Después creó servicios para ayudarte a gestionar la complejidad de los servicios que ella misma había creado.

Ya casi estamos haciendo filosofía.

### CloudWatch

Lo llamaría **Métricas, registros y alarmas de Amazon**.

Te permite supervisar las aplicaciones y la infraestructura mediante métricas, registros, alarmas y paneles.

> Me gustaría enterarme de que algo se ha roto antes de que me llame el cliente.

### CloudTrail

Lo llamaría **Amazon, ¿quién ha sido?**

Registra la actividad de tu cuenta de AWS. ¿Quién llamó a esa API? ¿Quién cambió la configuración? ¿Cuándo?

> ¿Quién ha tocado esto?

Quizá el momento en que más se agradece tener CloudTrail sea justo después de oír esta frase.

> Yo no he cambiado nada.

### AWS Config

Lo llamaría **Amazon, ¿qué ha cambiado?**

Guarda el historial de configuración de los recursos y evalúa esas configuraciones.

> Ayer funcionaba. ¿Qué ha cambiado?

### Trusted Advisor

Lo llamaría **Amazon, por aquí estás tirando el dinero**.

Analiza tu entorno y hace recomendaciones sobre costes, rendimiento, seguridad y otros aspectos.

> ¿Tenemos algo encendido que nadie usa?

Muchas veces, sí.

## Por qué funciona la broma

EC2. S3. SQS. SNS. ECS. EKS. SES. RDS. IAM. VPC.

En una reunión de lo más seria se puede decir algo así.

> Pon el ALB delante de ECS dentro de la VPC, usa IAM para acceder a S3, envía los eventos por SNS a SQS y supervísalo todo con CloudWatch.

Y nadie llama a la policía.

Al cabo de unos años te parece lo más normal del mundo. A mí me interesa más cómo hemos llegado hasta ahí.

**La computación en la nube ha creado una abstracción para casi todos los problemas de operaciones que nos hemos encontrado.**

El servidor se convirtió en un servicio. También el disco, la cola, el DNS, la base de datos, la caché y el balanceador de carga. Luego los registros, los secretos, los eventos y los permisos. Hasta gestionar los servicios se convirtió en un servicio.

Eso nos da una capacidad extraordinaria. También explica cómo pueden llegar a complicarse tanto las arquitecturas en la nube.

## Sigo empezando por la misma pregunta

Cuando evalúo una arquitectura de AWS, intento olvidarme unos minutos de los nombres de los productos. La pregunta «¿Usamos EventBridge, SNS o SQS?» puede esperar.

> ¿Qué problema intentamos resolver?

¿Necesitamos una cola? ¿Queremos publicar un evento? ¿Hay que avisar a varios consumidores? ¿Queremos desacoplar dos sistemas? ¿Hay algo que deba ejecutarse más tarde?

Solo entonces vuelvo al catálogo.

Quizá la versión más útil de **AWS en lenguaje sencillo** sea la corta.

- **EC2** es un servidor.
- **S3** guarda archivos.
- **RDS** te da una base de datos relacional.
- **SQS** es una cola.
- **SNS** distribuye mensajes.
- **Lambda** ejecuta funciones.
- **CloudFront** es una CDN.
- **Route 53** es DNS.
- **IAM** controla quién puede hacer qué.
- **CloudWatch** te ayuda a averiguar qué está pasando.

¿Y AWS?

Quizá tendrían que haberla llamado **Amazon Datacenter as an API**.

Aunque probablemente al departamento de marketing le habría parecido demasiado sencillo.
