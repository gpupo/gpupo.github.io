# Puse un agente de IA a cargo de mis anuncios de segunda mano

Published: 2026-10-09
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/puse-un-agente-de-ia-a-cargo-de-mis-anuncios-de-segunda-mano/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/agente-ia-anuncios-usados/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-15
Tags: Inteligencia artificial, Agentes de IA, Codex, Obsidian, Markdown, Automatización, Mercado

---

Vender un pedal usado implica una secuencia de pequeñas tareas: encontrar las fotos, revisar el modelo, establecer el precio, escribir el anuncio, preparar una imagen y recordar dónde se publicó. Cuando hay varias piezas de equipo, estas tareas comienzan a competir por el espacio con la negociación en sí.

Ya tenía los discos de mi equipo musical en Obsidian. En esta aplicación, el *bóveda* es la carpeta que contiene mis notas y archivos adjuntos. El 8 de octubre de 2026, utilicé este material para construir un asistente de anuncios con inteligencia artificial. Quería señalar una nota existente y recibir un anuncio organizado con texto corto, imágenes e historia.

El resultado fue anuncios registrados, obras de arte guardadas, un catálogo con nombres, precios e imágenes.

Los archivos de los equipos ya contenían la marca, el modelo, la información técnica y los datos de inventario. Durante la preparación para la venta, recibieron precios actuales y fotografías de los especímenes.

El agente utilizado en este trabajo fue Codex, con acceso a archivos locales y la herramienta de generación de imágenes integrada. Para guiar sus acciones, guardé un archivo `AGENTS.md` en el proyecto de Assistant Marketplace.

La misión definida en el documento es ayudar a un vendedor privado a preparar y organizar anuncios de equipos musicales. Sigo siendo responsable de los precios, la evaluación de propuestas, la publicación y el cierre de acuerdos.

Algunas instrucciones tuvieron un efecto directo en el resultado:

- cada anuncio debe tener una nota canónica, con un identificador único;
- los precios deben ser números en los metadatos, con valores separados para el intercambio y Pix;
- información desconocida sigue pendiente;
- las fotografías y las artes tienen campos distintos;
- publicaciones, reservas y ventas dependen de la confirmación;
- los cambios relevantes entran en la historia;
- las negociaciones y los contratos tienen sus propios registros.

`AGENTS.md` también comenzó a guardar mi preferencia de escritura. Edité el primer anuncio, informé que quería seguir ese formato y el patrón se incorporó a las instrucciones para los siguientes elementos.

Esto hizo que una solución punto en tiempo fuera reutilizable. En pedidos posteriores, fue suficiente para indicar el equipo y confirmar la condición.

Las instrucciones ayudan a guiar el comportamiento, pero aún así requieren revisión.

## He usado Markdown con propiedades como base de datos

Cada anuncio tiene un archivo Markdown con un bloque YAML al principio. En este bloque, llamado *frontmatter*, Obsidian almacena el [propiedades de nota](https://help.obsidian.md/properties). Utilicé estas propiedades para registrar precios, estado de anuncios y referencias de medios.

Este es un extracto simplificado del registro real de Ditto Looper, después de la confirmación de la publicación el 8 de octubre. El estado del arte parece separado del estado del anuncio:

```yaml
---
tipo: anuncio
id: AN-2026-0004
produto: TC Electronic Ditto Looper
categoria: pedal
condicao: usado
conservacao: excelente condição
status: ativo
arquivado: false
preco_troca: 1400
preco_pix: 900
moeda: BRL
publicado_em: 2026-10-08
ficha_tecnica: "[[notes/3.20260905.tc-eletronic-ditto-looper]]"
foto_principal: "[[assets/98fa8f7dd9323d413471400f68fec848_MD5.jpeg]]"
arte: "[[Marketplace/Midia/Artes/AN-2026-0004 - TC Electronic Ditto Looper - v1.png]]"
arte_status: rascunho
canais:
  - WhatsApp - Grupo de Compra e Venda
---
```

El nombre del producto y los precios se dan. El archivo técnico, fotografía y arte son referencias a otros archivos. El cuerpo de la nota reúne el texto público, imágenes, observaciones internas e historia.

Esta separación facilita una tarea común: comprobar el anuncio sin tener que volver a leer toda la documentación técnica del equipo. El formulario completo permanece en el inventario y recibe un enlace; sus especificaciones no necesitan repetirse en el texto de ventas.

La organización eficaz se distribuyó de la siguiente manera:

```text
obsidian-main-vault/
├── Assistente-Marketplace/
│   ├── AGENTS.md
│   ├── README.md
│   ├── Modelos/                 # contratos em Markdown e HTML
│   └── Contratos/Referencias/   # exemplos fornecidos
└── obsidian/
    ├── notes/                  # fichas dos equipamentos
    ├── assets/                 # fotografias já usadas no Vault
    └── Marketplace/
        ├── Anuncios/           # registros canônicos
        ├── Midia/Artes/        # peças gráficas separadas
        └── Painel.base         # consultas e catálogo
```

Preservaba las fotos en `assets/`, donde ya estaban, y guardaba la obra en su propia carpeta. Así, cada imagen sigue teniendo un origen identificable, sin duplicar las fotografías solo para encajar en una nueva estructura.

## El anuncio público fue corto

Una hoja de equipo puede tener páginas de especificación. Para anunciar en el móvil, elegí una estructura que se ajuste a unas pocas líneas:

```text
Pedal TC Electronic Ditto Looper

Usado, Excelente condição

Troca: R$ 1.400,00
À vista / Pix: R$ 900,00

Somente negociação presencial em Curitiba
```

Este texto fue producido en base a los datos del anuncio y la condición comercial que definí. La información técnica detallada todavía está disponible en la hoja cuando alguien pregunta.

## Las artes requerían dirección visual y revisión

Pedí una identidad inspirada en los anuncios de las revistas de guitarra de la década de 1990: composición vertical cercana a 4:5, tipografía fuerte, fotografía de gran tamaño, textura discreta y dos bloques de precios claramente visibles.

Las piezas se generaron con ImageGen a partir de las fotos proporcionadas. Cada una recibió los textos y valores del registro respectivo. Los archivos de trabajo estaban en PNG, midiendo 1122 × 1402 píxeles, y las indicaciones se guardaron en las notas del anuncio. Las obras de arte permanecieron marcadas como borrador o actualización pendiente; La publicación del anuncio y la aprobación de la imagen son diferentes etapas.

Este es un ejemplo de la salida para Ditto, todavía registrada como un borrador para revisión:

<figure class="editorial-photo editorial-photo--reference">
  <img src="/assets/images/agente-ia-anuncios-usados-ditto-arte.webp" alt="Arte de referencia del anuncio de TC Electronic Ditto Looper, con fotografía del pedal, estilo de revista de guitarra de los años 90 y precios de R $ 1,400 para el intercambio y R $ 900 en Pix" width="1122" height="1402" loading="lazy" decoding="async">
  <figcaption>Arte v1 de Ditto, creado con ImageGen a partir de la foto de la copia y guardado como borrador. Los valores registran el experimento del 8 de octubre de 2026.</figcaption>
</figure>

La fotografía original permanece disponible por separado:

<figure class="editorial-photo">
  <img src="/assets/images/agente-ia-anuncios-usados-ditto-foto.webp" alt="Foto original del pedal TC Electronic Ditto Looper sobre una mesa de madera, con el control de volumen, interruptor de pedal y gato lateral visible" width="1200" height="1600" loading="lazy" decoding="async">
  <figcaption>Fotografía del espécimen utilizado como entrada para la composición. El original permanece conservado en el inventario.</figcaption>
</figure>

## El catálogo proviene de los mismos registros

Después de las primeras obras de arte, pedí una lista con nombres, precios y fotos. Para esto, se creó un `Painel.base`, que consulta las propiedades de las notas en Obsidian.

[Bases de Obsidian](https://help.obsidian.md/bases) le permite crear vistas de tabla y tarjeta desde archivos y sus propiedades. El [formato `.base`](https://help.obsidian.md/bases/syntax) describe estas vistas, filtros y fórmulas.

En mi panel de control, el catálogo utiliza el campo `arte` cuando hay un gráfico vinculado. Mientras este campo está vacío, muestra `foto_principal`. La lógica se registra en la propia Base:

```yaml
formulas:
  imagem_anuncio: if(arte, arte, foto_principal)
  imagem_lista: if(formula.imagem_anuncio, image(formula.imagem_anuncio), "")
```

Hay vistas de catálogo y lista con fotos, además de filtros para activo, borrador, pausado, reservado, vendido, archivado y negociaciones.

Un anuncio aparece en la vista Activos cuando cumple tres condiciones:

```text
tipo = anuncio
status = ativo
arquivado = false
```

La vista Catálogo incluye activos y borradores, mostrando el estado. Esto le permite ver lo que está preparado y lo que ya ha sido confirmado para su publicación.

El beneficio práctico es que la lista lee las notas existentes. Cuando cambia el registro, la consulta refleja los datos; no necesito mantener una segunda lista manual de los mismos elementos.

Esta actualización se aplica al panel local. El texto copiado en WhatsApp, una publicación de Facebook o un PNG cargado anteriormente debe actualizarse en el canal respectivo cuando cambie.

## La publicación continuó conmigo

El flujo de creación comenzó con `status: rascunho`. La preparación del anuncio y la generación de ilustraciones no prueban la publicación.

Publiqué los artículos y luego informé al agente:

> Anunciamos a todos en el grupo WPP

Con esta confirmación, actualizó los siete registros a `ativo`, anotó el canal, la fecha de publicación y una entrada de historia.

El agente hizo la preparación local y el trabajo de organización. La acción externa de publicación fue mía. No había integración para enviar mensajes al grupo u operar el mercado.

El historial almacena la secuencia de eventos. Una entrada antigua podría decir que el anuncio era un borrador; una entrada posterior registra su activación. Esto le permite comprender cómo se logró el estado actual.

## Dejé reglas para propuestas y modelos para contratos

Además de los anuncios, documenté cómo el asistente debe manejar las negociaciones. Cada artículo tiene un precio de cambio y otro para el pago completo a través de Pix, definido como mi mejor precio en efectivo.

Para una propuesta con equipo más dinero, la regla registrada aplica la proporción entre estos dos precios al saldo:

```text
complemento_pix = preco_pix × (preco_troca - valor_aceito) / preco_troca
```

Por ejemplo, en una simulación con valores de Ditto, el precio de cambio es R$1,400 y el de Pix es R$900. Si acepté un equipo por R$350, el complemento calculado sería:

```text
saldo de troca = 1.400 - 350 = R$ 1.050
complemento Pix = 900 × (1.050 / 1.400) = R$ 675
```

Este escenario es ilustrativo, sin que se haya recibido ninguna propuesta ni se haya registrado la aceptación. La fórmula representa la regla de negocio que definí para este proyecto. El valor declarado por el interesado debe estar separado del valor que acepto. El cálculo ayuda a verificar una negociación; Mi decisión comercial sigue siendo necesaria.

Si el valor aceptado excede el precio de cambio, las instrucciones requieren una decisión mía, en lugar de generar un complemento negativo o un intercambio automático.

También proporcioné tres contratos anteriores para referencia. Los PDF se conservaron, se transcribieron en Markdown y HTML, y se utilizaron para preparar dos plantillas reutilizables: trueque y pago mixto con recibo.

Markdown sigue siendo una versión editable; HTML independiente está diseñado para imprimir en A4. Las plantillas no reutilizan automáticamente los datos personales de los ejemplos, y un recibo depende de la confirmación de recepción.

Hoy puedo pedir la preparación de un anuncio que apunte a su archivo y confirme los datos faltantes. El agente convierte esta información en archivos que puedo leer, revisar y mantener. Continúo fotografiando el equipo, decidiendo las condiciones y hablando con los interesados.
