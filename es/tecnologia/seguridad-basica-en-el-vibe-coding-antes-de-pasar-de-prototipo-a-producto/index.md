# Comprobaciones básicas de seguridad para un prototipo hecho con vibe coding

Published: 2026-08-27
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/seguridad-basica-en-el-vibe-coding-antes-de-pasar-de-prototipo-a-producto/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/vibe-coding-seguranca-minima-prototipo-produto/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-24
Tags: Vibe coding, Seguridad, Ingeniería de software, Inteligencia artificial, Calidad

---

En [la entrada anterior](/es/tecnologia/el-vibe-coding-no-elimina-la-ingenieria/) comparé el vibe coding con la ingeniería civil.

Aunque sepas poco de construcción, puedes hacerte una idea de si una tienda de campaña va a aguantar. La montas, tiras de aquí, empujas por allá, le echas agua por encima y al cabo de un rato decides si te atreves a dormir dentro.

Un edificio de veinte plantas ya es otra historia.

Lo curioso del software es **lo rápido que una tienda de campaña puede convertirse en un edificio**. Empiezas por pedir algo sencillo.

> Quiero una página donde pueda dar de alta a mis clientes.

Luego añades el inicio de sesión. Hacen falta cuentas para distintos usuarios. Quieres que puedan subir documentos. Añades los cobros, una API y la integración con un servicio externo.

Cuando te das cuenta, aquella aplicación que montaste en una tarde de vibe coding está en internet y guarda datos reales de otras personas.

**¿Por dónde empezarías a convertir esa pequeña aplicación en un producto fiable?**

Dudo que cada proyecto pequeño necesite los mismos recursos de seguridad que un banco. Tampoco daría el asunto por zanjado porque un escáner me devolviera una pantalla con todo en verde.

Yo empezaría por aquí.

<figure class="editorial-photo">
  <img src="/assets/images/vibe-coding-confiabilidade-camadas.jpg" alt="Edificio en sección con los cimientos y las instalaciones a la vista. Varios iconos representan las comprobaciones de seguridad, rendimiento y datos." width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>La fiabilidad depende de cómo diseñamos, protegemos, probamos, operamos y supervisamos la aplicación. Ningún sello por sí solo cubre todo el sistema.</figcaption>
</figure>

## ¿Puedes explicar lo que has construido?

Parece obvio y quizá sea el paso más importante. Antes de evaluar la seguridad de la aplicación, intenta dibujar cómo funciona.

```text
Browser
   |
   v
Aplicação
   |
   +--> Banco de dados
   |
   +--> Serviço de e-mail
   |
   +--> API externa
```

En este esquema, el navegador se comunica con la aplicación y esta, a su vez, con una base de datos, un servicio de correo y una API externa. Ahora faltan algunos detalles.

- ¿Qué datos guardas y dónde?
- ¿Quién tiene acceso a ellos?
- ¿Cómo compruebas la identidad de cada usuario? ¿Compruebas también qué permisos tiene?
- ¿Qué servicios externos reciben información?
- ¿Dónde guardas las credenciales?
- ¿A qué se puede acceder directamente desde internet?

Si te cuesta dibujar ese mapa, probablemente también te cueste evaluar el riesgo. Para empezar, un dibujo con seis recuadros ya ayuda mucho. Las cincuenta páginas de documentación sobre la arquitectura pueden esperar.

## ¿Qué necesitas proteger?

Una calculadora de gastos de envío que cualquiera puede usar sin iniciar sesión y una aplicación que guarda documentos personales entrañan riesgos distintos. Hay una pregunta que ayuda a concretarlos.

> Si mañana alguien aprovechara un fallo del sistema, ¿qué sería lo peor que podría pasar dentro de lo razonable?

Podría borrar o alterar datos, leer los de otros usuarios, hacerse con el control de una cuenta o conseguir una clave de API. También podría disparar la factura de un servicio externo, enviar correo basura desde tu infraestructura o dejar el servicio fuera de línea.

Con esa pequeña lista ya tienes un **modelo de amenazas** rudimentario. Intentas adelantarte a quien podría atacar el sistema.

Cuando quieras convertir ese mapa en criterios que puedas comprobar, el [Application Security Verification Standard (ASVS) de OWASP](https://owasp.org/www-project-application-security-verification-standard/) ofrece una lista pública de requisitos para desarrollar aplicaciones web y verificar su seguridad. Sirve para decidir qué revisar. Seguir la lista no te da automáticamente una certificación.

## Reduce la superficie de ataque

Una de las mejores herramientas de seguridad tiene poco glamour. Consiste en **hacer menos cosas**.

Si la aplicación no necesita que nadie suba archivos, ahórrate esa función. Si nadie va a iniciar sesión con una cuenta de una red social, ¿para qué añadir cinco proveedores de OAuth? Mantén la API en privado si puedes. A una clave que solo sirve para leer datos dale únicamente permisos de lectura. Si la base de datos puede quedar fuera del alcance de internet, mantenla en una red privada.

Cada función añade código, configuración, dependencias y posibles vías de ataque. En un proyecto pequeño, una arquitectura sencilla es una buena defensa.

## Las credenciales se quedan fuera del código

Una de mis primeras comprobaciones sería buscar cadenas como estas.

```text
API_KEY=
SECRET=
PASSWORD=
TOKEN=
PRIVATE_KEY=
```

Deja fuera del código y de Git las claves de API, las contraseñas, los tokens y las demás credenciales. Usa variables de entorno o un gestor de secretos adecuado.

Si has publicado una credencial, da por hecho que está comprometida. **No basta con borrarla del archivo.** Puede quedar una copia en el historial de Git, en los registros, en los artefactos de compilación o en la caché. Revoca la credencial expuesta y sustitúyela por otra.

La [guía de OWASP sobre gestión de secretos](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html) también recomienda revocar o rotar las credenciales expuestas. Mientras siga funcionando alguna copia, el incidente sigue abierto.

## ¿Cuánto código ejecutas en realidad?

Cuando un agente de IA genera una aplicación moderna, a menudo instala decenas de dependencias, a veces cientos. Puede que hayas escrito mil líneas. Estás ejecutando muchas más.

Comprueba qué dependencias hay instaladas, qué versiones has fijado y cuáles tienen vulnerabilidades conocidas. ¿Cuáles se han quedado sin mantenimiento? ¿De cuáles podrías prescindir?

Las herramientas automáticas detectan problemas conocidos a muy bajo coste. No garantizan la seguridad de la aplicación, pero este es justo el tipo de trabajo que merece la pena automatizar.

## Incorpora el análisis estático

Otra comprobación relativamente barata es el análisis estático. Puede detectar usos inseguros de funciones, consultas mal construidas, ejecución de código arbitrario, credenciales expuestas, falta de validación y bibliotecas vulnerables.

En un proyecto pequeño puedes ejecutarlo antes de integrar cada cambio o de desplegar la aplicación, incluso si no tienes un equipo de seguridad que revise cada commit.

Me gusta pensar en estas herramientas como detectores de humo. Una casa con detector también puede incendiarse. Aun así, yo prefiero la casa con detector.

## ¿Qué puede hacer alguien que ya ha iniciado sesión?

La autenticación responde a «¿quién eres?». La autorización responde a «¿qué puedes hacer?».

La segunda pregunta suele parecerme bastante más interesante. Supongamos que he iniciado sesión y estoy viendo mi factura.

```text
/invoices/123
```

¿Qué pasa si cambio la dirección por esta otra?

```text
/invoices/124
```

¿Puedo ver la factura de otro cliente?

Escribe pruebas para lo que tus reglas deberían impedir. Comprueba si un usuario puede leer o editar registros ajenos, abrir pantallas de administración o realizar una acción sin el permiso correspondiente. Incluye las llamadas directas a los endpoints y los cambios en los identificadores que envía el navegador.

Es fácil dar por terminada la prueba cuando el cliente consigue entrar. Falta saber qué pasa cuando pide una factura que no es suya.

## Comprueba todo lo que entra

Los campos de un formulario, los parámetros de una URL, las cabeceras, los archivos que suben los usuarios, el JSON que recibe una API, los webhooks y las propias URL son datos de entrada en los que no puedes confiar de antemano.

En un proyecto pequeño empezaría con una regla. **Valida los datos en el punto de entrada al sistema.** Comprueba el tipo, el formato, el tamaño y los valores permitidos. Solo con eso te ahorras una cantidad sorprendente de problemas.

Siempre que puedas, recurre a bibliotecas y frameworks que ya resuelvan familias enteras de vulnerabilidades conocidas. Yo tendría especial reparo en improvisar una solución propia para la autenticación, la criptografía o la gestión de sesiones.

## Prueba a usar la aplicación de formas que no habías previsto

Cuando ya funcione, haz un pequeño ejercicio en tu entorno de pruebas.

1. Crea dos cuentas.
2. Guarda datos distintos en cada una.
3. Comprueba si desde la cuenta B puedes acceder a los datos de la A.
4. Cambia los parámetros de las peticiones.
5. Envía campos que la aplicación no espera.
6. Prueba con entradas de gran tamaño.
7. Comprueba qué hacen los endpoints si no has iniciado sesión.
8. Fíjate en la información que revelan los errores.

Es casi una prueba de intrusión casera. Si el riesgo justifica una prueba profesional, seguirá haciendo falta. Incluso en una aplicación pequeña, este ejercicio te dice mucho más que «he pulsado el botón y ha funcionado».

## ¿Qué revelan los errores?

Durante el desarrollo agradezco tener a la vista la traza de la pila, las consultas SQL, las rutas internas, las variables, los nombres de los servicios y todos los detalles de la infraestructura.

En producción, a quien usa la aplicación suele bastarle un mensaje como «No se ha podido completar la operación».

```text
Não foi possível concluir a operação.
```

Guarda los detalles en los registros. Cada mensaje tiene su destinatario.

## Si pasara algo raro, ¿te enterarías?

Puedes empezar mucho antes de tener un centro de operaciones de seguridad atendido las 24 horas del día. Registra los sucesos que te ayudarían a reconstruir lo ocurrido.

- Intentos reiterados de inicio de sesión y fallos de autenticación
- Cambios de permisos y acciones de administración
- Errores inesperados y fallos de integración
- Creación o eliminación de recursos importantes

Elige bien qué registrar. Deja fuera las contraseñas, los tokens y los datos sensibles.

## ¿Puedes restaurar la copia de seguridad?

«Tengo una copia de seguridad» deja en el aire la parte que más me interesa.

Haz una copia. Borra un **entorno de pruebas**. Restaura la base de datos. Arranca la aplicación y comprueba si funciona.

Una copia que nunca has probado es solo esperanza guardada en otro disco.

## ¿Qué pasa después del lanzamiento?

Las dependencias envejecen, aparecen vulnerabilidades, las API externas cambian y los frameworks dejan de recibir soporte.

Yo establecería una rutina sencilla. Cada cierto tiempo, revisaría las dependencias en busca de vulnerabilidades conocidas, aplicaría las actualizaciones, ejecutaría las pruebas y desplegaría la aplicación.

```text
periodicamente:

dependências
    ↓
vulnerabilidades conhecidas
    ↓
atualizações
    ↓
testes
    ↓
deploy
```

No hace falta instalar cada versión nueva el día que sale. Lo importante es tener una rutina. El software que se queda en internet sin que nadie lo mantenga suele envejecer mal.

## Automatiza las comprobaciones que dependan de tu memoria

Si hoy fuera a convertir una aplicación hecha con vibe coding en un producto pequeño, intentaría llegar pronto a algo así.

```text
commit
   ↓
testes
   ↓
lint
   ↓
análise estática
   ↓
scan de dependências
   ↓
scan de secrets
   ↓
build
   ↓
deploy
```

Entre el commit y el despliegue ejecutaría las pruebas, el *linter* y el análisis estático. Comprobaría las dependencias y buscaría secretos expuestos antes de compilar.

Ese proceso por sí solo no garantiza la seguridad del producto. Lo que me gusta es que todas esas comprobaciones se hacen incluso el día que se me olvidan.

**Si cada vez tienes que acordarte de una regla, busca la forma de incorporarla al proceso.**

## Pide a la IA que revise el código que ha generado

Si usamos IA para escribir software, también podemos pedirle una segunda lectura. Yo probaría con peticiones como estas.

> Revisa cómo impide la aplicación que un usuario acceda a los datos de otro.

> Identifica todos los puntos por los que entran datos externos en el sistema.

> Prepara un modelo de amenazas para esta arquitectura.

> Comprueba si hay alguna vía por la que un usuario corriente pueda realizar tareas de administración.

Incluso haría las revisiones en sesiones distintas, con contextos y enfoques diferentes.

Para mí, esa revisión sería **un detector más**. Me costaría darle la última palabra sobre la seguridad del código al mismo tipo de sistema que lo generó.

## Con un poco de ingeniería ya cambia mucho

Dudo que un pequeño SaaS necesite arrancar con los procedimientos de una gran empresa. Pero fíjate en lo poco que hay entre la petición al agente y el despliegue en esta primera versión.

```text
prompt
↓
código
↓
deploy
```

Ahora compárala con esta otra.

```text
prompt
↓
código
↓
entendimento da arquitetura
↓
revisão
↓
testes
↓
security checks
↓
deploy
↓
observabilidade
↓
manutenção
```

En la segunda, alguien entiende la arquitectura, revisa el código, ejecuta pruebas y comprueba la seguridad. Tras el despliegue, alguien puede observar el sistema y mantenerlo. Con IA, todo ese proceso puede seguir siendo rapidísimo.

## ¿Qué podemos afirmar con cierta confianza?

Decir que un sistema **es seguro** suele parecerme mucho decir. Prefiero preguntas más pequeñas.

- ¿Sabemos qué datos tenemos y dónde están los límites del sistema?
- ¿Hemos comprobado el aislamiento entre usuarios?
- ¿Revisamos las dependencias y protegemos las credenciales?
- ¿Podemos restaurar el sistema?
- ¿Detectaríamos un comportamiento extraño?
- ¿Hay alguien capaz de explicar la arquitectura?

Cada sí despeja una parte de la incertidumbre.

Me recuerda a las zapatas de los silos que mencioné en la entrada anterior. Nadie esperaba que la estructura se quedara inmóvil por arte de magia. Tenía que soportar las cargas previstas, trabajar dentro de ciertos límites y conservar un margen de seguridad.

## Puedes seguir haciendo vibe coding

La parte divertida sigue ahí. Sigue hablando con el agente.

> Haz esta pantalla.

> Implementa este endpoint.

> Escribe estas pruebas.

> Configura este pipeline.

> Analiza esta dependencia.

> Intenta poner a prueba la seguridad de esta API.

> Explícame por qué esta comprobación de permisos es correcta.

Probablemente encarguemos cada vez más tareas de este tipo a los agentes. A mí me interesa **quién se hace responsable del sistema**, escriba quien escriba el código.

Quizá sea la evolución natural del vibe coding. La conversación empieza con «Haz que funcione». Luego se pone interesante.

> Ayúdame a entender qué hemos construido.

> Vamos a intentar romperlo.

> Vamos a poner controles para evitar que algunos de esos fallos se repitan.

Y aún queda una pregunta.

> ¿Qué riesgos seguimos dispuestos a aceptar?

A esas alturas ya estamos haciendo ingeniería. Con herramientas mucho mejores.

La siguiente entrada trata de [qué hace falta para mantener la aplicación en marcha después del despliegue](/es/tecnologia/despues-del-despliegue-el-minimo-de-devops-para-mantener-una-aplicacion-en-marcha/).
