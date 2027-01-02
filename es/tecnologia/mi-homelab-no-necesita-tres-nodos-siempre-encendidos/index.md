# Mi homelab no necesita tres nodos siempre encendidos

Published: 2026-04-19
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/mi-homelab-no-necesita-tres-nodos-siempre-encendidos/
Language: es-ES
Portuguese original: https://www.gpupo.com/artigos/homelab-no-principal-nos-dev-sob-demanda/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Homelab, Proxmox, Nomad, Infraestructura, DevOps

---

Quería configurar un homelab con tres máquinas, pero no quería pagar la electricidad ni soportar el ruido de las tres máquinas en marcha a todas horas. Al mismo tiempo, algunos servicios necesitaban permanecer disponibles: DNS de red, repositorios de código, administración de contraseñas, automatizaciones y los componentes que soportan el entorno mismo.

<figure class="editorial-photo">
  <img src="/assets/images/homelab-no-principal-nos-dev-sob-demanda/rack-de-servidores.webp" alt="Un técnico con una camisa a cuadros se arrodilla frente a un rack de servidor abierto." width="1500" height="996" loading="lazy" decoding="async">
  <figcaption>Un centro de computación opera a una escala mucho mayor que mi laboratorio en casa. Derrick Coetzee / <a href="https://commons.wikimedia.org/wiki/File:Technician_with_laptop_working_on_server_rack_at_NERSC.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.en">CC0</a>. Copia WebP sin recortar.</figcaption>
</figure>

Reservé una máquina para esos servicios. Las otras dos pueden arrancar cuando necesito entornos de desarrollo, contenedores más pesados o agentes de programación. Cuando termino, puedo apagarlas.

Este detalle cambia la arquitectura. Este no es un clúster de alta disponibilidad con tres hosts equivalentes. Es una infraestructura con dos niveles de disponibilidad:

```text
Nó principal, sempre ligado
  → serviços persistentes e dados críticos
  → controle e observabilidade

Nós de desenvolvimento, sob demanda
  → ambientes efêmeros
  → builds, testes e tarefas intensivas
  → desligados fora do período de uso
```

La decisión principal fue aceptar este diseño por lo que es: una forma de mantener el entorno operable por una persona, reducir los costes continuos y aún tener capacidad adicional cuando realmente importa.

## La disponibilidad no tiene que ser uniforme

En muchos diagramas de clúster, todos los nodos tienen el mismo aspecto, pero en la práctica rara vez tienen la misma función.

Un servidor que mantiene el DNS local, los repositorios y la base de datos de un servicio interno no puede depender de una máquina que solo se enciende durante una sesión de desarrollo. Un entorno de prueba creado para que un agente realice una tarea puede descartarse al final del día.

Tratar ambos casos como si necesitaran la misma disponibilidad aumenta la infraestructura sin mejorar el resultado.

Separé las cargas de trabajo en dos clases.

| Clase | Ejemplos | Expectativa operacional |
| --- | --- | --- |
| Permanente | DNS, repositorios, gestión de secretos, proxy, observabilidad, datos internos de la aplicación | Disponible después del reinicio; datos conservados; recuperación documentada |
| Bajo demanda | Entornos de desarrollo, agentes de código, tareas de compilación, pruebas de integración | Puede esperar a que arranque el nodo y descartarse al terminar; los datos son efímeros o reproducibles |

La clasificación debe venir antes de elegir Kubernetes, Nomad, Ceph o cualquier otra herramienta. Si todas las cargas de trabajo se tratan como críticas, todo el entorno comienza a exigir disponibilidad que no necesita entregar.

## El nodo principal es una base, no un clúster HA

El nodo siempre activo concentra los servicios que mantienen el entorno utilizable. También concentra los datos persistentes de estos servicios.

Esto aporta simplicidad. La aplicación que necesita un volumen local tiene una ubicación conocida. Un reinicio de nodos de desarrollo no mueve una base de datos a un host que se puede apagar unas horas más tarde. Y el primer hito se puede completar antes de comprar, configurar y operar toda la capacidad adicional.

Pero es importante no llamar a esto alta disponibilidad.

Si el nodo principal falla, los servicios permanentes se detienen. El resto del clúster no debe crear una falsa expectativa de conmutación automática por error cuando los datos residen en ese host. La estrategia de continuidad, en este caso, es diferente:

```text
dados persistentes no nó principal
        ↓
backup independente e verificável
        ↓
procedimento de restauração testado
        ↓
recuperação em hardware disponível
```

Para un homelab, prefiero esta limitación explícita a configurar una solución distribuida que se base en nodos que normalmente estarán fuera de línea.

## El almacenamiento sigue el ciclo de vida de los datos

El error más probable sería utilizar el mismo almacenamiento para todo.

Los datos de un servicio permanente deben sobrevivir a reinicios, actualizaciones y errores humanos. Los datos de una máquina creada para una sesión de desarrollo no necesariamente deben pasar al día siguiente.

Así organicé el almacenamiento, a grandes rasgos.

```text
Nó principal
  ├─ volumes locais para serviços permanentes
  ├─ dados de observabilidade com retenção definida
  ├─ área compartilhada para artefatos e cache
  └─ backups em armazenamento separado

Nós de desenvolvimento
  ├─ disco local para VMs e containers temporários
  └─ montagem compartilhada apenas quando ela é necessária
```

El almacenamiento compartido en red es adecuado para trabajar con repositorios, construir artefactos, imágenes y cachés que necesitan moverse entre nodos. No lo usaría automáticamente para bases de datos de servicios críticos solo para que todo parezca distribuido.

El mismo criterio explica por qué no empezaría con Ceph. Es una importante solución distribuida, pero sus beneficios dependen de los nodos y discos que participan continuamente en el clúster. Cuando dos hosts están diseñados para ser apagados con frecuencia, el coste operativo y el modelo de fallos ya no encajan con el problema. Proxmox admite almacenamiento local y compartido o distribuido; la elección no tiene que ser la misma para todos los entornos. [La documentación de requisitos de Proxmox](https://www.proxmox.com/en/products/proxmox-virtual-environment/requirements) ayuda a enmarcar estas opciones.

## Por qué elegí un orquestador para cargas de trabajo intermitentes

Los nodos de desarrollo deben aparecer y desaparecer sin convertir cada cambio de energía en un incidente de infraestructura.

Para las tareas elegí Nomad. Su planificador distingue entre tareas de tipo `service`, `batch` y `system`, descarta los nodos que no están en condiciones de trabajar y permite limitar dónde se ejecuta cada tarea. [La documentación de programación de Nomad](https://developer.hashicorp.com/nomad/docs/concepts/scheduling/how-scheduling-works) describe cómo el planificador selecciona nodos viables; [las restricciones de ubicación](https://developer.hashicorp.com/nomad/docs/concepts/scheduling/placement) funcionan como requisitos estrictos de ubicación.

En el diseño adoptado, cada nodo recibe una función por metadatos:

```text
node-main  → role = core
node-dev-1 → role = dev
node-dev-2 → role = dev
```

Un servicio permanente declara que solo puede ejecutarse en el nodo `core`:

```hcl
constraint {
  attribute = "${meta.role}"
  value     = "core"
}
```

Un entorno de desarrollo establece lo contrario:

```hcl
constraint {
  attribute = "${meta.role}"
  value     = "dev"
}
```

Por lo tanto, el planificador no improvisa la ubicación de un servicio persistente cuando aparece un nodo de desarrollo con más recursos libres. Y un trabajo de desarrollo puede permanecer pendiente siempre que no haya ningún nodo `dev` disponible, en lugar de consumir el nodo principal por accidente.

Este comportamiento no elimina la planificación, sino que hace que la intención de cada carga de trabajo sea verificable en el archivo de trabajo.

## Cómo preparo el apagado de un nodo

La ganancia de energía solo existe si el ciclo de encendido y apagado es predecible.

Trataría este ciclo como un procedimiento explícito:

```text
1. Solicitar o ambiente de desenvolvimento
2. Ligar o nó por Wake-on-LAN ou ação manual
3. Esperar o cliente do orquestrador ficar elegível
4. Criar ou executar os jobs de desenvolvimento
5. Acompanhar logs, recursos e término do trabalho
6. Destruir os recursos temporários
7. Confirmar que não há alocações em execução
8. Desligar o nó
```

Hay una diferencia importante entre apagar un host inesperadamente y ponerlo en mantenimiento. En Nomad puedo impedir que un cliente reciba tareas nuevas y usar *drain* para retirar las que ya tiene asignadas antes de intervenir. [La referencia de elegibilidad del nodo](https://developer.hashicorp.com/nomad/commands/node/eligibility) explica este flujo.

Para los nodos de desarrollo, no apagaría la máquina solo porque la CPU parece inactiva. Antes de apagarla, comprobaría si todavía hay una asignación, una prueba en curso, un volumen montado o una sesión de agente esperando una respuesta. La automatización sin este estado puede convertir el ahorro de energía en trabajo perdido.

## El quórum aún debe ser planificado

El diseño con hosts intermitentes tiene una consecuencia para el clúster de virtualización: el comportamiento en la pérdida de quórum debe conocerse antes de un fallo.

Durante la operación, noté que no es suficiente tener tres máquinas registradas con Proxmox. Si solo una máquina vuelve a arrancar después de un reinicio o una interrupción parcial, algunas operaciones pueden requerir intervención dependiendo de la configuración de quórum y el estado del clúster. Esta es un área donde "funcionó en el primer arranque" no es suficiente validación.

Incluiría pruebas controladas en el manual de operaciones para responder preguntas objetivas:

* ¿Qué sucede cuando solo el nodo principal regresa después de un corte de energía?
* ¿Qué máquinas virtuales o contenedores se inician automáticamente?
* ¿Qué servicios dependen del almacenamiento o de la red ya disponibles?
* ¿Cómo se restaura el quórum sin introducir una configuración permanente inapropiada?
* ¿Dónde está el procedimiento para recuperar el nodo principal?

En mi homelab puedo aceptar una recuperación manual si conozco los pasos antes de que se produzca el fallo.

## La observabilidad también sirve para saber cuándo no encender una máquina

Con los nodos bajo demanda, la capacidad de observación no es solo un tablero de instrumentos bonito, sino que le ayuda a decidir si vale la pena activar la capacidad adicional.

En el nodo principal vigilaría estos indicadores.

* CPU y memoria sostenidas, no solo picos;
* espacio libre en volúmenes persistentes;
* salud de los servicios permanentes;
* la edad y el resultado de la última copia de seguridad;
* número de trabajos pendientes debido a la falta de nodo `dev`;
* tiempo entre encender un nodo y estar listo para recibir trabajo.

¿Está sobrecargado el nodo principal o hay tareas de desarrollo esperando a que encienda otra máquina? Las métricas me ayudan a distinguir ambos casos.

Por ejemplo, un trabajo pendiente no es necesariamente un fallo. Puede significar que la política está funcionando: el entorno solo utiliza recursos de desarrollo cuando un nodo apropiado está disponible. El fallo sería dejar el trabajo detenido sin una forma clara de solicitar capacidad o sin comunicar la razón a quien lo inició.

## Comenzando con el nodo principal, se reduce el riesgo del proyecto

Otro beneficio del diseño asimétrico es que permite una entrega incremental.

No tuve que esperar a que comenzaran tres hosts, almacenamiento distribuido y automatización completa. El primer paso fue hacer que el nodo principal trabajara con servicios permanentes, volúmenes locales, observabilidad básica y respaldo. Solo entonces los nodos de desarrollo entrarían en el flujo de entornos efímeros, infraestructura como código y wake-on-LAN.

Esta secuencia hace que el proyecto sea comprobable en etapas:

| Paso | Pregunta que responde |
| --- | --- |
| Nodo principal | ¿Los servicios esenciales siguen siendo operables y recuperables? |
| Copia de seguridad y restauración | ¿Puedo recuperar datos y no solo generar archivos de copia de seguridad? |
| Primer nodo de desarrollo | ¿Puedo crear, usar y destruir un entorno bajo demanda? |
| Segundo nodo de desarrollo | ¿Mejora la capacidad adicional el trabajo sin complicar las operaciones? |

El punto de entrada no es el hardware disponible, es el primer servicio que necesita mantenerse útil todos los días.

## Cuando este modelo deja de tener sentido

Cambiaría la arquitectura si los servicios persistentes tuvieran un requisito de tiempo de inactividad mucho menor, si más personas dependieran de ellos de forma continua o si los datos no pudieran recuperarse dentro de una ventana aceptable.

También reconsideraría la división si los nodos de desarrollo estuvieran encendidos casi todo el tiempo. En este caso, los ahorros desaparecen y puede ser mejor distribuir la capacidad, revisar el almacenamiento o evolucionar a otro modelo de clúster.

Los signos prácticos para reevaluar son:

* las restauraciones toman demasiado tiempo para el impacto de un fallo;
* el nodo principal que funciona cerca del límite durante largos períodos;
* tareas de desarrollo que esperan capacidad frecuentemente;
* datos que deben ser accesibles en más de un host al mismo tiempo;
* mantenimiento del nodo principal causando interrupciones inaceptables.

Si tengo que encender los dos nodos de desarrollo casi todos los días, volvería a calcular el gasto eléctrico que motivó esta división.
