# El vibe coding no elimina la ingeniería

Published: 2026-08-27
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/el-vibe-coding-no-elimina-la-ingenieria/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/vibe-coding-nao-elimina-engenharia/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-24
Tags: Vibe coding, Inteligencia artificial, Ingeniería de software, Seguridad, Calidad

---

En Threads veo a menudo una pregunta que hacen tanto desarrolladores como personas que han empezado a programar con ayuda de la IA.

> «¿Y ahora cómo sé si la aplicación que he hecho con vibe coding es segura?»

Los comentarios suelen tener su gracia. A mí la pregunta me hace pensar en la ingeniería civil.

Con lo poco que sé de construcción, probablemente conseguiría montar una tienda de campaña. Vería cuánto se mueve con el viento, le echaría agua por encima para ver si entra y, tras varios intentos, quizá me atrevería a dormir dentro.

Ahora imagina que me da por construir una casa de tres plantas. Sin saber calcular una estructura, evaluar el terreno ni dimensionar los cimientos, ¿cómo averiguaría si es seguro vivir allí?

Daría golpes en las paredes, mediría las grietas y pondría peso en el suelo. Podría examinar cada centímetro de la casa y seguir teniendo miedo de entrar. ¿Cómo iba a saber qué buscar si ni siquiera sabía qué debía haber calculado antes de empezar la obra?

<figure class="editorial-photo">
  <img src="/assets/images/vibe-coding-engenharia-inspecao.jpg" alt="Modelo de un edificio de hormigón que se examina con una lupa, un calibrador y un nivel." width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>Una interfaz que parece lista no muestra si se han tomado decisiones estructurales o qué márgenes existen todavía.</figcaption>
</figure>

## Los silos del molino de arroz

Mi hermano tiene un molino de arroz. Cuando instalaron allí tres silos enormes, me impresionó la cantidad de hormigón y acero que hizo falta solo para las zapatas. Antes de levantar el primer depósito metálico, alguien tuvo que calcular cómo repartir la carga sobre el terreno.

Una vez llenos los silos, la estructura se asentó unos centímetros.

Ese detalle se me quedó grabado. El ingeniero había calculado cuánto podía ceder la estructura bajo las cargas previstas sin comprometer la seguridad. Aquellos centímetros estaban dentro del margen de diseño.

Si hubiese llegado con una cinta métrica al terminar la obra, ¿cómo habría distinguido un asentamiento previsto de un problema en los cimientos?

## Cuando la tienda de campaña se convierte en un SaaS

Una página personal, una pequeña utilidad o una herramienta interna con pocos usuarios y datos de escasa sensibilidad podrían ser el equivalente a mi tienda de campaña. Puedo hacer pruebas, corregir fallos y hacerme una idea razonable del riesgo que corro.

Ahora añade el inicio de sesión, la recuperación de contraseñas, una base de datos, la subida de documentos y los pagos. La aplicación guarda datos personales, llama a API externas y recibe webhooks. Los equipos de varios clientes comparten el sistema y cada uno tiene sus propios permisos.

Ya tenemos colas, tareas en segundo plano, almacenamiento de archivos, copias de seguridad, registros y despliegue continuo. En varias propuestas de producto que he visto, todo eso figura ya en la primera petición al agente. Empezamos por el edificio de veinte plantas.

## ¿Qué nos dice una prueba?

Imagina que un usuario pertenece a dos organizaciones. Cuando pasa de una a otra, ¿a qué documentos debería seguir teniendo acceso? ¿Dónde comprueba el sistema ese permiso?

En cuanto conozca la regla, puedo automatizar la prueba. Si nadie ha decidido cuál es la regla, quizá la prueba solo confirme que el código sigue haciendo lo de siempre.

Una prueba de intrusión puede revelar vulnerabilidades. Un escáner puede detectar dependencias con fallos conocidos. El análisis estático examina el código y las pruebas dinámicas evalúan la aplicación en marcha. Tomo como referencia el [Secure Software Development Framework del NIST](https://csrc.nist.gov/pubs/sp/800/218/final) porque distribuye las prácticas de seguridad a lo largo del desarrollo.

Estas son algunas de las preguntas que haría durante el diseño.

- ¿Qué datos necesitamos guardar? ¿Quién puede verlos y cómo se recupera una cuenta?

- ¿Quién tiene acceso a producción? ¿Dónde guardamos las credenciales y qué daño podría causar la filtración de una sola de ellas?

- ¿Podría ejecutarse un archivo subido por un usuario? ¿Podría una URL enviada por él hacer que mi servidor accediera a la red interna?

- ¿Qué pasa si un servicio externo da una respuesta inesperada? ¿Dónde están los límites de confianza del sistema?

- Si pierdo la base de datos ahora, ¿puedo restaurarla?

## ¿Qué hago con el código que ha generado la IA?

**Trataría la aplicación como un prototipo hasta tener pruebas suficientes para considerarla un producto.** Aprovecharía el trabajo de la IA en la interfaz, las reglas de negocio, las migraciones, las API, las pruebas y la infraestructura.

Empezaría por seguir el recorrido de los datos. ¿Por dónde entran? ¿Cómo se validan? ¿Quién los lee? Con eso ya puedo modelar amenazas, revisar la autenticación y los permisos, comprobar las dependencias y la configuración y escribir pruebas para los usos indebidos que podemos prever.

Parte de ese trabajo me dirá qué vigilar en producción, cómo recuperar el sistema y qué tendré que mantener. En los buenos equipos, quienes se ocupan de la calidad, la seguridad y las operaciones participan en esas decisiones mientras se desarrolla el producto.

## «Pero funciona»

Si un puente aguantó diez coches durante una prueba, ¿aguantará diez mil a lo largo de los años? ¿Cómo responderá un SaaS que me ha funcionado una semana ante accesos simultáneos, ataques automatizados, cortes de conexión y fallos de otros servicios? Dentro de cinco años, ¿podré recuperar los datos que prometí guardar?

El esfuerzo de construir software a veces ponía un límite a la complejidad de lo que conseguía poner en marcha. Hoy puedo hacer una petición como esta.

> Configura la autenticación, el soporte para varios clientes, los pagos, el panel de administración, la subida de documentos, la integración con Stripe, el envío de correos y el despliegue.

En minutos puedo ver en pantalla el resultado de lo que antes llevaba días o semanas de programación. Por eso el vibe coding resulta tan útil para probar una idea. En esos mismos minutos puedo acabar con un sistema que ya no sé explicar.

Por eso creo que cada vez hará más falta alguien que entienda el negocio, sepa hasta dónde puede propagarse un fallo y se pregunte si tenía sentido construir así el sistema. De esa persona espero que sepa decirme cuánto puede ceder la estructura y qué margen nos queda.

En la pantalla ya se ve el edificio. **¿Quién ha calculado las zapatas?**

En la siguiente entrada explico [qué comprobaciones de seguridad haría en un prototipo creado con vibe coding](/es/tecnologia/seguridad-basica-en-el-vibe-coding-antes-de-pasar-de-prototipo-a-producto/).
