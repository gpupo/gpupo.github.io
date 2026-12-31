# After deployment: enough DevOps to keep an app running

Published: 2026-08-27
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/after-deployment-enough-devops-to-keep-an-app-running/
Language: en
Portuguese original: https://www.gpupo.com/posts/depois-do-deploy-devops-minimo-app-vibe-coded/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Vibe coding, DevOps, SRE, Software Engineering, Artificial intelligence

---

In the two previous texts, I presented the [thesis that vibe coding does not eliminate engineering](/en/tech/vibe-coding-does-not-eliminate-engineering/) and a [minimum security path](/en/tech/vibe-coding-minimum-security-before-treating-a-prototype-as-a-product/). Here I try to separate three things that many people end up putting in the same package:

**make the software work, make the software reliable, and actually operate the software.**

The third part usually appears late.

The app is working locally.

Someone connects the app to a database.

They push the code to GitHub,

choose a hosting service

and click Deploy.

The URL opens.

And that's it:

> It’s in production.

Technically, maybe it is.

But production isn't just a place where your code is running.

Production is a system that needs to continue working when something goes differently than expected.

This is where we start to get into the territory of DevOps, infrastructure, operations and reliability.

And the same caveat as in previous posts applies here:

**the objective of this text is not to transform someone into a DevOps professional in fifteen minutes.**

Much less suggest that a checklist replaces experience.

It's exactly the opposite.

I want to show you some things that anyone who has launched a small software program should at least know about — including knowing when it's time to look for someone who really knows how to do this job.

<figure class="editorial-photo">
  <img src="/assets/images/vibe-coding-confiabilidade-camadas.jpg" alt="Sectional building with foundations, infrastructure and safety, performance, data, compatibility and quality checks." width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>Deployment is one step. I also need a way to roll back, protect the system, monitor it, recover from failures and keep it running.</figcaption>
</figure>

## What happens after the app goes live?

The simplest path to a vibe-coded project is usually something like this:

```text
my computer
     ↓
GitHub
     ↓
hosting platform
     ↓
internet
```

For a prototype, this might be enough.

The problem starts when real users appear.

From there different questions arise:

- if the process crashes, does it come back?
- if the new deploy breaks, can I go back to the previous version?
- if I lose the database, can I restore it?
- if someone steals a credential, how far can they get?
- if the application is slow, how do I find out why?
- what if the disk fills up?
- what if an external API goes offline?
- what if someone finds a vulnerability in a critical dependency?
- what if I need to move to another server?
- what if the system goes down while I’m traveling?

These questions are no longer about developing a feature.

They are about **operating a system**.

## Keep environments separate

One of the first temptations of a small project is to work directly where the users are.

You change.

Deploy.

Open the screen.

See if it worked.

When it doesn't work, fix it by running.

It is an extremely efficient model until the day it stops being so.

Even in a small project, I would try to separate at least:

```text
development
      ↓
testing / acceptance
      ↓
production
```

This doesn't always have to mean three expensive infrastructures.

It could be something very simple.

But production should be treated differently.

That's where the real data is.

This is where mistakes have consequences.

## Why I avoid copying files by hand to deploy

Does it work?

It works.

It also works to enter a server via SSH, open a file with a text editor and correct a line directly in production.

The problem appears a few months later:

> what version are you running?

> is this change in Git?

> who changed this?

> how do I reproduce this server?

Ideally, there should be a predictable path.

Something like:

```text
Git
 ↓
tests
 ↓
build
 ↓
deploy
```

And may you be able to answer easily:

**which commit is in production now?**

This seems like a detail until the first emergency.

The [release engineering chapter of the Google SRE book](https://sre.google/sre-book/release-engineering/) describes reproducible builds, identifiable artifacts, testing, and an audit trail as parts of the release process. The scale there is much larger, but the property that interests the small project is the same: being able to connect what is in production to the code and the process that produced it.

## How to roll back a release

Deploy shouldn't be a door that only opens forward.

Before putting a new version into production, it is worth answering:

> if it goes wrong, how do I get back?

It can be simply selecting the previous deployment on the platform.

It could be using a previous image.

It could be rolling back a release.

Specific technology matters less than ownership:

**the way back needs to exist and needs to be known.**

Rollback discovered during the incident is often a much more emotional process than it should be.

## The database deserves extra care

Code tends to be relatively easy to recover.

Git is there.

You can rebuild containers.

You can provision another server.

Data is another story.

When your application starts storing real information, the database probably becomes one of the most valuable parts of the system.

Then some questions should quickly appear:

- is there a backup?
- how often?
- where is the backup stored?
- is it separate from the main environment?
- is it encrypted?
- how much data can I lose?
- how long would it take to recover?
- has anyone tested a restore?

This last point deserves repeating:

**Until you’ve tested a restore, a backup is just a promise.**

Every so often, I’d restore the backup into a fresh database.

If the restore fails, I’d rather find out on a quiet day

than in the middle of an outage.

## Don't put everything on the internet

An application needs to be accessible via the internet.

This doesn't mean all of your components need to be.

Imagine:

```text
Internet
   |
   v
Proxy / Load Balancer
   |
   v
Application
   |
   +---- Database
   |
   +---- Cache
   |
   +---- Storage
```

Perhaps only the first layer needs to accept external connections.

The database probably doesn’t.

Neither does Redis.

I’d also check whether the admin interface

or an internal dashboard needs to be public.

A useful principle here is:

> if something doesn't need to be exposed, don't expose it.

It seems trite.

But a lot of security comes precisely from banal configurations done correctly.

## Which credentials does each service need?

A small project often starts with one magic key.

It can do everything.

The app uses it.

The developer uses it.

So does the CI pipeline.

There may even be copies in `.env` files on several machines.

This greatly increases the impact of a leak.

A better practice is to separate credentials by purpose.

For example:

```text
production app
      ↓
dedicated credential

CI/CD
      ↓
dedicated credential

development
      ↓
dedicated credential
```

And grant only the necessary permissions.

If an application only reads a certain resource, it may not need permission to delete it.

This is the principle of **least privilege**.

It's a simple but very powerful idea.

## Updating is also part of operating

Your software is not frozen at the time of deployment.

While it is running:

- operating systems receive updates;
- base images change;
- libraries receive corrections;
- vulnerabilities are discovered;
- certificates expire;
- External APIs change;
- providers discontinue versions.

Therefore, someone needs to be responsible for maintenance.

It could be a weekly routine.

It can be monthly.

It depends on the system.

But it needs to exist.

Software placed on the internet and forgotten does not remain the same.

It ages as the environment around it changes.

## What I’d monitor first

Maybe you don't need to start with a huge observability platform.

But you should be able to answer at least:

> Is my system working?

> is it slow?

> is it returning many errors?

> Is the database healthy?

> is the disk filling up?

> Are the jobs running?

> Are there repeated failures?

Simple monitoring already changes a lot.

Because there is an important difference between:

**the user discovers that their system has crashed**

and:

**you find out before the user does.**

For small projects, a few well-chosen metrics can be more useful than fifty dashboards.

The [Monitoring Distributed Systems](https://sre.google/sre-book/monitoring-distributed-systems/) chapter separates monitoring for trends, comparison, alerts, dashboards, and investigation. This distinction helps to choose a few measures for their intended use, rather than collecting graphs without an associated decision.

## Logs must exist before the problem

One of the classic production experiences is discovering a bug that happened three hours ago.

You open the system.

Now it's working.

And someone asks:

> what happened?

Without logs, the investigation quickly turns into archaeology.

It’s worth recording things like:

- application errors;
- integration failures;
- start and end of important jobs;
- administrative changes;
- authentication errors;
- relevant business events.

But there is a trap.

**logging everything can also be dangerous.**

Password should not appear in the log.

Token should not.

Sensitive data maybe shouldn't.

Full headers can contain credentials.

Observability also needs criteria.

## Think about alerts, not just dashboards

Dashboard depends on someone looking at it.

And you probably won't be looking at 3:17 in the morning.

Some conditions should generate alert.

For example:

```text
application unavailable
        ↓
      alert
```

or:

```text
error rate
      ↑
    threshold
      ↓
    alert
```

or:

```text
backup failed
      ↓
    alert
```

A good alert is one that is likely to require some action.

If everything generates alert, after a while no one pays attention to anything.

## Get an idea of capacity

Another interesting phenomenon of small SaaS is that it can last for months with fifteen users.

Until some post goes viral.

Or a client imports a hundred thousand records.

Or a crawler discovers your API.

You don't need to design a system to serve a hundred million people.

But you should know approximately where the limits are.

For example:

- how many requests does the application support?
- is there an upload limit?
- is there rate limiting?
- how large could the database grow?
- what happens when a queue builds up?
- is there any API whose cost increases per call?

This last question has gained special importance with systems that call on AI models.

A poorly protected endpoint may no longer be just a technical vulnerability.

It could become an invoice.

## Reproducible infrastructure helps a lot

There is a classic phase of small projects in which the server is practically handmade.

Do you remember more or less:

> I think I installed this.

> then I changed that file.

> I ran this command.

> I think I restarted that service.

Until the day you need to rebuild everything.

That's why I really like the idea of infrastructure as code, even on a small scale.

Docker Compose.

Terraform.

Ansible.

Declarative files from the platform itself.

The tool doesn't matter so much.

It is important to be able to answer:

> if this server disappears today, can I rebuild it?

The more of the answer is versioned in Git, the better.

## Write down what only you know

There is extremely simple operating documentation that helps a lot.

Imagine a file:

```text
OPERATIONS.md
```

And inside it:

```text
How to deploy

How to roll back

How to access the logs

How to restore a backup

How to rotate a compromised credential
```

It's not much.

But it already transforms implicit knowledge into explicit knowledge.

Then you add:

```text
Key external services

Where backups are stored

Who receives alerts

How to renew certificates

How to shut down the system in an emergency
```

Little by little you stop operating based solely on memory.

## And then something called responsibility appears

So far I have described several relatively accessible practices.

Many of them can even be assembled today with the help of AI.

You can order:

> create my pipeline.

> write a Dockerfile.

> configure health checks.

> set up a dashboard.

> make the backup script.

> write an Ansible playbook.

> review my permissions.

All of this can speed up the work enormously.

But there is a distinction here that I consider fundamental.

**generating a DevOps configuration does not mean understanding the consequences of that configuration.**

An agent can produce twenty YAML files in seconds.

Professional-looking files tell me very little about the architecture.

Are the services properly isolated?

Are the backups protected?

Can the environment recover from a failure?

Will it cost what I expect?

## When to bring in an experienced operator

Returning to the civil engineering analogy:

If you are building a tent, you may not need to hire a structural engineer.

If you're building a building, you need it.

With software I would make a similar distinction.

A small personal project, with no users, no important data and no financial impact can accept a lot of improvisation.

A prototype too.

But as things like:

- paying customers;
- personal data;
- confidential information;
- payments;
- multiple organizations;
- important integrations;
- availability requirements;
- contractual obligations;
- regulatory requirements;
- growing team;
- relevant financial impact;

the cost of making mistakes starts to rise a lot.

And at that moment I would look for professionals.

DevOps.

SRE.

Security.

Architecture.

Depending on the problem, maybe all of them.

Not necessarily to create a huge corporate structure.

Sometimes a few hours of review by someone experienced finds risks you didn't even know you should look for.

This is exactly the problem with the building.

It's not that you're incapable of testing the wall.

It's just that the engineer knows failure modes that you don't yet know.

## DevOps is not installing Docker

I also think it’s important to make this distinction.

Docker is a tool.

Kubernetes is a tool.

Terraform is a tool.

GitHub Actions is a tool.

AWS is a platform.

Cloudflare is platform.

DevOps is not a collection of these technologies.

For a small product, I would think a lot more about properties:

```text
Can I reproduce it?
Can I observe it?
Can I recover it?
Can I update it?
Can I roll back?
Can I restrict access?
Can I explain a failure?
```

If the response is improving, your operation is maturing.

You can do all this with a VM and Docker Compose.

Or with Kubernetes.

The complexity of the solution must match the complexity of the problem.

Adding Kubernetes to a system that you don't yet know how to restore from backup might just produce a more sophisticated system that you still don't know how to restore.

## The goal is not to look professional

Perhaps that is the main message of this sequence.

We don't need to turn a small piece of software into an imitation of a big tech company.

We need to progressively understand **what engineering the risk of that system requires**.

A vibe-coded app can start small.

Can win tests.

Then security controls.

Then a pipeline.

Then backup.

Then monitoring.

Then recovery procedures.

And it can continue to grow in this way.

But there is an important line.

When other people start to seriously rely on that software, it's no longer enough to ask the AI questions until you feel confident.

At some point you need to bring professional experience into the process.

Not because AI is bad.

Not even because vibe coding is irresponsible.

But because **responsibility grows along with what we build**.

AI made it extremely easy to lift the building.

We still need to know if the shoes are sized.

And when we don't know how to calculate this, the professional decision is not to test a few more centimeters of concrete.

Just call the engineer.

Read next: [QA after vibe coding: testing is not just clicking on the screen](/en/tech/qa-after-vibe-coding-testing-is-not-just-clicking-on-the-screen/).
