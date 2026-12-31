# PRD.md: cómo dar contexto de producto a los agentes de IA

Published: 2026-08-06
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/prd-md-como-dar-contexto-de-producto-a-los-agentes-de-ia/
Language: es-ES
Portuguese original: https://www.gpupo.com/artigos/prd-md-contexto-produto-agentes-ia/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Documentación para agentes, Producto, Agentes de IA, Inteligencia artificial, Desarrollo, Documentación

---

Un agente puede escribir código correcto y aún así construir el producto equivocado.

<figure class="editorial-photo">
  <img src="/assets/images/prd-md-contexto-produto-agentes-ia/floor-plan.webp" alt="Un plano de planta muestra las dimensiones de la habitación, particiones y puertas." width="842" height="569" loading="lazy" decoding="async">
  <figcaption>Un plano de planta residencial como ejemplo de una especificación de diseño. Boereck / <a href="https://commons.wikimedia.org/wiki/File:Sample_Floorplan.jpg">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:Sample_Floorplan.jpg#Licensing">dominio público</a>. Copia WebP sin recortar.</figcaption>
</figure>

Esto sucede cuando se le asigna una tarea como “añadir una pantalla para exportar informes” pero no conoce las decisiones que produjeron esa tarea. ¿Quién necesita exportar? ¿Para qué uso? ¿Qué datos pueden salir del sistema? ¿Qué está fuera de alcance? ¿Cómo verificar si el cambio resolvió el problema?

Sin estas respuestas, el agente debe rellenar los vacíos. Puede incluir PDF cuando CSV sea suficiente, crear programas innecesarios o ignorar filtros activos. Cada opción puede ser técnicamente defendible y, al mismo tiempo, incompatible con el producto.

Una `PRD.md` mantenida cerca del código es una forma de hacer que este contexto sea consultable durante la implementación. En este artículo, uso el nombre para un documento de requisitos del producto en Markdown. Lo que importa es registrar la intención y los límites del cambio antes de pedirle al agente que lo ejecute.

## La tarea muestra el resultado; el PRD explica la decisión

Compara estas dos instrucciones:

> Implementar autenticación de correo electrónico.

y:

> Necesitamos reducir la fricción de acceso para usuarios ocasionales. No queremos administrar contraseñas. El inicio de sesión debe usar un enlace temporal enviado por correo electrónico y caducar después del período definido por el producto.

El primero permite el registro con una contraseña, la recuperación de contraseñas, la autenticación social y otras decisiones adyacentes. El segundo restringe el espacio de la solución: informa el problema, la audiencia y una elección de producto que la implementación debe preservar.

`PRD.md` cumple este rol cuando responde al menos a estas preguntas:

* qué situación debe cambiar;
* quien se ve afectado por ella;
* qué resultados se esperan;
* qué comportamientos son obligatorios;
* lo que no se hará ahora;
* qué restricciones cambian la solución;
* cómo se aceptará el trabajo;
* cuyas decisiones permanecen abiertas.

No necesita anticiparse a todos los detalles técnicos, sino que necesita reducir las decisiones de producto que el agente tendría que inventar.

## Un PRD mínimo para un pequeño cambio

El tamaño del documento debe coincidir con el riesgo, la ambigüedad y el impacto del cambio. Una exportación de tabla podría comenzar con algo como esto:

```md
# Exportação CSV

## Problema

Usuários copiam manualmente os dados da tabela para planilhas antes
das reuniões semanais. A cópia perde os filtros aplicados na tela.

## Objetivo

Permitir que o usuário exporte os mesmos dados que está visualizando,
sem reconstruir os filtros na planilha.

## Requisitos

- Exportar todas as linhas que correspondam aos filtros ativos.
- Gerar o arquivo em CSV com codificação UTF-8.
- Preservar a ordem visível das colunas.
- Usar o fuso horário atual na representação de datas.

## Fora do escopo

- Exportações agendadas.
- Seleção personalizada de colunas.
- Envio do arquivo por e-mail.
- Exportação em PDF.

## Critérios de aceitação

- O arquivo baixado corresponde aos filtros ativos.
- Caracteres acentuados abrem corretamente nos aplicativos de
  planilha adotados pelo time.
- Uma consulta sem resultados gera um arquivo apenas com o cabeçalho.

## Questões em aberto

- Registros arquivados devem aparecer quando o filtro não os exclui?
```

El ejemplo sigue dejando abierta una decisión, lo que es preferible a ocultarla y permitir que el agente elija sin darse cuenta de que está tomando una decisión sobre el producto.

Tampoco hay una sección de métricas de éxito. Para un pequeño cambio, tal vez los criterios de aceptación sean suficientes. Si el objetivo incluye reducir el tiempo operativo, aumentar la adopción o reducir los errores, la métrica debe aparecer con su forma de medición. De lo contrario, simplemente no la inventes para completar la plantilla.

## Lo que cada sección impide que el agente asuma

Un PRD más grande puede incluir más detalles, pero cada sección debe responder a una necesidad concreta.

| Sección | Una decisión que hace explícito |
| --- | --- |
| Contexto | Donde encaja la funcionalidad y bajo qué condiciones se utilizará |
| Problema | Qué está pasando hoy y por qué vale la pena cambiar |
| Usuarios | Quién lleva a cabo la acción y quién se ve afectado por ella |
| Objetivo | Qué cambio de comportamiento o resultado se espera |
| Fuera del alcance | Qué características relacionadas no pertenecen a la entrega |
| Requisitos funcionales | Qué comportamientos se pueden observar |
| Requisitos no funcionales | Qué importa la seguridad, la privacidad, la accesibilidad, el rendimiento o los límites operativos |
| Corriente principal | Cómo se conectan las acciones de principio a fin |
| Casos de error | Qué fallas necesitan un comportamiento definido |
| Criterios de aceptación | Cómo la implementación, las pruebas y la revisión verificarán la entrega |
| Métricas de éxito | Cómo el equipo evaluará si el cambio fue útil una vez entregado |
| Preguntas abiertas | Donde se necesita una decisión humana |

No todas las funciones necesitan todas estas secciones. Rellenar un campo con un lenguaje genérico solo para mantener el documento completo crea volumen, no contexto.

Por ejemplo, la “interfaz intuitiva”, el “alto rendimiento” y la “solución escalable” no ofrecen criterios verificables. Si el tiempo de respuesta cambia el uso del producto, registre el límite y las condiciones de medición. Si no hay un límite decidido, haga visible el problema en lugar de elegir un número arbitrario.

## Los no objetivos funcionan como límites de ejecución

Los agentes pueden implementar recursos adyacentes porque parecen coherentes con la tarea. En una funcionalidad de diagnóstico de incidentes, registrar la causa y la siguiente acción puede sugerir un flujo completo de mortems, ejecución automática de correcciones y publicación de informes a los clientes.

Estos recursos pueden ser útiles en otro momento. Si no forman parte de la decisión actual, deben aparecer como no objetivos:

```md
## Fora do escopo

- Substituir a plataforma atual de tickets.
- Criar um fluxo completo de post-mortem.
- Executar ações de correção automaticamente.
- Publicar relatórios de incidente para clientes.
```

Esta lista no es solo para planificar una fecha límite. Ayuda al agente y al revisor a reconocer el crecimiento involuntario del alcance.

## El PRD necesita entrar en el flujo de agentes

Antes del PRD, [Análisis de oportunidad de canal de producto IA](https://www.bpstrat.com.br/servicos/canal-do-produto-ia.html) cubre un paso anterior: trazar dónde puede la IA asumir el trabajo en el producto y qué riesgos, métricas y controles deben incluir en el diseño.

Dejar el archivo en el repositorio no garantiza que se vaya a consultar. La instrucción operativa puede estar en [ `AGENTS.md`](/es/tecnologia/como-orienta-agents-md-a-los-agentes-dentro-de-un-repositorio/):

```md
Antes de implementar ou modificar o comportamento do produto:

1. Leia o PRD relacionado à mudança.
2. Identifique o objetivo, os não objetivos e os critérios de aceitação.
3. Verifique se a solicitação está dentro do escopo aprovado.
4. Não adicione recursos adjacentes sem um requisito explícito.
5. Informe conflitos entre a tarefa, o produto atual e o PRD.
6. Preserve as regras de negócio que o PRD não altera.
7. Atualize os testes de acordo com os critérios de aceitação.
```

Con esta instrucción, el documento ya no es solo una referencia para la lectura humana. Comienza a participar en la implementación y revisión.

En la revisión de código, la pregunta también cambia. Además de verificar la calidad técnica, el revisor puede verificar si la implementación respeta el problema, los límites, los casos de error y los criterios definidos. Una característica fuera del alcance deja de parecer una mejora gratuita y se convierte en un desacuerdo que debe decidirse.

## El PRD no es una especificación técnica

El PRD debe preservar la intención del producto sin impedir que la ingeniería elija la implementación adecuada.

Esta frase determina una solución:

```md
Crie uma tabela PostgreSQL chamada `incident_diagnosis`, com chave
primária UUID, e exponha os dados por um endpoint REST.
```

Una formulación de producto describe el comportamiento requerido:

```md
O sistema deve preservar cada diagnóstico enviado como um registro de
auditoria imutável, associado ao incidente e ao autor.
```

El banco, el esquema y el protocolo pueden pertenecer a una especificación técnica. Si una de estas opciones ya es una restricción de producto aprobada, puede ser referenciada en el PRD, con la razón. La separación no tiene que ser rígida; necesita evitar que una preferencia de implementación se confunda con una necesidad del usuario.

Una posible división de responsabilidades es:

| Artefacto | Pregunta principal |
| --- | --- |
| `README.md` | ¿Qué es el proyecto y cómo ejecutarlo? |
| `AGENTS.md` | ¿Cómo debería trabajar el agente en este repositorio? |
| `PRD.md` | ¿Qué problema resuelve el producto, para quién y dentro de qué límites? |
| `DESIGN.md` | ¿Qué decisiones visuales y de interacción se deben preservar? |
| Especificación técnica | ¿Cómo se cambiará el sistema? |
| ADR | ¿Por qué se tomó una decisión arquitectónica relevante? |
| Libro de instrucciones | ¿Cómo operar y recuperar el sistema? |

Esta división es una recomendación organizativa, no una taxonomía obligatoria. Un pequeño producto puede mantener una sola `PRD.md` en la raíz. Un proyecto más grande puede tener una visión general y documentos por característica en `docs/product/`. El criterio es permitir que el agente encuentre el contexto relevante sin pasar por documentos contradictorios.

## La documentación obsoleta también produce decisiones erróneas

El límite principal de este flujo es la divergencia entre documento y producto. PRD pierde valor cuando el alcance cambia en una reunión, una regla aparece solo en el ticket, o la implementación cambia el comportamiento sin actualizar la decisión registrada.

Por lo tanto, el documento necesita una política de cambio. Una regla inicial puede determinar su actualización cuando hay un cambio en:

* un problema o un público objetivo;
* alcance aprobado;
* regla de negocio;
* criterios de aceptación;
*  — Requisito de privacidad o permiso;
* definición de éxito.

Los detalles de implementación que no cambian el comportamiento del producto no requieren una revisión de PRD.

La IA puede ayudar a organizar entrevistas, entradas, reglas existentes y decisiones anteriores en un primer borrador. También puede señalar brechas. Sin embargo, la prioridad, el alcance y los criterios de éxito siguen siendo decisiones de las que el equipo debe asumir la responsabilidad. La generación de un documento bien estructurado no valida automáticamente su contenido.

Para empezar, elija una característica con ambigüedad recurrente y registre solo los criterios de problema, objetivo, fuera del alcance y aceptación. Luego, instruya al agente para que lea este archivo antes del próximo cambio y observe qué decisiones aún deben tomarse durante la implementación. Estas brechas indican lo que vale la pena agregar al PRD; no la existencia de una plantilla más grande.
