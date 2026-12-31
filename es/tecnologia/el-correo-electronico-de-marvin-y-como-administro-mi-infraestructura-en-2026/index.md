# El correo electrónico de Marvin y cómo administro mi infraestructura en 2026

Published: 2026-08-04
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/el-correo-electronico-de-marvin-y-como-administro-mi-infraestructura-en-2026/
Language: es-ES
Portuguese original: https://www.gpupo.com/artigos/email-marvin-gerencio-infraestrutura-2026/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Homelab, Ansible, Nómada, Observabilidad, Infraestructura, Agentes

---

> **Desde:** Marvin<br>
> **A:** Gilmar<br>
> **Asunto:** [Homelab] Langfuse actualizado a 4.4.0
>
> Gilmar,
>
> La actualización de Langfuse se completó el 2026-08-04.
>
> Estado final:
>
> - Langfuse web/worker: 4.4.0
> - ClickHouse: 25.12.11.4
> - Redis dedicado: 7.2.10, `noeviction` y AOF
> - Modo de datos: `events_only`, sin compatibilidad con legado
> - Nomad: despliegue saludable, cuatro tareas en ejecución y cero reinicios
> - Migraciones: nueve completadas, ninguna pendiente y ninguna falla
> - Historia validada: 1.380 eventos v4; 660 rastros y 718 observaciones preservadas
> - Persistencia: 500 GB dedicados LV delgado, con 466 GiB gratis
> - Garaje: cubo y llave dedicados; escritura confirmada
> - Copia de seguridad PostgreSQL antes de la actualización creada, restaurar probado y modo `0600`
> - Wiki: páginas de servicio e índice actualizadas y verificadas
>
> Impacto aceptado:
>
> LiteLLM actual utiliza Langfuse Python SDK 2.59.7 y puede dejar de enviar nuevos rastros al punto final `events_only` hasta que se modernice.
>
> Atención operativa:
>
> El volumen del sistema alcanzó el 94% después de que la imagen de migración se haya retirado. La recolección de basura de Nomad se ha activado, pero las imágenes antiguas de Docker aún pueden requerir limpieza administrativa.
>
> Marvin

<figure class="editorial-photo">
  <img src="/assets/images/langfuse-upgrade-4-4-0-email.png" alt="Captura de pantalla del correo electrónico de Marvin sobre la actualización de Langfuse a la versión 4.4.0" width="764" height="578" loading="lazy" decoding="async">
  <figcaption>Captura de pantalla del correo electrónico de Marvin sobre la actualización Langfuse 4.4.0 en Thunderbird.</figcaption>
</figure>

Recibir este correo electrónico es un resultado más interesante que simplemente recibir “despliegue completado”, resume un cambio de infraestructura con estado final, evidencia, una limitación aceptada y una acumulación operativa.

Así es como he intentado administrar mi homelab en 2026: no como una colección de máquinas en las que SSH para arreglar algo, sino como un sistema con el estado deseado en Git, aplicación repetible, validación técnica y comunicación explícita después de cambios relevantes.

La actualización de Langfuse a la versión 4.4.0 es un buen ejemplo porque reúne casi todos los componentes de esta práctica: Ansible, Nomad, volúmenes persistentes, migración de datos, backup, almacenamiento de objetos, documentación, observabilidad y un agente que transforma la ejecución en un informe para revisión humana.

## El repositorio no es solo un conjunto de libros de jugadas

El centro operativo de este entorno es el repositorio `homelab-ansible`.

Contiene libros de jugadas de aprovisionamiento e implementación, plantillas de trabajo Nomad, configuraciones de servicios, scripts de verificación, pruebas y documentación que alimenta el Wiki interno. El objetivo no es automatizar todas las acciones posibles. Es registrar el estado que quiero poder reconstruir y la ruta para aplicarlo.

Una vista simplificada de la estructura es la siguiente:

```text
homelab-ansible/
├── playbooks/
│   ├── deploy-langfuse.yml
│   └── provision-langfuse-storage.yml
├── templates/services/
│   └── langfuse.nomad.hcl.j2
├── docs/
│   ├── adr/
│   └── wiki/
├── scripts/
└── tests/
```

El libro de jugadas describe las condiciones previas y la configuración de un servicio. La plantilla transforma variables en un trabajo Nomad. La documentación registra lo que se entregó y cómo operar. Las pruebas evitan que las utilidades importantes se deterioren silenciosamente.

También hay una separación intencional entre dos tipos de carga de trabajo:

* aplicaciones con su propio repositorio, que siguen su canal de entrega;
* servicios de infraestructura compartida, que se declaran y despliegan desde `homelab-ansible`.

Esta división evita colocar la configuración de un servicio de plataforma en el mismo ciclo de vida que una aplicación común. También reduce la tentación de resolver el mantenimiento de la base de datos, el proxy o la capacidad de observación con un cambio de servidor ad hoc.

## El estado deseado necesita declarar versiones y límites

En la actualización de Langfuse, las imágenes web, worker, ClickHouse y Redis se declaran en el libro de jugadas. No hay instrucciones genéricas para “descargar la última versión”.

```yaml
langfuse_web_image: docker.io/langfuse/langfuse:4.4.0
langfuse_worker_image: docker.io/langfuse/langfuse-worker:4.4.0
langfuse_clickhouse_image: docker.io/clickhouse/clickhouse-server:25.12.11.4
langfuse_redis_image: docker.io/library/redis:7.2.10
```

La corrección de las versiones no elimina el riesgo de una actualización. Hace que el cambio sea relacionable. Cuando surge un problema, puedo responder qué conjunto de componentes estaba activo y qué archivo declaró esa decisión.

Lo mismo ocurre con el modo de datos. El estado final usa `events_only`, sin mantener una capa de compatibilidad para rutas heredadas. Esta es una decisión de simplificación, pero tiene una consecuencia: los clientes que aún dependen del SDK anterior pueden dejar de enviar nuevos rastros hasta que se actualicen.

Prefiero registrar esta consecuencia como un impacto aceptado que ocultar un modo de compatibilidad indefinidamente. La deuda es visible, tiene una razón y puede entrar en el siguiente ciclo de trabajo.

## La actualización no comienza con la extracción de imágenes

Para un servicio con datos, cambiar las versiones es solo una parte del trabajo. Antes de aplicar el trabajo, el libro de jugadas valida que la casa Langfuse está en un volumen lógico delgado dedicado.

La razón es sencilla: ClickHouse, los datos temporales y las imágenes de contenedores pueden crecer rápidamente. Permitir que este grupo crezca sobre el volumen del sistema host convierte una actualización de la aplicación en un riesgo para toda la máquina.

El servicio ahora utiliza un volumen dedicado de 500 GB. Al final de la actualización, había 466 GiB gratis. Esta información es mejor que solo saber que el proceso terminó sin error: muestra que hay espacio para operar y que la persistencia está donde está planificada.

La división que trato de mantener es simple:

```text
volume de sistema
  → sistema operacional, ferramentas e espaço controlado

volume dedicado do serviço
  → dados persistentes, logs e crescimento esperado

backup independente
  → recuperação após falha ou decisão ruim
```

El libro de jugadas falla si el volumen dedicado no está montado. Este tipo de bloqueo es valioso porque convierte una convención arquitectónica en una condición previa ejecutable.

## Copia de seguridad útil es copia de seguridad restaurada

Antes de una migración relevante, se creó un volcado de PostgreSQL con permisos restringidos. Este es el comienzo, no el final de la protección.

Playbook también restaura el archivo a un banco temporal y verifica el resultado. Solo entonces la copia de seguridad se convierte en evidencia de una posible recuperación.

Intento seguir una regla simple: una copia de seguridad que nunca ha sido restaurada es hipotética.

En la práctica, la validación respondió preguntas concretas:

* ¿El archivo fue realmente producido?
* ¿Puede ser leído por `pg_restore`?
* ¿Se puede restaurar el contenido sin errores?
* ¿Están presentes las tablas esperadas después de la restauración?
* ¿El archivo no era accesible para ningún usuario en el host?

Esta atención aumenta el tiempo de implementación, pero reduce en gran medida la incertidumbre. En una actualización de datos, la parte difícil no es ejecutar la migración cuando todo funciona. Es saber qué hacer cuando no funciona como se esperaba.

## El nómada es la capa de ejecución, no la única evidencia

Después de preparar el almacenamiento y la configuración, Ansible renderiza el trabajo Nomad y lo aplica. Los grupos de trabajo cuatro tareas: web, trabajador, ClickHouse y Redis.

Cada uno tiene su propio chequeo de estado. La aplicación web solo se vuelve saludable cuando responde al punto final listo; El trabajador, la base de datos de análisis y Redis también se verifican de forma independiente.

Este diseño es importante porque “la asignación se está ejecutando” puede ocultar una dependencia que aún no está lista. El estado final del correo electrónico muestra cuatro tareas en ejecución y cero reinicios, pero esta información va acompañada de otra evidencia: migraciones completadas, datos conservados y escritura en el almacenamiento de objetos confirmado.

Redis, por ejemplo, se configuró con AOF y la política `noeviction`. La intención es preservar un registro de operaciones y evitar que el servicio descarte silenciosamente claves cuando alcanza el límite de memoria. Si no hay espacio, prefiero un fallo observable a una pérdida invisible de estado.

Con [ `noeviction`](https://redis.io/docs/latest/develop/reference/eviction/), Redis conserva las claves existentes pero puede rechazar nuevas escrituras cuando alcanza el límite de memoria, por lo que esta configuración aún requiere supervisión.

## Contar los datos es parte de la migración

Una migración puede terminar con un código de salida cero y aún dejar atrás los datos que deberían haber estado disponibles.

Por lo tanto, la validación no se detuvo en el estado de implementación. Ella verificó el historial después de la actualización: 1.380 eventos en el modelo v4, con 660 trazas y 718 observaciones conservadas.

Estos recuentos por sí solos no prueban que cada evento se haya convertido perfectamente. Son un chequeo de cordura que reduce el riesgo de aceptar una migración que está vacía, truncada o apuntando al banco equivocado.

En un cambio de este tipo, buscaría tres niveles de evidencia:

| Nivel | Pregunta | Ejemplo |
| --- | --- | --- |
| Tiempo de ejecución | ¿Está vivo el servicio? | tareas saludables sin reinicios |
| Estructura | ¿Se acabó la migración? | pasos completados, sin problemas pendientes o fallas |
| Contenido | ¿Existen los datos esperados? | recuentos, consultas y muestras verificadas |

La actualización solo es aceptable cuando los tres niveles están presentes.

## La documentación es un paso de despliegue

En `homelab-ansible`, un despliegue no se considera completo sin actualizar el Wiki. Para Langfuse, la página de servicio y el índice de servicio se han actualizado y verificado.

Esta regla parece burocrática cuando todo está funcionando. Ya no lo parece cuando alguien necesita entender, semanas después, qué versión está en funcionamiento, dónde se encuentran los datos, cómo se realiza la copia de seguridad o qué compatibilidad se ha eliminado.

No quiero que estas respuestas se basen en buscar mensajes antiguos o recordar qué máquina recibió un cambio manual. La documentación debe señalar el estado al que se aplica el libro de jugadas y los procedimientos de recuperación que se han probado.

El correo electrónico de Marvin cierra este ciclo. No reemplaza a Wiki o Git. Comunica que una operación relevante ha terminado, qué evidencia se observó y qué aún necesita atención.

## Ejecutan; la gente acepta las consecuencias

Marvin es la identidad operativa que utilizo para los agentes dentro de este entorno. Esto ayuda a distinguir un informe generado después de una ejecución de una decisión humana sobre el riesgo y la prioridad.

El agente puede preparar un plan, cambiar un libro de jugadas, ejecutar validaciones, actualizar la documentación y enviar el resumen. Aún así, dos partes del correo electrónico continúan exigiendo juicio:

* aceptar que el antiguo LiteLLM no puede producir nuevos rastros hasta que su integración se modernice;
* decidir cómo limpiar imágenes antiguas sin quitar algo que el host todavía necesita recuperar o iniciar servicios.

Este borde es importante. Un agente puede mostrar que un volumen del sistema ha alcanzado el 94%, pero no debe recibir una autorización general para eliminar todo lo que parece viejo.

En el caso de las imágenes, comenzaría con el inventario: espacio usado, capas sin referencia, trabajos que aún pueden necesitar retroceso y el impacto de eliminar la caché. La recolección de basura de Nomad ayuda, pero no asume la responsabilidad de la limpieza administrativa de las imágenes Docker. La acción debe ser deliberada porque liberar espacio hoy no puede crear un retraso o una falta de disponibilidad inesperada mañana.

## Lo que la alerta de disco realmente dice

La advertencia de volumen del sistema es una parte importante del informe, no una nota al pie inconveniente.

Durante la migración, la imagen aumenta el uso de `pve-root` al 94%. Los datos persistentes de Langfuse están protegidos en el volumen dedicado, pero el host aún necesita espacio para imágenes, registros y operaciones normales.

Interpreto esta alerta como un cambio de estado operativo:

```text
upgrade concluído
      ↓
serviço saudável
      ↓
capacidade do host reduzida
      ↓
inventário e limpeza planejada
```

No como una razón para declarar el despliegue inválido, sino como algo que se puede olvidar. La tarea debe tener una persona responsable, una ventana de acción y una validación posterior del espacio libre.

Esta es una de las razones por las que el informe tiene una sección de atención operativa. Una infraestructura manejable no es una que nunca produzca problemas. Es una que no deje importantes problemas pendientes ocultos detrás de un mensaje verde.

## La gestión de infraestructuras en 2026 es un sistema de pruebas

En mi caso, el flujo completo está cerca de esto:

```text
Decisão e mudança no Git
        ↓
Playbook idempotente e pré-condições verificáveis
        ↓
Renderização e aplicação do job no Nomad
        ↓
Health checks, migrações e validação de dados
        ↓
Backup restaurado em ambiente temporário
        ↓
Wiki atualizada
        ↓
Relatório operacional do agente
        ↓
Aceite humano de riscos e pendências
```

No todas las operaciones necesitan este nivel de atención. Cambiar una variable que no tiene ningún efecto en los datos persistentes es diferente de mover una plataforma de observabilidad a un nuevo modelo de evento.

Pero cuanto mayor sea el impacto en los datos, la disponibilidad o la seguridad, menos acepto “funcionó en mi sesión” como criterio de conclusión.

## Conclusión

La actualización de Langfuse terminó con cuatro tareas saludables, datos históricos conservados, copia de seguridad restaurada, almacenamiento dedicado y documentación actualizada. Este es el resultado técnico.

El correo electrónico también registraba lo que no estaba terminado: la modernización de LiteLLM para volver a enviar rastros en modo `events_only` y la limpieza planificada del volumen del sistema después de que la migración se retira. Este es el resultado operativo.

Es esta combinación la que trato de mantener en mi homelab: Git to declare, Ansible to repeat, Nomad to execution, tests y observabilidad para verificar, documentación para preservar el contexto, agentes para acelerar el ciclo y una persona para aceptar las consecuencias que no deben ser automatizadas.
