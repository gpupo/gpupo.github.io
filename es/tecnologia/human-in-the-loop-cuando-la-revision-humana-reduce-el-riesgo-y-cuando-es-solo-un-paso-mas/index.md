# Human in the Loop: cuando la revisión humana reduce el riesgo, y cuando es solo un paso más

Published: 2023-03-15
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/human-in-the-loop-cuando-la-revision-humana-reduce-el-riesgo-y-cuando-es-solo-un-paso-mas/
Language: es-ES
Portuguese original: https://www.gpupo.com/artigos/human-in-the-looph-aprimorando-a-inteligencia-artificial-atraves-da-colaboracao-humano-maquina/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: AI, En el mundo de los negocios, Gobernanza

---

Añadir aprobación humana después de la respuesta de un modelo parece una solución simple para reducir errores. En muchos flujos, sin embargo, a la persona se le dan cientos de decisiones, poco contexto y ningún poder real para detener el proceso.

<figure class="editorial-photo">
  <img src="/assets/images/human-in-the-looph-aprimorando-a-inteligencia-artificial-atraves-da-colaboracao-humano-maquina/system-administrator.webp" alt="Dos personas revisan el equipo dentro de un gabinete abierto contra una lista." width="1280" height="989" loading="lazy" decoding="async">
  <figcaption>Inspección de equipos durante las pruebas de aceptación. Rick Naystatt, Marina de los EE. <a href="https://commons.wikimedia.org/wiki/File:System_Administrators_Burnside_Franswells_Acceptance_Testing.jpg">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:System_Administrators_Burnside_Franswells_Acceptance_Testing.jpg#Licensing">dominio público</a>. Copia WebP sin recortar.</figcaption>
</figure>

Hay un humano en el diagrama, pero no hay una supervisión efectiva.

Human in the Loop (HITL) describe los entornos en los que las personas participan en la capacitación, evaluación, toma de decisiones u operación de un sistema automatizado. El término por sí solo no define qué persona participa, qué necesita verificar o qué sucede cuando no está de acuerdo con el modelo.

## Hay diferentes humanos en el bucle

Una implementación HITL puede incluir roles distintos:

* **anotador:** clasifica ejemplos utilizados en la formación o evaluación;
* **experto en dominios:** interpreta casos que requieren conocimientos específicos
* **revisor:** comprueba una salida antes de que surta efecto;
* **decisor:** utiliza la recomendación del sistema como un insumo para su propia decisión;
* **operador:** supervisa el sistema y responde a las excepciones
* **persona afectada:** impugnar o solicitar la revisión de una decisión.

La mezcla de estos roles crea una falsa sensación de control. Los que etiquetan los datos no siempre tienen la autoridad para evitar una decisión. Los que aprueban una salida pueden no conocer los criterios utilizados en la capacitación. Los afectados por el resultado pueden ni siquiera saber que hubo un sistema automatizado en el proceso.

El NIST [IA Risk Management Framework][1] recomienda definir y diferenciar responsabilidades en entornos humanosAIAI. Esta definición debe ocurrir antes de elegir dónde colocar un botón de aprobación.

## Los humanos también pueden cometer errores

La revisión humana no elimina automáticamente el sesgo. Las personas pueden confirmar la recomendación de la máquina sin un análisis suficiente, aplicar diferentes criterios entre casos, trabajar bajo presión o no recibir la información adecuada para impugnar el resultado.

[El propio NIST señala][2] que los sesgos humanos y sistémicos pueden entrar en diferentes etapas del ciclo de vida y que, bajo ciertas condiciones, la interacción entre el ser humano y la IA puede amplificar los sesgos en lugar de reducirlos.

Por lo tanto, “revisado por una persona” no es una métrica de calidad. Para evaluar el control, me gustaría preguntar:

* ¿Conoce el revisor el propósito y los límites del sistema?
* ¿Puede acceder a los datos necesarios para tomar una decisión?
* ¿Tiene tiempo compatible con la complejidad del caso?
* ¿Puede estar en desacuerdo sin sufrir presión operativa?
* ¿Puede interrumpir o devolver la decisión?
* ¿Se ha registrado la divergencia?
* ¿Se refieren casos difíciles a alguien con habilidades diferentes?

Sin estas condiciones, la persona solo puede funcionar como una confirmación formal de la salida automática.

## No todos los casos requieren la misma revisión

Revisar manualmente todos los resultados puede ser inviable e incluso empeorar el control cuando el volumen hace que el análisis sea superficial. Una estrategia basada en el riesgo suele ser más operable.

```text
baixo risco e alta confiança
    → processamento automático + amostragem

risco moderado ou baixa confiança
    → revisão antes da execução

alto impacto, ambiguidade ou conflito
    → especialista + justificativa registrada

falha fora do comportamento esperado
    → interromper o fluxo e investigar
```

Los criterios de riesgo y confianza deben definirse para el dominio. Una puntuación de modelo puede ayudar a ordenar casos, pero debe calibrarse y compararse con los errores observados; no debe tratarse automáticamente como una probabilidad correcta.

## Un ejemplo con la clasificación de datos personales

Imagine un sistema que busca datos personales en documentos para respaldar el inventario y el control de acceso. El modelo sugiere una categoría y resalta el fragmento encontrado.

Una configuración de revisión podría registrar:

```yaml
documento: contrato-042
trecho_detectado: "..."
categoria_sugerida: dado_pessoal
regra_aplicada: identificador_direto
confiança_modelo: 0.71
decisão_revisor: corrigir_categoria
justificativa: "o trecho contém dado pessoal sensível"
encaminhamento: encarregado_de_dados
```

Este registro crea trazabilidad para evaluar dónde divergen el modelo y los revisores. Todavía no garantiza que se hayan encontrado todos los datos, que la categoría sea correcta o que el procesamiento cumpla con la Ley General de Protección de Datos.

El cumplimiento depende del propósito, la base legal, la necesidad, la seguridad, los derechos del sujeto y otras obligaciones. HITL puede apoyar el proceso; no reemplaza el análisis legal y la gobernanza de datos.

## Revisión de decisiones automatizadas en la LGPD

Artículo 20 [LGPD][3] El texto también proporciona acceso a información clara y adecuada sobre criterios y procedimientos, observando secretos comerciales e industriales, y garantiza al titular el derecho a solicitar la revisión de las decisiones tomadas únicamente en base al tratamiento automatizado de datos personales que afecten a sus intereses.

Esto no significa que añadir cualquier intervención humana automáticamente haga que el sistema cumpla con los requisitos, ni nos permite concluir, sin analizar el caso, que cada flujo automatizado está sujeto a los mismos requisitos.

Para un producto que toma decisiones que afectan a las personas, documentaría:

* qué decisiones están totalmente automatizadas;
* qué datos personales participan en ellos;
* ¿Qué efecto pueden producir?
* cómo recibe la información el titular;
* cómo solicita una revisión o impugna el resultado;
* quien analiza la solicitud;
* que nos permiten reconstruir la decisión.

La interpretación aplicable debe ser validada con profesionales responsables de la protección de datos y del contexto legal del producto.

## Qué medir después de la implementación

Un bucle necesita producir evidencia de que funciona. Algunas medidas posibles son:

* tasa de acuerdo entre el modelo y los revisores;
* frecuencia y tipo de correcciones;
* tiempo disponible y tiempo utilizado por revisión;
* Diferencia de decisión entre revisores
* número de casos aumentados;
* errores detectados tras la aprobación;
* Grupos o situaciones con mayor concentración de desacuerdos.
* decisiones impugnadas por los afectados.

Una tasa alta de acuerdo podría significar un buen rendimiento o demasiada revisión automática. Una tasa baja puede indicar un modelo inadecuado, criterios ambiguos o capacitación insuficiente del revisor. La métrica debe interpretarse junto con las muestras de casos.

## La pregunta es quién puede cambiar el resultado

HITL es útil cuando la persona agrega contexto, asume responsabilidad definida y es capaz de cambiar el curso de la decisión. El control se debilita cuando el revisor simplemente confirma una cola producida por otro sistema.

Empezaría diseñando roles, criterios de escalada y deteniendo la autoridad, luego registraría divergencias y errores para verificar si la intervención humana reduce el riesgo que motivó su creación.

Conseguir que alguien se sume a la corriente es fácil. Demostrar que esta persona es capaz de revisar es el trabajo de gobierno.

[1]: https://airc.nist.gov/airmf-resources/airmf/5-sec-core/ "IA RMF Core — NIST"
[2]: https://airc.nist.gov/airmf-resources/airmf/appendices/app-c-ai-risk-management-and-human-ai-interaction/ "Gestión de Riesgos de IA e Interacción Humano-IA - NIST"
[3]: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm "Lei n.o 13.709/2018 — LGPD"
