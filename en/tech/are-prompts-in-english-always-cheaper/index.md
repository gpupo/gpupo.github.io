# Are prompts in English always cheaper?

Published: 2026-04-25
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/are-prompts-in-english-always-cheaper/
Language: en
Portuguese original: https://www.gpupo.com/posts/prompts-em-ingles-e-tokenizacao/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: AI, LLM, Costs, Prompt Engineering

---

The number of tokens in a prompt is not a property of the language alone. It depends on the text, vocabulary, and tokenization algorithm used by the model. Two instructions with similar meaning, one in English and one in Portuguese, can produce different counts. The direction and size of this difference needs to be measured in the chosen model.

<figure class="editorial-photo">
  <img src="/assets/images/prompts-em-ingles-e-tokenizacao/translation.webp" alt="Four illuminated scenes show figures in blue and red robes holding books." width="278" height="265" loading="lazy" decoding="async">
  <figcaption>Charles V of France commissions translations of Aristotle’s works. Unknown artist / <a href="https://commons.wikimedia.org/wiki/File:Charles_V_ordonnant_la_traduction_d%27Aristote_copy.jpg">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:Charles_V_ordonnant_la_traduction_d%27Aristote_copy.jpg#Licensing">public domain</a>. Uncropped WebP copy.</figcaption>
</figure>

Hugging Face's documentation on [tokenization algorithms](https://huggingface.co/docs/transformers/main/en/tokenizer_summary) shows why the same word can be split in different ways depending on vocabulary and algorithm. BPE, Unigram and WordPiece, for example, do not apply the same segmentation rules.

## When it matters

In an isolated call, reducing a few tokens may not change any decisions. In a high volume flow, a recurring difference can affect the budget. The impact needs to be calculated with the actual number of requests and the current price list.

The calculation needs to consider more than the language of the prompt:

- number of calls;
- amount of context sent;
- entry and exit tokens;
- model price;
- translation or revision cost;
- impact on the quality of the response.

Translating everything into English can also change domain terms. A product name, legal rule, or operating instruction can lose precision when rewritten just to save tokens. Therefore, count and quality need to be part of the same test.

## How would I measure

Before changing the language of the prompts, I would create a set of real examples and compare the two versions on the same model. The test should measure:

1. input tokens;
2. latency;
3. estimated cost;
4. rate of correct answers;
5. need for human review.

A tokenizer can be used to estimate the size, but the final price must be calculated according to the provider's policy and the actual service configuration.

It's also worth testing mixed prompts. Technical terms, API names and commands can remain in the language used by the documentation, while the explanation and output remain in Portuguese. This option must meet the same quality and cost criteria.

The point is not to declare a winning language. Tokens are a unit of cost, but the language should only be changed after the comparison shows savings without material loss of quality.
