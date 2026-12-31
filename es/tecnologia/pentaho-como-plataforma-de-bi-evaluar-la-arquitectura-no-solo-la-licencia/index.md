# ¿Cuánto cuesta mantener Pentaho en producción?

Published: 2015-08-07
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/pentaho-como-plataforma-de-bi-evaluar-la-arquitectura-no-solo-la-licencia/
Language: es-ES
Portuguese original: https://www.gpupo.com/artigos/sobre-o-uso-da-suite-pentaho-nas-organizacoes-como-solucao-de-bi/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-07
Tags: Datos, BI

---

Si decenas de procesos comparten una conexión a la base de datos y cambia la contraseña, ¿en cuántos sitios tendré que actualizarla?

Cuando escribí la primera versión de este artículo en 2015, di demasiado peso a la posibilidad de usar Pentaho sin pagar una licencia comercial. Mezclé la suite, los proyectos de código abierto y lo que ofrecía el proveedor por contrato. Me faltó explicar quién se encargaría de que todo siguiera funcionando.

Volvamos a la contraseña. La [guía de conexiones](https://docs.pentaho.com/install/pentaho-configuration) explica cómo configurar una conexión JDBC y cómo usar JNDI para centralizar la configuración en el servidor de aplicaciones. La respuesta depende de dónde obtiene cada proceso sus credenciales.

## ¿De qué tareas se encargará Pentaho?

Empezaría por seguir los datos desde el origen hasta el informe. En un proyecto típico, el equipo tiene que

1. extraer datos de bases de datos, archivos o API,
2. validar y transformar los datos,
3. guardar el resultado en una base de datos para análisis,
4. definir quién puede consultar cada conjunto de datos,
5. publicar los informes o los datos para su consulta,
6. supervisar las ejecuciones y detectar retrasos y fallos,
7. corregir el proceso y conservar el historial de cambios.

<figure class="editorial-photo">
  <a href="https://commons.wikimedia.org/wiki/File:Etl-prozess.svg">
    <img src="/assets/images/referencias-wikipedia/etl-processo.svg" alt="Diagrama ETL en tres etapas: sistemas fuente, transformación de datos y sistema de destino, unidos por flechas." width="744" height="337" loading="lazy" decoding="async">
  </a>
  <figcaption>Extracción, transformación y carga. Diagrama de JakobVoss basado en el trabajo de Clemens Kynast. Se tradujeron los rótulos al portugués y se ajustó la alineación sin alterar el flujo. <a href="https://commons.wikimedia.org/wiki/File:Etl-prozess.svg">Wikimedia Commons</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.en">CC0</a>. Copia optimizada.</figcaption>
</figure>

Pentaho Data Integration (PDI, también conocido como Kettle) puede encargarse de la extracción, la transformación y la carga. Para el análisis multidimensional, la [documentación de Pentaho 11](https://docs.pentaho.com/install) explica cómo utilizan Analyzer y Report Designer el motor OLAP Mondrian.

El [repositorio de PDI](https://github.com/pentaho/pentaho-kettle) incluye el código y las instrucciones para compilar y empaquetar el cliente Community Edition. Aún me queda comprobar qué incluye la distribución comercial y qué funciones dependen del servidor.

Para comparar Community y Enterprise, anotaría la versión de cada componente, la procedencia del paquete, la licencia de cada componente y complemento, quién proporciona los parches y la configuración exacta que probó el equipo.

## ¿A qué dedicará el equipo tiempo y dinero?

| Etapa | Qué incluir en el presupuesto |
| --- | --- |
| Adquisición | Licencias, suscripciones, complementos y entornos de desarrollo y pruebas |
| Implantación | Arquitectura, migración, conectores, seguridad y automatización |
| Operación | Infraestructura, supervisión, soporte y recuperación |
| Cambios | Actualizaciones, pruebas de compatibilidad, formación y posible sustitución |

También descartaría el supuesto de que la tarifa se calcula «por procesador». La [guía de inicio del cliente PDI](https://docs.pentaho.com/pdia-data-integration/start-the-pdi-client) explica cómo instalar un servidor de licencias. Para saber cuánto cobra el proveedor y cómo calcula el importe, necesito una oferta para la versión que voy a utilizar.

La primera prueba depende de quién vaya a usar la plataforma.

- **Equipo de integración.** Si puede mantener el entorno de ejecución, probaría los conectores de PDI Community, la supervisión y la recuperación de cargas fallidas.
- **Analistas de negocio.** Les pediría que crearan un análisis en el servidor y lo compartieran con un grupo autorizado. También comprobaría los plazos de respuesta del servicio de soporte en el contrato.
- **Proyecto nuevo.** Sin dependencias previas, compararía el esfuerzo de actualizar la suite con el de integrar y mantener herramientas especializadas.

## Qué probaría antes de decidir

1. Elegir una fuente real y una regla de transformación que afecte al informe.
2. Definir el volumen, la frecuencia de carga y el tiempo máximo de recuperación.
3. Pasar el proceso de desarrollo a preproducción y luego a producción.
4. Simular un corte de conexión e introducir un registro inválido en el entorno de pruebas.
5. Cambiar una contraseña y actualizar una dependencia.
6. Restaurar el entorno y el repositorio a partir de la copia de seguridad.
7. Contabilizar por separado las horas de implantación y de operación.

¿Funcionaron los conectores con las versiones de las bases de datos en producción? ¿Permitieron los registros de ejecución identificar el paso y la fila que provocaron el fallo? ¿Se pudo reanudar la carga sin duplicar datos? ¿Alguien sin permiso pudo ver datos sensibles?

Volvería entonces a la contraseña. ¿Se guardó fuera de los archivos de transformación? ¿Cuántos procesos tuvo que modificar el equipo para cambiarla? Con esa cifra, las horas de trabajo y el tiempo de recuperación, puedo explicar qué vamos a instalar, quién se ocupará de cada parte y cuánto cuesta restablecer el servicio.
