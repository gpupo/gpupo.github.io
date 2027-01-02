# Simplicidad, robustez y coste: tres criterios para la arquitectura

Published: 2025-08-04
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/simplicidad-robustez-y-coste-tres-criterios-para-la-arquitectura/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/simplicidade-robustez-e-custo/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Arquitectura, Infraestructura, Costes, Operaciones

---

Si reparto una operación entre dos servicios y el segundo deja de responder, ¿puedo repetir la llamada sin ejecutar la operación dos veces? Al elegir entre un monolito y los microservicios, esa pregunta me importa más que el tamaño que imagino que tendrá el sistema dentro de unos años.

<figure class="editorial-photo">
  <img src="/assets/images/simplicidade-robustez-e-custo/truss.webp" alt="Las vigas metálicas forman una serie de triángulos a lo largo de un puente sobre un río." width="800" height="400" loading="lazy" decoding="async">
  <figcaption>Un puente de celosía. Leonard G. / <a href="https://commons.wikimedia.org/wiki/File:RRTrussBridgeSideView.jpg">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:RRTrussBridgeSideView.jpg#Licensing">dominio público</a>. Copia WebP sin recortar.</figcaption>
</figure>

Antes de elegir una arquitectura, trataría de equilibrar tres criterios: simplicidad, robustez y coste. No producen la misma respuesta para cada proyecto, pero ayudan a que la decisión sea explícita.

## La simplicidad reduce el coste de cambiar

La propia solución puede introducir complejidad que el problema original no tenía. Cada servicio, cola, protocolo e integración añade algo que el equipo tendrá que entender, probar y mantener.

Con una arquitectura sencilla, quien se incorpora al equipo puede contribuir antes. También resulta más fácil diagnosticar un fallo y hay que tocar menos partes del sistema para hacer un cambio pequeño.

Antes de añadir una tecnología, elegiría un cambio frecuente y compararía los pasos que exige hoy con los que exigiría la arquitectura propuesta. Si cuesta demostrar el ahorro, ya tengo un coste que investigar.

## La robustez no es la ausencia de fallos
{: id="la-robustez-no-es-la-ausencia-de-defectos"}

Para evaluar la robustez, me fijaría en la capacidad del equipo para entender, detectar y contener los fallos.

Cuantos más componentes y conexiones haya, más combinaciones de fallos aparecerán. Un monolito bien probado que el equipo sabe mantener en una sola máquina puede ser más predecible que decenas de servicios distribuidos que apenas conoce.

Revisaría estos puntos.

- cómo una dependencia no disponible afecta el flujo;
- si una operación puede repetirse sin duplicar los efectos;
- cómo el sistema vuelve a un estado conocido;
- quién recibe la alerta y sabe cómo actuar;
- qué parte continúa funcionando durante el fallo.

## La infraestructura también es una decisión de producto

La nube puede compensar por la elasticidad, los servicios gestionados o las variaciones en la demanda. Para una carga intensa y estable, un servidor dedicado puede resultar más predecible. También consideraría alojar equipos propios en un centro de datos externo (colocation) o usar una arquitectura híbrida.

La elección entre la nube y un servidor propio puede cambiar con el tiempo. Al comparar el coste total, tendría en cuenta la operación, la transferencia de datos, la disponibilidad, los conocimientos del equipo y el esfuerzo de migrar a otra plataforma.

Cuando entran en juego el dominio, la estructura de los equipos y los objetivos de negocio, [BP STRAT Software Strategy](https://www.bpstrat.com.br/servicos/software-strategy.html) conecta estas decisiones con la evolución técnica del sistema.

La redundancia puede aumentar tanto la robustez como el coste. Un servicio gestionado puede ahorrar trabajo y a la vez encarecer la factura o aumentar la dependencia del proveedor. En el ejemplo de los dos servicios, incluiría en la comparación el trabajo de averiguar si el segundo terminó su parte cuando la respuesta no llegó.
