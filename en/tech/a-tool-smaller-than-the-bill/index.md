# A tool smaller than the bill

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

## What do I have tomorrow?

I wish I could ask my agent that question. I also wanted to ask what meetings were on my calendar in a given month. The calendar was already synced in Thunderbird, but the agent didn't have a reliable way to query it.

<figure class="editorial-photo">
  <img src="/assets/images/uma-ferramenta-menor-que-a-conta/calculator.webp" alt="A black calculator with a twelve-digit display and gray keys." width="1064" height="1150" loading="lazy" decoding="async">
  <figcaption>A Casio desktop calculator. Mc681 / <a href="https://commons.wikimedia.org/wiki/File:Casio_calculator_JS-20WK_in_201901_002.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Uncropped WebP copy.</figcaption>
</figure>

Giving direct access to my Google account would resolve the issue and create another integration to maintain, with more credentials and permissions than necessary. It was a disproportionate solution: handing over an entire bill to respond to a temporal query.

I chose a smaller operation. I turned Thunderbird's local cache into a command line tool. The agent informs a range; the command returns normalized events in JSON. Thunderbird remains responsible for synchronization.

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

The agent did not necessarily need integration with the system. It needed a narrow enough operation to answer the question.

## Caching was the API I needed

The calendar was already available in Thunderbird via CalDAV. I didn't need to reproduce this sync, administer OAuth, or make the agent aware of the remote account. I needed to find a representation on the computer that was already available.

The first candidate was `local.sqlite`. It seemed like the obvious place to start. Before writing the parser, I consulted the schema and counted the records by calendar. The bank had the expected tables, but no events. The synchronized calendar data was in another file: `cache.sqlite`.

This count prevented me from building the tool on an assumption. The file name and presence of the tables were not evidence that the events were there.

## WAL was part of the agenda

The second problem appeared when I compared two readings. The main file of `cache.sqlite` showed 511 events from the chosen calendar. The reading that included the WAL showed 579. Some of the latest state was in the *write-ahead log*, separate from the main file.

Querying just the main SQLite would leave 68 records out. With Thunderbird open, however, the usual connection in read-only mode returned `database is locked`. An opening with `immutable=1` read the main file but did not reflect the WAL data.

The solution was to copy `cache.sqlite` and its WAL as regular files to a private temporary directory. `tb-calendar` checks whether the origins have changed during the copy and tries again when this happens. Then open the copy with SQLite at `mode=ro` and `query_only=ON`. The temporary directory disappears at the end of the query; the original database does not receive SQL commands.

Reading the lines wasn't enough either. The cache stored times and timezones separately, represented whole-day events in their own way, and distributed recurrences, deletions, and changed occurrences across different structures. The CLI needed to rebuild a schedule, not just run a `SELECT`.

I used Python and `python-dateutil` to do this translation. I tested a weekly series, a deleted date, a moved case, and an all-day event. Over a wide range of the real cache, the existing 36 exceptions appeared once each. Automated tests use dummy data and also check WAL, read-only, and free windows.

## From calendar to an agent interface

The result is a command with queries for today, tomorrow, week, arbitrary intervals and free times. For August 2026, for example, the agent might run:

```bash
tb-calendar query \
  --from 2026-08-01T00:00:00-03:00 \
  --to 2026-09-01T00:00:00-03:00 \
  --json
```

The end of the range is exclusive. The output displays times in `America/Sao_Paulo` and contains fields such as `title`, `start`, `end`, `all_day`, `location`, `busy`, and `recurrence_id`. Description, guests, credentials, and internal properties are not part of the response.

A simplified excerpt, with fictitious data, looks like this:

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

This is the agent interface. Not SQLite, not Thunderbird and not Google account.

## What the tool can — and cannot — say

I then used the same interface to produce monthly retrospectives in [my Obsidian vault](/en/tech/how-i-manage-my-personal-notes-in-2026-q3-the-basics-of-taking-notes-and-keeping-records/). In June, for example, 36 records made it possible to detect an apparent duplication, two appointments at the same time and titles that were too generic to retrieve the subject using the calendar alone.

This experiment exposed a limit that does not belong to the parser. The calendar records intention of time, not presence or accomplishment. An empty space does not prove rest. An event does not prove attendance. The tool makes the source consultable; the agent still needs to interpret what it can support.

`tb-calendar` only queries an authorized calendar and only what Thunderbird has already synced to the local cache. If the synchronization is delayed, so is the response. The tool does not create, edit or delete events. Custom timezones and all-day recurrences still need more real-world examples for validation.

## Expose the operation, not the system

The CLI works for me and the agent. I can run `tb-calendar tomorrow` in the terminal; a wizard can call the same command with `--json`. A `AGENTS.md` records the executable path, an example range, and the instruction to use the tool instead of opening the Thunderbird profile.

I didn't need to create a server, a daemon or an MCP server. For an agent on the same machine, predictable parameters and stable JSON were sufficient. The calendar is just one case of a pattern that I can repeat with other fonts.

If I can legitimately query information via an API, a local database, a file or a command, I can probably build a tool for the assistant to perform an equivalent query. This depends on permissions, format, and the ability to automate access without bypassing controls. Having access does not automatically mean having authorization to delegate it.

Before offering a new tool to an agent, I would check:

1. Am I authorized to delegate this access?
2. What is the smallest operation capable of answering the question?
3. Can it be read-only?
4. What data can be left out of the answer?
5. How does the tool inform origin, range and limitations?
6. Can I test the output without changing the source?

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

Thunderbird takes care of the synchronization. The tool takes care of the translation. The agent takes care of the question.
