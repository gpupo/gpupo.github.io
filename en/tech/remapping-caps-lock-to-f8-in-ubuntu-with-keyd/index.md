# Remapping Caps Lock to F8 in Ubuntu with keyd

Published: 2026-08-03
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/remapping-caps-lock-to-f8-in-ubuntu-with-keyd/
Language: en
Portuguese original: https://www.gpupo.com/posts/remapeando-caps-lock-para-f8-no-ubuntu/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Ubuntu, Linux, Wayland, keyd, Productivity

---

I barely used Caps Lock, but I still hit it by accident. I use **F8** often, so I set up Ubuntu to treat every press of Caps Lock as F8.

<figure class="editorial-photo">
  <img src="/assets/images/remapeando-caps-lock-para-f8-no-ubuntu/caps-lock.webp" alt="A finger presses a key on the left side of a keyboard." width="862" height="1150" loading="lazy" decoding="async">
  <figcaption>The Caps Lock key on a mechanical keyboard. Arlo Barnes / <a href="https://commons.wikimedia.org/wiki/File:Depressing_caps_lock.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>. Uncropped WebP copy.</figcaption>
</figure>

I tested this configuration on a **Dell Inspiron 15 3535**, with **Ubuntu 26.04**, **GNOME**, **Wayland** and the [`keyd`](https://github.com/rvaiya/keyd) `2.5.0-5` package.

## Why use keyd?

Remapping needs to work system-wide, not just in one application or within the graphical session. `keyd` operates at the input device level, before GNOME, Wayland and applications. Therefore, the same rule is applied in terminals, browsers, graphical applications and other sessions.

Traditional solutions like `xmodmap` rely on X11 and are not suitable for a modern Wayland-based session. GNOME Tweaks and `gsettings` allow you to disable or change some predefined Caps Lock behaviors, but they don't offer arbitrary remapping to F8 so directly.

## Installing keyd

In Ubuntu, installation is done through the package manager:

```bash
sudo apt update
sudo apt install keyd
```

## Creating the remap

The configuration file used by the service is `/etc/keyd/default.conf`:

```bash
sudoedit /etc/keyd/default.conf
```

Its content is:

```ini
[ids]
*

[main]
capslock = f8
```

The `*` rule applies to every keyboard the service recognizes, including external keyboards connected to the laptop.

## Activating the service

To enable the service at boot and start it immediately:

```bash
sudo systemctl enable --now keyd
```

Ubuntu packages the command under a different name. The service is still called `keyd.service`, but the administrative executable is installed as `keyd.rvaiya`, not simply `keyd` as it appears in some of the upstream project documentation.

After changing the file I reload the configuration with:

```bash
sudo keyd.rvaiya reload
```

## Validating the result

The status of the service can be consulted with:

```bash
systemctl is-active keyd
```

The expected result is:

```text
active
```

Then, simply press the physical Caps Lock key in an application that uses F8. In my case, the event produced was the F8 key, both in graphical applications and in the terminal.

When you need to investigate the input event in detail, `keyd` offers a monitor:

```bash
sudo keyd.rvaiya monitor
```

The service logs are available in the systemd journal:

```bash
sudo journalctl -u keyd -n 30 --no-pager
```

## Alternatives considered

### `xmodmap`

I didn't adopt `xmodmap` because it depends on X11. In a Wayland session, remapping may not work or may be restricted to specific components.

### GNOME Tweaks and `gsettings`

These options are useful for disabling Caps Lock or modifying predefined behaviors, but they are not the most direct alternative to converting the key to F8.

### Input Remapper

Input Remapper has a graphical interface and Wayland support. Still, for a single permanent rule, it adds more components and configuration than necessary. The `keyd` declarative file solves the case with just a few lines.

## What changes in daily use?

The result is a small change, but with a global effect:

- the original Caps Lock is no longer available;
- any connected keyboard is affected by the rule;
- the service starts automatically during boot;
- remapping works in Wayland and outside the graphical session;
- the configuration remains small, declarative and easy to keep under version control;
- no dependency on GNOME extensions or login scripts.

If you need Caps Lock to keep working on another keyboard, replace `*` with rules for the specific devices you want to remap.

## Reverting the change

To temporarily disable remapping and prevent the service from starting automatically:

```bash
sudo systemctl disable --now keyd
```

The next command deletes the entire file. If `/etc/keyd/default.conf` contains other rules, edit out just the Caps Lock mapping and reload the configuration. If this is the only mapping, you can delete the file and restart the service.

```bash
sudo rm -f /etc/keyd/default.conf
sudo systemctl restart keyd
```

To completely remove the package:

```bash
sudo systemctl disable --now keyd
sudo apt remove keyd
```

## Result

With `keyd` running, pressing **Caps Lock** consistently produced an **F8** event in Ubuntu, independently of the display server.

I ended up with a second F8 where I used to hit Caps Lock by accident.
