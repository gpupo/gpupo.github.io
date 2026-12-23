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

Caps Lock no longer played a relevant role in my workflow and was still activated accidentally from time to time. The **F8** key, on the other hand, comes in handy quite often. The solution was simple: make any physical press of Caps Lock be interpreted by the system as F8.

<figure class="editorial-photo">
  <img src="/assets/images/remapeando-caps-lock-para-f8-no-ubuntu/caps-lock.webp" alt="A finger presses a key on the left side of a keyboard." width="862" height="1150" loading="lazy" decoding="async">
  <figcaption>The Caps Lock key on a mechanical keyboard. Arlo Barnes / <a href="https://commons.wikimedia.org/wiki/File:Depressing_caps_lock.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>. Uncropped WebP copy.</figcaption>
</figure>

This post records the configuration that I applied and validated on a **Dell Inspiron 15 3535**, with **Ubuntu 26.04**, **GNOME**, **Wayland** and the [`keyd`](https://github.com/rvaiya/keyd) `2.5.0-5` package.

## Why use keyd?

Remapping needs to work system-wide, not just in one application or within the graphics session. `keyd` operates at the input device level, before GNOME, Wayland and applications. Therefore, the same rule is applied in terminals, browsers, graphical applications and other sessions.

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

The `*` identifier causes the configuration to be applied to all keyboards recognized by the service. Thus, the rule is not limited to the notebook's internal keyboard: it also applies to external keyboards connected to the computer.

## Activating the service

To enable the service at boot and start it immediately:

```bash
sudo systemctl enable --now keyd
```

There is a particularity in the version packaged by Ubuntu. The service is still called `keyd.service`, but the administrative executable is installed as `keyd.rvaiya`, not simply `keyd` as it appears in some of the upstream project documentation.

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

When you need to investigate the input event in detail, the `keyd` offers a monitor:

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
- remapping works in Wayland and outside the graphics session;
- the configuration remains small, declarative and versionable;
- no dependency on GNOME extensions or login scripts.

This coverage is precisely the main advantage of `keyd`, but it also requires attention: if another keyboard needs to maintain the original Caps Lock behavior, the `*` identifier must be replaced with specific rules for the desired devices.

## Reverting the change

To temporarily disable remapping and prevent the service from starting automatically:

```bash
sudo systemctl disable --now keyd
```

To remove just the configuration and restart the service:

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

`keyd` solved the problem without depending on the graphics server. After activation, the **Caps Lock** physical key started to permanently produce the event corresponding to the **F8** key in Ubuntu.

For this type of tuning, a small configuration at the right level of the input stack ends up being more reliable than a solution tied to the desktop environment. And in this case, it also turned a nearly useless key into a shortcut I actually use.
