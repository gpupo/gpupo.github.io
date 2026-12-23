# ChatGPT and Claude at the end of the post: suggestions for sharing the article

Published: 2026-08-21
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/chatgpt-and-claude-at-the-end-of-the-post-suggestions-for-sharing-the-article/
Language: en
Portuguese original: https://www.gpupo.com/posts/depois-do-tldr-ia-ajuda-a-compartilhar-o-post/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Artificial intelligence, ChatGPT, Claude, Jekyll, UX

---

In the previous post, **[“A favorite to ask ChatGPT for the TL;DR of any page”](/en/tech/a-bookmarklet-to-ask-chatgpt-for-the-tl-dr-of-any-page/)**, I showed a small convenience that I started using on my sites: instead of forcing the reader to decide between reading everything or abandoning the page, I offer a third way.

<figure class="editorial-photo">
  <img src="/assets/images/depois-do-tldr-ia-ajuda-a-compartilhar-o-post/social-network.webp" alt="Colored lines form a dense web against a dark background." width="1150" height="1150" loading="lazy" decoding="async">
  <figcaption>The Opte Project’s visualization of the internet. The Opte Project / <a href="https://commons.wikimedia.org/wiki/File:Internet_map_1024.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/2.5/">CC BY 2.5</a>. Uncropped WebP copy.</figcaption>
</figure>

He can ask ChatGPT or Claude to read the article and prepare a TL;DR.

The implementation is almost banal. The site takes the post's URL, sets up a prompt, does the URL encoding and opens a new conversation in the chosen model.

But I liked the idea for another reason: **the link does not use AI to produce the content for my website. It uses AI to help the reader interact with the content.**

And now I decided to take this idea to the other end of the reading.

## Before reading, summarize. After reading, share.

The first block appears at the beginning of my posts:

> If you prefer to start with a summary, ask ChatGPT or Claude for a TL;DR.

The logic is simple.

Maybe you arrived at the article not knowing if it's worth the next five or ten minutes. Instead of me writing a summary trying to convince you, I give the URL to the model and let you talk to him about the text.

Now I added another block at the **end** of the posts:

> **Did you like it? Share in your own words — with a little help from AI.**
>
> Ask ChatGPT or Claude for three ready-made text suggestions to share this post on your networks.

Both links open the chosen template with a prompt asking for three variations:

1. a direct one;
2. a more personal and conversational one;
3. one that provokes reflection.

All must include the original URL of the article.

## Not a share button

I could simply put the traditional buttons:

**LinkedIn · Threads · Bluesky · X · Facebook**

But they only solve part of the problem.

The browser knows **where** you want to share.

He doesn't know **what you mean about what you just read**.

And that small space between clicking “share” and writing something is perhaps precisely where a language model is most useful.

Not to decide if you liked it.

Not to fake your opinion.

But to offer some starting points.

You read three versions, discard two, mix parts, change a sentence or simply realize that you prefer to write from scratch.

Still, the page helped you move from reading to expression.

## The prompt is part of the interface

I've been thinking about this more and more.

For a long time, when we talked about web interfaces, we thought about links, forms, buttons, menus and APIs.

Now there is another possible element:

**a link that carries context for a conversation.**

In this case, the button does not perform a sophisticated function on my server.

It basically says:

“Open this article, understand what’s here, and help this person do the next thing.”

In TL;DR, the next thing was to **quickly understand**.

In the new block, it is **share**.

The architecture remains simple. There is no API call on my website, no token being consumed by the server, and no template response being stored by me.

The browser just opens ChatGPT or Claude carrying a prompt and the article's public URL — the same approach I described in the previous post.

The limit remains the same as TL;DR: opening the prompt does not guarantee that the article has been read. The result depends on whether the model can access the public URL; If the page blocks automated access, the response may not reflect the actual content.

## Three options, not a definitive answer

I also chose to ask for **three texts** on purpose.

A single suggestion easily feels like an answer.

Three suggestions make it more explicit that this is raw material.

I want one to be objective, another to seem like a conversation with someone I know and another to be based on a reflection provoked by the article.

My hypothesis is that asking for variations helps reduce an AI behavior that particularly bothers me on networks: dozens of people sharing different content with texts that appear to be written by the same person.

The intention is not to automate personality.

It's to reduce the friction of the blank page.

## A small cycle around the content

With both components, my posts now have a cycle that I found interesting.

**Before reading:**

`artigo → IA → resumo → decisão de continuar`

**After reading:**

`artigo → leitor → IA → sugestões → compartilhamento`

The article remains the center.

AI appears at the edges.

It helps someone get into the content and then helps someone get out of it by moving an idea forward.

Maybe this is an interesting way of thinking about AI on websites.

Not necessarily as a chatbot floating in the bottom right corner.

Not necessarily like a big feature called **AI** in the menu.

Sometimes it can be just a small transition between one human action and the next.

## And this opens up other possibilities

After placing the two blocks on the website, I naturally started to see other variations.

At the end of a technical article:

**“Ask the model to turn this post into a checklist for your project.”**

In a conceptual text:

**“Discuss with the model the arguments against this idea.”**

In a tutorial:

**“Ask the model to adapt this example to your stack.”**

In a long text:

**“Transform the concepts in this article into questions to study later.”**

I don't want to fill every page with buttons for language models.

But I like the idea of identifying some places the reader typically thinks about:

**“Okay. Now what?”**

There might be room for a good prompt there.

## The website starts pointing to conversations

The first experiment was born from a bookmarklet to summarize pages.

Then it became a component of my websites.

Now it has its complement at the end of the posts.

It's a small code change.

But I really like the principle behind it.

For many years we have placed links on websites to take people to **other pages**.

Now we can also place links that take people to **conversations about the page they were on**.

And perhaps some of the most interesting uses of AI on the web aren't huge generative systems hidden behind the interface.

Maybe it’s just these little invitations:

**read this, think about it, talk about it — and then tell someone what stuck with you.**
