# Mejorar la experiencia del usuario requiere problemas, hipótesis y mediciones

Published: 2023-03-15
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/mejorar-la-experiencia-del-usuario-requiere-problemas-hipotesis-y-mediciones/
Language: es-ES
Portuguese original: https://www.gpupo.com/artigos/produto-e-a-experiencia-do-usuarioh-estrategias-e-praticas-para-melhorar-a-jornada-do-cliente-e-otimizar-recursos/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Producto, UX, Métricas

---

Una propuesta de interfaz puede parecer obviamente mejor y aún no resolver el problema que motivó el trabajo. El botón se hizo más visible, la página se ve más moderna y el flujo ganó un paso explicativo. Queda por ver si las personas completan la tarea con menos errores, menos esfuerzo o más confianza.

<figure class="editorial-photo">
  <img src="/assets/images/produto-e-a-experiencia-do-usuarioh-estrategias-e-praticas-para-melhorar-a-jornada-do-cliente-e-otimizar-recursos/computer-mouse.webp" alt="Un ratón con cable gris con tres botones sobre un fondo blanco." width="800" height="701" loading="lazy" decoding="async">
  <figcaption>Un ratón de tres botones como ejemplo de interfaz física. Darkone / <a href="https://commons.wikimedia.org/wiki/File:3-Tasten-Maus_Microsoft.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/2.5/">CC BY-SA 2.5</a>. Copia WebP sin recortar.</figcaption>
</figure>

Antes de discutir la solución, pediría una descripción verificable del problema.

```yaml
usuario:
tarefa:
problema_observado:
evidencia:
impacto:
hipotese_de_melhoria:
metrica_principal:
limites_e_guardrails:
custo_estimado:
```

Este registro no transforma UX en una cuenta exacta, impide que la preferencia, la hipótesis y el resultado sean tratados como la misma cosa.

## Comience con el comportamiento observado

“La comprobación es mala” es una evaluación. “La gente abandona el flujo después de recibir un mensaje genérico al registrar su tarjeta” describe un punto que puede ser investigado.

Las pruebas pueden provenir de diferentes fuentes:

* sesiones de investigación de usuarios;
* llamadas de apoyo;
* errores registrados por la aplicación;
* tasa de finalización por etapa;
* tiempo para realizar una tarea;
* retiradas o devoluciones;
* quejas y evaluaciones;
* Observación de cara a cara o servicio telefónico.

Ninguna fuente tiene que responder a todo. Analytics muestra dónde sucede algo, pero puede no explicar por qué. Una sesión de usabilidad proporciona contexto, pero no solo estima cuántas personas enfrentan el mismo problema.

El [GOV.UK Service Manual][1] recomienda combinar métricas de rendimiento con métodos de investigación, como pruebas de usabilidad, para evaluar transacciones y viajes.

## Convertir la solución en una hipótesis

Una propuesta debe vincular el mecanismo y el resultado esperado:

```text
Se tornarmos o erro de pagamento específico e preservarmos os campos válidos,
esperamos que mais pessoas consigam corrigir a tentativa,
porque saberão qual dado precisa mudar sem preencher o formulário novamente.
```

Esta formulación puede ser errónea. Quizás el verdadero problema es la falta de disponibilidad del proveedor, el miedo al fraude o la ausencia del método de pago deseado. La hipótesis sirve para guiar la prueba y dejar claro lo que el equipo cree que sucederá.

Sin un mecanismo, frases como “mejorar el viaje” y “aumentar el compromiso” no te ayudan a elegir una implementación.

## El ejemplo de la caja inventada sin resultados

Imaginemos que los datos muestran una concentración de abandono en la etapa de pago y que las sesiones de investigación revelan dificultades para interpretar los errores.

El equipo considera tres cambios:

1. mostrar el mensaje junto al campo correspondiente;
2. conservar otros datos después de un fallo;
3. Explicar qué métodos de pago se aceptan antes del envío.

Antes de implementar, registraría:

```yaml
metrica_principal: conclusão do pagamento após primeira falha
metricas_de_diagnostico:
  - erros por campo
  - tentativas por sessão
  - tempo entre falha e nova tentativa
guardrails:
  - taxa de pagamentos duplicados
  - falhas do provedor
  - acessibilidade das mensagens
  - exposição de dados sensíveis
```

La primera versión de este artículo decía que un ejemplo hipotético había aumentado las ventas en un 15%. No hubo ningún experimento o fuente para este número. El resultado ha sido eliminado.

El caso termina ahora donde termina la evidencia: hay una hipótesis comprobable. El efecto solo puede ser reportado después de la implementación y medición.

## Elige métricas del objetivo

El marco [HEART][2] framework, publicado por investigadores de Google, propone categorías como satisfacción, compromiso, adopción, retención y éxito de tareas. La parte más útil no es rellenar todas las categorías, sino conectar objetivo, señal y métrica.

```yaml
objetivo: permitir correção do pagamento sem reiniciar o checkout
sinal: pessoas identificam o erro e tentam novamente
metrica: proporção de sessões com falha seguida de tentativa válida
```

Si el equipo no sabe lo que haría ante un aumento, disminución o estabilidad, puede que esté recogiendo un número que no tiene ningún uso operativo.

También evitaría elegir solo la métrica más cercana a los ingresos. La finalización de tareas, errores, llamadas de soporte, accesibilidad, confiabilidad y tiempo de actividad pueden explicar mejor el valor del cambio.

## El coste no es solo desarrollo

Un pequeño cambio en la pantalla puede requerir cambios en los eventos de análisis, textos, soporte, traducción, documentación, pruebas, monitoreo y componentes compartidos.

Yo consideraría:

* tiempo de investigación y diseño;
* implementación y migración;
* instrumentación;
* pruebas automáticas y manuales;
* impacto en el apoyo y la operación;
* dependencias externas;
* posibilidad de reversión;
* El coste de mantener dos variantes durante un experimento.

El costo de no hacerlo también entra en la decisión. Un problema de accesibilidad o un fallo que impide la tarea puede justificar el trabajo incluso sin proyección directa de ingresos. [WCAG 2.2][3] ofrece criterios verificables para la accesibilidad web; El cumplimiento no debe depender únicamente de los rendimientos financieros inmediatos.

## El cambio visual también puede tener un propósito

No todos los rediseños son inútiles. La consistencia visual puede reducir las dudas, facilitar el mantenimiento y hacer que los estados del sistema sean reconocibles. Una identidad inapropiada puede socavar la comprensión o la confianza.

El problema es aprobar un cambio utilizando el adjetivo “moderno” sin definir lo que necesita ser mejorado.

Para una actualización visual, buscaría señales como:

* componentes equivalentes se comportan de diferentes maneras;
* El contraste y el enfoque no cumplen con los criterios de accesibilidad.
* Las personas no distinguen entre acciones primarias y secundarias.
* cada nueva pantalla requiere decisiones que deben ser compartidas;
* mantenimiento duplica estilos y variantes.

Estos problemas apoyan una mejor decisión que una preferencia por una nueva paleta.

## Cuando una prueba A/B no es suficiente

Un experimento controlado puede comparar variantes cuando hay suficiente volumen, instrumentación confiable y una métrica sensible al cambio. No necesariamente explica por qué ganó una variante, ni revela los efectos completos en grupos más pequeños.

Antes de correr, comprobaría:

* qué hipótesis se está probando;
* ¿Qué es la unidad de aleatorización?
* cuánto tiempo debe durar el experimento;
* que los acontecimientos invalidan la lectura;
* qué segmentos pueden responder de manera diferente;
* que las barandas interrumpen la prueba;
* Si el mantenimiento de dos experiencias crea riesgos operativos o éticos.

Para productos de bajo tráfico, las pruebas de usabilidad moderadas, el análisis de tareas y la implementación gradual pueden producir pruebas más útiles que un A / B sin alimentación.

## La decisión puede ser no construir todavía

Después de organizar el problema, la evidencia, la hipótesis, el coste y la medición, el equipo puede:

* implementar directamente un ajuste pequeño y reversible;
* probar un prototipo antes de codificar;
* instrumentar el flujo para confirmar el problema;
* realizar investigaciones adicionales;
* realizar un experimento;
* rechazar la propuesta por falta de impacto o costo desproporcionado.

No construir todavía es también una decisión, siempre y cuando registre la brecha que impidió el progreso.

Para la próxima propuesta de UX, comenzaría por requerir una oración sobre el comportamiento observado y otra sobre el mecanismo de cambio esperado. Si estas dos oraciones no son sostenibles, discutir componentes y pantallas probablemente anticipa la solución.

[1]: https://www.gov.uk/service-manual/measuring-success/measuring-the-success-of-your-service "Medición del éxito de su servicio GO GOV.UK"
[2]: https://research.google/pubs/measuring-the-user-experience-on-a-large-scale-user-centered-metrics-for-web-applications/ "Medición de la experiencia del usuario a gran escala: Google Research"
[3]: https://www.w3.org/TR/WCAG22/ "Directrices de Accesibilidad al Contenido Web 2.2 — W3C"
