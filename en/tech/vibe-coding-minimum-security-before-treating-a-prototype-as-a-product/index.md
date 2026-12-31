# Basic security checks for a vibe-coded prototype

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

In [my last post](/en/tech/vibe-coding-does-not-eliminate-engineering/), I compared vibe coding to civil engineering.

You can get a pretty good idea of whether a tent will hold up even if you know very little about building one. Put it up. Give it a tug here, a push there, pour some water over it. After a while you can decide whether you’re willing to sleep in it.

A twenty-story building is another matter.

The curious thing about software is **how fast a tent can turn into a building**. You start with a simple request.

> I want a page where I can add my customers.

Then you add a login. Now you need separate user accounts. People want to upload documents. You add billing, an API and an integration with an outside service.

Somewhere along the way, the app you spent an afternoon vibe coding ended up on the public internet with other people’s data in it.

**What would it take to turn that little app into a product people can rely on?**

I doubt every small project needs the kind of security operation a bank runs. I’d also hesitate to call it a day just because a scanner gave me a screen full of green checkmarks.

Here’s where I’d start.

<figure class="editorial-photo">
  <img src="/assets/images/vibe-coding-confiabilidade-camadas.jpg" alt="Cutaway of a building showing its foundations and utilities, with icons for security, performance and data checks." width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>Reliability depends on how we design, secure, test, run and monitor the system. No single seal of approval covers all of that.</figcaption>
</figure>

## Can you explain what you built?

This sounds obvious. It may well be the most important step. Before you try to judge how secure the app is, see if you can sketch how it works.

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

In this sketch, the browser talks to the app, which talks to a database, an email service and an external API. Now fill in the details.

- What data do you store, and where?
- Who can get to it?
- How does the app check who you are? Does it check what you’re allowed to do?
- Which outside services receive data?
- Where do you keep the credentials?
- What can someone reach directly from the internet?

If you can’t draw that map, you’ll probably have a hard time assessing the risk. A sketch with six boxes can take you a long way before you ever need a fifty-page architecture document.

## What’s at stake?

A shipping calculator anyone can use without signing in carries a different risk from an app that stores personal documents. I’d ask one question.

> If someone exploited a flaw in this system tomorrow, what’s the worst thing that could plausibly happen?

They might delete or alter records, read another user’s data, take over an account or get hold of an API key. They might run up a bill with an outside service, send spam through your infrastructure or take the service offline.

That little exercise is already a rudimentary form of **threat modeling**. You’re trying to think a step ahead of an attacker.

When you need criteria you can test against, the [OWASP Application Security Verification Standard (ASVS)](https://owasp.org/www-project-application-security-verification-standard/) lists public requirements for building and checking web application security. It gives you a basis for deciding what to review. Working through the list doesn’t automatically certify your app.

## Keep the attack surface small

One of my favorite security tools is decidedly unglamorous. **Build less.**

If your app doesn’t need file uploads, leave them out. If nobody needs social login, why add five OAuth providers? Keep the API private if you can. Give a key that only reads data read-only access. Keep the database off the public internet whenever possible.

Every feature adds code, configuration, dependencies and potential ways in. For a small app, a simple architecture is a pretty good defense.

## Keep secrets out of the code

One of the first checks I’d run is a search for strings like these.

```text
API_KEY=
SECRET=
PASSWORD=
TOKEN=
PRIVATE_KEY=
```

Keep API keys, passwords, tokens and other credentials out of the source code and out of Git. Use environment variables or a suitable secret manager.

If you’ve already published a secret, assume it’s compromised. **Deleting it from the file isn’t enough.** Copies may still exist in Git history, logs, builds or caches. Rotate the credential.

[OWASP’s guidance on managing secrets](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html) also calls for revoking or rotating exposed credentials. As long as another copy still works, the incident is still open.

## How much code are you actually running?

An AI agent building a modern app often installs dozens of dependencies, sometimes hundreds. You might have written a thousand lines yourself. You’re running a lot more than that.

Check what’s installed, which versions you’ve pinned and which packages have known vulnerabilities. Which ones have the maintainers abandoned? Which could you remove altogether?

Automated tools catch known problems at very little cost. They can’t guarantee the app is secure, but this is exactly the kind of work I’d automate.

## Run static analysis before a merge or deployment

Static analysis is another relatively cheap check. It can flag unsafe function calls, risky ways of building queries, arbitrary code execution, exposed credentials, missing validation and vulnerable libraries.

On a small project you can run it before each merge or deployment, even if you don’t have an application security team to read every commit.

I think of these tools as smoke detectors. A house with a smoke detector can still burn down. I’d take the house with the detector.

## Signing in only answers the first question

Authentication asks **who are you?** Authorization asks **what can you do?**

I find the second question much more interesting. Say I’ve signed in and I’m looking at my invoice.

```text
/invoices/123
```

What happens if I change the URL to this?

```text
/invoices/124
```

Can I see another customer’s invoice?

Write tests for the things your rules are supposed to prevent. Check whether a user can read or edit someone else’s records, open an admin page or perform an action without the required permission. Cover direct calls to endpoints and changes to the IDs the browser sends.

It’s easy to stop testing once the right person can sign in. You still need to know what happens when that person asks for the wrong invoice.

## Check what comes in

Treat form fields, query strings, headers, uploads, JSON payloads, webhooks and URLs as untrusted input.

For a small project I’d start with one rule. **Validate input where it enters the system.** Check the type, format, size and allowed values. That alone heads off a surprising number of problems.

Wherever possible, use libraries and frameworks that already address known classes of vulnerabilities. I’d be particularly reluctant to write my own authentication, cryptography or session management.

## Try using your app in ways you didn’t plan for

Once your app works, try a small exercise in your own test environment.

1. Create two accounts.
2. Give each account different data.
3. Check whether account B can see account A’s data.
4. Change request parameters.
5. Submit fields the app doesn’t expect.
6. Try unusually large inputs.
7. Check how endpoints handle unauthenticated requests.
8. See what the error messages give away.

It’s a little homemade penetration test. If the risk warrants a professional one, you’ll still need it. Even on a tiny app, though, this tells you a lot more than “I clicked the button and it worked.”

## What do your errors give away?

During development I want the stack trace, the SQL query, the internal paths, variables, service names and all the details the infrastructure can give me.

In production the person using the app usually needs a message along the lines of “We couldn’t complete the operation.”

```text
Não foi possível concluir a operação.
```

Keep the details in the logs. The two messages have different audiences.

## Would you notice if something went wrong?

You can start small, well before you have a security operations center staffed 24 hours a day. Log events that would help you piece together what happened.

- Repeated login attempts and authentication failures
- Changes to permissions and actions by administrators
- Unexpected errors and failed integrations
- Creation or deletion of important resources

Be selective. Leave passwords, tokens and sensitive data out of the logs.

## Can you restore the backup?

“I have a backup” leaves out the part I care about.

Make a backup. Wipe a **test environment**. Restore the database. Start the app and see if it works.

An untested backup is just hope stored on another disk.

## What happens after launch?

Dependencies age. People find vulnerabilities. External APIs change and frameworks lose support.

I’d set up a simple routine. Periodically check dependencies for known vulnerabilities, apply updates, run the tests and deploy.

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

You don’t have to install every release the day it comes out. You do need a routine. Software left unattended on the internet tends to age badly.

## Automate the checks you keep having to remember

If I were turning a vibe-coded app into a small product today, I’d try to get to a pipeline like this pretty quickly.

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

Between committing the code and deploying it, I’d run the tests, lint the code, run static analysis, scan dependencies and look for exposed secrets before the build.

The pipeline can’t make the product secure on its own. What I like is that a whole series of checks now runs even when I forget.

**When a rule depends on someone remembering it every time, see if you can build it into the process.**

## Ask the AI to review the code it wrote

If we’re using AI to write software, we can also ask it to take another pass at the result. Here are a few prompts I’d try.

> Review how this app keeps one user from accessing another user’s data.

> Identify every point where outside data enters the system.

> Develop a threat model for this architecture.

> Check for paths that might let a regular user perform administrative actions.

I’d even run those reviews in separate sessions, vary the context and ask for different approaches.

I’d treat the reviewer as **one more detector**. I wouldn’t give the same kind of system that wrote the code the final say on whether it’s secure.

## A little engineering goes a long way

I don’t think every small SaaS product needs to start with elaborate corporate procedures. But consider how much happens between a prompt and a deployment in this first version.

```text
prompt
↓
código
↓
deploy
```

Now compare it with this one.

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

In the second version, someone understands the architecture, reviews the code, runs tests and checks security. After deployment, someone can observe and maintain the system. With AI, that whole process can still be remarkably fast.

## What can we say with confidence?

Calling a system **secure** is a bigger claim than I’m usually prepared to make. I prefer smaller questions.

- Do we know what data we have and where the system boundaries are?
- Have we tested whether users’ data stays separate?
- Are we checking dependencies and protecting secrets?
- Can we restore the system?
- Would we spot unusual behavior?
- Can someone explain the architecture?

Every yes removes a little uncertainty.

It reminds me of the footings under the silos I mentioned in the previous post. Nobody expected the structure to stay magically motionless. It had to carry the loads we expected, stay within its design limits and still have a margin to spare.

## You can keep vibe coding

You can keep the fun part. Keep talking to the agent.

> Build this screen.

> Implement this endpoint.

> Write these tests.

> Set up this pipeline.

> Review this dependency.

> Try to break this API.

> Explain why this authorization check is correct.

We’ll probably hand more and more of that work to agents. What interests me is **who takes responsibility for the system**, regardless of who types the code.

Maybe that’s how vibe coding grows up. The conversation starts with “Make it work.” Then it gets more interesting.

> Help me understand what we built.

> Let’s see if we can break it.

> Let’s put checks in place to keep some of those failures from happening.

One question remains.

> Which risks are we still willing to accept?

By then we’re doing engineering. We just have much better tools.

Next up is [the DevOps work it takes to keep an app running after deployment](/en/tech/after-deployment-enough-devops-to-keep-an-app-running/).
