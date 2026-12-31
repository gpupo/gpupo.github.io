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

I keep seeing a question on Threads, from developers and from people who’ve just started programming with AI.

> “Now what? How do I know the app I built with vibe coding is secure?”

The replies are often funny. The question itself gets me thinking about civil engineering.

With what little I know about construction, I could probably put up a tent. I’d see how much it sways in the wind and pour water over it to check for leaks. After a few tries I might be willing to sleep in it.

Now suppose I built a three-story house. I don’t know how to analyze a structure, assess the soil or size a foundation. How would I find out whether it was safe to live there?

I’d knock on walls, measure cracks and put weights on the floor. I could inspect every inch and still be afraid to go inside. How would I know what to look for if I didn’t even know what I should have calculated before I started building?

<figure class="editorial-photo">
  <img src="/assets/images/vibe-coding-engenharia-inspecao.jpg" alt="Model of a concrete building being examined with a magnifying glass, caliper and level." width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>An interface that appears ready does not show whether structural decisions have been made or what margins still exist.</figcaption>
</figure>

## The silos at my brother’s rice mill

My brother owns a rice mill. When three enormous silos went up there, I was struck by how much concrete and rebar went into the footings alone. Before the first metal bin went up, someone had to work out how to distribute the load across the ground.

Once the silos were full, the structure settled a few centimeters.

That’s the detail I remember. The engineer had worked out how much the structure could settle under the expected loads and still operate safely. Those few centimeters were within the design limits.

If I’d turned up with a tape measure once the work was done, how would I have told normal settlement from a foundation problem?

## When the tent turns into a SaaS product

A personal website, a small utility or an internal tool with a few users and little sensitive data might be the software equivalent of my tent. I can try things, fix problems and get a reasonable sense of the risk I’m taking.

Now add sign-in, password recovery, a database, document uploads and payments. The app stores personal data, calls external APIs and receives webhooks. Teams from several customers share the system, each with its own permissions.

We’ve got queues, background jobs, file storage, backups, logs and continuous deployment. In quite a few product proposals I’ve seen, all of that goes into the very first prompt. We’re starting with a twenty-story building.

## What can a test tell us?

Suppose a user belongs to two organizations. When they switch from one to the other, which documents should they still be able to read? Where does the system check that permission?

Once I know the rule, I can automate that test. If nobody has decided what the rule is, the test may just confirm that the code still does whatever it’s always done.

A penetration test can uncover vulnerabilities. A scanner can flag dependencies with known flaws. Static analysis examines the code, while dynamic testing checks the running app. I like the way the [NIST Secure Software Development Framework](https://csrc.nist.gov/pubs/sp/800/218/final) builds security practices into the whole development process.

Here are a few questions I’d ask while we’re still designing the system.

- What data do we need to keep? Who can see it, and how does account recovery work?

- Who has access to production? Where do we keep credentials, and how much damage could one leaked credential do?

- Could an uploaded file run as code? Could a URL supplied by a user send my server to an address on my internal network?

- What happens if an external service returns an unexpected response? Where are the system’s trust boundaries?

- If I lose the database right now, can I restore it?

## What do I do with the code the AI wrote?

**I’d treat the app as a prototype until I had enough evidence to call it a product.** I’d keep the useful work the AI did on the interface, business logic, migrations, APIs, tests and infrastructure.

I’d start by tracing the data. Where does it come in? What checks does it go through? Who reads it? That gives me a starting point for modeling threats, reviewing authentication and authorization, checking dependencies and settings, and writing tests for the kinds of misuse we can anticipate.

Some of that work will tell me what to monitor in production, how to recover the system and what I’ll have to maintain. On good teams, the people responsible for quality, security and operations help make those decisions as the product takes shape.

## “But it works”

If a bridge carried ten cars during a test, will it carry ten thousand over the years? How will a SaaS product that worked for me for a week handle concurrent users, automated attacks, dropped connections and outages at other services? Five years from now, will I be able to retrieve the data I promised to keep?

The sheer effort of building software used to put a limit on the complexity of what I could get running. Today I can make a request like this.

> Set up authentication, multi-tenancy, payments, an admin panel, document uploads, Stripe integration, email and deployment.

In minutes I can see the results of what used to take days or weeks of programming. That makes vibe coding a great way to try out an idea. In those same few minutes I can end up with a system I can no longer explain.

That’s why I think we’ll have more need for people who understand the business, recognize where a failure might spread and can ask whether it made sense to build the system this way. I’d want them to tell me how much the structure can settle and how much margin we have left.

The building is already there on the screen. **Who designed the footings?**

Next up are [the security checks I’d run on a vibe-coded prototype](/en/tech/vibe-coding-minimum-security-before-treating-a-prototype-as-a-product/).
