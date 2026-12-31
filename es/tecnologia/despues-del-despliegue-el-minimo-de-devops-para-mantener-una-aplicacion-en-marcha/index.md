# Después del despliegue, el mínimo de DevOps para mantener una aplicación en marcha

Published: 2026-08-27
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/despues-del-despliegue-el-minimo-de-devops-para-mantener-una-aplicacion-en-marcha/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/depois-do-deploy-devops-minimo-app-vibe-coded/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-24
Tags: Vibe coding, DevOps, SRE, Ingeniería de software, Inteligencia artificial

---

En los dos textos anteriores, presenté la [tesis de que la vibe coding no elimina la ingeniería](/es/tecnologia/el-vibe-coding-no-elimina-la-ingenieria/) y una [ruta de seguridad mínima](/es/tecnologia/seguridad-basica-en-el-vibe-coding-antes-de-pasar-de-prototipo-a-producto/). Aquí trato de separar tres cosas que muchas personas terminan poniendo en el mismo paquete:

**hacer que el software funcione, hacer que el software sea confiable y realmente operar el software.**

La tercera parte suele llegar tarde.

La app funciona localmente.

Alguien conecta la aplicación a una base de datos.

Sube el código a GitHub,

elige un servicio de alojamiento

y pulsa el botón de despliegue.

Se abre la URL.

Y eso es todo:

> está en producción.

Técnicamente, puede que ya esté en producción.

Pero la producción no es solo un lugar donde se ejecuta el código.

La producción es un sistema que necesita seguir funcionando cuando algo va de manera diferente a lo esperado.

Aquí es donde comenzamos a entrar en el territorio de DevOps, infraestructura, operaciones y confiabilidad.

Y la misma advertencia que en los posts anteriores se aplica aquí:

**El objetivo de este texto no es transformar a alguien en un profesional de DevOps en quince minutos.**

Mucho menos sugiere que una lista de verificación reemplace la experiencia.

Es exactamente lo contrario.

Quiero mostrarle algunas cosas que cualquiera que haya lanzado un pequeño programa de software debería saber al menos, incluido saber cuándo es el momento de buscar a alguien que realmente sepa cómo hacer este trabajo.

<figure class="editorial-photo">
  <img src="/assets/images/vibe-coding-confiabilidade-camadas.jpg" alt="Edificio seccional con cimientos, infraestructura y seguridad, rendimiento, datos, compatibilidad y controles de calidad." width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>El despliegue es un paso. También hay que poder volver atrás, proteger el sistema, observar su comportamiento, recuperarse de los fallos y mantenerlo.</figcaption>
</figure>

## Qué pasa después de poner la aplicación en marcha

El camino más simple para un proyecto con vibe coding suele ser algo como esto:

```text
mi ordenador
     ↓
GitHub
     ↓
plataforma de alojamiento
     ↓
internet
```

Para un prototipo, esto podría ser suficiente.

El problema comienza cuando aparecen usuarios reales.

De ahí surgen diferentes preguntas:

- si el proceso falla, ¿vuelve?
- si se rompe el nuevo despliegue, ¿puedo volver a la versión anterior?
- si pierdo la base de datos, ¿puedo restaurarla?
- si alguien roba una credencial, ¿hasta dónde puede llegar?
- si la aplicación es lenta, ¿cómo puedo saber por qué?
- ¿qué pasa si se llena el disco?
- ¿y si deja de responder una API externa?
- ¿y si se descubre una vulnerabilidad en una dependencia crítica?
- ¿y si tengo que cambiar de servidor?
- ¿y si el sistema se cae mientras estoy de viaje?

Para responder a estas preguntas tengo que pensar en lo que ocurre después de desarrollar una función.

Ahora me toca **mantener el sistema en marcha**.

## Separar los entornos

Una de las primeras tentaciones de un proyecto pequeño es trabajar directamente donde están los usuarios.

Modificas el código.

Despliegas el cambio.

Abres la pantalla.

Compruebas si funciona.

Si algo falla, lo arreglas a toda prisa.

Es un modelo extremadamente eficiente hasta el día en que deja de serlo.

Incluso en un proyecto pequeño, trataría de separar al menos:

```text
desarrollo
      ↓
pruebas / aceptación
      ↓
producción
```

Esto no siempre tiene que significar tres infraestructuras caras.

Podría ser algo muy simple.

Pero la producción debe ser tratada de manera diferente.

Ahí es donde están los datos reales.

Aquí es donde los errores tienen consecuencias.

## El riesgo de desplegar copiando archivos a mano

¿Funciona?

Funciona.

También funciona para entrar en un servidor a través de SSH, abrir un archivo con un editor de texto y corregir una línea directamente en producción.

El problema aparece unos meses después:

> ¿Qué versión estás ejecutando?

> ¿Está el cambio en Git?

> ¿Quién cambió esto?

> ¿Cómo reproduzco este servidor?

Idealmente, debería haber un camino predecible.

Algo así como:

```text
Git
 ↓
pruebas
 ↓
compilación
 ↓
despliegue
```

Y que puedas responder fácilmente:

**¿Qué commit está en producción ahora?**

Esto parece un detalle hasta la primera emergencia.

Los [el libro de Google SRE](https://sre.google/sre-book/release-engineering/) describe construcciones reproducibles, artefactos identificables, pruebas y un rastro de auditoría como partes del proceso de lanzamiento. La escala es mucho más grande, pero la propiedad que interesa al pequeño proyecto es la misma: poder conectar lo que está en producción con el código y el proceso que lo produjo.

## Cómo volver a la versión anterior

El despliegue no debería ser una puerta que solo se abre hacia adelante.

Antes de poner una nueva versión en producción, vale la pena responder:

> si sale mal, ¿cómo puedo volver?

Puede ser simplemente seleccionar el despliegue anterior en la plataforma.

Podría ser usando una imagen anterior.

Podría ser la vuelta atrás una liberación.

La tecnología específica importa menos que la propiedad:

**el camino de regreso debe existir y debe ser conocido.**

El retroceso descubierto durante el incidente es a menudo un proceso mucho más emocional de lo que debería ser.

## La base de datos merece un cuidado especial

El código tiende a ser relativamente fácil de recuperar.

Git está ahí.

Puedes reconstruir contenedores.

Puedes subir otro servidor.

Los datos son otra historia.

Cuando la aplicación comienza a almacenar información real, la base de datos probablemente se convierte en una de las partes más valiosas del sistema.

Entonces algunas preguntas deben aparecer rápidamente:

- ¿Hay una copia de seguridad?
- ¿Cada cuánto se hace?
- ¿Dónde está?
- ¿Se guarda fuera del entorno principal?
- ¿Está cifrada?
- ¿Cuántos datos puedo perder?
- ¿Cuánto tardaría en recuperar los datos?
- ¿Alguien ha probado la restauración?

Este último punto merece ser repetido:

**Hasta que pruebas a restaurarla, una copia de seguridad es solo una promesa.**

De vez en cuando, probaría a restaurar la copia en una base de datos nueva.

Si algo falla, prefiero enterarme un día tranquilo

que en plena emergencia.

## No pongas todo en Internet

Una aplicación debe ser accesible a través de Internet.

Esto no significa que todos sus componentes deban serlo.

Imagine:

```text
Internet
   |
   v
Proxy / Balanceador de carga
   |
   v
Aplicación
   |
   +---- Base de datos
   |
   +---- Caché
   |
   +---- Almacenamiento
```

Tal vez solo la primera capa necesita aceptar conexiones externas.

Probablemente la base de datos pueda quedar fuera del alcance de Internet.

Y Redis también.

Me preguntaría lo mismo sobre la interfaz de administración

y los paneles internos.

Un principio útil aquí es:

> si algo no necesita ser expuesto, no lo exponga.

Parece trillado.

Pero mucha seguridad proviene precisamente de configuraciones banales hechas correctamente.

## Qué credenciales necesita cada servicio

Al principio es habitual tener una única clave mágica.

Sirve para todo.

La usa la aplicación.

La usa quien desarrolla el código.

También la usa el sistema de integración continua.

Puede que incluso haya copias en archivos `.env` en varias máquinas.

Esto aumenta en gran medida el impacto de una fuga.

Una mejor práctica es separar las credenciales por propósito.

Por ejemplo:

```text
aplicación en producción
      ↓
credencial propia

CI/CD
      ↓
credencial propia

desarrollo
      ↓
credencial propia
```

Y conceder sólo los permisos necesarios.

Si una aplicación solo lee un determinado recurso, es posible que no necesite permiso para eliminarlo.

Este es el principio de **el mínimo privilegio**.

Es una idea simple pero muy poderosa.

## La actualización también es parte de la operación

El software sigue cambiando después del despliegue.

Mientras se ejecuta:

- los sistemas operativos reciben actualizaciones;
- cambio de imágenes base;
- las bibliotecas reciben correcciones;
- se descubren vulnerabilidades
- los certificados caducan;
- Las API externas cambian;
- proveedores suspendan las versiones.

Por lo tanto, alguien debe ser responsable del mantenimiento.

Podría ser una rutina semanal.

Puede ser mensual.

Depende del sistema.

Pero tiene que existir.

El software colocado en Internet y olvidado no permanece igual.

Envejece mientras el entorno a su alrededor cambia.

## Qué conviene supervisar

Tal vez no necesites comenzar con una gran plataforma de observación.

Pero deberías poder responder al menos:

> ¿Funciona mi sistema?

> ¿Es lento?

> ¿Está devolviendo muchos errores?

> ¿Funciona bien la base de datos?

> ¿Se está llenando el disco?

> ¿Se ejecutan las tareas en segundo plano?

> ¿Hay fallos que se repiten?

El simple monitoreo ya cambia mucho.

Porque hay una diferencia importante entre:

**que un usuario te avise de que el sistema se ha caído**

y:

**que te enteres antes que él.**

Para proyectos pequeños, unas pocas métricas bien elegidas pueden ser más útiles que cincuenta paneles.

El capítulo [Monitorización de sistemas distribuidos](https://sre.google/sre-book/monitoring-distributed-systems/) distingue varios usos de las métricas. Sirven para analizar tendencias, comparar resultados, generar alertas, preparar paneles e investigar fallos. Antes de añadir otro gráfico, me preguntaría qué decisión me ayudará a tomar.

## Los registros deben existir antes del problema

Una de las experiencias clásicas de producción es descubrir un error que ocurrió hace tres horas.

Abres el sistema.

Ahora está funcionando.

Y alguien pregunta:

> ¿Qué pasó?

Sin troncos, la investigación se convierte rápidamente en arqueología.

Vale la pena grabar cosas como:

- errores de aplicación;
- fallos de integración;
- inicio y fin de trabajos importantes
- cambios administrativos;
- errores de autenticación;
- eventos de negocios relevantes.

Pero hay una trampa.

**también puede ser peligroso el registro de todo.**

La contraseña no debe aparecer en el registro.

El token no debería.

Los datos sensibles no deberían.

Los encabezados completos pueden contener credenciales.

La observabilidad también necesita criterios.

## Piensa en alertas, no solo en paneles

El tablero de instrumentos depende de que alguien lo mire.

Y probablemente no mirarás a las 3:17 de la mañana.

Algunas condiciones deben generar alerta.

Por ejemplo:

```text
aplicación no disponible
        ↓
      alerta
```

o:

```text
tasa de errores
      ↑
    umbral
      ↓
    alerta
```

o:

```text
fallo de la copia de seguridad
      ↓
    alerta
```

Una buena alerta es aquella que probablemente requiera alguna acción.

Si todo genera alerta, después de un tiempo nadie presta atención a nada.

## Tener una idea de la capacidad

Otro fenómeno interesante de SaaS pequeño es que puede durar meses con quince usuarios.

Hasta que algún post se vuelve viral.

O un cliente importa cien mil registros.

O un rastreador descubre tu API.

No es necesario diseñar un sistema para servir a cien millones de personas.

Pero debes saber aproximadamente dónde están los límites.

Por ejemplo:

- ¿Cuántas solicitudes admite la aplicación?
- ¿Hay un límite de carga?
- ¿Hay limitación de velocidad?
- ¿Cuánto puede crecer la base de datos?
- ¿Qué sucede cuando se acumula una cola?
- ¿Hay alguna API cuyo coste aumenta por llamada?

Esta última pregunta ha ganado especial importancia con los sistemas que utilizan modelos de IA.

Un punto final mal protegido ya no es solo una vulnerabilidad técnica.

Podría convertirse en una factura.

## La infraestructura reproducible ayuda mucho

Hay una fase clásica de pequeños proyectos en los que el servidor es prácticamente artesanal.

¿Recuerdas más o menos:

> Creo que lo he instalado.

> entonces cambié ese archivo.

> Corrí esta orden.

> Creo que he reiniciado ese servicio.

Hasta el día en que necesites reconstruirlo todo.

Por eso me gusta mucho la idea de la infraestructura como código, incluso a pequeña escala.

Docker Compose.

Terraform.

Ansible.

Archivos declarativos de la propia plataforma.

La herramienta no importa tanto.

Es importante poder responder:

> si este servidor desaparece hoy, ¿puedo reconstruirlo?

Cuanto más de la respuesta se versiona en Git, mejor.

## Documenta lo que solo tú sabes

Hay una documentación operativa extremadamente simple que ayuda mucho.

Imagine un archivo:

```text
OPERATIONS.md
```

Y dentro de ella:

```text
Cómo desplegar

Cómo volver a la versión anterior

Cómo consultar los registros

Cómo restaurar una copia de seguridad

Cómo sustituir una credencial comprometida
```

No es mucho.

Pero ya transforma el conocimiento implícito en conocimiento explícito.

Luego agregas:

```text
Principales servicios externos

Dónde se guardan las copias de seguridad

Quién recibe las alertas

Cómo renovar los certificados

Cómo detener el sistema en caso de emergencia
```

Poco a poco vas dejando de funcionar basándote únicamente en la memoria.

## Y entonces aparece algo llamado responsabilidad

Hasta ahora he descrito varias prácticas relativamente accesibles.

Hoy la IA puede ayudar a poner en práctica muchas de ellas.

Puedes pedirle a un agente que se encargue de tareas concretas.

> Crea mi pipeline.

> Escribe un Dockerfile.

> Configura las comprobaciones de estado.

> Prepara un panel de control.

> Escribe el script de copias de seguridad.

> Escribe un playbook de Ansible.

> Revisa mis permisos.

Todo esto puede acelerar enormemente el trabajo.

Pero hay una distinción que considero fundamental.

**generar una configuración DevOps no significa entender las consecuencias de esa configuración.**

Un agente puede producir veinte archivos YAML en segundos.

Por muy profesionales que parezcan los archivos, todavía tengo que evaluar la arquitectura.

¿Están bien aislados los servicios?

¿Están protegidas las copias de seguridad?

¿Podría recuperarse el entorno de un fallo?

¿Será el coste el que espero?

## Cuándo pedir ayuda a alguien con experiencia

Volviendo a la analogía de la ingeniería civil:

Si está construyendo una tienda de campaña, es posible que no necesite contratar a un ingeniero estructural.

Si estás construyendo un edificio, lo necesitas.

Con el software haría una distinción similar.

Un proyecto personal pequeño, sin usuarios, sin datos importantes y sin impacto financiero, puede aceptar mucha improvisación.

También un prototipo.

Pero cosas como:

- pagar a los clientes;
- datos personales;
- información confidencial;
- pagos;
- múltiples organizaciones;
- importantes integraciones;
- requisitos de disponibilidad;
- obligaciones contractuales;
- requisitos reglamentarios;
- equipo creciente;
- el impacto financiero relevante;

el coste de cometer errores comienza a aumentar mucho.

En ese momento, buscaría profesionales.

DevOps.

SRE.

Seguridad.

Arquitectura.

Dependiendo del problema, quizás todos.

No necesariamente para crear una gran estructura corporativa.

A veces, unas pocas horas de revisión por parte de alguien experimentado encuentra riesgos que ni siquiera sabía que debía buscar.

Este es el problema con el edificio.

No es que seas incapaz de probar el muro.

Es solo que el ingeniero conoce modos de falla que aún no conoces.

## DevOps no está instalando Docker

También creo que es importante hacer esta distinción.

Docker es una herramienta.

Kubernetes es una herramienta.

Terraform es una herramienta.

GitHub Actions es una herramienta.

AWS es una plataforma.

CloudFlare es una plataforma.

DevOps no es una colección de estas tecnologías.

Para un producto pequeño, pensaría mucho más sobre las propiedades:

```text
¿Puedo reproducirlo?
¿Puedo observarlo?
¿Puedo recuperarlo?
¿Puedo actualizarlo?
¿Puedo volver atrás?
¿Puedo limitar el acceso?
¿Puedo explicar un fallo?
```

Si la respuesta está mejorando, su operación está madurando.

Todo esto lo puedes hacer con una VM y Docker Compose.

O con Kubernetes.

La complejidad de la solución debe coincidir con la complejidad del problema.

Agregar Kubernetes a un sistema que aún no sabe cómo restaurar desde una copia de seguridad podría producir un sistema más sofisticado que aún no sabe cómo restaurar.

## El objetivo no es lucir profesional

Tal vez ese sea el mensaje principal de esta secuencia.

No necesitamos convertir un pequeño pedazo de software en una imitación de una gran compañía de tecnología.

Necesitamos entender progresivamente **qué es lo que requiere la ingeniería del riesgo de ese sistema**.

Una aplicación con vibe coding puede comenzar pequeña.

Puede ganar pruebas.

Luego los controles de seguridad.

Luego un pipeline.

Luego respaldo.

Luego, monitoreo.

Luego procedimientos de recuperación.

Y puede seguir creciendo de esta manera.

Pero hay una línea importante.

Cuando otras personas comienzan a confiar seriamente en ese software, ya no es suficiente hacer las preguntas de IA hasta que se sienta seguro.

En algún momento necesitas aportar experiencia profesional en el proceso.

No porque sea malo.

Ni siquiera porque la codificación vibratoria es irresponsable.

Pero porque **la responsabilidad crece junto con lo que construimos**.

La IA hizo que fuera extremadamente fácil levantar el edificio.

Todavía necesitamos saber si los zapatos son del tamaño.

Y cuando no sabemos cómo calcular esto, la decisión profesional es no probar unos centímetros más de concreto.

Llama al ingeniero.

[QA después de la vibe coding: las pruebas no son solo hacer clic en la pantalla](/es/tecnologia/control-de-calidad-tras-el-vibe-coding-probar-va-mas-alla-de-hacer-clic/).
