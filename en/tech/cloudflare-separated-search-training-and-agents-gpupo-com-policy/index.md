# Cloudflare separated search, training and agents: gpupo.com policy

Published: 2026-09-16
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/cloudflare-separated-search-training-and-agents-gpupo-com-policy/
Language: en
Portuguese original: https://www.gpupo.com/posts/cloudflare-busca-treinamento-agentes-gpupo-com/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Cloudflare, AI Agents, Crawlers, robots.txt, Web Architecture

---

I have prepared `gpupo.com` to be read not only in a browser, but also by search engines and agents. The site offers static content, sitemap, RSS, a [`llms.txt`](https://www.gpupo.com/llms.txt), and Markdown representations of editorial pages. In another experiment, [I used the entire website as a corpus to start conversations with ChatGPT](/en/tech/ask-my-texts-using-the-entire-site-as-context-for-chatgpt/).

<figure class="editorial-photo">
  <img src="/assets/images/cloudflare-busca-treinamento-agentes-gpupo-com/data-center.webp" alt="Low buildings spread across a plain with mountains in the distance." width="1280" height="562" loading="lazy" decoding="async">
  <figcaption>A data center in Utah, shown for illustration. Swilsonmc / <a href="https://commons.wikimedia.org/wiki/File:Utah_Data_Center_Panorama_%28cropped%29.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Uncropped WebP copy.</figcaption>
</figure>

This work raised a policy issue: I want the content to be found and consulted by an agent on behalf of a person, but I do not treat its publication as generic authorization for model training. Search, training and agent access are different activities for the website.

So I didn't want to choose between blocking all AI crawlers and allowing any use of the content.

Cloudflare already separated traffic into **Search**, **Training** and **Agent** categories [since July](https://blog.cloudflare.com/bot-preference-sync/). On September 15, 2026, the company [announced a change in these controls](https://blog.cloudflare.com/accountable-mixed-use-ai-crawlers/): the old **Block AI Bots** will be discontinued and the **Disallow AI Training** option now allows a more specific policy for crawlers that combine search and training.

In the dashboard, I chose this setting:

```text
Search   → Allow
Training → Disallow AI Training
Agent    → Allow
```

It represents what I want for the site. Further verification, however, showed that selecting the policy in the panel was not enough to apply it to the `gpupo.com` canonical host.

## Search: I want the content to be found

Cloudflare defines **Search** as the activity of crawling pages to build a search index. I see no reason to prevent this access on my website.

I want a published text to be discoverable by search engines and lead the reader to the original source. That's why I kept:

```text
Search → Allow
```

This choice also avoids completely blocking mixed-use crawlers such as Applebot, Bingbot, and Googlebot, which can participate in both search and AI-related uses. The distinction between uses needs to happen in the training policy, not by removing the site from the indexes.

## Training: opting out doesn’t just mean posting a request

Publishing a text on the Web and allowing it to be indexed does not mean, for me, offering generic authorization for model training. That's why I chose:

```text
Training → Disallow AI Training
```

The name might suggest that this option just writes a directive to `robots.txt`, but the behavior described by Cloudflare has two parts:

- [**Bot Preference Sync**](https://blog.cloudflare.com/bot-preference-sync/) publishes the non-training preference for mixed-use crawlers considered *Accountable*, which remain free for search;
- other training crawlers are blocked by the network, including dedicated training crawlers that do not need to be maintained to preserve search discovery.

Cloudflare itself explains that a directive in `robots.txt`, alone, does not identify the purpose of a request nor prevent a crawler that decides to ignore it. The combination of published preference, bot classification, and edge blocking attempts to cover these different cases.

Still, I don't treat **Disallow AI Training** as a universal guarantee. Classification depends on the crawler being identified, and support from operators is not uniform. In the September 15 announcement, for example, Cloudflare reports that Bing does not yet automatically receive this preference for `robots.txt`; Microsoft plans to offer this engine in early 2027.

Even when applied to traffic passing through Cloudflare, my decision is a policy and partial barrier, not proof that no content will be used for training.

## Agent: I want to allow queries on behalf of a person

In Cloudflare's classification, **Agent** covers agents directed by a person, such as bots that search a page for a chat and agents that use a browser. This is a use I want to allow:

```text
Agent → Allow
```

If someone asks an assistant how I organize my personal notes, I want the agent to be able to find the relevant texts, query the material, and attribute the answer to the corpus. This is different from incorporating all of my texts into the weights of a model.

Blocking agents would contradict the work I've done to make the site software-readable. Releasing them, on the other hand, doesn't require me to treat training as the same type of access.
