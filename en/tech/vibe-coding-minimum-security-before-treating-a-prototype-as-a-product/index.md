# Vibe coding: minimum security before treating a prototype as a product

Published: 2026-08-27
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/vibe-coding-minimum-security-before-treating-a-prototype-as-a-product/
Language: en
Portuguese original: https://www.gpupo.com/posts/vibe-coding-seguranca-minima-prototipo-produto/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Vibe coding, Security, Software Engineering, Artificial intelligence, Quality

---

In [previous post](/en/tech/vibe-coding-does-not-eliminate-engineering/), I made a comparison between vibe coding and civil engineering.

A tent made with little knowledge can be tested empirically. You set it up, pull it from here, push it from there, pour water over it and, after a while, decide if you're willing to sleep inside.

A twenty-story building is another matter.

The problem is that software has a curious characteristic: **a tent can turn into a building very quickly**.

You start with:

> I want a page where I can register my customers.

Then add login.

Then different users.

Then upload documents.

Then billing.

Then an API.

Then integrate with an external service.

When you realize, what was born in an afternoon of vibe coding already stores real data from other people and is exposed on the internet.

Then comes the inevitable question:

**What can a little vibe-coded software do to start moving towards a reliable product?**

I don't think the answer is to turn every small project into a bank security operation.

I also don't think the answer is to run a scanner, get a green screen, and consider the matter closed.

For small projects, I would start by looking for some basic properties.

<figure class="editorial-photo">
  <img src="/assets/images/vibe-coding-confiabilidade-camadas.jpg" alt="Sectional building with foundations, infrastructure and safety, performance, data, compatibility and quality checks." width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>Reliability arises from the combination of architecture, security, testing, operation and observation; no single seal covers the entire system.</figcaption>
</figure>

## First: Know what you built

It seems obvious, but it is perhaps the most important step.

Before trying to find out if the software is safe, try to explain how it works.

Something simple:

```text
Browser
   |
   v
Aplicação
   |
   +--> Banco de dados
   |
   +--> Serviço de e-mail
   |
   +--> API externa
```

Then answer:

- where is the data?
- what data is stored?
- who can access them?
- is there authentication?
- is there authorization?
- which external services receive information?
- where are the credentials?
- what is exposed directly to the internet?

If you can't draw this map, you'll probably also have difficulty assessing risk.

This doesn't have to start with a fifty-page architecture document.

A drawing with six boxes helps a lot.

## After: find out what you really need to protect

Not all software has the same risk.

A shipping calculator without a login is one thing.

An app that stores personal documents is another.

A simple question helps:

> if someone exploits this system tomorrow, what is the worst plausible outcome?

It could be:

- delete data;
- view data from other users;
- take over an account;
- obtain an API key;
- generate costs in external services;
- send spam using your infrastructure;
- modify information;
- take down the service.

This short list is already a rudimentary form of **threat modeling**.

No need to start fancy.

You're just trying to think ahead of the attacker.

When this initial map needs to become verifiable criteria, [OWASP Application Security Verification Standard (ASVS)](https://owasp.org/www-project-application-security-verification-standard/) offers a public list of requirements for developing and verifying security in web applications. It is not an automatic certification; it's a more concrete basis for deciding what to review.

## Reduce what there is to attack

One of the best security tools remains an unglamorous tool:

**less stuff.**

If the application does not need file uploading, do not implement uploading.

If you don't need social login, don't add five OAuth providers.

If you don't need to expose a public API, don't expose it.

If a key only needs to read data, don't give it write permission.

If the bank can be inaccessible via the public internet, make it inaccessible.

Each new feature creates code, configuration, dependencies and possible attack paths.

Security is also about managing surface.

For small software, architectural simplicity is an excellent defensive strategy.

## Secrets do not belong in the code

This should be one of the first tests.

Search for:

```text
API_KEY=
SECRET=
PASSWORD=
TOKEN=
PRIVATE_KEY=
```

API keys, passwords, tokens and credentials should not be hardcoded in code or versioned in Git.

Use environment variables or some suitable secret management mechanism.

And treat a secret that has been published as compromised.

Don't just delete it from the file.

It can remain in Git history, in logs, builds or caches.

Rotate the credential.

[OWASP guidance on secret management](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html) also treats exposure as a reason for revocation or rotation. Deleting the file value does not end the incident because other copies may remain valid.

## Dependencies are also part of your software

When AI generates a modern application, it often installs dozens—sometimes hundreds—of dependencies.

You may have written a thousand lines.

But it's running a lot more code than that.

So it's worth checking:

- which dependencies are installed;
- which have known vulnerabilities;
- which are not really necessary;
- which are abandoned;
- which versions are pinned.

Automatic tools help a lot here.

Not because they guarantee security.

But because they find known problems at a very low cost.

This is exactly the kind of work worth automating.

## Put static analysis in the path

Another relatively inexpensive step is to add static analysis.

It can look for patterns like:

- unsafe use of functions;
- dangerous construction of queries;
- arbitrary execution;
- exposed credentials;
- missing validations;
- vulnerable libraries.

A small project might start by running this before each merge or deploy.

There doesn't need to be an AppSec team looking at every commit.

The important thing is to create an automatic barrier to known errors.

I like the idea of thinking of these tools as smoke detectors.

A smoke detector does not guarantee that your home will never catch fire.

Even so, I prefer a house with a detector.

## Test authorization, not just login

A common mistake is to verify that the user can log in and assume that the security part is resolved.

Authentication responds:

>who are you?

Authorization responds:

> what can you do?

This second question is usually much more interesting.

Imagine a URL:

```text
/invoices/123
```

If I am authenticated and switch to:

```text
/invoices/124
```

Can I view another customer's invoice?

This type of testing is extremely important.

Test explicitly by trying:

- access records of another user;
- edit records of another user;
- access administrative screens;
- call endpoints directly;
- modify IDs sent by the browser;
- perform actions without the correct permission.

Don't just test the happy path.

Try breaking your own rules.

## Be suspicious of everything that comes from outside

Form fields.

Query strings.

Headers.

Uploads.

JSON received by APIs.

Webhooks.

URLs.

This is all unreliable input.

A reasonable rule of thumb for small projects is:

**validates entry at system border.**

Type.

Format.

Size.

Allowed values.

This reduces a surprising amount of problems.

And, whenever possible, use libraries and frameworks that already resolve known vulnerability classes rather than inventing your own solutions.

Mainly for authentication, encryption and sessions.

These are not very interesting areas to reinvent.

## Take a simple test as an attacker

Once the system is working, try using it in ways you didn't design.

For example:

1. open two accounts;
2. create different data in each one;
3. try to access data from account A using account B;
4. modify parameters in requests;
5. try to send unexpected fields;
6. send entries that are too large;
7. try endpoints without authentication;
8. Note what information appears in the errors.

It's almost a small artisanal pen test.

It does not replace a professional pen test when the risk justifies it.

But for a small application it is infinitely better than just testing:

> I clicked the button and it worked.

## Errors also leak information

Software under development tends to say too many things.

Stack traces.

SQL queries.

Internal directories.

Variables.

Service names.

Detailed infrastructure messages.

All of this is great for development.

It's not always great for production.

For the user, prefer something like:

```text
Não foi possível concluir a operação.
```

For you, preserve the detailed error in the logs.

They are different audiences.

## Logs are part of security

There is another important question:

> if something strange happens, will I notice?

A small system doesn't need to start with a SOC operating 24 hours a day.

But it should record some important events.

For example:

- repeated login attempts;
- authentication failures;
- permission changes;
- administrative actions;
- unexpected errors;
- integration failures;
- creation or deletion of important resources.

The idea is not to record everything indiscriminately.

We also don't want to put passwords, tokens or sensitive data in the logs.

We want the ability to reconstruct events.

## Backup only exists after restore

“I have backup” is an incomplete statement.

The correct question is:

> can I restore?

You can start small.

Make a backup.

Delete a test environment.

Restore the bank.

Upload the application.

See if it works.

An untested backup is just hope stored on another disk.

## Updates are also part of the product

The application does not end when it goes into production.

Dependencies age.

Vulnerabilities appear.

External APIs change.

Frameworks are no longer supported.

So it’s worth creating a simple routine:

```text
periodicamente:

dependências
    ↓
vulnerabilidades conhecidas
    ↓
atualizações
    ↓
testes
    ↓
deploy
```

You don't need to update everything on the same day a new version appears.

But there needs to be some process.

Abandoned software connected to the internet tends to age poorly.

## Put up some automatic barriers

If I were putting together a small product from vibe coding today, I would try to quickly come up with something like:

```text
commit
   ↓
testes
   ↓
lint
   ↓
análise estática
   ↓
scan de dependências
   ↓
scan de secrets
   ↓
build
   ↓
deploy
```

Not because this pipeline makes the product safe.

But because it turns several checks that relied on memory into systematic checks.

This is an important engineering principle:

**when a rule needs to be remembered every time, try turning it into a mechanism.**

## And use the AI itself against the code it produced

There is an interesting opportunity here.

If we use AI to produce software, we can also use it as another layer of review.

For example:

> Analyze this application looking for authorization issues between users.

Or:

> identify all boundaries where external data enters the system.

Or:

> produce a threat model for this architecture.

Or:

> look for paths where a regular user could perform administrative operations.

I would do this even in different sessions, providing different context and asking for different approaches.

But there is an important difference.

I would treat this review as **yet another detector**, not certification.

The same class of system that generated the code should not be considered the final authority on the security of that code.

## A small level of maturity already changes a lot

I don't think every small SaaS needs to start with huge enterprise processes.

But there is a considerable difference between:

```text
prompt
↓
código
↓
deploy
```

and:

```text
prompt
↓
código
↓
entendimento da arquitetura
↓
revisão
↓
testes
↓
security checks
↓
deploy
↓
observabilidade
↓
manutenção
```

The second path can still be extremely fast.

Especially with AI.

But there is engineering around generation.

## Maybe the first objective is not “to be safe”

There is also a change in language that I consider useful.

In security, saying that a system **is secure** is often too big a statement.

I prefer smaller questions.

Do we know what data we have?

Do we know our borders?

Do we test isolation between users?

Are dependencies being checked?

Are secrets protected?

Can we restore the system?

Can we detect strange behavior?

Do we have someone capable of understanding the architecture?

Each “yes” reduces some of the uncertainty.

It's similar to the shoes on those silos I mentioned in the previous post.

The structure did not have to be magically immobile.

It needed to be designed for expected loads, work within certain limits and continue to offer margin.

## Vibe coding can continue to be vibe coding

None of this requires abandoning the fun part.

Keep talking to the agent.

Keep saying:

> make this screen.

> implement this endpoint.

> write these tests.

> configure this pipeline.

> analyze this dependency.

> try to attack this API.

> explain why this authorization is correct.

In fact, we will probably use agents more and more to perform many of these tasks.

The change is less in **who types the code** and more in **who takes responsibility for the system**.

Maybe this is the natural evolution of vibe coding.

First:

> make it work.

After:

> help me understand what we built.

After:

> let's try to break it.

After:

> let's put mechanisms in place to prevent some things from breaking.

And finally:

> what risks do we still decide to accept?

At this point we are no longer just vibe-coding.

We are doing engineering.

But with much better tools.

Read next: [After deployment: Minimum DevOps to keep an app operable](/en/tech/after-deployment-enough-devops-to-keep-an-app-running/).
