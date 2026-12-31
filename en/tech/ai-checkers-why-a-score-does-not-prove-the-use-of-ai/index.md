# AI checkers: why a score does not prove the use of AI

Published: 2026-08-25
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/ai-checkers-why-a-score-does-not-prove-the-use-of-ai/
Language: en
Portuguese original: https://www.gpupo.com/posts/ai-checker-nao-funciona-pelo-menos-nao-como-prova/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-12-07
Tags: Artificial intelligence, AI detection, Academic integrity, Education, LLM

---

In the last few days I have read several reports on Threads of people doing a simple experiment: taking an old text, written long before ChatGPT existed, and playing it in one of these tools that promise to detect content produced by artificial intelligence.

A TCC written and approved in 2008 appeared as an AI text.

A thesis from 2007 too.

Another person uploaded a text from 2008 and received something like 30% AI-produced content.

Someone even commented that they would look for a work from 1999 to do the same test.

These reports do not form a controlled sample. They serve here as a starting point, not as a measure of the accuracy of these tools.

It's funny until you remember that someone could be using exactly this kind of tool to decide whether someone else cheated on an academic paper.

And then it stops being funny.

## The problem starts with the name

“AI checker” conveys a sense of certainty that technology simply does not offer.

There is no time machine trying to find out who wrote the text.

The detector receives the finished text and looks for statistical characteristics that it considers most compatible with human texts or texts produced by certain models.

It is a **probabilistic classification**.

This is very different from proving the origin of the text.

If I take a document I wrote in 2008 and a detector says it “looks like it was written by AI,” we have interesting information about **the detector**.

Not about who wrote my document.

## And AI checker is not a plagiarism detector

Another confusion appeared several times in the discussions I read.

Plagiarism and AI generation are not the same thing.

A similarity detector can find snippets of text that appear in other sources and present these matches for analysis.

An AI detector, on the other hand, tries to infer something about **how that text would have been produced**.

They are completely different problems.

A text written by AI can be original and not contain plagiarism.

A text written by a person may contain plagiarism.

And a completely original text, written by a person in 2007, can perfectly be classified by a detector as “probably produced by AI”.

The score does not transform a hypothesis into evidence.

## This is not just Threads history

The interesting thing is that the companies involved themselves recognize the problem.

[OpenAI even launched its own text classifier in 2023](https://openai.com/index/new-ai-classifier-for-indicating-ai-written-text/). In the company's published tests, it identified only **26% of AI-produced texts** as “probably written by AI” and incorrectly classified **9% of human texts** as AI-produced.

On July 20, 2023, OpenAI took the tool offline precisely because of low accuracy.

There is also academic research testing these tools.

A [study published in the *International Journal for Educational Integrity*](https://doi.org/10.1007/s40979-023-00146-z) evaluated 14 detectors, including commercial services used in academia. The researchers' conclusion was quite straightforward: the tools they tested were not accurate or reliable enough to be used as evidence of academic misconduct.

Another paper, [published in *Patterns* magazine by Stanford researchers](https://doi.org/10.1016/j.patter.2023.100779), found an even more troubling problem.

When testing seven detectors on texts from people who did not speak English as their native language, the researchers found an average false positive rate of **61.3%** in the analyzed essays. Perfectly human texts were being classified as AI simply because certain linguistic features also seemed “predictable” to the detectors.

In other words: in addition to making mistakes, the detector can make unequal mistakes depending on the way someone writes.

## Even those who sell the tool ask for caution

Perhaps this is the most important detail.

[Turnitin itself currently says in its documentation](https://guides.turnitin.com/hc/en-us/articles/22774058814093-Using-the-AI-Writing-Report) that its model **may incorrectly classify both human texts and texts produced by AI** and that the result should not be used in isolation to take action against a student.

The company even stopped displaying percentages between 1% and 19% precisely to reduce problems related to false positives.

In [other guidance](https://guides.turnitin.com/hc/en-us/articles/27139000787853-How-should-I-review-the-AI-Writing-report), Turnitin is even clearer: the score should be treated as **data within an investigation**, not as a definitive answer.

This changes the conversation a lot.

Because there is a huge difference between:

> “This tool found a signal that may warrant investigation.”

and:

> “The detector showed that you used AI.”

The second sentence simply does not follow from the first.

## False positive is the most dangerous problem

We can discuss for hours how many AI texts go unnoticed by detectors.

This is an interesting technical problem.

But in educational and professional settings, I consider false positives to be much more serious.

Because now we have a real person needing to prove that they wrote what they wrote.

<figure class="editorial-photo">
  <a href="https://commons.wikimedia.org/wiki/File:Confusion_Matrix_Metrics.png">
    <img src="/assets/images/referencias-wikipedia/matriz-confusao.png" alt="Four confusion matrices distinguish actual and predicted values and highlight accuracy, precision, recall, and specificity." width="481" height="483" loading="lazy" decoding="async">
  </a>
  <figcaption>The confusion matrix separates the actual class from the predicted one. FP identifies a false positive: the system predicts the positive class when it is false. The four charts highlight different metrics, without presenting results from a specific detector. Author: Hssiqueira. <a href="https://commons.wikimedia.org/wiki/File:Confusion_Matrix_Metrics.png">Wikimedia Commons</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.en">CC0</a>. Optimized copy.</figcaption>
</figure>

Imagine someone presenting a dissertation, article, report or TCC and hearing:

“Our system indicated 78% AI.”

How does this person prove otherwise?

Show commits?

The drafts?

The edit history?

The sources?

Previous versions?

The 2008 document?

Interestingly, all of these things are much better evidence of authorship than the percentage presented by the detector.

## Maybe we are trying to solve the wrong problem

The interesting question may not be:

**“How to find out if this text was written by AI?”**

But:

**“How can I verify the process by which this work was produced?”**

They are different questions.

In education, this may mean tracking versions, references, reasoning, oral discussion, drafts and the student's ability to explain what they have delivered.

In companies, it can mean review, traceability, responsibility for content and validation of claims.

And this continues to work even when AI participates in the process.

Because this is another complication of 2026: between “written by human” and “written by AI” there is a huge territory.

A person can write and ask for review.

You can search with AI.

You can ask for suggestions.

You can rewrite a paragraph.

You can translate.

You can use autocomplete.

It can produce a first draft with AI and replace half of it.

What percentage of this turns the document into “AI text”?

The question itself begins to lose meaning.

## So AI checker doesn't work?

It depends on what “function” means.

If it means **producing a statistical signal that can serve as a starting point for an analysis**, some tools can certainly do that.

If it means:

**“put the text here and find out if a person used AI”**,

no.

And much less:

**“use this number as evidence to accuse someone.”**

The reports I found on Threads are interesting precisely because they make the problem absurdly concrete.

A document from 2008 could not have been written by ChatGPT.

If the detector says it was, we haven't uncovered a conspiracy involving time travel and artificial intelligence.

We discovered a **false positive**.

And perhaps the most important lesson is this:

**an AI detector score is a statistical opinion of another model.**

It is not authorship.

It's not provenance.

It's not plagiarism.

And it definitely shouldn't be treated as evidence.
