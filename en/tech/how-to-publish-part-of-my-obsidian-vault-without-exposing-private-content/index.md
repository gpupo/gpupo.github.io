# How I select Obsidian notes to publish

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
Tags: Obsidian, Markdown, Git, Bash, Automation

---

I wanted to share some of my Obsidian notes without maintaining two versions of each one. Since Obsidian stores notes as Markdown files, a script can select and copy them.

<figure class="editorial-photo">
  <img src="/assets/images/publicar-parte-do-vault-obsidian/safe-deposit-box.webp" alt="Rows of numbered metal compartments, each with its own lock." width="1280" height="960" loading="lazy" decoding="async">
  <figcaption>Safe deposit boxes. Although / <a href="https://commons.wikimedia.org/wiki/File:Safeaccounts.jpg">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:Safeaccounts.jpg#Licensing">public domain</a>. Uncropped WebP copy.</figcaption>
</figure>

I edit everything in my private vault and mark the notes I want to publish with two properties. The script makes a first pass. I review the copies before they go into the public repository.

## The source of truth remains private

The flow can be summarized like this:

1. My private vault contains all notes.
2. A note receives metadata that authorizes publication.
3. A script traverses the chosen directory.
4. The script copies matching files to a local directory for review.
5. The public directory is versioned and published separately.

Here’s one way to mark a note in the front matter.

```yaml
---
public: true
publish: true
---
```

In this example, I only authorize publication if both properties are set to true in the front matter.

## The filtered mirror

**Use this example only to shortlist files in an empty local directory.** `rg` searches the entire file for both lines. A private note that quotes the example above in its body will also be copied, even with `public: false` in its front matter. Don’t publish this directory automatically.

```bash
find "$VAULT/notes" -name '*.md' -print0 |
while IFS= read -r -d '' note; do
  if rg -q '^public: true$' "$note" && rg -q '^publish: true$' "$note"; then
    cp "$note" "$PUBLIC_VAULT/notes/"
  fi
done
```

Before automating publication, I’d parse just the YAML front matter. I’d also preserve subdirectories so files with the same name can’t overwrite each other, copy only approved attachments and remove notes that are no longer public from the output.

I keep edits in the original vault. Editing the copies in the public repository would leave me with two versions to reconcile.

## What to review before copying

Even after confirming permission to publish, I’d check what goes out with each note.

- links to private notes;
- attachments and images with sensitive information;
- names of people, hosts and local paths;
- Git history;
- metadata that reveals more context than the body of the note;
- references that only make sense within the original Vault.

After copying, it is worth running a search for patterns that should not leave the private environment and reviewing the diff before publishing.

If I find something to fix, I edit the original in my private vault and make a fresh copy.
