# Law of Demeter: reduce structural knowledge without creating useless intermediaries

Published: 2023-05-25
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/law-of-demeter-reduce-structural-knowledge-without-creating-useless-intermediaries/
Language: en
Portuguese original: https://www.gpupo.com/lessons/a-lei-de-demeter-principio-do-minimo-conhecimento/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Gists, Software Engineering

---

Gist ID: `6385b8d4e27b6fb5a8bf919f44bce296`

A line like `order.customer.address.country.code` reveals that the code is aware of several structural decisions. If `address` changes, even those who just needed to make a delivery decision may need to change too.

<figure class="editorial-photo">
  <img src="/assets/images/a-lei-de-demeter-principio-do-minimo-conhecimento/dependency-graph.webp" alt="Arrows connect four circles labeled A through D." width="281" height="144" loading="lazy" decoding="async">
  <figcaption>A graph of direct and indirect dependencies. Laurensmast / <a href="https://commons.wikimedia.org/wiki/File:Dependencygraph.png">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:Dependencygraph.png#Licensing">public domain</a>. Uncropped WebP copy.</figcaption>
</figure>

Demeter's Law helps locate this type of coupling. It does not prohibit dots, getters, or chains in any context. Your question is more useful: **does this module know more about the internal structure of another object than it needs to fulfill its responsibility?**

## What the law proposes

The original formulation was presented in the Demeter project in the late 1980s as a language-independent rule to favor encapsulation and modularity. For a method, the object-oriented version limits communication, broadly speaking, to:

- the object itself;
- objects received as parameters;
- objects created by the method;
- direct components of the object itself.

The original work also discusses expected benefits, not a guarantee that any program that follows the rule will be well designed. ([original Demeter project article, OOPSLA 1988](https://www2.ccs.neu.edu/research/demeter/papers/law-of-demeter/oopsla88-law-of-demeter.pdf))

The short form — “only talk to close friends” — is easy to remember. The risk is to turn it into the “one point rule”.

```javascript
const normalized = input.trim().toLowerCase();
```

This line has two linked calls, but operates on stable language values and contracts. Counting points does not, by itself, measure the coupling that matters in the domain.

## The problem is knowing the structure and controlling the state of others

Consider a charge written like this:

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

The collector knows where the balance is and how to change it. It can also produce an invalid balance if another call changes the state between the check and the assignment. Any change to `Customer` or `Wallet` can reach this code.

The string `customer.wallet.balance` only exposes part of the problem. The responsibility for validating and withdrawing money was outside the object that needs to preserve this state.

## Refactor around the behavior

An alternative is to ask the customer for payment and let the wallet protect its invariant:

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

Now:

- `Collector` knows `Customer`'s contract, not its composition;
- `Customer` coordinates its direct component;
- `Wallet` validates and changes the balance itself;
- the private field prevents direct alteration by other objects.

The example uses private fields from JavaScript classes and the Node.js assertion module. It can run with a current version of Node:

```bash
node demeter.js
```

The test covers three behaviors, but does not prove that the design will serve a real payments system. Competition, persistence, currency and idempotence are not represented.

## Encapsulating navigation is not enough

Moving a chain to another method might just hide the same coupling:

```javascript
class Order {
  countryCode() {
    return this.customer.address.country.code;
  }
}
```

The caller knows fewer details, which can reduce the scope of a change. But `Order` still knows the entire structure and perhaps has been given a responsibility that does not belong to him.

Before creating the method, I would ask:

1. What behavior does the caller actually want to perform?
2. which object has the necessary data and invariants?
3. Does the new interface express a domain decision or just pass on access?
4. How many callers will be protected from a likely change?

If there is no behavior to encapsulate, an explicit data object may be more honest than a sequence of intermediate methods.

## Fluent APIs and data structures require another judgment

Builders, queries, and pipelines are often designed for chaining:

```javascript
query.where("active", true).orderBy("created_at").limit(20);
```

In this case, each method returns an interface designed to continue composition. Classifying every fluent API as infringing would yield little value.

The same goes for data at the edge of the system. Reading a DTO received from an API is not the same as browsing the internal model, although a long string can still indicate weakness in the face of missing fields. Schema validation and translation at the border are often more appropriate interventions than adding methods at each level.

Even the documentation maintained by the Demeter project presents the law as a design guideline and lists the types of objects a method must communicate with. This formulation is better than a purely syntactic inspection. ([project page about the Law of Demeter](https://www2.ccs.neu.edu/research/demeter/demeter-method/LawOfDemeter/LawOfDemeter.htm))

## When would I use the Law of Demeter

I would use it as an investigation signal when:

- a structural change breaks distant callers;
- rules change internal state in different ways;
- tests need to assemble large graphs to achieve small behavior;
- the code knows details of libraries that should be behind an adapter;
- a chain crosses domain or team boundaries.

After refactoring, I would look for evidence in the next change: fewer affected modules, protected invariants, and smaller tests. If the result is just a collection of methods that forward calls, the cost of navigation has changed shape, but perhaps not decreased.

The Law of Demeter is useful because it makes structural knowledge visible. It stops helping when it becomes point counting or automatic justification for more layers.
