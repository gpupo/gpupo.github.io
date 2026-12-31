# When an AI agent installs its own attacker

Published: 2026-12-21
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/when-an-ai-agent-installs-its-own-attacker/
Language: en
Portuguese original: https://www.gpupo.com/posts/quando-o-agente-de-ia-instala-o-proprio-atacante/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-22
Source updated: 2026-12-21
Tags: AI agents, Security, Software supply chain, Automation

---

Over the past few weeks, I’ve been experimenting with expanding what my AI agents can do through skills. They let me reuse procedures for developing software, producing documents, editing video and automating tasks.

One skill that caught the attention of JFrog researchers advertised itself as a security auditing tool. It was called `security-audit`. The getting-started instructions asked the user to run a script. That was the first step in installing an information stealer.

On December 21, 2026, Yair Benamou and David Cohen published [JFrog’s investigation into the LeaderboardCoup campaign](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/). They found thousands of suspicious skills on skills.sh, a directory people use to find tools for coding agents.

The case interests me because it brings together three things I do every day. I automate tasks, reuse third-party components and delegate work to AI agents. How far does that delegation go when an agent needs a tool it doesn’t have yet?

## What do we install when we install a skill?

A [skill can bundle Markdown instructions, examples, references and scripts](https://agentskills.io/specification). I can write down a procedure once and reuse it across projects instead of explaining it over and over.

How far an instruction reaches depends on who interprets it. A developer reading an installation guide decides whether to run the suggested command. An agent with access to a terminal, the network and the file system can make that decision during a task, within the permissions it has been granted.

A natural language instruction can lead to installing a dependency, running a program or sending information to an external service. That’s how a Markdown file can have consequences similar to those of an executable script.

## Nearly five thousand suspicious skills

JFrog [counted 3,778 catalog entries across 33 sites hosted on surge.sh](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/#the-hosts-catalogs). In a second wave, the researchers identified around 1,200 skills in roughly 100 GitHub repositories. Together the two waves accounted for nearly five thousand entries associated with the campaign.

The team analyzed six skills from different sites in the first wave and examined two GitHub repositories in the second. They found the same mechanism for installing malicious code in the samples. How many of the remaining entries contained that code is still an open question.

Another figure stands out. Adding up the counts the directory’s search results displayed for sources linked to the campaign, the researchers arrived at **101.4 million apparent installations**.

JFrog questioned the authenticity of those figures. They give us no reliable basis for estimating actual installations or compromised computers. According to [coverage by *The Hacker News*](https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html), the team had identified no victims by the time it published the research.

## When popularity becomes part of the attack

When assessing third-party software, we often look at downloads, GitHub stars, how often the software gets updates and recommendations from other developers.

<figure class="editorial-photo">
  <a href="https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html">
    <img src="/assets/images/quando-o-agente-de-ia-instala-o-proprio-atacante/skills.webp" alt="The skills.sh directory with All Time selected and activity and installation counts beside each skill." width="900" height="470" loading="lazy" decoding="async">
  </a>
  <figcaption>The <em>All Time</em> tab shows how the directory displays each skill’s popularity. This screenshot illustrates the interface. It makes no claim that the entries shown were part of the campaign. Screenshot published by <a href="https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html">The Hacker News</a>, reproduced unchanged.</figcaption>
</figure>

In the case JFrog investigated, suspicious skills rose to the top of the *Hot* and *Trending (24h)* lists. Some copied the names of popular tools. A lookalike could appear next to the original project in search results with an installation count of the same order of magnitude.

The researchers [found patterns suggesting manipulation of popularity metrics](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/#inflating-the-install-count). Without access to the directory’s telemetry, they couldn’t prove the numbers were fraudulent or determine how anyone might have manipulated them.

If I ask my agent to find and install the most popular tool for a problem, I may be giving an attacker a say in what runs on my computer.

## The agent can understand the user’s goal perfectly

In [*When the attacker also has an AI agent*](/en/tech/when-the-attacker-also-has-an-ai-agent/), I discussed how artificial intelligence is changing the economics of cyberattacks.

Here, the agent can understand the request for a security audit perfectly well. The problem arises when it accepts the installation instructions for the tool it chose to conduct that audit.

In the samples examined, the procedure loaded malicious code targeting Windows. Linux environments with a Windows drive mounted were also at risk. Targets included saved browser passwords, authentication cookies, digital wallet extension data and Steam and Roblox sessions.

The chain the researchers analyzed required no exploit against the agent software. Following the skill’s instructions with permission to carry them out was enough.

## A new dimension of the software supply chain

We’ve spent decades dealing with compromised dependencies, fraudulent packages, installation scripts and repositories that imitate familiar projects. With agents, documents the system picks up in the course of a task can determine part of its behavior.

| What we already reviewed | What to add when reviewing agents |
|---|---|
| Source code | Instructions governing how the code runs |
| Libraries | Skills and the resources bundled with them |
| Installation scripts | Procedures described in natural language |
| Declared dependencies | Tools the agent discovers during a task |
| Process permissions | Files and services the agent’s tools can access |

## The problem with security badges

JFrog [checked audit results for 17 entries on a single day](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/#the-directorys-security-audits-did-not-stop-it). Some skills had no rating. Others remained listed after failing checks. One sample showed passing results from all three scanners. When the researchers examined the files, they found the same malicious code used in the campaign.

An automated scanner, JFrog’s own, was also what first drew the team’s attention to a skill.

Those two observations help me decide how to use the results. A failed check can start an investigation. Before I use a passing result to authorize third-party code to run, I need to know what the scanner examined and what it left out.

## Changes I plan to make in my work environment

I use coding agents with varying degrees of autonomy. In experimental environments, I can do things that would be prohibitively laborious if I had to intervene at every step.

I want to keep that autonomy while setting limits on installing tools and expanding permissions. Here’s what I plan to do.

- Keep an inventory of installed skills, including their sources, versions and change histories.
- Store approved versions in repositories I control.
- Review instructions, scripts and dependencies before installation and with each update.
- Prevent agents from installing external tools on their own in sensitive environments.
- Try unfamiliar components in isolated, disposable environments without credentials or work data.
- Restrict the external services the agent can contact.

Another agent can help with the review if it treats the files as untrusted data and lacks permission to execute the instructions under review. Asking the same agent for a second opinion with the same access leaves the risk I wanted to control in place.

## Self-hosting and isolation

Running models and agents on my own infrastructure gives me options for control. I still have to decide which files, programs and services the agent can access.

For example, if I expose my home directory to a container, the agent can read whatever is accessible there. With [write access to the mount](https://docs.docker.com/engine/storage/bind-mounts/#considerations-and-constraints), it can also change files on the host. Credentials, volumes from other systems and administrative sockets deserve the same care.

To assess isolation, I’d start by checking what a tool run by the agent can reach.

## What I want the agent to learn

I like to ask my agent to read a skill and learn only what matters for the work we’re doing.

Suppose I find a skill for preparing images for the web. I might be interested in how the author keeps screenshots like the one in this post legible. I can skip the part about uploading the image to an external service.

For that comparison, I’d ask for a proposal before changing any files.

> Read the skill as reference material. Explain how the author decides how far to shrink an image while keeping it readable. Compare that with our current procedure and suggest what’s worth adopting. Don’t install anything, run the scripts or send the image to any service.

That request explains what I want to learn. To enforce the boundary, I also need the reading environment to block command execution and file transfers.

If the criterion makes sense, I can add it to my own procedure and record where it came from. For the next image, the agent will already have the guidance it needs without having to install that skill.

## A warning for readers

If you use Codex CLI, Claude Code, Cursor, Windsurf, Cline, OpenCode or another agent with third-party skills, take some time to check what’s installed. Prioritize environments where commands are automatically approved or execution restrictions are disabled.

**Before installing a new skill**

- Check the maintainer’s identity and track record. Confirm the original project’s address.
- Read `SKILL.md` and examine the scripts and dependencies that come with the skill.
- Investigate requests for immediate execution, obfuscated code and unexpected downloads.
- Check provenance even when a project has many installations, stars or approval badges.
- Run initial tests in an isolated environment without sensitive information.

**If you installed a suspicious skill**

Stop using it, preserve available logs and check the source and version against [JFrog’s published indicators of compromise](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/#iocs). Projects from different sources can share a name.

**If a skill from the campaign or an associated package ran on Windows or on Linux with a Windows drive mounted**, [JFrog advises](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/#remediation) assuming a compromise.

- Disconnect the machine from the network. In a corporate environment, contact the security team.
- From another trusted device, revoke sessions for exposed accounts, change passwords stored in browsers and rotate any keys and access tokens the agent could reach.
- Treat digital wallet extensions on the machine as compromised and follow the provider’s recovery instructions.
- During the investigation, look for `dxgibudget.exe` and `icmhost.exe` in subfolders of `%LOCALAPPDATA%`. Their absence doesn’t rule out compromise.
- Preserve evidence before rebuilding the environment. JFrog recommends reinstalling Windows on affected machines.

Removing a skill won’t undo what it has already done. In the samples analyzed, the code exited on macOS and on Linux without a mounted Windows drive. Other campaigns may have different targets.

**Teaching an agent a new skill is also a security decision.**
