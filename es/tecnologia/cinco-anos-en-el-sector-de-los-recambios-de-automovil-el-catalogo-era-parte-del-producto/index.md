# Cinco años en el sector de los recambios de automóvil. El catálogo era parte del producto

Published: 2023-03-09
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/cinco-anos-en-el-sector-de-los-recambios-de-automovil-el-catalogo-era-parte-del-producto/
Language: es-ES
Portuguese original: https://www.gpupo.com/artigos/5-anos-no-mercado-de-autopecas/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Emprendimiento, Venta al por menor

---

Cinco años antes de la publicación de este texto, Ricardo Cabianca y yo fundamos NVPC, la empresa comenzó con la propuesta de aplicar inteligencia, gestión y tecnología al retail online en el segmento automotriz, inicialmente en autopartes.

<figure class="editorial-photo">
  <img src="/assets/images/5-anos-no-mercado-de-autopecas/loja-de-autopecas.webp" alt="Las cajas llenan estantes altos a lo largo de un pasillo estrecho." width="1500" height="1000" loading="lazy" decoding="async">
  <figcaption>Dentro de una tienda de piezas de automóviles. Visitor7 / <a href="https://commons.wikimedia.org/wiki/File:Auto_Parts_Store.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.en">CC BY-SA 3.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

Entramos en este mercado con poca experiencia en el dominio. Por lo tanto, antes de pensar en una plataforma, tuvimos que responder a una pregunta básica: **¿Qué necesitamos saber sobre una pieza para representarla correctamente?**

Esta pregunta cambió el enfoque del trabajo. Una pieza de automóvil no es solo un nombre, una foto y un precio. Su identidad depende de atributos técnicos, códigos, fabricante, aplicación del vehículo, relaciones con piezas equivalentes y condiciones comerciales. Si estos datos son inexactos, una interfaz bien construida solo presentará el error de manera más eficiente.

## Lo que aprendimos sobre el objeto

En el trabajo de exploración del dominio, algunas dimensiones aparecieron de forma recurrente:

- **identidad:** código de pieza, marca, fabricante y referencias equivalentes;
- **clasificación:** categoría y posición en la jerarquía del catálogo;
- **aplicación:** vehículos, versiones, motores, años y posibles restricciones;
- **especificación:** medidas, materiales y otros atributos técnicos;
- **comercialización:** precio, disponibilidad, embalaje y garantía;
- **logística:** peso, dimensiones y condiciones de transporte;
- **procedencia:** origen de cada dato y hora de la última actualización.

Las diferentes categorías requieren diferentes atributos, y el significado de una aplicación debe validarse con aquellos que conocen la pieza y el vehículo.

## Compatibilidad y descripción son cuestiones separadas

Una de las distinciones más útiles es separar la descripción del producto de su aplicación.

La descripción responde a preguntas como “¿qué es la marca?”, “¿cuáles son las medidas?” y “¿qué viene en el embalaje?”. La aplicación responde “¿en qué vehículos y configuraciones se puede utilizar esta parte?”. Mezclar las dos cosas en un campo de texto hace que la búsqueda, la comparación, la actualización y la validación sean difíciles.

Existen referencias de mercado que hacen explícita esta separación. La Asociación Auto Care mantiene [PIES](https://www.autocare.org/pies) para comunicar información de producto y [ACES](https://www.autocare.org/aces) para datos de aplicación. Estos son estándares de posventa automotriz con origen y adopción predominante en América del Norte; por lo tanto, deben evaluarse antes de cualquier uso en el contexto brasileño. La mención aquí sirve como un ejemplo externo de modelado, no como un registro de que los hemos adoptado en NVPC.

## Schema.org no es un catálogo interno

El texto original indicaba `AutomotiveBusiness`, de Schema.org, como referencia para entender una pieza. Esta indicación era inexacta: el tipo [`AutomotiveBusiness`](https://schema.org/AutomotiveBusiness) describe un negocio automotriz, no un negocio de autopartes.

Los [`Product`](https://schema.org/Product) El tipo es una referencia más adecuada para publicar datos estructurados de productos en la web. Aún así, no reemplaza el modelo interno de un catálogo automotriz. La aplicación a vehículos, reglas de equivalencia, historial de fuentes y validaciones comerciales continúan requiriendo sus propias estructuras o estándares especializados.

## El catálogo debe registrar la incertidumbre

Al principio, es tentador tratar todos los datos recibidos como verdaderos. En la práctica, las fuentes pueden diferir, los códigos pueden reutilizarse y las descripciones pueden estar incompletas. Un catálogo debe permitir que el equipo responda:

1. ¿De dónde viene este atributo?
2. ¿Cuándo fue actualizado?
3. ¿Quién lo validó?
4. ¿Hay otra fuente en conflicto?
5. ¿Qué decisión debe revisarse si los datos cambian?

Esta trazabilidad es tan importante como el valor del atributo. Sin ella, corregir un error se convierte en una investigación manual de hojas de cálculo, integraciones y mensajes antiguos.

## Una forma práctica de empezar

Mi recomendación para cualquier persona que ingrese a un dominio técnico es comenzar con algunos casos reales y seguir los datos de principio a fin:

1. seleccionar una categoría de piezas;
2. recoger muestras de diferentes fuentes;
3. identificar los atributos necesarios para distinguir los elementos;
4. modelo por separado del producto, la aplicación y la oferta;
5. registrar el origen de cada información;
6. validar el modelo con expertos en el dominio;
7. solo entonces ampliar la cobertura del catálogo.

Esta secuencia mitiga una clase común de error: crear primero una taxonomía elegante y luego descubrir que no representa decisiones reales de compra, venta y compatibilidad.

## Límites de este informe

Este es un registro retrospectivo del aprendizaje descrito en el texto publicado en
2023. El material original no presenta catálogo, conversión, retornos o métricas de ahorro de clientes. Por lo tanto, no uso estos resultados como evidencia de éxito y no intento atribuir un impacto al trabajo que no ha sido documentado.

La conclusión que puedo sostener es más restringida: entrar en el mercado de autopartes requiere primero aprender a representar la pieza. La plataforma llegó más tarde. En productos basados en datos, comprender el objeto de dominio no es un paso preparatorio; es parte de la construcción del producto en sí.
