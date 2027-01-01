# Lo que subestimé en 2023 sobre la tecnología de 2025

Published: 2025-06-12
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/la-tecnologia-del-2025/
Language: es-ES
Portuguese original: https://www.gpupo.com/artigos/a-tecnologia-de-2025/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Tecnología, AI, Seguridad

---

En marzo de 2023 escribí sobre las tendencias tecnológicas que veía en el mercado. Al releer el artículo en 2025, me di cuenta del poco espacio que dediqué al cambio que más pesaba en mi valoración dos años después. La IA generativa ya formaba parte del desarrollo de software, el análisis de datos y la atención al cliente.

<figure class="editorial-photo">
  <img src="/assets/images/a-tecnologia-de-2025/microprocessor.webp" alt="Un pequeño circuito integrado con pines metálicos y la marca C4004." width="800" height="599" loading="lazy" decoding="async">
  <figcaption>El microprocesador Intel 4004. Peter1912 / <a href="https://commons.wikimedia.org/wiki/File:C4004_two_lines.jpg">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:C4004_two_lines.jpg#Licensing">dominio público</a>. Copia WebP sin recortar.</figcaption>
</figure>

En vez de contar aciertos y errores, me pregunté qué tendencias habían cambiado alguna decisión de producto, arquitectura o seguridad. ¿Cuáles llegaron a producción y cuáles se quedaron en promesas?

## En qué acerté y dónde me quedé corto
{: id="lo-que-se-confirmó"}

### La privacidad y la seguridad ganaron peso

Con la expansión de la IA generativa, el control sobre los datos, el cifrado y el cumplimiento normativo han recibido más atención. La LGPD y el RGPD (GDPR en inglés) empezaron a influir en las decisiones sobre productos, integraciones y almacenamiento.

Para mí, esta predicción se confirmó porque la privacidad y la seguridad comenzaron a afectar directamente la elección de los proveedores, la arquitectura de las aplicaciones y el lugar donde se pueden procesar los datos.

### Las interfaces naturales han cambiado de formato

El pronóstico fue correcto, pero la forma era diferente de lo que se imaginó. Los asistentes de voz y la realidad virtual han avanzado más lentamente, mientras que las interfaces de IA conversacionales se han extendido rápidamente.

El uso natural de la tecnología comenzó a ocurrir principalmente a través del texto y el contexto, lo que ha movido la discusión de gestos y dispositivos a la capacidad de expresar una intención y recibir una respuesta útil.

### La automatización ha avanzado más que la robótica física

Las empresas han automatizado tareas con IA, bots, RPA y modelos generativos. La robótica física también ha evolucionado, pero el impacto más inmediato ha venido de la automatización digital y las herramientas que ayudan a las personas a analizar, decidir y producir.

Esta diferencia es importante porque la automatización digital generalmente requiere menos inversión inicial y puede incorporarse gradualmente a los procesos existentes.

### La sostenibilidad entró en las decisiones técnicas

La sostenibilidad y el impacto ambiental ya no son temas restringidos a la comunicación institucional. La nube, el hardware, la energía y la arquitectura ahora también se evalúan en función de la eficiencia y el consumo.

El movimiento sigue siendo desigual, pero la eficiencia energética de los chips y la forma de operar los centros de datos ya forman parte de la conversación técnica. Los criterios deben aplicarse al coste real de realizar un servicio, no solo a su intención.

### La computación cuántica aún no ha alcanzado una operación generalizada

El interés en la computación cuántica ha seguido siendo alto, pero la adopción práctica a gran escala aún no ha ocurrido. Para la mayoría de los equipos, sigue siendo un área de investigación y una posibilidad a largo plazo, no una tecnología para resolver problemas cotidianos.

### Blockchain fuera de las criptomonedas no ha encontrado escala

Las aplicaciones de Blockchain en salud, logística y trazabilidad no han visto la adopción generalizada que muchas predicciones sugirieron. Hubo experimentos y casos específicos, pero la tecnología no se convirtió en una capa estándar en estos sectores.

El resultado refuerza un criterio simple: una tecnología necesita resolver un problema existente mejor que las alternativas ya disponibles. El uso de una estructura distribuida, en sí mismo, no crea valor.

## Lo que subestimé de la IA generativa
{: id="el-pronóstico-que-estaba-fuera-del-centro"}

Al revisar las previsiones en 2025, me llamó la atención la distancia entre demostrar que un modelo funciona e incorporarlo a un producto.

Creo que parte de la explicación está en los datos disponibles, las herramientas, la interfaz y la forma de validar cada respuesta. Si cambian esas condiciones, un mismo modelo puede dar resultados muy distintos.

## Fuerzas que seguiría en 2025

### IA generativa en producción
{: id="la-ia-generativa-en-la-producción"}

Los modelos de lenguaje comenzaron a incorporarse en los flujos de trabajo, productos y sistemas internos. El desafío ya no es demostrar que un modelo puede generar una respuesta, sino definir dónde puede actuar, cómo se validará su salida y qué coste aceptará la operación.

Empezaría con una tarea delimitada, con un resultado medible y la posibilidad de revisión humana. Aumentaría el alcance solo después de observar la calidad, la latencia, el coste y la tasa de fallas.

### IA privada y enfocada

Los modelos más pequeños, la ejecución local y el entrenamiento con datos internos tienen sentido cuando la privacidad, la latencia o el coste son más importantes que la capacidad general del modelo más grande disponible.

Las pasarelas privadas, los modelos especializados y el ajuste interno pueden reducir la dependencia de las API públicas. Esta elección requiere medir la calidad lograda y el coste de mantener la infraestructura, sin dar por hecho que un mayor control siempre compensa.

### Observabilidad como trazabilidad

Los registros, las métricas y el rastreo siguen siendo necesarios, pero por sí solos no explican por qué un sistema basado en IA tomó una determinada decisión. En aplicaciones de este tipo, también registraría el contexto utilizado, las herramientas llamadas, la versión del modelo, la latencia, el coste y las acciones realizadas.

OpenTelemetry, Jaeger y Grafana pueden formar parte de este marco. El punto central es poder reconstruir una ejecución e identificar si el problema proviene del modelo, los datos, la integración o la propia aplicación.

### Arquitecturas compuestas y orientadas a eventos

Las plataformas modulares, la comunicación de eventos y los servicios componibles ayudan a separar las responsabilidades y reemplazar partes del sistema. Kafka, NATS, Prefect y Airflow son ejemplos de herramientas que pueden apoyar este enfoque, dependiendo del tipo de flujo y la capacidad operativa del equipo.

La flexibilidad también introduce puntos de fallo. Para evitar que el desacoplamiento solo distribuya la complejidad, hay que definir los contratos, el control de versiones, la idempotencia, la observabilidad y la gestión de errores.

### Tecnología con responsabilidad

La sostenibilidad, el impacto social y la ética digital deben entrar en la arquitectura desde el principio. En los sistemas de IA, esto incluye la evaluación del consumo de energía, la calidad y el origen de los datos, la auditabilidad y los efectos en las personas afectadas por las decisiones del sistema.

Estos criterios no sustituyen a los de rendimiento y coste, sino que amplían la evaluación de modo que una solución técnicamente eficiente sea también operativa y defendible en el contexto en el que se utilizará.

### Seguridad por defecto

Zero Trust, MFA, cifrado y protección de datos confidenciales siguen siendo fundamentales. La diferencia es que los sistemas de IA también introducen identidades no humanas capaces de consultar bases de datos, abrir archivos, llamar a API y cambiar registros.

Trataría a cada agente como si fuera su propia identidad, con credenciales específicas, privilegios mínimos, límites de acción, registro de actividades y supervisión en puntos críticos. Un fallo de configuración o autorización debe ser reversible antes de que afecte a toda la operación.

### Interfaces invisibles

Las interfaces conversacionales y contextuales pueden desaparecer dentro de los productos cuando el usuario puede expresar una intención sin navegar por muchas pantallas. Este modelo funciona mejor cuando las acciones son predecibles, el resultado puede confirmarse y hay una alternativa clara para corregir un error.

Por lo tanto, la interfaz invisible no elimina la interfaz visual. En operaciones de mayor riesgo, la aplicación aún necesita mostrar lo que se cambiará, solicitar confirmación y permitir la auditoría posterior.

## ¿Qué tendría en cuenta para decidir?

Las predicciones de 2023 fueron útiles cuando ayudaron a identificar problemas concretos y guiar las opciones. Para evaluar una tecnología en 2025, comenzaría con cinco preguntas:

- qué limitación del producto o de la operación ayuda a superar;
- cómo se medirá el resultado;
- qué datos y permisos se requerirán;
- qué costes de operación y mantenimiento puede absorber el equipo;
- cómo detener o revertir el comportamiento cuando algo sale mal.

Incluiría una tecnología en la hoja de ruta cuando pudiera explicar qué limitación reduce, quién va a administrarla y qué pruebas me harían reconsiderar la decisión.
