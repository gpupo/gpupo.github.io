# How I automated two Windows 11 25H2 installations with Ventoy

Published: 2026-08-05
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/how-i-automated-two-windows-11-25h2-installations-with-ventoy/
Language: en
Portuguese original: https://www.gpupo.com/artigos/windows-11-25h2-automatizado-com-ventoy/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-12-07
Tags: Windows, Ventoy, Automation, Hardware, Installation

---

I needed to prepare two installations of Windows 11 25H2 for the same pendrive: one in Brazilian Portuguese, with an ABNT2 keyboard, and another in United States English, with a US keyboard.

I also wanted to reduce the decisions made during installation. The computer should only create a local user, apply the correct language and region, configure the keyboard and avoid the mandatory step of creating a Microsoft account. The goal was not to create a custom ISO for distribution. It was making an installation repeatable that I would probably have to redo.

The final solution used the intact official images, Ventoy and two `autounattend.xml` files automatically selected according to the chosen ISO.

## The problem wasn't just burning an ISO

Writing an image to the pendrive is simple. The work starts when there are two variants and each one needs a different configuration.

I wanted the ISO choice to also determine:

- the installation language;
- the keyboard layout;
- the region of the system;
- the local user created at the first start;
- automatic installer steps.

Doing this manually with each installation would increase the chance of choosing the wrong XML or forgetting a step. Embedding the XML directly into each ISO seemed like a way to make the artifact complete, but it created another problem: I would have to rebuild and validate installation media that already worked.

## The attempt with `xorriso` did not preserve the image

My first attempt was to create new ISOs with the built-in automated installation file using `xorriso`.

The process failed because the official Windows 11 25H2 images use El Torito boot frameworks that were not correctly preserved in the rebuild. The resulting ISO was no longer a reliable artifact for booting.

This error changed the decision. Instead of insisting on modifying the ISO, I started separating the original media from the accompanying configuration.

## The decision: keep the official ISO and move automation to Ventoy

Ventoy was already responsible for the USB stick's boot menu. The `auto_install` plugin allowed you to associate each ISO with a response file without changing the original content of the image.

<figure class="editorial-photo">
  <a href="https://commons.wikimedia.org/wiki/File:Ventoy-1.0.png">
    <img src="/assets/images/referencias-wikipedia/ventoy-menu.png" alt="Ventoy 1.0.54 menu with a list of ISO images and one of them selected for boot." width="1024" height="768" loading="lazy" decoding="async">
  </a>
  <figcaption>History menu for Ventoy 1.0.54, 2021. The capture illustrates the selection of ISOs; does not show the USB stick or the Windows 11 images used in this report. Author: Fedkad. <a href="https://commons.wikimedia.org/wiki/File:Ventoy-1.0.png">Wikimedia Commons</a>, <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPLv3</a>. Optimized copy.</figcaption>
</figure>

The configuration was divided into three parts:

1. the official ISOs, maintained without changes;
2. a `ventoy.json`, which makes the association between image and template;
3. two `autounattend.xml` files, one for each language and keyboard.

This separation made the experiment easier to understand and reverse. If a configuration was wrong, I could fix the XML without rebuilding the ISO.

## The structure of the pendrive

The final structure looked like this:

```text
Ventoy/
├── ISO/
│   └── Windows/
│       ├── Win11_25H2_BrazilianPortuguese_x64_v2.iso
│       └── Win11_25H2_English_x64_v2.iso
└── ventoy/
    ├── ventoy.json
    └── scripts/
        ├── autounattend-25H2-en-US-Admin.xml
        └── autounattend-25H2-pt-BR-Admin.xml
```

The mapping was explicit:

| Selected image | Response file |
| --- | --- |
| Windows 11 25H2 in Portuguese | `autounattend-25H2-pt-BR-Admin.xml` |
| Windows 11 25H2 in English | `autounattend-25H2-en-US-Admin.xml` |

[`ventoy.json`](https://www.ventoy.net/en/plugin_autoinstall.html) contained both associations:

```json
{
  "auto_install": [
    {
      "image": "/ISO/Windows/Win11_25H2_BrazilianPortuguese_x64_v2.iso",
      "template": "/ventoy/scripts/autounattend-25H2-pt-BR-Admin.xml",
      "autosel": 1
    },
    {
      "image": "/ISO/Windows/Win11_25H2_English_x64_v2.iso",
      "template": "/ventoy/scripts/autounattend-25H2-en-US-Admin.xml",
      "autosel": 1
    }
  ]
}
```

When selecting an image from the Ventoy menu, the corresponding file was applied by the installer.

## What has become automated

The `autounattend.xml` files have been adjusted for the context of this machine:

- create only the local user `Admin`;
- remove the user that was in the previous configuration;
- make the first login automatically;
- apply language and region;
- choose ABNT2 for installation in Portuguese;
- choose US keyboard for English installation;
- avoid mandatory creation of a Microsoft account during this flow.

The goal was to automate the initial path, not to turn XML into a universal policy for any computer. Username, language, drivers, and installer steps depend on the machine and media version.

> [!warning] Lab Setup
> The installation used a simple initial credential to allow first access. On a real-use machine, I would replace this credential immediately, remove automatic login, and avoid leaving a reusable password inside the XML or on the USB stick.

## What I validated before removing the pendrive

Validation was done in two stages.

First, I checked that Ventoy showed both images and that each selection pointed to the expected XML. Then I ran the installations and confirmed language, keyboard, local user and first login.

Before removing the pendrive, I ran:

```bash
sync
```

The command forces the writing of data still kept in cache. On media used to reinstall systems, this last step is small, but it avoids removing the device before the system has finished writing files.

## What this experience taught

The first lesson was to avoid editing complex artifacts when there is an external configuration layer. The official ISO already carried a valid boot structure. Modifying it increased the risk without solving a problem that the Ventoy was able to address from the outside.

The second was to separate content from behavior:

- the ISO contains the installer;
- Ventoy chooses the image;
- `ventoy.json` defines the association;
- `autounattend.xml` describes installation decisions.

This division also facilitates diagnosis. If the boot fails, I look at the ISO or the Ventoy. If the installer chooses the wrong language or keyboard, I look at the XML. If the applied file is not what I expected, I look at the mapping.

Finally, installation automation does not eliminate security decisions. It just makes them easier to repeat. A local account, automatic login, and initial credential may be useful in a test environment, but they need to be removed or replaced before handing over the machine for everyday use.

## What would I do in a next version

I would add three checks to the process:

1. calculate and record the hash of the ISOs before copying them;
2. keep a versioned copy of the XMLs and `ventoy.json` off the pendrive;
3. Test each language, keyboard, and hardware combination on a clean machine before using the media in production.

I would also document which steps are specific to Windows 11 25H2. Response files depend on the media version and may require revision when the installer changes.

## Conclusion

The result was a pendrive with two automated installations of Windows 11 25H2, without rebuilding the official ISOs. The most important part was not commanding Ventoy, but the decision to keep each responsibility in the right place.

When the original media already works, I would start looking for a way to couple automation to the boot process. I would only modify the ISO after confirming that the external layer does not fit the case.
