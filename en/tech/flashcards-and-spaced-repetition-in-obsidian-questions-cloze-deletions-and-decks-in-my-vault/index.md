# Flashcards and spaced repetition in Obsidian: questions, cloze deletions, and decks in my vault

Published: 2026-09-15
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/flashcards-and-spaced-repetition-in-obsidian-questions-cloze-deletions-and-decks-in-my-vault/
Language: en
Portuguese original: https://www.gpupo.com/posts/usando-flashcards-e-repeticao-espacada-no-obsidian/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-12-07
Tags: Obsidian, Flashcards, Spaced repetition, Apprenticeship, English

---

I store part of the material I use to study English on Obsidian. Notes are useful for [recording and retrieving explanations, examples and references](/en/tech/why-write-it-down/), but they don't necessarily make me practice retrieving the content. I wanted to use some of this material in another way: try to answer it before rereading the explanation.

It was to create this second experience within the same vault that I tried the [Spaced Repetition](https://github.com/st3v3nmw/obsidian-spaced-repetition) plugin. My goal is not to turn all notes into cards. A book card, a class record, or an explanation are still useful as text. I create a flashcard when there's something specific enough that I want to be able to remember without rereading the entire note.

A note on countable and uncountable nouns shows this difference. It records objectives, rules and examples: *book* is countable, *money* is not; That's why I use *how many* in the first case and *how much* in the second.

Next to it, I created another note with questions like these:

```text
Is "book" a countable or uncountable noun?::Countable.

Is "money" a countable or uncountable noun?::Uncountable.
```

The first note serves to understand and consult. The second requires me to try to retrieve an answer. The examples and interface described here correspond to version 1.13.8 that was preserved in the vault, not an inventory of everything that later versions offer.

## The explanation and the card play different roles

In the note on quantifiers, the explanation compares *a few* with *few* and *a little* with *little*. Content needs context because the presence of a single word changes the meaning. On the cards, this difference appears as a decision:

```text
"There is ___ sugar left." (positive meaning)
?
A little.

"There is ___ sugar left." (negative meaning)::Little.
```

The first is a multi-line card. The second fits on a line. [Plugin documentation](https://stephenmwangi.com/obsidian-spaced-repetition/flashcards/q-and-a-cards/) documents `::` as a separator between question and answer and `?` as a separator for multi-line format. There are also bidirectional versions with `:::` and `??`, but they don't appear in the examples I found in my vault.

This separation between explanation and retrieval prevents the card from needing to carry an entire class. If I make a mistake or realize that I didn't understand the rule, I go back to the original note, which in turn points to *English Grammar in Use*, by Raymond Murphy, and to the context of the class.

I don't always keep the cards in a separate file. The note about the contraction `I'd`, for example, first contains the explanation and then two cards:

```text
I'd like to do it. (Would/Had)::I’d = would

I'd seen it before. (Would/Had)::I’d = had
```

Both arrangements appear in the vault. Separating is useful when the set of cards grows or can be reviewed independently. Keeping it together preserves closeness when the explanation is small. I found no reason to impose a single shape on all notes.

## Gaps preserve the sentence that gave meaning to the word

For vocabulary, my most recurrent pattern uses a complete sentence and hides only the word or phrase I need to retrieve:


```text
The manager is {{nudging}} the team to adopt more collaborative habits during
their weekly meetings. (Dar um empurrãozinho / incentivar)
```


My plugin configuration recognizes text between braces as a gap, or *cloze*. In revision, the expression is hidden and the sentence remains as context. The clue in Portuguese reduces the ambiguity about what I'm trying to remember.

This format was accompanied by three rules registered in the vault:

- one flashcard per entry;
- complete examples rather than abstract definitions when possible;
- consistent scoring.

The rules matter more than the choice of keys. The plugin also [documents gaps](https://stephenmwangi.com/obsidian-spaced-repetition/flashcards/cloze-cards/) with `==assim==` highlighting and allows custom patterns. In my case, the keys fit the material I was already producing and could also facilitate a later conversion to another application.

There is a risk with this type of card: the phrase may offer too many clues. I can recognize the expression from the rest of the sentence without being able to use it in another context. When this happens, I would review the card first, not the review interval. I can change the example, reduce the clues, or replace the gap with a direct question.

## Tags turn notes into decks

The plugin needs to know which notes contain cards. In my material, this is done with hierarchical tags:

```text
#flashcards/grammar
#flashcards/vocabulary
#flashcards/grammar2026
#flashcards/vocabulary2026
```

The root `#flashcards` is configured in the plugin. The section after the bar forms a sub-deck. This way I can review grammar without mixing it with all the vocabulary, but I continue using normal Obsidian tags, within the Markdown files themselves. [Deck documentation](https://stephenmwangi.com/obsidian-spaced-repetition/flashcards/decks/) also allows you to use the folder structure, but this option is disabled in the configuration I looked at.

This matches my current vault organization. The folder tells you where the note lives; the link tells where it came from and what subjects it relates to; the flashcards tag tells you which review queue that content should appear in. I don't need to move the English notes to a folder tree created just for the plugin.

<figure class="editorial-photo">
  <a href="https://commons.wikimedia.org/wiki/File:Forgetting_curve_and_work_of_Ebbinghaus.png">
    <img src="/assets/images/referencias-wikipedia/repeticao-espacada.png" alt="Schematic graph of information retention over time, with successive revisions and dotted forgetting curves." width="1280" height="835" loading="lazy" decoding="async">
  </a>
  <figcaption>Scheme of revisions distributed over time. Curves and intervals illustrate the concept; they are not measurements of my learning nor a prescribed agenda for the plugin. Author: Productive.Fish. <a href="https://commons.wikimedia.org/wiki/File:Forgetting_curve_and_work_of_Ebbinghaus.png">Wikimedia Commons</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.en">CC0</a>. Optimized copy.</figcaption>
</figure>

## The schedule appears in Markdown itself

After a review, the plugin adds a comment like this:

```html
<!--SR:!2026-01-31,1,230-->
```

According to [storage documentation](https://stephenmwangi.com/obsidian-spaced-repetition/data-storage/), this comment records the next date, interval, and ease factor of the card. As it is an HTML comment, it does not appear when reading the note normally, but remains visible in the file and in Git history.

This detail has two consequences. The first is portability: the card text and its revision status remain in local files. The second is operational: reviewing cards changes grades, so it can produce diffs even when I haven't edited the conceptual content. I don't treat these changes as errors, but I need to recognize them when reviewing a commit.

In this version's interface, the review shows the question, waits for me to try to answer it, and then allows me to classify the memory as difficult, good, or easy. The plugin uses these responses to calculate when the card returns. Review mode shows new and expired cards; *cram* mode ignores scheduling and displays everyone. For continued study, I would start with the scheduled queue. The *cram* makes more sense for a specific need and does not prove that the content was retained for longer.


## A small, verifiable start

To test the flow without reorganizing an entire vault, I would start with a short note and a subject that already needs to be studied:

1. Install and enable **Spaced Repetition** in Obsidian community plugins.
2. Check the deck tags and question and gap separators in the settings; the keys used in my vault are not the documented standard.
3. Add `#flashcards/assunto` to the chosen note.
4. Write some questions with `::`, or sentences with gaps, without deleting the explanation that gives rise to them.
5. Open the review via the command palette and try to respond before revealing the back.
6. Rate the recall honestly and let the plugin record the next review.
7. Rewrite cards that remain ambiguous, easy due to accidental clues, or too large for a clear answer.

The plugin also offers review of entire notes with the tag `#review`. This possibility is officially documented, but I found no evidence of its use in my notes. For my observed material, the most useful distinction remains this: the note preserves the explanation and its relations; the flashcard selects a small part that is worth trying to recover in the future.
