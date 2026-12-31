# QA after vibe coding: testing is not just clicking on the screen

Published: 2026-08-27
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/qa-after-vibe-coding-testing-is-not-just-clicking-on-the-screen/
Language: en
Portuguese original: https://www.gpupo.com/posts/qa-depois-do-vibe-coding-testar-nao-e-clicar/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Vibe coding, QA, Quality, Software Testing, Software Engineering, Artificial intelligence

---

In previous texts in this sequence, I talked about [engineering](/en/tech/vibe-coding-does-not-eliminate-engineering/), [security](/en/tech/vibe-coding-minimum-security-before-treating-a-prototype-as-a-product/) and [DevOps](/en/tech/after-deployment-enough-devops-to-keep-an-app-running/) for small software that were born from vibe coding.

An important piece is missing.

**Quality.**

Or, more specifically, QA.

It is common to see someone finish a feature, open the application, click on some buttons and conclude:

> tested. It's working.

I do this too.

The problem is confusing this type of verification with a quality process.

Clicking on the path you just built and confirming that it works is helpful.

But it's probably the most favorable test possible.

You know the system.

You know what you expect to find.

Know the correct order of actions.

Enter reasonable data.

Don't deliberately try to mess up.

And, above all, he is emotionally interested in seeing it work.

This is almost the opposite of a good test.

<figure class="editorial-photo">
  <img src="/assets/images/vibe-coding-engenharia-inspecao.jpg" alt="Model of a concrete building being examined with a magnifying glass, caliper and level." width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>Clicking the happy path shows a part of the system; quality looks for limits, intermediate states and failures that the interface does not reveal.</figcaption>
</figure>

## The developer knows too much

There is a curious difference between using software and testing it.

Whoever developed it thinks:

```text
preencha nome
preencha e-mail
clique em salvar
```

The user thinks:

```text
e se eu deixar isso vazio?
```

Or:

```text
posso colar 30 mil caracteres aqui?
```

Or:

```text
cliquei duas vezes.
```

Or simply close the flap in the middle of the operation.

And some people have an almost supernatural talent for doing exactly what you would never imagine anyone else doing.

Professional QA learns precisely to explore this space.

Don't just check:

> does it work?

But ask:

> how many ways could this not work?

## The happy path deceives

Imagine a simple registration screen.

You type:

```text
Nome: João Silva
E-mail: joao@example.com
```

Click save.

The message appears:

> Registration completed successfully.

Excellent.

Now try:

```text
Nome:
E-mail:
```

After:

```text
Nome: João
E-mail: joao
```

Then an email already registered.

Then spaces at the beginning and end.

Then special characters.

Then a huge name.

Then two quick clicks on save.

Then lose connection during operation.

Then update the page exactly when the request is happening.

Then open two tabs and edit the same record in both.

Is the system still correct?

Testing is also about looking for the edges.

## Some categories already help a lot

Those just starting out don't need to memorize a huge taxonomy of tests.

But some ideas quickly change the way we look at software.

### Functional test

Does the feature do what it is supposed to do?

If I register a customer, does he appear on the list?

If I edit, is the change saved?

If I delete it, is the behavior as expected?

It is the most intuitive level.

But it shouldn't be the only one.

### Negative test

What happens when I do something wrong?

Incorrect password.

Empty required field.

Invalid file.

Nonexistent ID.

Negative quantity.

Impossible date.

Access without permission.

Real software spends an enormous amount of time dealing with situations that were not in the ideal script.

### Limit Test

Every system has limits.

Maybe you just haven't found yours yet.

If the field accepts 100 characters, test:

```text
99
100
101
```

If the upload accepts 10 MB:

```text
9,9 MB
10 MB
10,1 MB
```

If a rule allows a maximum of ten items, test nine, ten, and eleven.

Problems love to live on borders.

For web security testing, the [OWASP Web Security Testing Guide](https://owasp.org/www-project-web-security-testing-guide/latest/4-Web_Application_Security_Testing/) organizes areas such as authentication, authorization, sessions, input validation, error handling, business logic, and APIs. The list is useful for expanding questions; the product context continues to decide which risks matter.

## Test the entire flow

Another common mistake is testing isolated components and assuming that the entire process will work.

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

Each part can function individually.

Still, the flow can break.

Payment may be approved and activation fails.

Activation may work and the email may not be sent.

The user can refresh the page during payment.

The webhook can arrive twice.

An external integration may respond slowly.

That's why some of the most valuable tests are end-to-end tests.

The famous **end-to-end**.

Not because everything needs to become automated E2E.

But because someone needs to check that the real journey is still working.

## Try repeating things

Distributed software produces interesting situations.

One button appears to be unresponsive.

The user clicks again.

The browser repeats a request.

A queue delivers a message twice.

A provider sends a webhook again.

So it's worth asking:

> can this operation happen twice?

Imagine a charge.

An order creation.

An email send.

A transfer.

Creating two records because someone clicked twice might just be inconvenient.

Charging twice is a slightly more serious problem.

This is an example of how QA starts to touch engineering.

The test reveals a behavior.

But perhaps the solution needs to be in the system design.

## Test interrupts

Applications are often developed as if each operation started and ended perfectly.

In practice, things stop in the middle.

Try to imagine:

```text
começou
   ↓
alguma coisa aconteceu
   ↓
falhou
```

Was the system consistent?

Can the user try again?

Is there enough information to know what happened?

If half of an operation has been executed, can the other half continue later?

These situations are especially important when there is integration with:

- payments;
- email;
- storage;
- External APIs;
- asynchronous processing;
- queues;
- artificial intelligence.

## Don't just test interface

A beautiful application can hide terrible behavior.

Click on the interface, of course.

But it's also worth looking at:

- API;
- bank;
- logs;
- jobs;
- integrations;
- permissions;
- intermediate states.

Sometimes the screen says:

> operation completed.

While the server wrote three errors to the log and left half of the data inconsistent.

The visual experience is part of the quality.

It's not all quality.

## Automated tests are very useful

This is a point where AI can help a lot.

You can ask the agent:

> write unit tests for this rule.

After:

> write tests for error cases.

After:

> find edge cases we haven't tested yet.

After:

> create integration tests for this API.

This allows you to quickly build a good regression base.

The important word here is **regression**.

You fixed a bug today.

Three months later someone changes another part of the system and that bug returns.

An automated test can prevent this from going unnoticed.

So an interesting fix should generally end with:

```text
bug encontrado
      ↓
teste que reproduz o bug
      ↓
correção
      ↓
teste continua existindo
```

The bug becomes executable knowledge.

## But quantity of tests can be deceiving

There is another number that usually gives comfort:

> we have 95% coverage.

Excellent.

But coverage mainly answers:

> was this code executed during testing?

She doesn't necessarily answer:

> has this behavior been tested correctly?

You can run an entire function and never check if the result makes sense.

You can test several components in isolation and fail to test the critical flow.

You can have hundreds of tests and not realize that a user can lose their work.

Metrics help.

It does not replace thought.

## Test what really matters to the business

Imagine a SaaS with fifty screens.

Maybe just five streams are absolutely critical.

For example:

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

These paths deserve different attention than that intended for a little-used configuration.

A useful question is:

> which failures would make me immediately interrupt a deployment?

This starts to create priority.

Because quality is also risk management.

## Create some criteria before developing

There is a simple habit that helps a lot, even when we are working with agents.

Before ordering:

> implement this feature.

write some examples of expected behavior.

Something like:

```text
Dado que tenho uma conta ativa
Quando altero meu nome
Então o novo nome deve aparecer no perfil
```

And also:

```text
Dado que não estou autenticado
Quando tento alterar um perfil
Então a operação deve ser rejeitada
```

You just made part of the expectation explicit.

You can call this the acceptance criteria.

You can use BDD.

You can put it on the ticket.

You can simply write to the PRD.

The name matters less than the principle:

**define what “done” means before figuring it out after deploy.**

## Use production carefully

There is a recurring phrase:

> production is the true test environment.

There is a kernel of truth.

No environment perfectly simulates real users, real volume, weird browsers, bad networks, and unpredictable combinations.

But that doesn't mean using customers as QA staff.

Production must generate learning.

Logs.

Metrics.

Errors.

Feedback.

But the more critical the system, the more problems should be found before getting there.

## Bugs need to be reproducible

When someone says:

> not working.

The investigation begins.

What were you doing?

Which user?

What time?

Which browser?

Which device?

What data?

What message appeared?

Does it always happen?

This sounds like bureaucracy until you try to fix a problem you can't reproduce.

A good bug description can be extremely simple:

```text
Contexto
Passos
Resultado esperado
Resultado encontrado
Evidência
```

For example:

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

Now we have something that can be investigated.

## AI is great for generating cases you forgot about

Here again there is an interesting opportunity.

You can hand over a feature to another agent and say:

> don't implement anything. Act as QA and try to find ways to break this functionality.

Or:

> list edge cases.

Or:

> create a matrix combining states, permissions and invalid entries.

Or:

> criticize my acceptance criteria.

I particularly like separating the roles.

The agent that implemented it tries to make it work.

Another agent tries to prove that it doesn't work.

This doesn't guarantee real independence, but it creates a much more interesting dynamic than simply asking:

> Is my code good?

## There is also quality that does not appear on any button

Performance is quality.

Accessibility is quality.

Compatibility is quality.

Usability is quality.

Resilience is quality.

Imagine an operation that works perfectly, but takes 45 seconds without giving any feedback.

Technically it worked.

For the user, perhaps it is broken.

Or an interface that works on your notebook, but not on a small cell phone.

Or a form that is impossible to navigate with a keyboard.

In this case, “keyboard works” is not just a preference: [WCAG 2.2](https://www.w3.org/TR/WCAG22/) defines verifiable criteria for keyboard interface operation and absence of focus traps.

Or an application whose memory consumption increases until it drops after a few hours.

Quality is a much greater property than the absence of visible bugs.

## So set up a little routine

For a small piece of software, I would start with something simple.

Before releasing a change:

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

After deployment:

```text
smoke test
    ↓
logs
    ↓
métricas
    ↓
feedback
```

A **smoke test** can be almost ridiculously small.

To enter.

Open the main screen.

Create something.

Confirm that the essential flow is still alive.

It's better to have five important checks performed every time than a checklist with eighty items that no one uses.

## And now comes the same caveat as in the other texts

All of this is guidance for getting started.

It is not professional training in QA.

There is a huge difference between knowing that threshold tests exist and being an experienced quality person.

A good QA professional develops a different way of looking at the product.

He questions assumptions.

Find unlikely combinations.

Understands risk.

Investigate behavior.

Explore states.

Think about the user.

Think about the business.

Think about regression.

Think about what no one wrote in the specification.

And perhaps especially:

**asks questions that whoever built the system didn't think to ask.**

## The more serious the product, the more important this independence

If we're talking about a small personal utility, it's okay to test it yourself.

If we are talking about a disposable prototype, too.

But as they enter:

- customers;
- money;
- important data;
- contracts;
- critical integrations;
- different user profiles;
- complex business rules;
- regulatory requirements;
- financial impact;
- reputation;

I would look for someone who works professionally with quality.

This doesn't mean hiring a team of twenty QAs for a small SaaS.

It could be a review.

A testing strategy.

Some exploratory sessions.

An analysis of critical flows.

Help with setting up automation.

The important thing is to introduce **independent and experienced eyes**.

Because there is a category of problems that you don't find by simply asking the application if it does what you asked it to do.

## QA is not the person who finds bugs at the end

This image also needs to change.

If QA only comes in after everything has been developed to click on the screens, we are wasting much of the value of this discipline.

Quality starts first.

In the ill-defined question.

In the ambiguous rule.

In behavior that no one decided.

In flow impossible to test.

On external dependency without failure strategy.

In the requirement it says:

> it must be fast.

How fast is it?

> must support many users.

How many?

> users cannot see other users' data.

On which endpoints does this need to be guaranteed?

Good quality work turns vague phrases into verifiable conditions.

This improves the software before the code even exists.

## Maybe QA is the one asking “what if?”

The developer asks:

> how do I make this work?

The product asks:

> this solves the problem right?

Security question:

> how can this be abused?

DevOps asks:

> how do I keep this working?

QA often asks:

> what if?

What if the user clicks twice?

What if the API is slow?

What if this field is empty?

What if there are two users editing?

What if the browser goes back a page?

What if the payment is approved but the webhook is delayed?

What if this data has a format that no one imagined?

These “what ifs” seem small.

Until one of them happens in production.

## AI can build and test

This greatly changes our ability to produce software.

We can ask agents:

```text
implemente
```

then:

```text
gere testes
```

then:

```text
critique os testes
```

then:

```text
tente quebrar o sistema
```

then:

```text
automatize os cenários encontrados
```

This is excellent.

We will likely see small teams achieving levels of coverage and automation that previously required much more effort.

But again the same distinction appears in this series:

**tool does not replace professional responsibility.**

The agent can produce tests.

Someone still needs to decide whether we are testing the right things.

## Returning to our building

In the first text in this series, I talked about that silo structure that gave way a few centimeters and remained perfectly within the expected margin.

Now imagine that, after building the structure, someone needs to check that everything corresponds to what was specified.

Dimensions.

Materials.

Behavior.

Tolerances.

Expected situations.

Don't just look at the building and say:

> seems firm.

Nor is it enough to shake a wall and conclude:

> tested.

Software is no different.

When your application is small, you can learn a lot by doing your own testing.

Must do.

Can use AI.

Must use.

You can automate a lot of things.

It must automate.

But when that software starts to support something important, look for a quality professional.

Because there is a huge difference between:

**“I used it and found no problems”**

and

**“we have reasonable evidence that this behaves as it should.”**

Between these two phrases there is QA.

And just like security, DevOps, and architecture, QA didn't disappear because it became easier to write code.

Perhaps it has become even more important.

After all, now we can produce much more software.

We also need to get better at figuring out when he's wrong.

Read the series from the beginning: [Vibe coding does not eliminate engineering](/en/tech/vibe-coding-does-not-eliminate-engineering/).
