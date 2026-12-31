# Cuando la estafa comienza con una invitación al consejo

Published: 2026-12-08
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/cuando-la-estafa-comienza-con-una-invitacion-al-consejo/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/quando-o-golpe-comeca-com-um-convite-para-o-conselho/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Seguridad de la información, Ingeniería social, Inteligencia artificial, Agentes de IA, OSINT, Fraude digital, Gobernanza

---

*Estafa de reclutamiento de la junta: cómo se puede usar la información profesional pública, el reconocimiento y las expectativas financieras en los ataques de ingeniería social.*

<figure class="editorial-photo">
  <img src="/assets/images/quando-o-golpe-comeca-com-um-convite-para-o-conselho/board-of-directors.webp" alt="Los miembros de la junta se sientan alrededor de una mesa larga en una sala de reuniones." width="768" height="1024" loading="lazy" decoding="async">
  <figcaption>La junta del Centro para las Relaciones Interreligiosas en 2013. Esta reunión no estaba relacionada con la invitación discutida aquí. Festival de las Religiones / <a href="https://commons.wikimedia.org/wiki/File:Center_for_Interfaith_Relations_Board_of_Directors_meeting_April_25%2C_2013.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

En diciembre de 2026 recibí un correo electrónico de un supuesto reclutador ejecutivo interesado en mi participación en un consejo de administración. La remuneración anual indicativa varió entre R$ 350 mil y R$ 1,6 millones, y podría ser mayor dependiendo de las responsabilidades asumidas.

El mensaje menciona mi carrera como CTO y CEO, mi trabajo en estrategia de software, gobierno técnico e inteligencia artificial aplicada.

No era una oferta de trabajo genérica, era una oportunidad construida alrededor de mi perfil profesional.

El tema despertó mi interés por otra razón: investigar cómo este tipo de enfoque puede funcionar como un mecanismo de ingeniería social.

## La estafa de reclutamiento ejecutivo

Existe un tipo de fraude conocido como *Estafa de reclutamiento de la junta*, dirigido a ejecutivos, empresarios, consultores y profesionales con experiencia en posiciones de liderazgo. [Navegar hacia delante describe este patrón de enfoque](https://navigateforward.com/board-recruiting-scams-alert/), que comienza con una invitación a un consejo y puede evolucionar a cobrar por materiales profesionales.

A diferencia de las estafas laborales tradicionales, la víctima no necesita buscar trabajo. El contacto puede ocurrir precisamente en un momento de estabilidad profesional.

El supuesto reclutador presenta una oportunidad de participar en un consejo administrativo o asesor, generalmente asociado con elementos tales como:

- Alta remuneración;
- Confidencialidad del proceso de selección;
- Participación en decisiones estratégicas;
- Reconocimiento de la experiencia profesional;
- Posibilidad de participación;
- Acceso a una red de ejecutivos e inversores.

Estos elementos también están presentes en los procesos legítimos de contratación, y precisamente esta similitud hace que el fraude sea difícil de identificar.

## Cuando la víctima ya ha proporcionado la información necesaria

Durante años, hemos estado construyendo nuestra presencia digital profesional. Publicamos artículos, actualizamos CV, describimos proyectos, compartimos experiencias y participamos en eventos.

Esta información ayuda a los clientes, socios y reclutadores a entender nuestras operaciones.

También están disponibles para personas con malas intenciones.

Un perfil profesional público puede revelar:

- Experiencias anteriores;
- habilidades técnicas;
- intereses profesionales;
- posicionamiento de mercado;
- relaciones comerciales;
- Proyectos recientes;
- Vocabulario utilizado por el propio profesional.

El atacante no necesita inventar una historia completamente nueva. Puede construir una narrativa utilizando información verdadera.

Un mensaje que reconoce con precisión nuestra experiencia tiende a recibir una atención diferente a la que clasificamos inmediatamente como spam.

## La inteligencia artificial reduce el coste de la personalización

La ingeniería social personalizada no es nada nuevo. Lo que está cambiando es la capacidad de hacer este trabajo a escala.

Los modelos de lenguaje pueden ser utilizados para analizar información profesional pública y producir mensajes adaptados a diferentes perfiles. Mi lectura es que esta capacidad reduce el esfuerzo requerido para preparar un enfoque personalizado.

La misma operación fraudulenta puede implicar que un director financiero hable de gobernanza financiera, un CTO hable de riesgos tecnológicos y un ejecutivo comercial hable de expansión del mercado.

Cada destinatario tiene una oportunidad aparentemente específica.

No tengo pruebas de que el mensaje que recibí haya sido producido por inteligencia artificial. Sin embargo, el caso ilustra el tipo de personalización que estas herramientas pueden facilitar.

La calidad de la escritura por sí sola no es un criterio suficiente para evaluar la legitimidad.

## El primer mensaje no necesita contener una amenaza

Un aspecto interesante del correo electrónico que recibí es que no presentaba una amenaza técnica inmediata.

No hubo archivos adjuntos ejecutables, solicitudes de pago, solicitudes de contraseña o amenazas de pérdida de oportunidad.

Solo había una invitación para una conversación.

Analicé el archivo de mensaje original, incluyendo sus encabezados SMTP. Los principales mecanismos de autenticación mostraron resultados positivos:

| Mecanismo | Resultado |
|---|---|
| SPF | PASS |
| DKIM | PASS |
| DMARC | PASS |

El mensaje se había transmitido a través de la infraestructura de Gmail.

Esto demostró que las verificaciones de autenticación del correo electrónico habían pasado, pero no demostró la identidad profesional declarada o la conexión del remitente con la empresa presentada.

El supuesto socio de una empresa de reclutamiento de ejecutivos usó una cuenta gratuita de Gmail, a pesar de proporcionar su propio dominio institucional.

También identifiqué un píxel de seguimiento de apertura de mensaje invisible.

Ninguno de estos elementos, de forma aislada, demuestra fraude, pero deben considerarse en el contexto del enfoque.

**Autenticar un correo electrónico no es autenticar una relación de confianza.**

## El currículo como oportunidad de monetización

Una de las variantes documentadas de la estafa ocurre después de que el candidato muestra interés.

El reclutador identifica una supuesta insuficiencia en su documentación profesional. Podría ser un currículum que no cumple con los estándares internacionales, la ausencia de una biografía ejecutiva o alguna certificación requerida para participar en los consejos.

El candidato es dirigido a un proveedor de servicios que promete resolver el problema.

La oportunidad profesional ahora depende del pago.

En 2019, el [La Comisión Federal de Comercio (FTC) de Estados Unidos ha anunciado una demanda](https://www.ftc.gov/news-events/news/press-releases/2019/02/ftc-halts-fake-job-opportunity-resume-repair-operation) Según la FTC, los candidatos prepagaron entre $1,200 y $2,500 por servicios de currículum y reclutamiento, según su propia declaración de impuestos, y los candidatos pagaron por adelantado entre $1,200 y $2.500 por servicios de currículum y contratación. [alerta a los candidatos](https://consumer.ftc.gov/consumer-alerts/2019/02/job-seekers-avoid-executive-placement-scams).

El valor de la oportunidad prometida puede cambiar la percepción del coste del servicio.

Un gasto de unos pocos miles de reales puede parecer pequeño en comparación con la expectativa de un salario anual de más de un millón.

El producto que se vende, en este caso, no es necesariamente el currículum. Es la expectativa de acceso a la oportunidad.

## La confidencialidad como mecanismo de protección

Los procesos legítimos de reclutamiento de ejecutivos pueden requerir confidencialidad.

Una empresa puede estar reemplazando a un ejecutivo, reorganizando su junta directiva o preparando un cambio estratégico que aún no se ha anunciado al mercado.

Sin embargo, hay una diferencia importante entre preservar la identidad del arrendatario y evitar la verificación de la identidad del reclutador.

Una empresa de contratación legítima debe permitir que su existencia, sus representantes y sus canales de comunicación sean verificados de forma independiente.

La confidencialidad del mandato no debe hacer imposible la validación de la empresa responsable de la selección.

Cuando esto sucede, la confidencialidad puede dejar de proteger una operación comercial y comenzar a proteger la narrativa presentada al candidato.

## El ataque ocurre en capas

No todos los ataques de ingeniería social buscan obtener dinero o credenciales en la primera interacción.

Un enfoque inicial puede estar dirigido únicamente a establecer la confianza.

La interacción puede evolucionar en solicitudes de CV, referencias profesionales, documentos personales, información comercial o registro en plataformas de contratación.

Cada nueva solicitud parece razonable cuando se considera individualmente.

El problema aparece cuando miramos el proceso en su conjunto.

En mi opinión, esta progresión también representa un desafío para los sistemas de seguridad automatizados. Un mensaje analizado de forma aislada puede parecer inofensivo, mientras que la secuencia de interacciones revela un comportamiento sospechoso.

## El reto para los agentes de seguridad

He estado explorando el uso de agentes de inteligencia artificial para evaluar el riesgo de estafas.

Este caso ayuda a entender por qué un agente de esta naturaleza no debe limitarse al análisis técnico de un mensaje.

Una investigación más exhaustiva debe tener en cuenta diferentes dimensiones:

| Dimensión | Qué investigar |
|---|---|
| Autenticidad técnica | Encabezados, SPF, DKIM y DMARC |
| Identidad | Existencia y relación profesional del remitente |
| Infraestructura | Dominios, certificados e historial de registro |
| Reputación | Referencias y quejas independientes |
| Contexto | Compatibilidad del enfoque con el destinatario |
| Persuasión | Exclusividad, reconocimiento y expectativas financieras |
| Comportamiento | Evolución de las solicitudes durante la interacción |

El resultado no debe ser necesariamente una clasificación binaria entre legítimo y fraudulento.

En muchos casos, la respuesta más útil es identificar un conjunto de riesgos, detallar la evidencia disponible e indicar qué controles aún se necesitan.

Un agente de seguridad también necesita saber cómo reconocer lo que no pudo verificar.

## Cómo comprobar una oportunidad

Antes de avanzar en una negociación ejecutiva recibida por un contacto desconocido, considero importante adoptar algunas prácticas:

- Buscar de forma independiente la empresa de contratación;
- Revisar la historia profesional del reclutador;
- Confirma tu enlace a través de un canal institucional;
- Investigar la edad y reputación del dominio;
- Evitar el envío de documentos personales de forma prematura;
- No utilice enlaces recibidos para autenticar cuentas personales;
- Tenga cuidado con los pagos requeridos como condición para continuar en el proceso de selección.

La [Asociación de Consultores de Búsqueda y Liderazgo Ejecutivo (AESC) mantiene una orientación específica sobre el fraude de contratación ejecutiva](https://www.aesc.org/recruitment-fraud-alert/).

La existencia de un sitio web institucional, un perfil profesional o un mensaje técnicamente autenticado no elimina la necesidad de estas comprobaciones.

## Reconocimiento profesional como superficie de ataque

Hay una diferencia entre un mensaje que intenta asustar a su destinatario y uno que intenta valorarlos.

Estamos acostumbrados a identificar estafas asociadas con amenazas, cargos inesperados y situaciones urgentes.

Pero también hay enfoques que exploran el reconocimiento, la pertenencia, la ambición y las expectativas profesionales.

En el caso que investigué, encontré características consistentes con fraude documentado de reclutamiento de ejecutivos. Sin embargo, no encontré suficiente evidencia para decir que esa oportunidad específica era fraudulenta.

Mi decisión fue no avanzar sin validación independiente.

La lección que queda es que la seguridad digital no puede limitarse a proteger dispositivos, credenciales y redes.

Nuestra identidad profesional, nuestra reputación y nuestras expectativas también constituyen superficies de ataque.

Y a veces un ataque comienza con un mensaje que parece simplemente reconocer el valor de nuestro trabajo.

## Referencias

- Comisión Federal de Comercio — [*Solicitantes de empleo: eviten las estafas de colocación ejecutiva*](https://consumer.ftc.gov/consumer-alerts/2019/02/job-seekers-avoid-executive-placement-scams).
- Comisión Federal de Comercio — [*La FTC suspende la falsa oportunidad de trabajo y reanuda la operación de reparación*](https://www.ftc.gov/news-events/news/press-releases/2019/02/ftc-halts-fake-job-opportunity-resume-repair-operation).
- AESC — [*Alerta de Fraude de Reclutamiento: Lo que los Clientes y Candidatos Deben Saber*](https://www.aesc.org/recruitment-fraud-alert/).
- Navegar hacia adelante — [*El auge de las estafas de reclutamiento de la junta: lo que los ejecutivos deben saber*](https://navigateforward.com/board-recruiting-scams-alert/).
- Empresa rápida — [*Estas costosas estafas de reclutadores y escritores de currículums están dirigidas a ejecutivos*](https://www.fastcompany.com/91611875/these-costly-recruiter-and-resume-writer-scams-are-targeting-executives-technology-recruting-resume-scams).
