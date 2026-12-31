# How to publish part of my Obsidian Vault without exposing private content

Published: 2026-03-10
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/how-to-publish-part-of-my-obsidian-vault-without-exposing-private-content/
Language: en
Portuguese original: https://www.gpupo.com/posts/publicar-parte-do-vault-obsidian/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Obsidian, Markdown, Git, bash, Automation

---

Obsidian works directly with Markdown files. This makes it easier to version, process, and publish notes, but it also makes it dangerous to treat the entire Vault as public content.

<figure class="editorial-photo">
  <img src="/assets/images/publicar-parte-do-vault-obsidian/safe-deposit-box.webp" alt="Rows of numbered metal compartments, each with its own lock." width="1280" height="960" loading="lazy" decoding="async">
  <figcaption>Safe deposit boxes. Although / <a href="https://commons.wikimedia.org/wiki/File:Safeaccounts.jpg">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:Safeaccounts.jpg#Licensing">public domain</a>. Uncropped WebP copy.</figcaption>
</figure>

I wanted to keep Vault private as the main source while still sharing a subset of notes. The solution was to separate the publishing decision from storage: the note remains in the private Vault, and a script copies only the explicitly marked files to a public repository.

## The source of truth remains private

The flow can be summarized like this:

1. Private Vault contains all notes.
2. A note receives metadata that authorizes publication.
3. A script traverses the chosen directory.
4. Only authorized notes are copied to another directory.
5. The public directory is versioned and published separately.

A possible frontmatter would be:

```yaml
---
public: true
publish: true
---
```

The field names are not important. The important thing is that the criteria is explicit, easy to review, and applied by the script in a predictable way.

## The filtered mirror

An initial script can be small:

```bash
find "$VAULT/notes" -name '*.md' -print0 |
while IFS= read -r -d '' note; do
  if rg -q '^public: true$' "$note" && rg -q '^publish: true$' "$note"; then
    cp "$note" "$PUBLIC_VAULT/notes/"
  fi
done
```

In a real flow, I would add removing files that are no longer public, preserving subdirectories, copying authorized attachments, and a validation step before committing.

The public repository needs to be treated as a derived output. It should not become a second place to edit the note, because this would create two sources of truth and difficult-to-resolve disagreements.

## What to review before copying

The frontmatter filter doesn't protect against everything. I would also check:

- links to private notes;
- attachments and images with sensitive information;
- names of people, hosts and local paths;
- Git history;
- metadata that reveals more context than the body of the note;
- references that only make sense within the original Vault.

After copying, it is worth running a search for patterns that should not leave the private environment and reviewing the diff before publishing.

This model works because it combines explicit authorization with simple tools. Markdown maintains portability, Bash automates selection, and Git provides history. The result is selective publishing without turning the private Vault into a collection of folders that need to be manually maintained.
