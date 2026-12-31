# Ley de Demeter: reducir el conocimiento estructural sin crear intermediarios inútiles

Published: 2023-05-25
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/ley-de-demeter-reducir-el-conocimiento-estructural-sin-crear-intermediarios-inutiles/
Language: es-ES
Portuguese original: https://www.gpupo.com/lessons/a-lei-de-demeter-principio-do-minimo-conhecimento/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Gists, Ingeniería de software

---

ID de Gist: `6385b8d4e27b6fb5a8bf919f44bce296`

Una línea como `order.customer.address.country.code` revela que el código es consciente de varias decisiones estructurales. Si `address` cambia, incluso aquellos que solo necesitaban tomar una decisión de entrega también pueden necesitar cambiar.

<figure class="editorial-photo">
  <img src="/assets/images/a-lei-de-demeter-principio-do-minimo-conhecimento/dependency-graph.webp" alt="Las flechas conectan cuatro círculos etiquetados de A a D." width="281" height="144" loading="lazy" decoding="async">
  <figcaption>Un gráfico de dependencias directas e indirectas. Laurensmast / <a href="https://commons.wikimedia.org/wiki/File:Dependencygraph.png">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:Dependencygraph.png#Licensing">dominio público</a>. Copia WebP sin recortar.</figcaption>
</figure>

La Ley de Demeter ayuda a localizar este tipo de acoplamiento. No prohíbe puntos, getters o cadenas en ningún contexto. Su pregunta es más útil: **¿Este módulo sabe más sobre la estructura interna de otro objeto que lo que necesita para cumplir con su responsabilidad?**

## Lo que propone la ley

La formulación original se presentó en el proyecto Demeter a finales de los años 80 como una regla independiente del lenguaje para favorecer la encapsulación y la modularidad. Para un método, la versión orientada a objetos limita la comunicación, en términos generales, a:

- el propio objeto;
- objetos recibidos como parámetros;
- objetos creados por el método;
- componentes directos del objeto mismo.

El trabajo original también discute los beneficios esperados, no una garantía de que cualquier programa que siga la regla estará bien diseñado. ([artículo original del proyecto Demeter, OOPSLA 1988](https://www2.ccs.neu.edu/research/demeter/papers/law-of-demeter/oopsla88-law-of-demeter.pdf))

La forma corta, “solo hablar con amigos cercanos”, es fácil de recordar. El riesgo es convertirlo en la “regla de un punto”.

```javascript
const normalized = input.trim().toLowerCase();
```

Esta línea tiene dos llamadas vinculadas, pero opera con valores de lenguaje y contratos estables. Contar puntos no mide, por sí mismo, el acoplamiento que importa en el dominio.

## El problema es conocer la estructura y controlar el estado de los demás.

Considere una acusación escrita como esta:

```javascript
class Collector {
  collect(customer, amount) {
    if (customer.wallet.balance < amount) {
      return false;
    }

    customer.wallet.balance -= amount;
    return true;
  }
}
```

El colector sabe dónde está el saldo y cómo cambiarlo. También puede producir un saldo no válido si otra llamada cambia el estado entre la comprobación y la asignación. Cualquier cambio a `Customer` o `Wallet` puede alcanzar este código.

La cadena `customer.wallet.balance` solo expone parte del problema. La responsabilidad de validar y retirar dinero estaba fuera del objeto que necesita preservar este estado.

## Refactorizar alrededor del comportamiento

Una alternativa es pedir al cliente que pague y dejar que la billetera proteja a su invariante:

```javascript
const assert = require("node:assert/strict");

class Wallet {
  #balance;

  constructor(initialBalance) {
    if (!Number.isFinite(initialBalance) || initialBalance < 0) {
      throw new TypeError("initialBalance deve ser um número não negativo");
    }

    this.#balance = initialBalance;
  }

  withdraw(amount) {
    if (!Number.isFinite(amount) || amount <= 0) {
      throw new TypeError("amount deve ser um número positivo");
    }

    if (amount > this.#balance) {
      return false;
    }

    this.#balance -= amount;
    return true;
  }
}

class Customer {
  #wallet;

  constructor(wallet) {
    this.#wallet = wallet;
  }

  pay(amount) {
    return this.#wallet.withdraw(amount);
  }
}

class Collector {
  collect(customer, amount) {
    return customer.pay(amount);
  }
}

const customer = new Customer(new Wallet(20));
const collector = new Collector();

assert.equal(collector.collect(customer, 7), true);
assert.equal(collector.collect(customer, 14), false);
assert.throws(() => collector.collect(customer, -1), TypeError);

console.log("Exemplo validado");
```

Ahora:

- `Collector` conoce el contrato de `Customer`, no su composición;
- `Customer` coordina su componente directo;
- `Wallet` valida y cambia el equilibrio mismo;
- el campo privado evita la alteración directa por otros objetos.

El ejemplo utiliza campos privados de clases JavaScript y el módulo de aserción Node.js. Puede ejecutarse con una versión actual de Node:

```bash
node demeter.js
```

La prueba cubre tres comportamientos, pero no prueba que el diseño servirá a un sistema de pagos real. Competencia, persistencia, moneda e idempotente no están representados.

## Encapsular la navegación no es suficiente

Mover una cadena a otro método podría ocultar el mismo acoplamiento:

```javascript
class Order {
  countryCode() {
    return this.customer.address.country.code;
  }
}
```

El llamante conoce menos detalles, lo que puede reducir el alcance de un cambio. Pero `Order` todavía conoce toda la estructura y tal vez se le ha dado una responsabilidad que no le pertenece.

Antes de crear el método, preguntaría:

1. ¿Qué comportamiento quiere realizar realmente el llamante?
2. ¿Qué objeto tiene los datos e invariantes necesarios?
3. ¿La nueva interfaz expresa una decisión de dominio o simplemente transmite el acceso?
4. ¿Cuántas personas estarán protegidas de un cambio probable?

Si no hay comportamiento para encapsular, un objeto de datos explícito puede ser más honesto que una secuencia de métodos intermedios.

## Las API y las estructuras de datos fluidas requieren otro juicio

Los builders, las consultas y los pipelines suelen diseñarse para encadenar operaciones.

```javascript
query.where("active", true).orderBy("created_at").limit(20);
```

En este caso, cada método devuelve una interfaz diseñada para continuar la composición. Clasificar cada API fluida como infractora produciría poco valor.

Lo mismo ocurre con los datos en el borde del sistema. Leer un DTO recibido desde una API no es lo mismo que navegar por el modelo interno, aunque una cadena larga aún puede indicar debilidad frente a los campos faltantes. La validación y traducción de esquemas en el borde a menudo son intervenciones más apropiadas que agregar métodos en cada nivel.

Incluso la documentación que se conserva en el proyecto Demeter presenta la ley como una guía de diseño y enumera los tipos de objetos con los que debe comunicarse un método. Esta formulación es mejor que una inspección puramente sintáctica. ([la Ley de Demeter: La Ley de Demeter](https://www2.ccs.neu.edu/research/demeter/demeter-method/LawOfDemeter/LawOfDemeter.htm))

## ¿Cuándo usaría la Ley de Deméter?

Lo usaría como una señal de investigación cuando:

- un cambio estructural rompe a las personas que llaman a distancia;
- las reglas cambian el estado interno de diferentes maneras
- las pruebas necesitan ensamblar gráficos grandes para lograr un comportamiento pequeño;
- el código conoce los detalles de las bibliotecas que deben estar detrás de un adaptador;
- una cadena cruza los límites del dominio o del equipo.

Después de refactorizar, buscaría evidencia en el próximo cambio: menos módulos afectados, invariantes protegidos y pruebas más pequeñas. Si el resultado es solo una colección de métodos que reenvían llamadas, el coste de la navegación ha cambiado de forma, pero tal vez no haya disminuido.

La Ley de Deméter es útil porque hace visible el conocimiento estructural. Deja de ayudar cuando se convierte en conteo de puntos o justificación automática para más capas.
