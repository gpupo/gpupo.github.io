# How I print on both sides of the paper with an HP LaserJet P1102w on Ubuntu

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

My [HP LaserJet P1102w](/en/tech/i-no-longer-fix-printers-now-i-delegate-the-work-to-an-agent/) prints on one side at a time. If I print pages 1 and 3 of a PDF and put the stack back in the tray, which page should I print next?

**Page 4.** The sheet with page 3 goes back through the printer first. Page 2 comes next, on the back of page 1. If the PDF has five pages, I print page 5 on a separate sheet.

My Ubuntu print queue didn’t offer that option, so I wrote a script and added it to the **Open With** menu. On my system I called it **Frente e verso manual (HP1102)**, Portuguese for manual double-sided printing.

<figure class="editorial-photo">
  <img src="/assets/images/frente-e-verso-manual-hp-laserjet-p1102w.webp" alt="Illustration of a black HP LaserJet P1102w printer with paper in the input tray and a sheet in the output" width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>My HP LaserJet P1102w. I put the whole stack back in the tray between passes.</figcaption>
</figure>

I open the PDF with that menu option and wait for the printer to finish the first pass. When the script pauses, I remove the blank paper from the tray and put the printed sheets back **in the same order, printed side down, top edge first**. Then I click to confirm in the `zenity` window so the printer can print the other side.

The script splits the PDF into individual pages. Here’s the part that builds the two lists. If the page count is odd, `pair_pages` keeps the last page out of both lists.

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

The rest of the script sends each list to the print queue with `lp` and handles the leftover page. I still have to turn the paper over, but I can finally forget the sequence 1, 3, 4, 2.
