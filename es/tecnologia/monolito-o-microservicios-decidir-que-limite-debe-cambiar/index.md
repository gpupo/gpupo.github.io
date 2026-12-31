# Monolito o microservicios: decidir qué límite debe cambiar

Published: 2023-05-15
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/monolito-o-microservicios-decidir-que-limite-debe-cambiar/
Language: es-ES
Portuguese original: https://www.gpupo.com/artigos/repensando-arquiteturah-monolitos-e-microservices/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-07
Tags: Arquitectura, Ingeniería de software, Sistemas distribuidos

---

La elección entre monolito y microservicios se presenta a menudo como una decisión de identidad: los sistemas modernos utilizarían pequeños servicios; los sistemas antiguos permanecerían monolíticos. Esta oposición oculta la pregunta útil.

**¿Qué límites del sistema deben cambiar independientemente y qué coste estamos dispuestos a asumir para hacerlo?**

La separación de un componente en otro proceso puede permitir la implementación y el escalado independientes, así como la introducción de llamadas de red, capacidad de observación distribuida, compatibilidad entre contratos, manejo parcial de fallas y nuevas responsabilidades operativas.

La unión de componentes reduce parte de este coste, lo que no garantiza un código sencillo: un solo proceso puede permanecer mal dividido, con dependencias circulares y cambios arriesgados.

La arquitectura es un intercambio entre propiedades, no un voto entre dos formatos.

## El caso de Prime Video era más pequeño que el titular

En 2023, un informe del equipo de análisis de calidad de vídeo de Prime Video circuló como evidencia de que “Amazon abandonó los microservicios y regresó al monolito”. El caso original tenía un alcance más específico.

El equipo mantuvo un servicio para analizar la calidad de los flujos de audio y video. La primera versión utilizó AWS Step Functions, AWS Lambda y almacenamiento intermedio en Amazon S3 para coordinar componentes distribuidos. Al aumentar el número de transmisiones monitoreadas, la arquitectura alcanzó límites y presentó un alto coste para esa carga.

El rediseño unió los pasos de flujo en un solo proceso que se ejecuta en las tareas de Amazon ECS en instancias EC2. Según [informe archivado original](https://web.archive.org/web/20230504060528/https://www.primevideotech.com/video-streaming/scaling-up-the-prime-video-audio-video-monitoring-service-and-reducing-costs-by-90), el cambio redujo el costo operativo del servicio de monitoreo en un 90%.

Esto es evidencia sobre un subsistema, una carga útil y una arquitectura inicial. No demuestra que:

- todos los Prime Video migraron a un monolito;
- los microservicios son siempre más caros
- las funciones sin servidor no funcionan a escala;
- juntar componentes producirá el mismo ahorro en otro sistema.

La interpretación más útil es local: cuando los componentes se disparan juntos, se escalan juntos y se transfieren grandes volúmenes de datos entre sí, separarlos puede crear costes sin ofrecer una independencia relevante.

## Tres conceptos que no son equivalentes

### Monolito

Una aplicación monolítica se implementa como una unidad, que describe el límite de implementación, no la calidad de la estructura interna.

A **monolito modular** mantiene claros los módulos y contratos dentro de esa unidad. Puede tener pruebas por módulo, reglas de dependencia y separación de dominios sin convertir cada parte en un servicio de red.

### Microservicios

Los microservicios son unidades que se pueden implementar y operar de forma independiente, generalmente alineadas con las capacidades del negocio. La independencia aporta valor cuando los equipos necesitan cambiar, escalar o asegurar partes del sistema sin coordinar toda la aplicación.

El texto [Microservice Prerequisites](https://martinfowler.com/bliki/MicroservicePrerequisites.html), de Martin Fowler, destaca el aprovisionamiento rápido, el monitoreo técnico, el despliegue automatizado y la colaboración entre el desarrollo y las operaciones como condiciones importantes.

### Sin servidor

Serverless describe un modelo de ejecución y operación de infraestructura. Una función puede participar en un sistema distribuido; múltiples componentes también pueden formar una única capacidad cohesiva. Usando Lambda, los contenedores o máquinas virtuales no definen por sí solos el límite del dominio.

Mezclar estas dimensiones lleva a malas conclusiones: el caso de Prime Video no era solo “microservicios versus monolito”: involucraba granularidad, coordinación, transferencia de datos, modelo de facturación y patrón de escalado.

<figure class="editorial-photo">
  <a href="https://commons.wikimedia.org/wiki/File:Microservices_app_example_v0.4.png">
    <img src="/assets/images/referencias-wikipedia/microsservicos-exemplo.png" alt="Diagrama de una aplicación con navegador, servicio de interfaz y servicios de búsqueda, pago y evaluación separados." width="982" height="912" loading="lazy" decoding="async">
  </a>
  <figcaption>Ejemplo genérico de una aplicación dividida en interfaz, búsqueda, pago y servicios de evaluación. Las flechas muestran la comunicación entre componentes; Este no es el diseño del sistema Prime Video. Autor: Igabriel85. <a href="https://commons.wikimedia.org/wiki/File:Microservices_app_example_v0.4.png">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a>. Copia optimizada.</figcaption>
</figure>

## Cuando la separación puede pagar su costo

La extracción de un servicio tiende a tener más sentido cuando hay una necesidad observable de independencia, como:

- despliegue frecuente de una capacidad sin coordinar las demás;
- perfil de escala muy diferente del resto de la aplicación;
- requisitos específicos de disponibilidad, seguridad o aislamiento;
- dominio con fronteras y responsabilidad estables;
- equipo capaz de desarrollar y operar el servicio a lo largo de su ciclo de vida;
- tecnología especializada que justifica su propia unidad operativa.

Incluso en estos casos, la separación no tiene que resultar en docenas de servicios. Un límite más grande puede preservar la independencia necesaria con menos comunicación distribuida.

## Cuando estar juntos puede ser mejor

Un monolito modular es a menudo una opción razonable cuando:

- el dominio está siendo descubierto
- el equipo es pequeño y trabaja en el mismo ciclo de entrega;
- los componentes cambian y escalan juntos;
- las transacciones locales simplifican las normas que requerirían una coordinación distribuida;
- la infraestructura de observación y operación aún no admite varios servicios;
- no hay evidencia de que la separación resuelva el cuello de botella actual.

Comenzar con una unidad de implementación no significa renunciar a la modularidad. Por el contrario: los límites internos explícitos hacen que la extracción futura sea menos arriesgada. La estrategia conocida como [Monolith First](https://martinfowler.com/bliki/MonolithFirst.html) se basa en la dificultad de acordar límites de servicio cuando el dominio aún es poco conocido.

## Una hoja de ruta para tomar la decisión

### 1. Describa el problema actual

Evite “necesitamos modernizarnos”. Registre los síntomas observables:

- un cambio simple requiere coordinar cuatro equipos
- el componente de formación de imágenes consume la mayor parte de la capacidad;
- un fallo de facturación interrumpe el catálogo;
- tiempo de implementación aumentado;
- un requisito regulatorio requiere el aislamiento de datos.

### 2. Identificar el límite del candidato

Mapear datos, llamadas, responsabilidades y cambios que cruzan la frontera. Si dos partes necesitan cambiarse juntas la mayor parte del tiempo, la separación puede reemplazar la dependencia del código con la dependencia de la red.

### 3. Compare las opciones más pequeñas

Antes de extraer un servicio, compruebe que el problema se puede resolver con:

- modularización interna;
- cola asíncrona en un punto específico;
- leer réplica o caché;
- separación de una tarea intensiva;
- mejora de la tubería de despliegue;
- aislamiento de recursos sin separación completa de dominios.

### 4. Definir cómo medir

Elija métricas relacionadas con el problema: coste por unidad de trabajo, tiempo de implementación, frecuencia de cambio conjunto, incidentes, latencia o tiempo de recuperación. Incluya los costes de migración y operación, no solo el consumo de infraestructura.

### 5. Cambia reversiblemente

Una extracción gradual permite probar la frontera con tráfico limitado. La guía sobre [descomposición del monolito](https://martinfowler.com/articles/break-monolith-into-microservices.html) recomienda que cada paso produzca una mejora arquitectónica y priorice las capacidades comerciales, no solo los conjuntos de clases.

## La arquitectura correcta es contextual y temporal

Los monolitos pueden concentrar el acoplamiento; los microservicios pueden distribuirlo sin eliminarlo. El criterio no es el número de procesos, sino la relación entre los límites de dominio, la autonomía de cambio y la capacidad operativa.

El caso de Prime Video es valioso precisamente porque el equipo revisó una decisión ante nuevas condiciones de escala y costo. La lección es no copiar la arquitectura final. Significa medir el comportamiento del sistema, delimitar el problema y aceptar que una elección apropiada en el prototipo ya no puede ser apropiada en la producción.
