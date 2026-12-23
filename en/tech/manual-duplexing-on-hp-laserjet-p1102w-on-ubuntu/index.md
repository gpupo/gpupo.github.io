# Manual duplexing on HP LaserJet P1102w on Ubuntu

Published: 2026-10-26
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/manual-duplexing-on-hp-laserjet-p1102w-on-ubuntu/
Language: en
Portuguese original: https://www.gpupo.com/posts/frente-e-verso-manual-hp-laserjet-p1102w-ubuntu/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-26
Tags: Ubuntu, Linux, Print, PDF, Automation

---

The [HP LaserJet P1102w printer I use](/en/tech/i-no-longer-fix-printers-now-i-delegate-the-work-to-an-agent/) prints on only one side at a time. To print a double-sided PDF, I needed to manually turn the sheets, but the queue installed on my Ubuntu did not offer an option that would perform this sequence.

I created a script for this and registered it in the **Open with** menu as **Manual Duplex (HP1102)**. He sends the front pages, stops and shows how to replace the stack. After my confirmation, send the verses. If the PDF has an odd number of pages, the last one is printed separately.

<figure class="editorial-photo">
  <img src="/assets/images/frente-e-verso-manual-hp-laserjet-p1102w.webp" alt="Illustration of a black HP LaserJet P1102w printer with paper in the input tray and a sheet in the output" width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>A HP LaserJet P1102w in the task that still requires manually reloading the paper.</figcaption>
</figure>

The excerpt below shows how the script assembles the order of the pages. `pair_pages` disregards the last page when it has no pair:

```bash
pair_pages=$(( pages - pages % 2 ))

fronts=()
for (( i=1; i<=pair_pages; i+=2 )); do
  fronts+=("$tmpdir/p-$i.pdf")
done

backs=()
for (( i=pair_pages; i>=2; i-=2 )); do
  backs+=("$tmpdir/p-$i.pdf")
done
```

The script separates the PDF into pages, assembles the fronts in ascending order and the backs in descending order, and sends each group to the queue with `lp`. A `zenity` window pauses between the two sends. This is just the excerpt that assembles the page lists; it depends on the rest of the script.

To use, I open the PDF with **Manual Duplex (HP1102)** and wait for all the fronts to finish. I remove the blank paper from the tray and replace the printed stack **without changing the order**, with the **printed side down** and the **top edge going in first**. Then I confirm the printing of the verses.

The printer continues to require someone to turn the paper over, but the script takes care of the sequence and shows the instructions when replacing the stack.
