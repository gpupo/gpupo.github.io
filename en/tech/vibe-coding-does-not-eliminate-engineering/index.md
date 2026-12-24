# Vibe coding does not eliminate engineering

Published: 2026-08-27
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/vibe-coding-does-not-eliminate-engineering/
Language: en
Portuguese original: https://www.gpupo.com/posts/vibe-coding-nao-elimina-engenharia/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Vibe coding, Artificial intelligence, Software Engineering, Security, Quality

---

I've seen some posts, mainly on Threads, from devs — or people who started developing with the help of AI — asking a very reasonable question:

**“What now? How do I know if the app I vibe-coded is safe?”**

The comments are often very funny. But, trying to stick to the problem, I think there is an important issue there.

I think about civil engineering.

With my limited knowledge of construction, I could probably put together a tent.

I would look at the structure, do some tests, see if it sways in the wind, throw water on it to see if it rains and, after a few tries, I would probably agree to spend a few nights inside it.

The risk is relatively easy to understand.

Now imagine that I decided to build a three-story house.

Without being a civil engineer.

Without knowing structural calculations.

Without understanding foundation, load, resistance of materials or soil behavior.

How would I test whether that house is safe?

I would probably start testing everything I can see.

Drums on the walls.

I would measure cracks.

I would throw weight on the floor.

I would try to check every cubic centimeter of the building.

And even then I would remain afraid.

Because the problem is not simply **testing more**.

The problem is not knowing exactly what should have been designed correctly from the beginning.

<figure class="editorial-photo">
  <img src="/assets/images/vibe-coding-engenharia-inspecao.jpg" alt="Model of a concrete building being examined with a magnifying glass, caliper and level." width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>An interface that appears ready does not show whether structural decisions have been made or what margins still exist.</figcaption>
</figure>

## I've seen something similar up close

My brother has a rice mill.

When they went to install three huge silos, I remember the absurd amount of concrete, iron bars and preparation needed just to make the footings.

What to those looking from the outside looks like just a large metallic container starts much earlier.

Soil.

Foundation.

Load distribution.

Concrete.

Armor.

Safety margin.

After being installed and loaded, there was even a small amount of pressure: the structure gave way a few centimeters.

But this had been considered.

It was within the margin foreseen by the project.

The structure could work that way.

That detail stuck in my head.

The engineer did not design a structure that **could never move a millimeter**.

He designed a structure knowing what movements were acceptable, what loads could appear, and what margins were necessary to continue operating safely.

It's very different from simply building and then going out looking for cracks.

## Now go back to the software

A simple app made by vibe coding might be our go-to.

A personal page.

A small utility.

An internal tool with few users and data without great criticality.

You experiment, you test, you find problems, you fix them, and you may be able to understand the risks involved reasonably well.

But things escalate quickly.

Login.

Password recovery.

Database.

File upload.

Payments.

Personal data.

External APIs.

Webhooks.

Integrations.

Permissions.

Different teams.

Multiple clients.

Asynchronous jobs.

Queues.

Storage.

Backups.

Logs.

Continuous deployment.

Suddenly that “shack” became a SaaS.

And a lot of products I see being proposed with vibe coding are not trying to build a three-story house.

They start by imagining the equivalent of **a twenty-story building**.

Then the question arises:

> How do I test to see if it’s safe?

Maybe this is already the wrong question.

## Security is not a final step

The [NIST Secure Software Development Framework (SSDF)](https://csrc.nist.gov/pubs/sp/800/218/final) organizes security practices throughout the development cycle. I use this reference based on the criteria it reinforces: reducing vulnerabilities requires a development process, not just inspection of the finished artifact.

In professional software there is a recurring temptation to imagine security as a kind of inspection that happens at the end.

First we build.

Then someone “tests security”.

But a lot of important things don't work that way.

A pen test can find vulnerabilities.

A scanner can find dependencies that are known to be vulnerable.

A SAST can point out dangerous patterns in code.

A DAST can attack the running application.

Automated tests can verify behaviors.

All of this is useful.

But none of these tools replace engineering decisions.

Who can access this resource?

Where is this authorization verified?

What data really needs to be stored?

What happens when a user belongs to two organizations?

Where are the secrets?

Who can access production?

Can an upload perform anything?

Can a user-submitted URL make my server access my own network?

How do we recover an account?

What happens when an external integration starts responding unexpectedly?

How much damage can a compromised credential do?

If I lose the bank now, can I restore it?

What is my trust boundary?

These questions don't appear automatically because you ran a test suite.

They are part of the architecture.

## So what to do with a vibe-coded app?

For me, a healthy way to think about this is simple:

**treat the vibe code as a prototype until there is enough evidence to treat it as a product.**

This doesn't mean throwing the code away.

Quite the opposite.

AI may have produced an excellent amount of initial work.

You may have created interface, domain, migrations, APIs, tests and infrastructure at impressive speed.

But speed of construction does not change the nature of the remaining work.

Someone still needs to do engineering.

Review architecture.

Understand data flows.

Model threats.

Define trust boundaries.

Review authentication and authorization.

Check secret management.

Review dependencies.

Eliminate insecure configurations.

Define access policies.

Create relevant tests.

Validate entries.

Think about abuse.

Observe behavior in production.

Set backup and recovery.

Then comes QA.

Then security.

Then operation.

Then monitoring.

Then maintenance.

And this doesn't necessarily happen in a rigid sequence. In good teams, these disciplines mix during development.

The point is different:

**they continue to exist.**

## AI eliminated part of the construction effort, not the system properties

This is perhaps the point that sometimes gets lost in the discussion about vibe coding.

Generating code has become extraordinarily cheap.

But reliability didn't automatically become cheap.

Security has not automatically become cheap.

Operations were not automatically cheap.

Domain understanding didn’t automatically become cheap.

Responsibility definitely didn't come cheap.

AI can produce in a few minutes a quantity of software that would previously require days or weeks.

That's fantastic.

But it also means that we can reach systems whose complexity exceeds our ability to understand them much more quickly.

This is a new type of risk.

Before, our difficulty in building often worked as a natural complexity limiter.

Now we can ask:

> create authentication, multi-tenancy, payments, administrative panel, document upload, integration with Stripe, sending emails and deployment.

And shortly after there is something apparently working on the screen.

Visually, the building is already there.

The question is whether anyone calculated the footings.

## “But it’s working”

This is perhaps one of the most dangerous phrases in software.

Functioning is an important property.

But it's just one of them.

An application also needs to be:

- correct;
- safe;
- recoverable;
- observable;
- operable;
- understandable;
- upgradeable;
- resistant to unexpected use.

A bridge that supports ten cars during testing does not necessarily support ten thousand cars for years.

Likewise, a SaaS that worked for me for a week is not necessarily prepared for real users, automated attacks, competition, loss of connectivity, external failures, and data that needs to exist for the next five years.

## The role of the professional may become even more important

There is an interpretation of AI for programming that imagines a future in which engineering disappears because anyone can order a system for a model.

I see almost the opposite.

The cheaper it is to generate software, the more important it is for someone to be able to look at that software and ask:

**should this have been built this way?**

It's not just reviewing syntax.

It's understanding consequences.

It’s about recognizing failure patterns before they appear.

It's knowing where it's worth putting margin.

It's differentiating a tent from a three-story house.

And realize when someone just asked the AI to build a twenty-story building.

Vibe coding can be an extraordinary tool for exploring ideas, learning, creating prototypes and even greatly accelerating the construction of real products.

But there is a huge difference between:

**“AI managed to build this”**

and

**“we know this can operate safely.”**

Between these two sentences there is still engineering.

And perhaps this is precisely one of the most valuable skills in this new phase of software development.

Read next: [Vibe coding: minimum security before treating a prototype as a product](/en/tech/vibe-coding-minimum-security-before-treating-a-prototype-as-a-product/).
