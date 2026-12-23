# Technology in 2026, from a return to the Moon to AI agents

Published: 2026-12-17
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/technology-in-2026-from-the-moon-to-ai-agents/
Language: en
Portuguese original: https://www.gpupo.com/posts/retrospectiva-tecnologia-2026/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-22
Source updated: 2026-12-22
Tags: 2026 in review, Technology, AI agents, Infrastructure, Security, Digital rights

---

When a software project assumes someone will take over if automation fails, it’s worth picturing the screen that person will see. Can they tell what’s happened so far? Is there still time to intervene?

On Artemis II’s journey to the Moon, NASA set aside part of the fourth day of flight for a [manual piloting test][pilotos]. For 41 minutes, Christina Koch and Jeremy Hansen took turns at the controls of the Orion capsule. The ground team wanted to know how the spacecraft responded to commands in two thruster operating modes.

<figure class="editorial-photo">
  <img src="/assets/images/retrospectiva-tecnologia-2026/earthset-artemis-ii.webp" alt="The sunlit part of Earth forms a blue and white arc behind the lunar horizon, with craters in the foreground." width="1536" height="1024" loading="eager" decoding="async">
  <figcaption><em>Earthset</em> from Orion’s window on April 6, 2026, during the Artemis II lunar flyby. NASA / <a href="https://commons.wikimedia.org/wiki/File:Earthset_%28art002e009288%29.jpg">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:Earthset_%28art002e009288%29.jpg#Licensing">public domain in the US</a>. Reduced and converted to WebP without cropping.</figcaption>
</figure>

Two days after the test, the crew photographed Earth disappearing behind the Moon. The four astronauts [left on April 1 and splashed down in the Pacific on April 10][nasa]. It was the first crewed trip to the vicinity of the Moon in more than half a century.

Back on Earth, people had to follow the money after a Pix scam, work out where a compromised software library had been installed or check a task an AI agent had already declared complete. Those are a few of the stories in this look back at the year through December 17.

## The money has already left the account that received the Pix payment

Imagine realizing you’ve been scammed minutes after sending money through Pix, Brazil’s instant payment system. By the time the bank receives your dispute, the money has passed through two more accounts. Where should the bank look for funds to reimburse you?

Before the expansion of the Special Refund Mechanism (MED), the search stopped at the first account. On February 2, [Brazil’s central bank made tracing the possible paths of the money mandatory][med] for participants covered by the rule. The search can continue through subsequent accounts. [How much the victim recovers also depends on the available balance][saldo].

On November 6, Pix processed [319.7 million transactions in a single day][pix]. That gives a sense of the system’s scale. To assess the February change, I’d want to know how many confirmed fraud cases saw some money recovered after the first account had been emptied.

## What fits in a computer and what the power grid can handle

In March, Apple introduced the [MacBook Neo, starting at $599 in the United States][neo]. The laptop uses the A18 Pro, a processor from the iPhone family.

In July, [TrendForce estimated that DRAM supply would fall short of demand in 2026][dram]. In September, [the firm reported][boletim] that demand for AI server memory was limiting supply for PC and phone manufacturers. Even when they use different components, a laptop and a server can compete for manufacturing capacity.

Server buyers also had to figure out where to plug them in. In April, the International Energy Agency (IEA) published [its figures for 2025][energia]. Global electricity consumption by data centers grew 17% that year. At AI-focused facilities, the increase was 50%.

For 2026, [the IEA estimated capital spending of more than $700 billion][investimento] by the largest data center operators, mostly on new facilities. The report describes queues to connect these projects to the grid. Your servers can arrive while you’re still waiting for power.

## Electric cars and mobile coverage on the road

In the first quarter, electric car sales [fell 8% worldwide and rose 75% in Latin America][carros] compared with the same period in 2025. Declines in China and the United States weighed on the global average. Anyone planning to open a repair shop for those cars in Brazil would still need to find out how many were on the road in their city.

For mobile coverage, you can track expansion one stretch of road at a time. In May, [Brazil’s telecom regulator Anatel auctioned 700 MHz frequencies][anatel]. Operators committed to bringing 4G or better to 864 unserved communities and roughly 6,500 kilometers of federal highways by 2030. The stretch where your call drops today could be in the tender and still have no signal for years.

## What a setting can protect

In March, [Brazil’s Digital Statute for Children and Adolescents took effect][eca]. Age verification was one of the issues that landed on product teams’ desks. If a service needs to confirm that someone has reached a certain age, what data does it need to collect? What can it discard afterward?

In August, [the transparency rules in Article 50 of the European AI Act took effect][europa]. In cases covered by the regulation, providers have to mark AI-generated content so machines can identify it. Someone publishing a *deepfake* may have to tell people about the manipulation. A mark in a file and a notice to readers serve different purposes.

In September, I ran into the limits of a setting on my own site. [Cloudflare introduced controls][cf] that could distinguish search from training even for some crawlers that do both. I chose to allow indexing and queries by agents and restrict model training on my writing.

When I [checked the DNS for gpupo.com](/en/tech/cloudflare-separated-search-training-and-agents-gpupo-com-policy/), I found that the policy I’d selected in the dashboard didn’t yet apply to the site’s main address.

## More code to review, fix and maintain

In October, [GitHub’s Octoverse][github] reported record numbers of commits and pushes between October 2025 and September 2026. How long did it take that code to reach the people using the software?

Back in February, [METR explained why it had to rethink its productivity experiment][metr]. Some programmers declined to participate if they had to do some tasks without AI. For those running multiple agents at once, even measuring time spent on each task became difficult.

On a team, I’d count the time code spent waiting for review and the number of times it came back for fixes. In August, [I wrote about a question that came up once an app was working](/en/tech/vibe-coding-does-not-eliminate-engineering/). Was it safe to put real data in it?

Part of the answer depends on knowing what came with the app. In May, an attacker published [84 malicious versions of 42 TanStack packages][tanstack] on npm in six minutes. To find out whether any reached production, teams also had to check transitive dependencies, the ones pulled in by other libraries.

In November, [CERT-EU reported the use of ARTEX in attacks][cert]. In December, [I wrote about Fabio Akita’s lab tests](/en/tech/when-the-attacker-also-has-an-ai-agent/) with this tool, which uses AI agents to investigate vulnerabilities. One measure I’d track in 2027 is the time between confirming a high-priority vulnerability and patching the last affected installation.

Sometimes the hardest part of maintenance is finding a window to take a service offline. In November, [PostgreSQL 19][pg] added an option for reorganizing a table and reclaiming space. With `REPACK (CONCURRENTLY)`, the application can keep reading and writing data during the operation.

## From the promise of agents to my spreadsheet

In July 2025, I wrote about [AI agent autonomy][copilotos] in my newsletter *Bora Gil RePensar*. Analyzing a spreadsheet was one example I gave.

In 2026, where the agent does that work became part of the decision. In February, [Peter Steinberger announced that OpenClaw would remain open under a foundation][claw]. In May, Google introduced [agents with a managed runtime in the Gemini API][gemini]. In September, Meta unveiled [Muse][muse] and OpenAI introduced [dots][dots]. In both September announcements, the personal assistant had a cloud computer with a browser and access to connected apps.

For anyone trying several tools, part of the work involved moving instructions between them. In October, [Agent Skills and Open Responses joined the Agentic AI Foundation][fundacao]. The first project organizes reusable instructions. The second proposes a common format for applications to communicate with models.

In December, [I spent a day working with Muse](/en/tech/my-first-day-using-muse/). I gave it a spreadsheet of 1,588 apps I’d acquired from the App Store since 2010. I wanted to play some Moog synthesizers again. [My purchase history](/en/gear/six-families-of-electronic-instruments/#rediscovering-the-synthesizers-i-already-own) included the Minimoog Model D from March 2020 and Animoog from May 2021.

<figure class="editorial-photo">
  <img src="/assets/images/familias-de-instrumentos-eletronicos/minimoog-model-d.webp" alt="Minimoog with a wooden case, keyboard and sloping black panel full of knobs and switches." width="596" height="344" loading="lazy" decoding="async">
  <figcaption>The instrument Moog recreated in the <a href="https://apps.apple.com/br/app/minimoog-model-d-synthesizer/id1339418001">Minimoog Model D app</a>. Photo by Krash / <a href="https://commons.wikimedia.org/wiki/File:Minimoog.JPG">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:Minimoog.JPG#Licensing">public domain</a>. Converted to WebP without cropping.</figcaption>
</figure>

After checking the Brazilian store, Muse classified 680 apps as compatible with the iOS version I used as a reference. It left 354 to be confirmed and identified six from other platforms. The remaining 548 went into **“removed or not found.”**

Animoog shows why the distinction matters. [Moog took the original app off the market][animoog] when it released Animoog Z. It still advises previous buyers to look for the app in their account history.

Muse helped me organize the list. To find out whether I can play Animoog today, I still need to try downloading it through my account and testing it on my device.

## When end users build their own apps

In December, I used an agent to find apps other people had made years ago. In English class, my teacher Marcel and I asked an agent to create a game we could use on the spot.

I showed Marcel two apps I’d built to study music. One of them, *Função no ouvido*, started with a voice message about harmony that I forwarded on WhatsApp to Mira, my agent in Muse. I asked for an ear training game and a link to open on my phone.

I suggested we try something similar for English. Marcel picked a difficulty his students have with auxiliary verbs. We described the exercise to an AI agent and went on with the lesson. Before it ended, we each had *Auxiliary Verb* open on our computers. According to the game, we got ten out of twelve right.

Marcel challenged the answer key. One sentence the game rejected was *She does speak three languages.* If someone has just questioned whether she speaks three languages, *does* is exactly what gives the reply emphasis.

We talked about using yellow for an answer that would work in another context. It remained an idea.

In [The age of apps built by end users](/en/tech/the-age-of-apps-built-by-end-users/), I called this **software for an audience of one**. I’d hardly ever start a software project to answer one student’s question. This time, building and testing the first version fit into the time we’d already set aside to study.

If Marcel wants to use the game with several classes over a semester, he’ll need to consider who reviews the questions, whether to save student progress and who maintains the app. For one lesson, the decision was much simpler. Was it worth making a game we might play only once? Our discussion about *does* was worth the round.

[animoog]: https://moogmusic-help.freshdesk.com/en/support/solutions/articles/69000840620-the-original-animoog-app-is-unavailable-in-the-app-store
[pilotos]: https://www.nasa.gov/blogs/missions/2026/04/04/artemis-ii-flight-day-4-crew-completes-manual-piloting-demonstration/
[copilotos]: https://pt.linkedin.com/pulse/al%C3%A9m-dos-copilotos-era-agentes-de-ia-gilmar-pupo-cz2if
[pix]: https://www.bcb.gov.br/detalhenoticia/21320/noticia
[med]: https://www.bcb.gov.br/detalhenoticia/20817/nota
[saldo]: https://www.bcb.gov.br/meubc/faqs/p/o-que-e-e-como-funciona-o-mecanismo-especial-de-devolucao-med
[metr]: https://metr.org/blog/2026-02-24-uplift-update/
[claw]: https://steipete.me/posts/2026/openclaw
[eca]: https://www.gov.br/anpd/pt-br/assuntos/eca-digital
[neo]: https://www.apple.com/newsroom/2026/03/say-hello-to-macbook-neo/
[nasa]: https://www.nasa.gov/mission/artemis-ii/
[energia]: https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary
[anatel]: https://www.gov.br/anatel/pt-br/assuntos/noticias/leilao-da-anatel-garante-r-2-bilhoes-em-investimentos-para-levar-sinal-de-celular-e-internet-a-rodovias-e-cidades-do-interior/
[tanstack]: https://tanstack.com/blog/npm-supply-chain-compromise-postmortem
[gemini]: https://blog.google/innovation-and-ai/technology/developers-tools/managed-agents-gemini-api/
[carros]: https://www.iea.org/reports/global-ev-outlook-2026/executive-summary
[dram]: https://www.trendforce.com/presscenter/news/20260730-13158.html
[boletim]: https://www.trendforce.com/research/download/RP260916TA
[europa]: https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act
[cf]: https://blog.cloudflare.com/accountable-mixed-use-ai-crawlers/
[muse]: https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/
[dots]: https://openai.com/pt-BR/index/introducing-dots/
[fundacao]: https://www.linuxfoundation.org/press/agentic-ai-foundation-announces-four-new-projects-agent-skills-open-responses-openenv-and-opensandbox
[github]: https://blog.github.com/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/
[pg]: https://www.postgresql.org/docs/release/19.0/
[investimento]: https://www.iea.org/reports/powering-artificial-intelligence/executive-summary
[cert]: https://cert.europa.eu/blog/from-penetration-testing-to-cyber-threat-beware-of-artex
