# Antes del modelo: cómo enmarcar un problema de producto para el aprendizaje automático

Published: 2023-02-25
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/antes-del-modelo-como-enmarcar-un-problema-de-producto-para-el-aprendizaje-automatico/
Language: es-ES
Portuguese original: https://www.gpupo.com/artigos/gestao-de-produto-e-machine-learningh-uma-combinacao-poderosa-para-impulsionar-o-futuro-das-empresas/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-07
Tags: AI, Aprendizaje automático, Producto

---

El aprendizaje automático no comienza con la elección de una plataforma o un algoritmo, sino con una decisión que debe tomarse repetidamente bajo incertidumbre.

“Usar la IA para entender a los clientes” aún no define un problema. “Ordenar solicitudes de soporte por la probabilidad de requerir asistencia urgente, antes de la primera respuesta” es más cercano: hay una unidad de análisis, un momento de decisión, una acción y un resultado observable.

Para los profesionales de productos, la cuestión central no es solo si un modelo puede producir una predicción, sino si esta predicción cambia una decisión de una manera útil, segura y medible.

## Comience con la decisión, no con los datos disponibles

Una formulación inicial debe registrar:

- **quien decide:** persona, servicio o flujo automatizado;
- **cuando usted decide:** antes, durante o después de un determinado evento;
- **qué acciones son posibles:** priorizar, recomendar, bloquear, revisar o no actuar;
- **qué información existe en ese momento:** sin incluir datos que solo aparecen más tarde;
- **cuyo resultado importa:** para el usuario, negocio y operación;
- **¿Cuál es el coste del error:** falso positivo, falso negativo, retraso o falta de respuesta;
- **¿Qué alternativa existe?:** regla simple, búsqueda, proceso manual o ninguna intervención.

Esta descripción permite preguntar si el aprendizaje automático es necesario. [Las Reglas de aprendizaje automático](https://developers.google.com/machine-learning/guides/rules-of-ml) de Google recomiendan comenzar con métricas, mantener el primer modelo simple y establecer una línea de base. Una heurística comprensible puede resolver el problema o proporcionar la comparación mínima para justificar la siguiente complejidad.

## La predicción no responde automáticamente a una pregunta causal

Un modelo supervisado puede aprender relaciones útiles para predecir un resultado observado en los datos. Esto no significa que haya estimado el efecto de cambiar una variable.

Consideremos dos preguntas:

1. **¿Qué clientes son más propensos a cancelar?**
2. **¿Cuánto cambiaría su cancelación si ofreciéramos un descuento?**

La primera es una pregunta predictiva. La segunda compara un resultado observado con un escenario contrafactual — lo que le habría sucedido a la misma población sin la intervención. Responder a la segunda requiere un diseño causal, como un experimento adecuado o una estrategia de identificación justificable; no es suficiente incluir “descuento” entre las variables de un modelo predictivo.

El mismo cuidado se aplica a “¿cuál es el impacto del precio en la compra?”. Los datos históricos pueden mostrar que el precio y la conversión varían juntos, pero las promociones, el inventario, el segmento, el canal y la estacionalidad también pueden cambiar. Un modelo puede predecir la conversión sin identificar el efecto causal del precio.

El aprendizaje automático puede participar en métodos causales. La distinción sigue siendo necesaria porque los datos, la evaluación y el objetivo son diferentes.

## Convertir el problema en una tarea evaluable

Después de definir la decisión, describa lo que producirá el modelo.

Ejemplos:

- **clasificación:** ¿La transacción requiere revisión?
- **clasificación:** ¿Qué elemento debe aparecer primero?
- **regresión:** ¿Qué demanda se espera para el período?
- **detección:** ¿Se desvía este comportamiento del patrón conocido?
- **recomendación:** ¿Qué opciones son más relevantes en este contexto?

La categoría no solo determina la métrica. En un triage, equivocarse en un caso urgente puede costar más que referir un caso ordinario para su revisión. La precisión promedio puede ocultar esta diferencia.

El plan debe explicar:

- población y periodo evaluados
- definición de la etiqueta;
- horizonte de pronóstico;
- segmentos relevantes;
- costo de los tipos de error;
- el desempeño de la alternativa actual;
- umbral que justificaría un cambio en el producto.

Si la etiqueta es una aproximación imperfecta del objetivo, documente la distancia. Los clics no son satisfacción; el tiempo de pantalla no es valioso; la decisión previa de un analista no es necesariamente la verdad objetiva.

## La evaluación fuera de línea no es un resultado de producto

La separación de los datos de entrenamiento y prueba le permite estimar el comportamiento del modelo en ejemplos no utilizados en el entrenamiento. En problemas temporales, la prueba debe respetar el tiempo: la capacitación en el pasado y la evaluación de datos posteriores generalmente representa la implementación mejor que la distribución aleatoria de registros.

Sin embargo, mejorar una métrica fuera de línea no demuestra una mejora del producto. En producción, la predicción cambia lo que ven los usuarios y operadores, crea bucles de retroalimentación y puede cambiar los mismos datos utilizados en la capacitación futura.

Una recomendación más clicada puede reducir la diversidad. Un filtro más agresivo puede reducir el fraude y bloquear a los clientes legítimos. Una priorización puede reducir el tiempo promedio mientras aumenta la espera para un segmento.

Por lo tanto, separa:

- **métricas de modelo:** precisión, recuperación, calibración o error, dependiendo de la tarea;
- **métricas de producto:** finalización del viaje, satisfacción, retención o resultado operativo;
- **contramétricas:** daños, desigualdad entre grupos, quejas, costes y cargas de revisión;
- **métricas del sistema:** latencia, disponibilidad, coste y actualización de datos.

<figure class="editorial-photo">
  <a href="https://commons.wikimedia.org/wiki/File:Confusion_Matrix_Metrics.png">
    <img src="/assets/images/referencias-wikipedia/matriz-confusao.png" alt="Cuatro matrices de confusión distinguen los valores reales y predichos y resaltan la precisión, precisión, recuerdo y especificidad." width="481" height="483" loading="lazy" decoding="async">
  </a>
  <figcaption>La matriz de confusión separa la clase real de la clase predicha. FP identifica un falso positivo: el sistema predice la clase positiva cuando es falsa. Los cuatro gráficos resaltan diferentes métricas, sin presentar resultados de un detector específico. Autor: Hssiqueira. <a href="https://commons.wikimedia.org/wiki/File:Confusion_Matrix_Metrics.png">Wikimedia Commons</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.en">CC0</a>. Copia optimizada.</figcaption>
</figure>

## Diseña la experiencia para la incertidumbre y el error

Los modelos no tienen que decidir solos. El producto puede usar la predicción para ordenar el trabajo, sugerir opciones o enviar casos ambiguos a una persona.

La [People + IA Guidebook](https://pair.withgoogle.com/guidebook-v2/) organiza las prácticas de diseño para las aplicaciones de IA, incluyendo la definición de valor, la recopilación de comentarios, la explicación y el manejo de fallas.

Algunas decisiones de interfaz deben tomarse antes de la implementación:

- ¿Sabe el usuario que está interactuando con una predicción?
- ¿Puedes corregir una recomendación inapropiada?
- ¿Existe una alternativa cuando el modelo o los datos no están disponibles?
- ¿Tiene un revisor el contexto, el tiempo y la autoridad para intervenir?
- ¿El producto explica lo suficiente para la decisión, sin inventar certeza?
- ¿La retroalimentación negativa produce investigación o simplemente se convierte en nuevos datos de entrenamiento?

“Tener a una persona en el proceso” no resuelve automáticamente los riesgos. Si la revisión simplemente confirma la sugerencia debido a la falta de información o tiempo, puede ser un paso decorativo.

## Los datos crean límites antes de crear ventajas

Un conjunto de datos representa decisiones y condiciones pasadas. Antes de usarlo, investigue:

- cómo y por qué se recopilaron los registros;
- que está ausente o subrepresentado;
- si la etiqueta depende del juicio humano;
- si los atributos estarán disponibles en el momento de la previsión;
- si existe autorización y propósito para el procesamiento;
- cuánto tiempo los datos siguen siendo relevantes;
- cómo se gestionarán las eliminaciones, correcciones y retención.

El uso de una variable disponible no significa que su uso sea necesario, legítimo o deseable. En decisiones con mayor impacto, el análisis legal, de seguridad y de dominio debe ser parte del diseño.

Los [NIST IA Marco de Gestión de Riesgos](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-ai-rmf-10) Estructura la gestión de riesgos en el gobierno, el mapa, la medida y la gestión. El marco no certifica un producto ni prescribe una lista universal; ayuda a mantener el contexto explícito, los asignados, los riesgos y las respuestas a lo largo del ciclo de vida.

## La producción es parte del producto ML

El modelo lanzado comienza a envejecer. Las fuentes cambian, los comportamientos se adaptan, las integraciones se rompen y las diferencias entre el entrenamiento y la ejecución pueden degradar los resultados.

El plan operativo debe responder:

- qué se monitoreará y con qué frecuencia;
- cómo detectar los datos faltantes, el retraso y el cambio de distribución
- quien recibe la alerta;
- cuando recalibrar o volver a entrenar;
- qué versión de los datos y modelo produjo una decisión;
- cómo revertir la implantación;
- cuando suspende el sistema.

El seguimiento de un promedio global solo puede ocultar fallas concentradas. Los segmentos definidos por contexto y riesgo deben evaluarse siempre que esto se pueda hacer de una manera legítima y estadísticamente responsable.

## Una lista de verificación para el descubrimiento

Antes de aprobar la construcción, el equipo debe ser capaz de completar:

```text
Decisão:
Pessoa ou sistema responsável:
Momento da decisão:
Ação apoiada pela previsão:
Resultado desejado:
Custo de falso positivo e falso negativo:
Alternativa sem ML:
Dados disponíveis naquele momento:
Métrica offline:
Métrica de produto:
Contramétricas:
Plano de revisão e contestação:
Plano de monitoramento e reversão:
```

Los campos sin respuesta no detienen todos los experimentos, pero muestran dónde todavía hay una hipótesis o un riesgo no abordado.

[La hipótesis de aprendizaje automático para el fraude de seguro de salud](https://www.bpstrat.com.br/post/ia-no-combate-fraude-uma-oportunidade-pouco-explorada/) aplica parte de este pensamiento al priorizar los casos para la revisión humana, establecer una línea de base y hacer visible el costo de los falsos positivos.

## El modelo es parte de la intervención

El aprendizaje de productos y máquinas se encuentra en la decisión, no en el catálogo de herramientas. Un modelo técnicamente mejor puede ser innecesario, imposible de operar o inapropiado para el experimento. Una regla simple puede producir más valor porque es rápido, auditable y suficiente.

La elección solo se puede evaluar en función de una línea de base y dentro del sistema completo: datos, interfaz, personas, operación y efectos posteriores. El objetivo no es “usar IA”. Se trata de mejorar una decisión sin ocultar sus costes y limitaciones.
