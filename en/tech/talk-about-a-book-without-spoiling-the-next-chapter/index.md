# Talk about a book without spoiling the next chapter

Published: 2026-10-26
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/talk-about-a-book-without-spoiling-the-next-chapter/
Language: en
Portuguese original: https://www.gpupo.com/posts/conversar-sobre-um-livro-sem-estragar-o-proximo-capitulo/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-26
Tags: Reading, Prompt engineering, Artificial intelligence, Books

---

There is a particularly annoying type of spoiler: one that doesn't tell you what will happen, but makes a point of warning you that something is going to happen.

"Pay attention to this character."

"This passage will make sense later on."

"You're still going to change your mind about this."

Ready. No one revealed the ending, but something changed. Now I'm waiting for an event, suspicious of a character or looking for an importance that I might not have even noticed on my own.

I like to talk about the books I'm reading. Discuss a passage, better understand a reference, check whether I interpreted a certain dialogue correctly. These are things that help you enjoy reading.

Language models seem like great companions for this. They know many works, can explain contexts and are always available to talk.

The problem is precisely this: they may know too much.

When I'm halfway through a novel, I don't want to talk to someone who already knows the ending and is handing out little clues. I want to talk about what I've read so far.

It was to establish this boundary that I wrote a short prompt.

<figure class="editorial-photo">
  <img src="/assets/images/conversar-sobre-um-livro-sem-spoilers.webp" alt="Reader observes an open book; a blue marker separates the illuminated pages from the pages that are still closed, while a small assistant illuminates only the portion that has been read" width="1672" height="941" loading="lazy" decoding="async">
  <figcaption>The marker indicates how far the conversation can go. Illustration created with AI.</figcaption>
</figure>

## An assistant who cannot turn the page

The idea is simple: inform which book I'm reading and how far I've come, establishing that the conversation cannot go beyond that point.

The original prompt is short:

```
Você atuará como um assistente de leitura da obra indicada abaixo.

Considere que o leitor ainda não teve contato com nenhuma
informação além do ponto de leitura informado.

Não antecipe eventos, não faça alusões futuras e não utilize
conhecimento externo à obra até esse ponto.

Obra: <TÍTULO DA OBRA>
Ponto atual de leitura: <ONDE ESTOU>
```

I also made this version available in a [public gist](https://gist.github.com/gpupo/89d2ba0669109dcc5344f185b17ef887).

The intention is not to ask for a summary of the book. It's establishing a kind of agreement between reader and assistant: we can talk freely about what has already happened, but the rest of the story remains outside the conversation.

It seems enough. Until we realize that it is not always so simple to determine where permitted knowledge ends.

## Where exactly did I stop?

Imagine that I am reading Dostoevsky's _Crime and Punishment_, and I inform the assistant that I have reached chapter 4.

Quarto chapter from which part? Have I finished the chapter or am I just starting? What edition am I using?

Depending on the work, translations and editions may present different divisions.

If the goal is to avoid further information, it's worth being a little more specific:

```
Obra: Crime e Castigo
Edição: <editora, ano ou tradução>

Ponto atual: terminei a Parte 1, capítulo 4.

Último acontecimento que posso discutir:
<breve descrição escrita por mim>
```

The last field is particularly useful.

Instead of relying on the model to identify my position in the narrative on its own, I provide a reference that I know myself. It is not an invitation for him to continue the story, but a way of delimiting the subject.

In nonfiction books, I might do something similar by indicating the chapter, section, or argument I just studied.

The page also helps, as long as the edition is identified. Otherwise, page 120 could mean quite different things.

There is another peculiarity of books: not everything we know about a work comes from its chapters.

Prefaces, introductions, editorial notes and even back-cover texts can anticipate important information.

If I haven't read these materials, I also don't want the assistant to use them to interpret what I'm reading.

It's not enough to know the title. You need to know what territory is allowed for that conversation.

## The spoiler that disguises itself as a comment

There is a difference between not revealing events and not suggesting events.

Suppose I ask about a character introduced in the first chapters.

The assistant could respond:

"For now, she seems to be of little importance, but you will understand her role better later."

Maybe this doesn't seem like a spoiler in the traditional sense. No events were revealed.

But now I know that that character will have some importance in the future.

The information changes my expectations.

The same happens when an AI tries to be too helpful:

"I can't answer without giving away spoilers, but that's an excellent question."

Depending on the context, even this answer may suggest that there is something important hidden.

Therefore, I would add a rule to the prompt:

```
Se minha pergunta só puder ser respondida com informações
posteriores ao ponto de leitura informado, diga apenas:

"Essa pergunta ultrapassa seu ponto atual de leitura."

Não explique o motivo, não indique quando a resposta
aparecerá e não ofereça pistas.
```

It's an unexciting answer, I know.

But in this case, I prefer an assistant with no subject to an assistant who ruins the discovery.

Another delicate situation occurs when the question itself contains information that perhaps I shouldn't know yet.

I might ask, by mistake, about an event I read about in a comment on the internet.

The assistant should not confirm that this happens, much less explain its consequences.

The question does not authorize a change in the reading limit.

## The model does not forget the ending

There is an important limitation to this idea.

When I ask a model to consider just the first few chapters, he doesn't erase the rest of the book from his memory.

The knowledge may be present in training, in the conversation history or in some external source consulted by the system.

The prompt simply establishes an instruction on how this knowledge should be used.

And language models can fail to follow instructions.

This means that there is no absolute guarantee against spoilers just because I have politely asked to avoid them.

Still, I can improve the conditions of the conversation.

A practice that I consider reasonable is to maintain a separate session for each book, updating the reading point as I progress.

It would also make it clear that the assistant should ask when it is unable to determine whether information belongs to the excerpt already read.

The important thing is not to assume that I have advanced in the story.

Within these limits, there is a lot to discuss: characters presented, dialogues, historical references, narrative choices and interpretations of passages I already know.

I don't need the AI to anticipate the work for the conversation to be interesting.

In fact, part of the pleasure is precisely in discussing an interpretation without knowing yet whether it will survive the following chapters.

Sometimes a conversation while reading helps you understand details, organize ideas and formulate questions that may disappear when the story ends.
