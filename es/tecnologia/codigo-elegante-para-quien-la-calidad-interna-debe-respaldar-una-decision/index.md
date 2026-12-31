# ¿Código elegante para quién? La calidad interna debe respaldar una decisión

Published: 2023-06-01
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/codigo-elegante-para-quien-la-calidad-interna-debe-respaldar-una-decision/
Language: es-ES
Portuguese original: https://www.gpupo.com/artigos/code-is-poetry,-platao-e-a-abordagem-centrada-no-cliente/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Producto, Ingeniería de software

---

El problema comienza cuando la metáfora reemplaza los criterios: una solución parece elegante para quien la escribió, pero es difícil de cambiar, operar o usar.

<figure class="editorial-photo">
  <img src="/assets/images/code-is-poetry,-platao-e-a-abordagem-centrada-no-cliente/computer-programmer.webp" alt="Dos mujeres se paran en paneles forrados con cables en una fotografía histórica." width="1280" height="878" loading="lazy" decoding="async">
  <figcaption>Operando el ordenador ENIAC. Fotógrafo no identificado del Ejército de EE.UU. / <a href="https://commons.wikimedia.org/wiki/File:Two_women_operating_ENIAC_%28full_resolution%29.jpg">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:Two_women_operating_ENIAC_%28full_resolution%29.jpg#Licensing">dominio público</a>. Copia WebP sin recortar.</figcaption>
</figure>

La poesía no necesita ser mantenida por un equipo durante años, responder a incidentes o mantener la compatibilidad con integraciones. Necesidades de software. La calidad del código no puede depender únicamente del sentido de belleza de su autor.

Esto no hace que la calidad interna sea secundaria. Protege la capacidad de entregar y operar el producto. Lo que cambia es la pregunta: **¿Qué decisión de diseño reduce un coste o riesgo observable en este sistema?**

## “Limpio” y “elegante” no son criterios suficientes

Dos personas experimentadas pueden discrepar sobre el código más legible. Uno puede preferir una abstracción que elimine la duplicación; otro puede considerar que la abstracción esconde diferencias importantes. Sin el contexto cambiante, ambos son capaces de defender su preferencia.

Evaluaría una decisión de código con preguntas más concretas:

- ¿Un defecto se encuentra confinado o se propaga por todo el sistema?
- ¿Se puede encontrar y cambiar una regla de negocio en un lugar predecible?
- ¿Detecta las pruebas el cambio de comportamiento relevante?
- ¿Los fracasos dejan suficiente información para el diagnóstico?
- ¿Los datos confidenciales y los permisos siguen siendo explícitos?
- ¿Puede el equipo deshacer o reemplazar la decisión?
- ¿Es el coste de comprender la abstracción menor que el coste que elimina?

Estos criterios siguen requiriendo juicio, pero la diferencia es que pueden estar conectados a cambios reales, incidentes y limitaciones.

ISO/IEC 25010:2023 define un modelo con nueve características de calidad para productos de tecnología de la información. El modelo sirve como referencia para especificar y evaluar la calidad a lo largo del ciclo de vida, no como una puntuación automática para el código. Su existencia ya expone el límite de la metáfora estética: la calidad es multidimensional e involucra a diferentes partes interesadas.[ISO/IEC 25010:2023](https://www.iso.org/standard/78176.html))

## La calidad externa e interna está conectada por un mecanismo

Los usuarios normalmente no ven la estructura de los módulos. Perciben disponibilidad, corrección, tiempo de respuesta, seguridad y facilidad de completar una tarea. El equipo percibe tiempo para implementar cambios, dificultad para probar y coste para recuperarse de fallas.

El vínculo entre estos niveles debe ser explicado. Por ejemplo:

```text
regra duplicada em três serviços
→ mudança aplicada de forma inconsistente
→ resultados diferentes para a mesma operação
→ retrabalho e erro para o usuário
```

En este caso, centralizar la regla puede reducir una clase de inconsistencia. Pero la decisión también puede crear acoplamiento y un solo punto de falla. “Eliminar duplicación” no es suficiente; Es necesario comparar las consecuencias.

Otro ejemplo:

```text
integração sem limite de tempo
→ requisição fica presa quando o fornecedor falha
→ recursos se acumulam
→ outras solicitações perdem disponibilidade
```

Aquí, el tiempo de espera, el manejo de errores y la observabilidad apoyan un resultado percibido por el usuario. No son adornos de ingeniería.

## El cliente no es la única persona afectada

El “enfoque al cliente” puede ocultar operadores, soporte, personas responsables de la seguridad y usuarios indirectos. La funcionalidad simple en la interfaz puede requerir una operación manual insostenible. La automatización conveniente puede eliminar la capacidad de la persona afectada para disputar un error.

Yo registraría al menos cuatro perspectivas:

| Perspectiva | Pregunta de calidad |
| --- | --- |
| Usuario | ¿Se puede lograr el resultado con confianza y comprensión? |
| Funcionamiento | ¿Se puede observar, recuperar y mantener el servicio? |
| Ingeniería | ¿Los cambios permanecen localizados, verificables y reversibles? |
| Personas afectadas | ¿Se pueden detectar y cuestionar los errores, las eliminaciones y el uso de datos? |

La norma ISO 25065 trata los requisitos de los usuarios como condiciones para lograr los resultados previstos y como criterios de calidad relacionados con el uso. La norma no prescribe un método de desarrollo, pero refuerza que “servir al usuario” debe traducirse en requisitos verificables. ([ISO 25065:2019 sobre requisitos de usuario](https://www.iso.org/standard/72189.html))

## Refactorización necesita hipótesis

Refactorizar sin cambiar el comportamiento observable puede mejorar la estructura interna. Aún así, la inversión compite por la capacidad y merece una razón más precisa que “hacer que se vea bonito”.

Un posible registro sería:

```yaml
sintoma: alterações de preço exigem editar três módulos
risco: regras divergentes chegam à produção
hipotese: concentrar a política reduz mudanças incompletas
escopo: regra de preço do canal direto
validacao:
  - testes de caracterizacao preservam o comportamento atual
  - uma nova regra exige alteração em um único módulo
contramedidas:
  - dependência criada entre serviços
  - impacto no tempo de resposta
```

El ejemplo es ilustrativo, no informa de un proyecto real, muestra cómo vincular una intervención interna a un problema y también registra sus costos.

Martin Fowler llama hipótesis a la idea de que invertir en diseño preserva la capacidad de cambiar el software a lo largo del tiempo. También reconoce que no hay una simple medida objetiva para la calidad del diseño o la productividad. Esta limitación es importante: la relación tiene sentido como modelo de decisión, pero no justifica prometer que cada refactorización producirá velocidad. ([*Hipótesis de resistencia de diseño*](https://martinfowler.com/bliki/DesignStaminaHypothesis.html))

## XP y DDD no certifican la excelencia

La versión anterior de este texto reunía “Code is Poetry”, Platón, Extreme Programming y Domain-Driven Design. La asociación se construyó por similitudes en el lenguaje (excelencia, claridad, colaboración) y no por una relación que ayudó a elegir una práctica.

La programación de pares, la refactorización, la integración continua y el lenguaje compartido pueden ser útiles. Ninguna garantiza un buen código o un producto valioso. Para cada práctica, preguntaría:

- ¿Qué problema intenta resolver?
- qué condiciones deben existir para que funcione;
- ¿Qué coste introduce?
- ¿Qué evidencia mostrará mejoría?
- cuando se debe adaptar o abandonar.

La programación de pares puede reducir las esperas de revisión o difundir el conocimiento; también puede consumir atención sin resolver la restricción principal. Un lenguaje de dominio puede reducir las traducciones ambiguas; también puede cristalizar un modelo que el equipo aún no entiende. El nombre del enfoque no decide el resultado.

## Utilice el siguiente cambio como prueba de calidad

Las métricas estáticas, la cobertura y la complejidad pueden señalar puntos para la investigación. No reemplazan la observación del trabajo. Una forma práctica de evaluar el diseño es rastrear cambios reales:

1. ¿Cuánto tiempo se dedicó a encontrar la regla?
2. ¿Cuántos módulos y equipos se necesitan cambiar?
3. ¿Qué pruebas fallaron por la razón esperada?
4. ¿Qué efectos secundarios han aparecido?
5. ¿El despliegue requirió una intervención excepcional?
6. ¿Podría el incidente, si ocurriera, ser diagnosticado y revertido?

El historial de cambios proporciona evidencia situada. No le permite comparar ningún repositorio con una escala universal, pero ayuda al equipo a descubrir dónde interesa su propio diseño.

Todavía puedo llamar elegante a un tramo. Simplemente no usaría ese elogio para poner fin a una decisión. Si el código debe permanecer vivo, la justificación debe mostrar quién podrá cambiar, operar o usar el sistema con menos coste y riesgo.
