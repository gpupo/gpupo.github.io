# Etiquetas y documentos fiscales descartados: qué datos están expuestos

Published: 2023-03-18
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/etiquetas-y-documentos-fiscales-descartados-que-datos-estan-expuestos/
Language: es-ES
Portuguese original: https://www.gpupo.com/artigos/o-perigo-das-informacoes-expostas-em-notas-fiscais-e-cupons-fiscais/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Seguridad, Privacidad

---

Una caja de paquetería descartada en la acera puede mostrar el nombre y la dirección del destinatario, el remitente, el código de seguimiento y otra información logística. Dependiendo de la operación, también puede traer un documento auxiliar a la factura.

<figure class="editorial-photo">
  <img src="/assets/images/o-perigo-das-informacoes-expostas-em-notas-fiscais-e-cupons-fiscais/receipt.webp" alt="Un recibo manuscrito en papel con membrete del Departamento del Tesoro de los Estados Unidos." width="1280" height="842" loading="lazy" decoding="async">
  <figcaption>Un recibo fechado el 23 de julio de 1915, en la colección Smithsonian. Bureau of Engraving and Printing, National Museum of American History / <a href="https://commons.wikimedia.org/wiki/File:US-BEP-Receipt_for_currency_%2823_July_1915%29.jpg">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:US-BEP-Receipt_for_currency_%2823_July_1915%29.jpg#Licensing">dominio público</a>. Copia WebP sin recortar.</figcaption>
</figure>

Estos datos merecen atención. Sin embargo, el riesgo debe describirse con precisión: la etiqueta de entrega, el documento fiscal, el comprobante de pago y la factura son objetos diferentes. Una clave de acceso a la factura no es una "línea de pago tipificable", y encontrar un nombre y CPF no significa que alguien pueda abrir automáticamente una cuenta bancaria.

El problema más plausible es **agregación**. La información aparentemente ordinaria se puede combinar con filtraciones anteriores, perfiles públicos y técnicas de ingeniería social para hacer que un enfoque fraudulento sea más convincente.

## Lo que puede aparecer en cada documento

### Etiqueta logística

La etiqueta adjunta al paquete identifica al remitente y al destinatario, y puede contener nombre, dirección, código postal, identificadores de entrega, número de teléfono abreviado o código de barras, según el transportista y el servicio.

Estos elementos ayudan a entregar el paquete. Después de la entrega, sin embargo, ya no son útiles para el consumidor y pueden revelar una relación entre la persona, la dirección, la tienda y el tiempo aproximado de compra.

### DANFE

DANFE es el Documento Auxiliar de la Factura Electrónica. Acompaña la mercancía y representa información de NF-e, pero no reemplaza el archivo de impuestos electrónico. Esta distinción se encuentra en el [NF-e National Portal Integration Manual](https://www.nfe.fazenda.gov.br/portal/exibirArquivo.aspx?conteudo=4Cx1qSAOGKA%3D).

El documento contiene una clave de acceso de 44 dígitos, que se utiliza en la consulta [NF-e en el portal oficial](https://www.nfe.fazenda.gov.br/portal/consultaRecaptcha.aspx), no para realizar un pago.

Dependiendo del tipo de documento y de cómo se haya emitido la operación, pueden aparecer datos sobre el emisor, destinatario, dirección de entrega, productos y valores. No debe asumirse que cada DANFE contiene los mismos campos ni que presenta datos completos de la tarjeta.

### NFC-e cupón o documento auxiliar

El documento entregado al consumidor en el comercio minorista tiene reglas y formato diferentes a los utilizados en un envío. La identificación del consumidor puede variar según la operación y la legislación aplicable.

Antes de descartar, la pregunta práctica sigue siendo la misma: ¿el documento le permite asociar una persona identificable con una compra, establecimiento, dirección u otros datos que él o ella no quisiera exponer?

### Factura y comprobante de pago

Las facturas tienen un código de barras o una línea mecanográfica para el pago. Los vales pueden presentar institución, montos y partes de la transacción. Requieren su propia atención y no deben confundirse con la clave de acceso NF-e.

## Lo que la exposición nos permite inferir

No existe una relación automática entre encontrar una etiqueta y ejecutar un fraude. La información puede, sin embargo, reducir el trabajo requerido para personalizar una estafa.

Algunos ejemplos de inferencia son:

- confirmar que una persona vive o recibe paquetes en una dirección determinada;
- identificar una compra o relación reciente con una empresa específica;
- utilizar el remitente, el producto o la fecha para producir un mensaje falso más creíble;
- combinar el nombre, la CPF o el número de teléfono con los datos obtenidos de otra fuente;
- intenta hacerse pasar por una tienda, empresa de transporte o institución financiera.

[CERT.br Internet Security Primer](https://cartilha.cert.br/) describe la ingeniería social como el uso de la persuasión para conseguir que una víctima proporcione información o tome una acción. En este contexto, el documento descartado puede funcionar como una pieza de contexto, no necesariamente como la credencial que concluye el fraude.

Esta distinción evita dos extremos: ignorar la exposición porque los datos no son una contraseña o afirmar que cualquier etiqueta produce robo de identidad por sí misma.

## Cómo descartar con menos exposición

Para un individuo o una familia, las medidas simples son a menudo suficientes:

1. **Retire la etiqueta del envase.** Si esto no es posible, recorta el área que identifica al remitente, destinatario y los códigos asociados con la entrega.
2. **Hacer que los datos sean ilegibles.** Desgarra o destroza el papel en más de una dirección. Simplemente tachando un código con un bolígrafo puede que no lo oculte.
3. **Información separada de materiales reciclables.** La caja puede ser reciclada después de que las áreas identificables hayan sido retiradas.
4. **Revisa ambos lados y los sobres interiores.** Notas, declaraciones, etiquetas de devolución y recibos pueden estar dentro del paquete.
5. **No publique la etiqueta cuando se queje de la entrega.** Antes de subir una foto a las redes sociales o a las reseñas públicas, cubra los datos personales y los códigos de seguimiento.
6. **Conservar sólo lo necesario.** Si el documento necesita ser guardado para fines de garantía, contabilidad o impuestos, guárdelo en un lugar protegido en lugar de descartarlo.

La destrucción de papel reduce una forma de exposición, pero no borra las copias digitales en poder de una tienda, compañía naviera o administración tributaria.

## Lo que las empresas deben observar

Para las empresas, el problema no se limita a la eliminación doméstica. El principio de necesidad de LGPD guía que el procesamiento se limita al mínimo necesario para el propósito. Los principios de seguridad y prevención requieren medidas contra el acceso no autorizado y el daño. Las definiciones se recopilan en [AnPD Glossary](https://www.gov.br/anpd/pt-br/documentos-e-publicacoes/glossario-anpd).

Esto lleva a preguntas operativas:

- ¿Son necesarios todos los campos impresos para entregar o identificar la mercancía?
- ¿Es necesario que un CPF aparezca completo o puede enmascararse según la regla aplicable?
- ¿Quién accede a los documentos antes de su eliminación?
- ¿Cuál es el procedimiento para los medios de comunicación y los documentos con datos personales?
- ¿Los proveedores de logística siguen el mismo estándar?
- ¿Las fotografías de los paquetes utilizados en el soporte ocultan los datos de los clientes?

Las respuestas dependen de las obligaciones fiscales, contractuales y logísticas de la operación. Este texto no sustituye a un análisis legal o fiscal.

## Si hay evidencia de fraude

Recibir un mensaje que confirme su compra no prueba que la tienda o el operador se haya puesto en contacto con usted. Confirme la solicitud a través de un canal oficial obtenido de forma independiente y no proporcione contraseñas o códigos de verificación.

Si sospechas de un uso indebido de la identidad en el sistema financiero, el Banco Central ofrece a Registrato la posibilidad de consultar relaciones y [BC PROTEGE+](https://www.bcb.gov.br/meubc), una capa adicional para evitar nuevas aperturas o adiciones a las cuentas mientras la protección está activa. El propio Banco Central enfatiza que esta protección no reemplaza la verificación de identidad por parte de las instituciones.

En caso de fraude, registre la evidencia, notifique rápidamente a la institución involucrada y siga las instrucciones oficiales. [CERT.br reúne materiales específicos](https://cartilha.cert.br/fasciculos/) sobre la prevención y respuesta a las estafas.

## El cuidado debe ser proporcional a los datos

No es necesario tratar cada caja como si llevara una contraseña bancaria. Tampoco tiene sentido dejar tu nombre, dirección, CPF o información de compra expuesta cuando eliminarlos cuesta solo unos minutos.

La práctica más defendible es identificar lo que es visible, distinguir cada tipo de documento, y reducir los datos antes de descartar. El objetivo no es prometer una protección completa, sino evitar que una fuente innecesaria de contexto esté disponible para cualquiera que encuentre el empaque.
