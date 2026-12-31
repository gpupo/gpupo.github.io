# How my AI agent checks my calendar through Thunderbird

Published: 2026-09-20
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/a-tool-smaller-than-the-bill/
Language: en
Portuguese original: https://www.gpupo.com/posts/uma-ferramenta-menor-que-a-conta/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: AI Agents, Thunderbird, CLI, SQLite, Automation, Privacy

---

“What’s on my calendar tomorrow?” I could answer that by opening Thunderbird. My AI agent ran on the same computer, but it had no reliable way to check my schedule.

<figure class="editorial-photo">
  <img src="/assets/images/uma-ferramenta-menor-que-a-conta/calculator.webp" alt="A black calculator with a twelve-digit display and gray keys." width="1064" height="1150" loading="lazy" decoding="async">
  <figcaption>A Casio desktop calculator. Mc681 / <a href="https://commons.wikimedia.org/wiki/File:Casio_calculator_JS-20WK_in_201901_002.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Uncropped WebP copy.</figcaption>
</figure>

I could have connected the agent to Google Calendar. That would have left me with credentials to manage, permissions to set and one more integration to maintain. Thunderbird was already syncing my calendar over CalDAV. Could I use the copy I had at home?

I wrote a command called `tb-calendar`. Give it a date range and it returns events as JSON. Thunderbird still handles the sync.

```text
Google Calendar
      ↕
 Thunderbird
      ↓
 cache local
      ↓
 tb-calendar
      ↓
    JSON
      ↓
   agente
```

## Where were the events?

I started with the obvious file, `local.sqlite`. Before writing a parser, I checked the schema and counted the records for each calendar. All the tables I expected were there. The event count was zero. The synced calendar’s events were in `cache.sqlite`.

The next count was more interesting. For the same calendar I found **511 events** in the main file and **579** when I included the write-ahead log (WAL). Some recent changes were still in that separate file.

With Thunderbird open, my usual read-only connection returned `database is locked`. Using `immutable=1` let me read the main file, but in my test the result left out the changes in the WAL. If I’d stopped there, I’d have had a working query and 68 missing events.

The `tb-calendar` command copies `cache.sqlite` and its WAL to a private temporary directory. If it detects a change to the source files during the copy, it tries again. It opens the copy with `mode=ro` and `query_only=ON` and removes the directory when it’s done. It never runs SQL against the original database.

## What if Thursday’s meeting moved to Friday?

A `SELECT` gives me rows. To put together a schedule, I need to know whether a particular meeting in a weekly series moved or got canceled. The cache stores times and time zones separately, has its own way of representing all-day events and uses different structures for recurrence rules, exclusions and changed occurrences.

I used Python and `python-dateutil`. I tested a weekly series, an excluded date, a rescheduled occurrence and an all-day event. Over a long stretch of my actual calendar, each of the 36 exceptions appeared exactly once. My automated tests use synthetic data and also cover the WAL, read-only access and finding free time.

## What the agent gets back

At the terminal I can type `tb-calendar tomorrow`. I can also check today, the week, any date range or open slots. To list my meetings for August 2026, the agent can run the same program with `--json`.

```bash
tb-calendar query \
  --from 2026-08-01T00:00:00-03:00 \
  --to 2026-09-01T00:00:00-03:00 \
  --json
```

The range ends at midnight on the first day of September, excluding that instant. Times use `America/Sao_Paulo`. Here’s a simplified example with fictional data.

```json
{
  "events": [{
    "title": "Reunião de planejamento",
    "start": "2026-08-11T10:00:00-03:00",
    "end": "2026-08-11T10:30:00-03:00",
    "all_day": false,
    "location": null
  }]
}
```

Along with `title`, `start`, `end`, `all_day` and `location`, the tool can return `busy` and `recurrence_id`. I left out descriptions, guest lists, credentials and internal properties.

## What did I do in June?

Later I used the command for the monthly reviews I write [in Obsidian](/en/tech/how-i-manage-my-personal-notes-in-2026-q3-the-basics-of-taking-notes-and-keeping-records/). June’s 36 records turned up a possible duplicate, two events scheduled for the same time and titles so vague I couldn’t tell what the meetings were about from the calendar alone.

My calendar tells me what I planned to do. A meeting on it doesn’t prove I attended. A gap doesn’t prove I took a break.

There are limits to the implementation, too. The command reads one authorized calendar and can only see what Thunderbird has synced. If the sync falls behind, so does the answer. I still need more real examples of custom time zones and recurring all-day events. The tool can’t create, edit or delete events.

## What’s worth delegating?

In `AGENTS.md` I recorded the executable’s path, an example date range and instructions to use the command instead of opening my Thunderbird profile. Since the agent runs locally, predictable arguments and a stable JSON response were enough. I didn’t need a daemon, a web server or an MCP server.

I could use this approach with an API, a local database or a file if the format and permissions allow automation without bypassing controls. My own access doesn’t automatically give me permission to delegate it.

```text
sistema inteiro  ✗

operação autorizada
       ↓
  dados mínimos
       ↓
interface estável
       ↓
     agente
```

Before giving the agent another tool, I’d ask the same questions.

1. Am I allowed to delegate this access?

2. What’s the smallest operation that can answer the question?

3. Can I make it read-only?

4. What data can I leave out?

5. How do I report the source, time range and limitations?

6. Can I test the result without changing the source?

To tell me what’s on tomorrow, the agent only needs to ask about one day. Thunderbird has already fetched the calendar.
