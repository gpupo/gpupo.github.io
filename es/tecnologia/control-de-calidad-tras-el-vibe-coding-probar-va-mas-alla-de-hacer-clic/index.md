# Control de calidad tras el vibe coding. Probar va más allá de hacer clic

Published: 2026-08-27
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/control-de-calidad-tras-el-vibe-coding-probar-va-mas-alla-de-hacer-clic/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/qa-depois-do-vibe-coding-testar-nao-e-clicar/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-24
Tags: Vibe coding, QA, Calidad, Pruebas de software, Ingeniería de software, Inteligencia artificial

---

En textos anteriores en esta secuencia, hablé sobre [ingeniería](/es/tecnologia/el-vibe-coding-no-elimina-la-ingenieria/), [seguridad](/es/tecnologia/seguridad-basica-en-el-vibe-coding-antes-de-pasar-de-prototipo-a-producto/) y [DevOps](/es/tecnologia/despues-del-despliegue-el-minimo-de-devops-para-mantener-una-aplicacion-en-marcha/) para pequeños software que nacieron de la vibe coding.

Falta una pieza importante.

**Calidad.**

O, más específicamente, QA.

Es común ver a alguien terminar una función, abrir la aplicación, hacer clic en algunos botones y concluir:

> probado, está funcionando.

Yo también lo hago.

El problema es confundir este tipo de verificación con un proceso de calidad.

Hacer clic en la ruta que acaba de construir y confirmar que funciona es útil.

Pero es probablemente la prueba más favorable posible.

Conoces el sistema.

Sabes lo que esperas encontrar.

Conocer el orden correcto de las acciones.

Introduzca datos razonables.

No intentes meterte en problemas deliberadamente.

Y, sobre todo, está emocionalmente interesado en verlo funcionar.

Esto es casi lo contrario de una buena prueba.

<figure class="editorial-photo">
  <img src="/assets/images/vibe-coding-engenharia-inspecao.jpg" alt="Modelo de un edificio de hormigón que se examina con una lupa, un calibrador y un nivel." width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>Al hacer clic en el camino feliz se muestra una parte del sistema; la calidad busca límites, estados intermedios y fallas que la interfaz no revela.</figcaption>
</figure>

## El desarrollador sabe demasiado

Hay una curiosa diferencia entre usar software y probarlo.

Quien lo desarrolló piensa:

```text
preencha nome
preencha e-mail
clique em salvar
```

El usuario piensa:

```text
e se eu deixar isso vazio?
```

O:

```text
posso colar 30 mil caracteres aqui?
```

O:

```text
cliquei duas vezes.
```

O simplemente cierre la solapa en el medio de la operación.

Y algunas personas tienen un talento casi sobrenatural para hacer exactamente lo que nunca imaginarías que alguien más haría.

QA profesional aprende precisamente a explorar este espacio.

No solo revises:

> ¿Funciona?

Pero pregunte:

> ¿De cuántas maneras no podría funcionar esto?

## El camino feliz engaña

Imagine una pantalla de registro simple.

Usted escribe:

```text
Nome: João Silva
E-mail: joao@example.com
```

Haz clic en Guardar.

Aparece el mensaje:

> El registro se completó con éxito.

Excelente.

Ahora intente:

```text
Nome:
E-mail:
```

Después:

```text
Nome: João
E-mail: joao
```

Entonces un correo electrónico ya registrado.

Luego, los espacios al principio y al final.

Luego personajes especiales.

Luego un nombre enorme.

Luego dos clics rápidos en guardar.

Luego, pierda la conexión durante la operación.

Actualice la página exactamente cuando se está realizando la solicitud.

Luego abre dos pestañas y edita el mismo registro en ambas.

¿Sigue siendo correcto el sistema?

La prueba también se trata de buscar los bordes.

## Algunas categorías ya ayudan mucho

Aquellos que recién comienzan no necesitan memorizar una gran taxonomía de pruebas.

Pero algunas ideas cambian rápidamente la forma en que vemos el software.

### Prueba funcional

¿La característica hace lo que se supone que debe hacer?

Si registro un cliente, ¿aparece en la lista?

Si edito, ¿se guarda el cambio?

Si lo borro, ¿es el comportamiento como se esperaba?

Es el nivel más intuitivo.

Pero no debería ser el único.

### Prueba negativa

¿Qué pasa cuando hago algo mal?

Contraseña incorrecta.

Campo requerido vacío.

Archivo no válido.

ID inexistente.

Cantidad negativa.

Una cita imposible.

Acceso sin permiso.

El software real pasa una enorme cantidad de tiempo lidiando con situaciones que no estaban en el guión ideal.

### Prueba de límite

Cada sistema tiene límites.

Tal vez no has encontrado el tuyo todavía.

Si el campo acepta 100 caracteres, pruebe:

```text
99
100
101
```

Si la carga acepta 10 MB:

```text
9,9 MB
10 MB
10,1 MB
```

Si una regla permite un máximo de diez ítems, prueba nueve, diez y once.

A los problemas les encanta vivir en las fronteras.

Para las pruebas de seguridad web, el [Guía de pruebas de seguridad web de OWASP](https://owasp.org/www-project-web-security-testing-guide/latest/4-Web_Application_Security_Testing/) organiza áreas como autenticación, autorización, sesiones, validación de entradas, manejo de errores, lógica de negocio y API. La lista es útil para ampliar preguntas; el contexto del producto continúa decidiendo qué riesgos importan.

## Prueba todo el flujo

Otro error común es probar componentes aislados y asumir que todo el proceso funcionará.

Imagine:

```text
cadastro
   ↓
pagamento
   ↓
confirmação
   ↓
e-mail
   ↓
ativação
```

Cada parte puede funcionar individualmente.

Aún así, el flujo puede romperse.

El pago puede ser aprobado y la activación falla.

La activación puede funcionar y el correo electrónico no puede ser enviado.

El usuario puede actualizar la página durante el pago.

El webhook puede llegar dos veces.

Una integración externa puede responder lentamente.

Es por eso que algunas de las pruebas más valiosas son las pruebas de extremo a extremo.

El famoso **de extremo a extremo**.

No porque todo necesite ser automatizado E2E.

Pero porque alguien necesita comprobar que el verdadero viaje todavía está funcionando.

## Intenta repetir las cosas

El software distribuido produce situaciones interesantes.

Un botón parece no responder.

El usuario vuelve a hacer clic.

El navegador repite una petición.

Una cola entrega un mensaje dos veces.

Un proveedor envía un webhook de nuevo.

Vale la pena preguntar:

> ¿Puede ocurrir esta operación dos veces?

Imagina una carga.

Una creación de orden.

Un correo electrónico de envío.

Una transferencia.

Crear dos registros porque alguien hizo clic dos veces podría ser un inconveniente.

Cargar dos veces es un problema ligeramente más grave.

Este es un ejemplo de cómo QA comienza a tocar la ingeniería.

La prueba revela un comportamiento.

Pero tal vez la solución tiene que estar en el diseño del sistema.

## Interrupciones de prueba

Las aplicaciones a menudo se desarrollan como si cada operación comenzara y terminara perfectamente.

En la práctica, las cosas se detienen en el medio.

Trata de imaginar:

```text
começou
   ↓
alguma coisa aconteceu
   ↓
falhou
```

¿El sistema era coherente?

¿Puede el usuario volver a intentarlo?

¿Hay suficiente información para saber qué sucedió?

Si la mitad de una operación ha sido ejecutada, ¿puede continuar la otra mitad más tarde?

Estas situaciones son especialmente importantes cuando hay integración con:

- pagos;
- correo electrónico;
- almacenamiento;
- APIs externas;
- procesamiento asíncrono;
- colas;
- inteligencia artificial.

## No solo pruebe la interfaz

Una aplicación hermosa puede ocultar un comportamiento terrible.

Haga clic en la interfaz, por supuesto.

Pero también vale la pena mirar:

- API;
- banco;
- registros;
- puestos de trabajo;
- integraciones;
- permisos;
- estados intermedios.

A veces la pantalla dice:

> operación completada.

Mientras que el servidor escribió tres errores en el registro y dejó la mitad de los datos inconsistentes.

La experiencia visual es parte de la calidad.

No todo es calidad.

## Las pruebas automatizadas son muy útiles

Es un punto en el que la IA puede ayudar mucho.

Puede preguntar al agente:

> escribir pruebas unitarias para esta regla.

Después:

> escribir pruebas para casos de error.

Después:

> encontrar casos de borde que no hemos probado todavía.

Después:

> crear pruebas de integración para esta API.

Esto le permite construir rápidamente una buena base de regresión.

La palabra importante aquí es **regresión**.

Hoy arreglaste un error.

Tres meses después alguien cambia otra parte del sistema y ese error regresa.

Una prueba automatizada puede evitar que esto pase desapercibido.

Por lo tanto, una solución interesante generalmente debería terminar con:

```text
bug encontrado
      ↓
teste que reproduz o bug
      ↓
correção
      ↓
teste continua existindo
```

El bug se convierte en conocimiento ejecutable.

## Pero la cantidad de pruebas puede ser engañosa

Hay otro número que suele dar comodidad:

> tenemos una cobertura del 95%.

Excelente.

Pero la cobertura responde principalmente:

> ¿Se ha ejecutado este código durante las pruebas?

No necesariamente responde:

> ¿Se ha probado correctamente este comportamiento?

Puede ejecutar una función completa y nunca comprobar si el resultado tiene sentido.

Puede probar varios componentes de forma aislada y no probar el flujo crítico.

Puedes tener cientos de pruebas y no darte cuenta de que un usuario puede perder su trabajo.

Las métricas ayudan.

No sustituye al pensamiento.

## Prueba lo que realmente importa para el negocio

Imaginemos un SaaS con cincuenta pantallas.

Tal vez solo cinco corrientes son absolutamente críticas.

Por ejemplo:

```text
usuário cria conta
```

```text
cliente compra
```

```text
pagamento é reconhecido
```

```text
produto é entregue
```

```text
cliente consegue acessar novamente depois
```

Estas rutas merecen una atención diferente a la destinada a una configuración poco utilizada.

Una pregunta útil es:

> ¿Qué fallos me harían interrumpir inmediatamente un despliegue?

Esto comienza a crear prioridad.

Porque la calidad también es gestión de riesgos.

## Crea algunos criterios antes de desarrollar

Hay un hábito simple que ayuda mucho, incluso cuando estamos trabajando con agentes.

Antes de ordenar:

> implementar esta característica.

escribe algunos ejemplos de comportamiento esperado.

Algo así como:

```text
Dado que tenho uma conta ativa
Quando altero meu nome
Então o novo nome deve aparecer no perfil
```

Y también:

```text
Dado que não estou autenticado
Quando tento alterar um perfil
Então a operação deve ser rejeitada
```

Usted acaba de hacer parte de la expectativa explícita.

Puedes llamar a esto los criterios de aceptación.

Puedes usar BDD.

Puedes ponerlo en el billete.

Simplemente puedes escribir al PRD.

El nombre importa menos que el principio:

**defina lo que significa “hecho” antes de averiguarlo después de implementarlo.**

## Utilice la producción con cuidado

Hay una frase recurrente:

> la producción es el verdadero entorno de prueba.

Hay un núcleo de verdad.

Ningún entorno simula perfectamente usuarios reales, volumen real, navegadores extraños, redes malas y combinaciones impredecibles.

Pero eso no significa usar a los clientes como personal de control de calidad.

La producción debe generar aprendizaje.

Registros.

Métricas.

Errores.

Retroalimentación.

Pero cuanto más crítico es el sistema, más problemas se deben encontrar antes de llegar allí.

## Los insectos deben ser reproducibles

Cuando alguien dice:

> no funciona.

Comienza la investigación.

¿Qué estabas haciendo?

¿Qué usuario?

¿A qué hora?

¿Qué navegador?

¿Qué dispositivo?

¿Qué datos?

¿Qué mensaje apareció?

¿Siempre sucede?

Esto suena como burocracia hasta que intentas solucionar un problema que no puedes reproducir.

Una buena descripción de bug puede ser extremadamente simple:

```text
Contexto
Passos
Resultado esperado
Resultado encontrado
Evidência
```

Por ejemplo:

```text
1. Entre como usuário comum.
2. Abra Pedidos.
3. Edite o pedido 123.
4. Clique duas vezes em Salvar.

Esperado:
um pedido atualizado.

Encontrado:
dois registros de cobrança foram criados.
```

Ahora tenemos algo que se puede investigar.

## La IA es excelente para generar casos que olvidaste

Aquí de nuevo hay una oportunidad interesante.

Puedes entregar una función a otro agente y decir:

> actúa como QA y trata de encontrar maneras de romper esta funcionalidad.

O:

> casos de borde de lista.

O:

> crear una matriz que combine estados, permisos y entradas no válidas.

O:

> criticar mis criterios de aceptación.

Me gusta mucho separar los roles.

El agente que lo implementó intenta que funcione.

Otro agente intenta demostrar que no funciona.

Esto no garantiza una verdadera independencia, pero crea una dinámica mucho más interesante que simplemente preguntar:

> ¿Mi código es bueno?

## También hay calidad que no aparece en ningún botón

El rendimiento es calidad.

La accesibilidad es calidad.

Compatibilidad es calidad.

La usabilidad es calidad.

La resiliencia es calidad.

Imagine una operación que funciona perfectamente, pero tarda 45 segundos sin dar ningún comentario.

Técnicamente funcionó.

Para el usuario, tal vez esté roto.

O una interfaz que funciona en su portátil, pero no en un teléfono móvil pequeño.

O un formulario que es imposible navegar con un teclado.

En este caso, “el teclado funciona” no es solo una preferencia: [WCAG 2.2](https://www.w3.org/TR/WCAG22/) define criterios verificables para el funcionamiento de la interfaz del teclado y la ausencia de trampas de enfoque.

O una aplicación cuyo consumo de memoria aumenta hasta que cae después de unas horas.

La calidad es una propiedad mucho mayor que la ausencia de errores visibles.

## Así que establece una pequeña rutina

Para un pequeño pedazo de software, comenzaría con algo simple.

Antes de publicar un cambio:

```text
requisitos entendidos?
        ↓
casos principais testados?
        ↓
casos de erro testados?
        ↓
permissões verificadas?
        ↓
testes automatizados passam?
        ↓
fluxo crítico funciona?
        ↓
rollback possível?
        ↓
deploy
```

Después del despliegue:

```text
smoke test
    ↓
logs
    ↓
métricas
    ↓
feedback
```

A **prueba de humo** puede ser ridículamente pequeña.

Para entrar.

Abra la pantalla principal.

Crea algo.

Confirma que el flujo esencial sigue vivo.

Es mejor tener cinco controles importantes realizados cada vez que una lista de verificación con ochenta elementos que nadie usa.

## Y ahora viene la misma advertencia que en los otros textos

Todo esto es una guía para comenzar.

No es una formación profesional en QA.

Hay una gran diferencia entre saber que existen pruebas de umbral y ser una persona de calidad con experiencia.

Un buen profesional de control de calidad desarrolla una forma diferente de ver el producto.

Cuestiona supuestos.

Encuentra combinaciones poco probables.

Entiende el riesgo.

Investigar el comportamiento.

Explora los estados.

Piensa en el usuario.

Piensa en el negocio.

Piensa en la regresión.

Piense en lo que nadie escribió en la especificación.

Y quizás especialmente:

**hace preguntas que quienquiera que haya construido el sistema no pensó en hacer.**

## Cuanto más serio es el producto, más importante es esta independencia.

Si estamos hablando de una pequeña utilidad personal, está bien probarlo usted mismo.

Si estamos hablando de un prototipo desechable, también.

Y cuando entran:

- clientes;
- dinero;
- datos importantes;
- contratos;
- integraciones críticas;
- diferentes perfiles de usuario;
- reglas de negocio complejas;
- requisitos reglamentarios;
- el impacto financiero;
- reputación;

Buscamos a alguien que trabaje profesionalmente con calidad.

Esto no significa contratar a un equipo de veinte QA para un pequeño SaaS.

Podría ser una revisión.

Una estrategia de pruebas.

Algunas sesiones exploratorias.

Análisis de flujos críticos.

Ayuda con la configuración de la automatización.

Lo importante es introducir **ojos independientes y experimentados**.

Porque hay una categoría de problemas que no encuentras simplemente preguntando a la aplicación si hace lo que le pediste que hiciera.

## QA no es la persona que encuentra errores al final

Esta imagen también tiene que cambiar.

Si la calidad de vida solo llega después de que todo se ha desarrollado para hacer clic en las pantallas, estamos desperdiciando gran parte del valor de esta disciplina.

La calidad empieza primero.

En la pregunta mal definida.

En el caso de la regla ambigua.

En un comportamiento que nadie decidió.

En flujo imposible de probar.

De la dependencia externa sin estrategia de fracaso.

En el requisito dice:

> debe ser rápido.

¿Qué tan rápido es?

> debe soportar muchos usuarios.

¿Cuántos?

> los usuarios no pueden ver los datos de otros usuarios.

¿En qué puntos finales debe garantizarse esto?

El trabajo de buena calidad convierte frases vagas en condiciones verificables.

Esto mejora el software antes de que el código exista.

## Tal vez QA es el que pregunta "¿y si?"

El desarrollador pregunta:

> ¿Cómo hago para que esto funcione?

El producto pregunta:

> ¿Esto resuelve el problema correctamente?

Pregunta de seguridad:

> ¿Cómo se puede abusar de esto?

DevOps pregunta:

> ¿Cómo puedo mantener esto funcionando?

QA a menudo pregunta:

> ¿Y si?

¿Qué pasa si el usuario hace clic dos veces?

¿Y si la API es lenta?

¿Qué pasa si este campo está vacío?

¿Qué pasa si hay dos usuarios editando?

¿Qué pasa si el navegador vuelve a una página?

¿Qué pasa si el pago es aprobado pero el webhook se retrasa?

¿Qué pasa si estos datos tienen un formato que nadie imaginó?

Estos “qué pasaría si” parecen pequeños.

Hasta que uno de ellos ocurre en producción.

## La IA puede construir y probar

Esto cambia enormemente nuestra capacidad para producir software.

Podemos preguntar a los agentes:

```text
implemente
```

entonces:

```text
gere testes
```

entonces:

```text
critique os testes
```

entonces:

```text
tente quebrar o sistema
```

entonces:

```text
automatize os cenários encontrados
```

Esto es excelente.

Es probable que veamos equipos pequeños que logran niveles de cobertura y automatización que anteriormente requerían mucho más esfuerzo.

Pero de nuevo la misma distinción aparece en esta serie:

**la herramienta no reemplaza la responsabilidad profesional.**

El agente puede producir pruebas.

Alguien todavía tiene que decidir si estamos probando las cosas correctas.

## Volviendo a nuestro edificio

En el primer texto de esta serie, hablé sobre esa estructura de silo que cedió unos centímetros y se mantuvo perfectamente dentro del margen esperado.

Ahora imagine que, después de construir la estructura, alguien necesita verificar que todo corresponde a lo que se especificó.

Dimensiones.

Materiales.

Comportamiento.

Tolerancias.

Situaciones esperadas.

No mires el edificio y digas:

> parece firme.

Tampoco es suficiente sacudir una pared y concluir:

> probado.

El software no es diferente.

Cuando su aplicación es pequeña, puede aprender mucho haciendo sus propias pruebas.

Debe ser.

Puede usar IA.

Debe usar.

Puedes automatizar muchas cosas.

Debe automatizarse.

Pero cuando ese software comience a soportar algo importante, busque un profesional de calidad.

Porque hay una gran diferencia entre:

**“Lo usé y no encontré problemas”**

y

**“Tenemos evidencia razonable de que esto se comporta como debería”.**

Entre estas dos frases hay QA.

Y al igual que la seguridad, DevOps y la arquitectura, QA no desapareció porque se hizo más fácil escribir código.

Tal vez se haya vuelto aún más importante.

Después de todo, ahora podemos producir mucho más software.

También necesitamos mejorar para averiguar cuándo está equivocado.

Lea la serie desde el principio: [La codificación de Vibe no elimina la ingeniería](/es/tecnologia/el-vibe-coding-no-elimina-la-ingenieria/).
