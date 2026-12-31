# No crees un agente que conozca toda la empresa

Published: 2026-10-01
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/no-crees-un-agente-que-conozca-toda-la-empresa/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/nao-crie-um-agente-que-saiba-a-empresa-inteira/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Agentes de IA, Arquitectura de software, Gestión del contexto, Orquestación

---

Cuando una empresa comienza a trabajar con agentes de IA, aparece rápidamente una ambición comprensible:

<figure class="editorial-photo">
  <img src="/assets/images/nao-crie-um-agente-que-saiba-a-empresa-inteira/organizational-chart.webp" alt="Cuatro vicepresidentes informan a un presidente en un gráfico de ramificación." width="644" height="483" loading="lazy" decoding="async">
  <figcaption>Cómo una agencia de publicidad divide las responsabilidades. S.s.kulkarni9090 / <a href="https://commons.wikimedia.org/wiki/File:Departments_in_advertising_agencies.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

> **Vamos a crear un agente que conozca a toda la empresa.**

Productos, clientes, procesos, documentos, comerciales, financieros, operaciones, post-venta, contratos y personas.

En lugar de decidir qué agente debe obtener una tarea, solo pregunte todo en el mismo lugar.

En la práctica, no empezaría así.

El problema es que no se permite que un sistema consulte múltiples fuentes de la empresa, sino que se asume que un único agente debe mantener activos todos estos dominios, instrucciones y excepciones al mismo tiempo y decidir por sí solo cómo conciliarlos.

## El problema no es solo el tamaño

Las plantillas tienen una ventana de contexto limitada. Incluso cuando la información encaja en esta ventana, todavía tenemos que decidir qué merece estar presente en cada tarea.

Un material de OpenAI sobre [ingeniería de contexto](https://developers.openai.com/cookbook/examples/agents_sdk/session_memory) describe el equilibrio: demasiado contexto puede causar distracción, ineficiencia o fracaso; Demasiado poco contexto puede hacer que el agente pierda coherencia. La implicación que saco de esto no es que cada instrucción adicional empeore el resultado. Es solo que el contexto necesita selección.

Cuantas más reglas, documentos y excepciones coloquemos en el mismo agente, más difícil será saber qué parte interfirió en una mala decisión. También aumentan el coste de ejecución y el trabajo requerido para probar los cambios.

Por eso, en una conversación reciente, lo resumí simplemente:

> **Si quiero hacer un agente que conozca toda la empresa, no funcionará.
>bien.**

No quiero decir que exista una absoluta incapacidad para consultar amplios conocimientos corporativos, sino que el riesgo radica en tratar de transformar todo este conocimiento en el contexto permanente de una sola unidad de trabajo.

## El acceso no es contexto activo

Un agente puede tener acceso autorizado a una base de datos extensa sin recibir la base de datos completa en cada solicitud.

Puede conocer las fuentes disponibles y consultar solo lo que la tarea requiere:

```text
solicitação comercial
        ↓
identificar as fontes necessárias
        ↓
consultar CRM + política de preços
        ↓
responder com o contexto recuperado
```

Otra tarea podría usar diferentes fuentes:

```text
revisão de contrato
        ↓
modelo contratual + cláusulas aprovadas
        ↓
análise
```

En ambos casos, el conocimiento sigue siendo accesible, pero no ocupa el contexto cuando no es relevante.

Esta distinción también ayuda con los permisos. No es necesario que un agente tenga acceso de escritura a todos los sistemas solo porque algún día podría realizar una tarea relacionada con ellos. Las herramientas y las fuentes se pueden poner a disposición de acuerdo con la responsabilidad y el riesgo de cada flujo.

## Piensa en la especialización

Una mejor manera de comenzar es pensar en el agente como alguien que se especializa.

Un agente puede manejar un proceso de negocio. Otro puede generar documentos. Otro puede apoyar una operación específica.

Cada uno tiene:

```text
responsabilidade clara
contexto necessário
regras próprias
ferramentas
fontes relevantes
permissões
saídas esperadas
```

Esto reduce la cantidad de información que debe estar activa al mismo tiempo, y también facilita explicar qué debería suceder, crear casos de prueba y notar cuándo el resultado comienza a empeorar.

La especialización no requiere inmediatamente múltiples procesos o modelos. Podemos comenzar con un solo agente e instrucciones separadas, fuentes, herramientas y artefactos por responsabilidad. El límite lógico viene antes de la decisión de ejecutar cada parte como un agente independiente.

## Pero tampoco compartas demasiado

Hay una trampa en la dirección opuesta.

Cuando nos damos cuenta de que la especialización funciona, surge el deseo de crear un agente para cada pequeña acción:

- uno para consultar el CRM;
- otro para escribir un correo electrónico;
- otro para generar una tabla;
- otra para revisar la mesa;
- otro para guardar el archivo.

Pronto tendremos docenas de agentes y nadie sabe quién es el responsable del resultado final.

En la reunión, cuando surgió la pregunta “¿cuantos más agentes comparto, mejor?”, mi respuesta fue:

**hay un punto de equilibrio.**

Cada separación crea contratos, transferencias de contexto, manejo de errores, observabilidad y mantenibilidad. Si estos costes son mayores que la ganancia de enfoque, la división empeora la arquitectura.

## Usa la misma prueba que usarías con una persona

Me gusta hacer una pregunta sencilla:

> **¿Le daría estas responsabilidades a la misma persona?**

Si es así, probablemente puedan comenzar con el mismo agente. Si la respuesta es "esto ya se siente como dos trabajos diferentes", tal vez haya una división natural.

Por ejemplo:

```text
consultar informações
+
gerar relatório
```

Estas responsabilidades pueden pertenecer al mismo trabajo: un agente consulta fuentes conocidas, organiza los datos y produce resultados reconocibles.

Pero, si este flujo crece, acumula reglas incompatibles o falla repetidamente, podemos separar:

```text
agente de análise
        ↓
dados estruturados
        ↓
agente de documentos
```

En este diseño, la división tiene un contrato visible: el primero entrega datos estructurados; el segundo transforma estos datos en un documento. Todavía será necesario decidir quién valida el boleto y qué sucede cuando la entrada está incompleta.

La arquitectura puede evolucionar cuando surge la necesidad. No necesitamos predecir todas las fronteras desde el primer día.

## Cuándo mantener las responsabilidades juntas

Empezaría con el mismo agente cuando:

- las tareas persiguen el mismo objetivo;
- usar fuentes y reglas similares;
- una etapa depende directamente del razonamiento de la anterior;
- hay una salida final a la que puede responder una sola unidad;
- el coste de la transferencia de contexto sería mayor que la ganancia de aislamiento.

La separación de roles sigue siendo útil incluso en este escenario. La planificación, ejecución y revisión pueden producir artefactos distintos sin requerir tres agentes. Esta es la diferencia discutida en [Un agente o muchos? ¿Qué cambia al separar responsabilidades](/es/tecnologia/un-agente-o-varios-que-cambia-al-separar-responsabilidades/).

## Organizar para que pueda separarse más tarde

Incluso cuando mantenemos las responsabilidades juntas, podemos organizar artefactos para que la división futura sea más simple:

```text
projeto/
├── dados/
├── analises/
├── documentos/
└── output/
```

Si mañana una de estas áreas gana suficiente complejidad para justificar a su propio agente, parte de la separación ya estará preparada.

También ayuda a mantener formatos explícitos entre áreas. Un análisis guardado en datos estructurados puede ser consumido por otro proceso con menos ambigüedad que una conclusión oculta en el historial de una conversación.

Esto es más saludable que dibujar docenas de agentes antes de averiguar dónde están los límites reales del trabajo.

## Compartir capacidades, no todo el contexto

Los agentes especializados no necesitan vivir aislados. Pueden compartir:

- Competencias;
- normas corporativas aplicables a todos;
- referencias a fuentes oficiales;
- esquemas;
- plantillas;
- bases de conocimiento.

Compartir una capacidad no significa poner todo el conocimiento de la empresa dentro de cada agente.

Un agente comercial puede saber **cómo consultar** una determinada fuente sin cargar permanentemente todo lo que existe en ella. A [La habilidad puede empaquetar esta capacidad](/es/tecnologia/una-skill-tiene-mucha-menos-magia-de-lo-que-parece/), mientras que la herramienta recupera solo los datos necesarios para la tarea.

Las reglas verdaderamente universales pueden permanecer en el contexto común. El conocimiento del dominio, las instrucciones ocasionales y los grandes conjuntos de documentos se pueden cargar a pedido.

## El signo de dividir

No dividiría a un agente solo porque parezca grande, observaría su comportamiento en tareas representativas.

Algunos signos:

- fracasos recurrentes concentrados en un tipo de trabajo;
- instrucciones importantes que se ignoran;
- el contexto crece continuamente;
- tareas muy diferentes que compiten por las mismas reglas y herramientas;
- permisos demasiado amplios para parte de las solicitudes;
- dificultad para explicar claramente la responsabilidad del agente;
- productos que ya requieren contratos y validaciones independientes.

Una señal aislada no decide la arquitectura, por ejemplo, las instrucciones ignoradas pueden indicar un mensaje erróneo o una regla contradictoria, no necesariamente la necesidad de otro agente.

Antes de dividirme, registraría los casos que fallan y compararía el flujo actual con una pequeña división. Los criterios serían observar la calidad, el costo, el tiempo y el trabajo de coordinación. Sin esta comparación, podemos simplemente intercambiar un agente confuso por varios agentes difíciles de mantener.

## El objetivo no es tener muchos agentes

No se trata de tener unos pocos tampoco.

El objetivo es tener **agentes comprensibles**.

Un agente debe estar lo suficientemente especializado para mantener el enfoque, pero lo suficientemente amplio como para realizar un trabajo coherente de extremo a extremo.

En lugar de empezar preguntando:

> **¿Cuántos agentes necesita nuestra empresa?**

Prefiero otra pregunta:

> **¿Qué trabajos tienen sentido para existir como unidades independientes?**

La arquitectura aparece desde allí.

No intentes crear un cerebro artificial que mantenga activa a toda la empresa al mismo tiempo. Crea buenos expertos y deja que consulten solo lo que necesitan para completar cada trabajo.
