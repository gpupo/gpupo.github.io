# What my cozy game taught me about coordinating AI agents

Published: 2026-08-12
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/what-my-cozy-game-taught-me-about-coordinating-ai-agents/
Language: en
Portuguese original: https://www.gpupo.com/posts/coordenar-agentes-de-ia-como-rts/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: AI Agents, Software Engineering, Productivity

---

Yesterday I played three games of *Age of Empires II* with my friend Elton. We beat the AI in two of them.

AOE2 is our *cozy game*. It's not relaxing in the traditional sense: there's an invasion, a siege, an economy collapsing, a villager being chased by a knight, and that moment when I realize I forgot to produce food. Still, we always come back. We know the rules and can talk while we build a civilization and try not to die.

While managing my population, I realized that some of my current work with AI agents produces a similar feeling. That feeling helped me name a problem I have been seeing: when parallel capacity increases, coordination starts to eat into the advantage it created.

<figure class="editorial-photo">
  <img src="/assets/images/age-of-empires-ii-vila-coordenacao.jpg" alt="City from Age of Empires II surrounded by water, with a fortress, turquoise domed buildings, cavalry, villagers and onagers distributed throughout the streets." width="1920" height="1080" loading="lazy" decoding="async">
  <figcaption>More units expand the city's capacity and also the work needed to maintain the economy, defense and movement in the same direction.</figcaption>
</figure>

## More units change the problem

In a standard AOE2 match, each empire can occupy up to 200 population spaces, and the interface itself shows when there are idle villagers. [Official game documentation](https://www.ageofempires.com/learn-to-play/control-resources-aoe2/) explains these two limits because they directly affect the game's economy.

Reaching 200 units seems to mean more capacity. In practice, 200 poorly managed units can produce less results than 100 well organized ones. There are villagers standing still, military units crossing the map unnecessarily, wood accumulated while there is a lack of food and a group of cavalry attacking alone because of an ancient order.

The problem is no longer production. It became coordination.

When I started using agents for development, the flow was almost serial: I would deliver a task, wait and review the result. Today I can have one agent analyzing architecture while another implements a functionality, a third writes tests and another investigates a bug. I've already described this choice as [separating responsibilities without assuming that we always need multiple agents](/en/tech/one-agent-or-several-what-changes-when-separating-responsibilities/).

Putting multiple agents to work is easy. Continuing to clearly answer who is doing what is more difficult. Parallel capability does not eliminate coordination; it increases her need.

## Activity is not progress

The find idle villager button exists because a idle unit is wasted capacity. With agents, I've encountered a less visible version of the same problem: the agent can be working and still not produce progress.

He could be reading files and changing code while solving a problem that shouldn't exist. It can start from a wrong premise, refactor an area that another agent has just modified or produce a document that no one needs.

This is more expensive than a stationary agent. There is token consumption, changes that need to be understood, and sometimes additional work to undo the result. So I started paying less attention to the quantity of activity and more to the direction: what decision the task supports, what result it should produce, and how I will know when it is finished.

## Control groups organize functions

After a certain army size, selecting unit by unit stops working. The game guide itself recommends [control groups](https://www.ageofempires.com/learn-to-play/match-goals-aoe2/) to quickly recover clusters.

With agents, I don't want to just think that there are eight simultaneous executions. I want to distinguish functions:

- a flow explores the problem;
- another implements;
- other validates;
- another criticizes the result.

Roles can be handled by a single agent or distributed among several. The separation serves to explain inputs, outputs and criteria, not to create a multitude of independent processes.

Specialization also changes the choice of model. Some tasks require exploration and product context; others require disciplined execution from a small contract. Some justify a larger model; others can be solved by a smaller, cheaper and faster model. The question is no longer “which is the best model?” and becomes “which composition meets this task with acceptable cost and risk?”.

## The economy continues behind the units

AOE2 isn't just a game about armies. Before chivalry, someone collected food and gold. Before the castle, someone brought stone. Military production depends on an economy that continues to function while battle occupies the screen.

What appears on an agent's interface is the model's response, but there is an economy supporting the execution: context, tokens, tools, memory, documentation, infrastructure, APIs, GPU, review time and human attention. The [context window also participates in this cost](/en/tech/the-context-window-is-also-a-cost-variable/).

In my flow, attention is the first resource to saturate. I can start more executions almost instantly, but I don't increase the number of decisions, changes and results that I can understand and validate at the same speed.

I do not conclude from this that human attention will be the universal bottleneck of any system with agents. It is a limitation observed in my environment. To decide whether more parallelism helps, I would compare the time saved in execution with the time spent reviewing, reconciling, and correcting the outputs.

## Good orders don't fix everything, but they reduce ambiguity

If I select twenty knights and click on the wrong place, they will execute the wrong order with great discipline. Agents can also produce coherent change from a bad premise.

That's why I've given more importance to what exists before execution:

- [PRDs with problem, scope and acceptance criteria](/en/tech/prd-md-how-to-give-product-context-to-ai-agents/);
- ADRs that record decisions and consequences;
- [DESIGN.md with the product's visual rules](/en/tech/design-md-how-to-give-visual-memory-to-ai-agents/);
- project conventions;
- tests and forms of validation;
- skills with limits and completion criteria.

These artifacts function as a *build order* for agents. They do not guarantee a good result, but they reduce the space for interpretation and make divergences easier to identify.

A skill also looks like a type of unit. I don't need to explain in every game that an archer attacks from a distance. Likewise, I don't want to rewrite every task like reviewing code, investigating an incident, or updating a PRD. [A skill can package this job contract](/en/tech/ai-skills-are-reusable-flows-not-agents/), while the request reports the required result.

## Set a population limit

The population limit forces a decision. If I'm at 200/200 and need siege units, maybe there are too many villagers, an inadequate composition, or old units taking up space without delivering value.

I started thinking the same way about side work with agents. I don't know what an ideal number would be, and I wouldn't assume that it is the same between projects. The useful limit is cognitive: how many changes can I oversee before the cost of reconciliation becomes greater than the gain in parallelism?

Before starting another run I would check:

- who is responsible for the result;
- which objective and completion criteria are recorded;
- which files, data or environments the agent can change;
- when there will be a review point;
- which condition should stop the work.

If those answers aren't clear, adding another agent just adds to the work in progress. Sometimes the appropriate decision is not to open a new execution. It's ending something that no longer makes sense.

<figure class="editorial-photo">
  <img src="/assets/images/age-of-empires-ii-batalha-coordenacao.jpg" alt="Blue and green armies fight around an Age of Empires II walled city, with cavalry, infantry and siege engines near a bridge." width="1920" height="1080" loading="lazy" decoding="async">
  <figcaption>During battle, activity is evident. Orders, groups and priorities determine whether it becomes progress.</figcaption>
</figure>

## From chatbot to RTS

A few years ago, working with AI mostly meant talking to a chatbot. My current environment is more like a small working operating system: there are agents, tools, skills, contexts, queues, dependencies and results that need to be integrated.

In this scenario, writing a good prompt is still useful, but it doesn't solve the orchestration. I also need to distribute resources, notice bottlenecks, interrupt work and avoid manual control of each unit.

Elton and I will probably keep coming back to AOE2. There's something curious about using [a game originally released in 1999](https://www.ageofempires.com/news/age-of-empires-ii-definitive-edition-update-99311/) to think about a recent change in the way I build software.

My next improvement is not putting another agent to work. It's looking at a screen full of activity and still being able to answer: who is doing what, why and which execution should be stopped? If I can't respond, the population has already exceeded the limit I can manage.
