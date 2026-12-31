# Why I still use Thunderbird in 2026 — and why I installed it without Snap

Published: 2026-08-12
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/why-i-still-use-thunderbird-in-2026-and-why-i-installed-it-without-snap/
Language: en
Portuguese original: https://www.gpupo.com/posts/thunderbird-sem-snap-ubuntu-2026/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Thunderbird, Ubuntu, Linux, E-mail, Free Software

---

When I published the email capture from Marvin about an upgrade of my homelab, my friend Eduardo didn't comment on Langfuse, Nomad or the restored backup. He noticed the program in which the message was open and asked me, ironically, why I was still using Thunderbird in 2026.

For him, an email client installed on his computer was already out of everyday use. For me, the question produced an immediate memory: In 1999, I helped people set up Outlook Express accounts. Incoming server, outgoing server, username, password and, when something didn't work, the certainty that the problem could be at any of these steps.

<figure class="editorial-photo">
  <img src="/assets/images/langfuse-upgrade-4-4-0-email.png" alt="Email from Marvin open in Thunderbird" width="764" height="578" loading="lazy" decoding="async">
  <figcaption>Screenshot of Marvin’s email about the Langfuse 4.4.0 upgrade in Thunderbird.</figcaption>
</figure>

It was this capture that caught Eduardo's attention. The interface may suggest an old habit, but my use is current: today I maintain **five email accounts** in Thunderbird, including one linked to homelab. They work well and stay in the same environment, without forcing me to treat each provider as a different application or tab.

What has changed since 1999 is not just the program. Back then, setting up a client was almost a condition for using email. In 2026, it's a choice. I continue to make this choice because it best addresses the set of accounts I actually have.

## An email client looks old until the fifth account appears

For those who work with a single account within a well-integrated ecosystem, webmail may be sufficient. This is a different situation than mine.

The five accounts represent different contexts. The homelab account, for example, receives operational communications such as the Marvin report. Other accounts serve personal and professional relationships. Thunderbird does not eliminate this separation, but it allows you to cross it without changing applications, sessions or browsing models.

The five accounts are configured, used daily, and give me no practical reason to abandon the client.

There is also a curious inversion in Eduardo's question. Thunderbird seems out of date because it keeps visible the idea that email is a protocol that can be accessed by a client chosen by the user. Many current services try to make the app seem inseparable from the account. In my case, the possibility of bringing together different providers continues to be an advantage.

## “No Snap” is an installation decision, not a crusade

My Ubuntu offers Thunderbird via the Snap route. More precisely, in Ubuntu 26.04 the `thunderbird` package available through APT is a transitional package that installs Snap, as shown in the [official Ubuntu package catalog](https://packages.ubuntu.com/search?keywords=thunderbird&searchon=names&suite=resolute).

I wanted another border for this installation:

- use the official version of Thunderbird;
- keep the application files within my user directory;
- do not add a global installation to `/opt` or `/usr`;
- do not introduce another package format in this case;
- use the interface in American English;
- be able to remove or replace the program without changing system packages.

These requirements led me to the official file distributed by Mozilla and a local installation at `~/.local`.

Mozilla itself documents more than one path to Linux. On Debian and Ubuntu, the current recommendation is to use the DEB repository maintained by Mozilla. The documentation also describes manual installation within the user account, including for those who prefer to keep the program outside of global directories. This second alternative better corresponds to the limits I established for this machine. Current options and procedures are in the official guide [Install Thunderbird on Linux](https://support.mozilla.org/en-US/kb/installing-thunderbird-linux).

The alternatives are not equivalent; each transfers responsibilities to a different place:

| Method | What simplifies | What does it require of me |
| --- | --- | --- |
| Ubuntu Snap | integration and update through the Snap ecosystem | accept the Snap runtime and packaging model |
| Mozilla DEB Repository | installation and update by APT | add and trust a repository external to Ubuntu |
| Flatpak | distribution independent of Ubuntu version | also maintain the Flatpak runtime and permissions |
| Official file on user | control of location, channel and language | integrate the application and monitor its updates |

For most people, a package system-managed option tends to require less maintenance. Local installation is not a shortcut to avoid responsibility; it shifts that responsibility to me.

## The installation I use

I registered this decision on July 29, 2026. The program is located at:

```text
~/.local/opt/thunderbird
```

The command available on my `PATH` is a symbolic link:

```text
~/.local/bin/thunderbird
  → ~/.local/opt/thunderbird/thunderbird
```

Before installation, I closed Thunderbird. To repeat the procedure, it is prudent to also keep a current backup of the profile: the commands below replace the application, they do not protect account data. Next, I downloaded the 64-bit Linux version, in American English, via the official Mozilla redirector:

```bash
download_dir="$(mktemp -d)"
thunderbird_archive="$download_dir/thunderbird.tar.xz"

curl --fail --location \
  "https://download.mozilla.org/?product=thunderbird-latest-SSL&os=linux64&lang=en-US" \
  --output "$thunderbird_archive"

tar --extract \
  --file "$thunderbird_archive" \
  --directory "$download_dir"

mkdir -p \
  "$HOME/.local/opt" \
  "$HOME/.local/bin" \
  "$HOME/.local/share/applications"
```

Since there was already an installation on the target, I moved the previous directory instead of deleting it immediately. The date suffix allows you to confirm the new version before discarding the previous one:

```bash
previous_install="$HOME/.local/opt/thunderbird.previous-$(date +%Y%m%d-%H%M%S)"

if [ -e "$HOME/.local/opt/thunderbird" ]; then
  mv "$HOME/.local/opt/thunderbird" "$previous_install"
fi

mv "$download_dir/thunderbird" "$HOME/.local/opt/thunderbird"

ln -sfn \
  "$HOME/.local/opt/thunderbird/thunderbird" \
  "$HOME/.local/bin/thunderbird"
```

This precaution only protects files from the previous installation. It does not replace a profile backup.

## Integrating with the desktop

An extracted folder does not create the expected integration in GNOME on its own. So that Thunderbird appears in the menu and can handle `mailto:` links, I created `~/.local/share/applications/thunderbird-local.desktop`:

```bash
cat > "$HOME/.local/share/applications/thunderbird-local.desktop" <<EOF
[Desktop Entry]
Name=Thunderbird
Comment=Email and calendar client
Exec=$HOME/.local/opt/thunderbird/thunderbird %u
Icon=$HOME/.local/opt/thunderbird/chrome/icons/default/default128.png
Terminal=false
Type=Application
Categories=Network;Email;
MimeType=x-scheme-handler/mailto;
StartupNotify=true
StartupWMClass=thunderbird
EOF

update-desktop-database \
  "$HOME/.local/share/applications" 2>/dev/null || true
```

After that, I confirmed the launch through the system menu and the operation of the five accounts. The result observed was an installation restricted to the user, with the official version and the `en-US` interface, without depending on Snap.

At the time of reviewing this article, on August 10, 2026, the installation file `application.ini` recorded Thunderbird `153.0.1`, with build `20260728090639`. These numbers identify the observed result; They are not a recommendation to pin this version after there is an update.

## Program and profile are not the same thing

Thunderbird keeps user data in a separate profile from application files. Mozilla uses this separation also in its procedure for moving data between computers: the program can be reinstalled while messages, settings and other data remain in the profile directory. The procedure and its conditions are documented in [Move Thunderbird data to a new computer](https://support.mozilla.org/en-US/kb/moving-thunderbird-data-to-a-new-computer).

This architecture makes the installation on `~/.local/opt` simpler to replace, but does not make the data invulnerable. A version change can convert profile structures, extensions can lose compatibility, and a copy error remains a copy error. Before switching channels, migrating the installation, or making a major update, the profile still needs to be backed up.

## What about updates?

This is the main cost of my choice. Ubuntu does not manage this copy and a `apt upgrade` does not replace it.

According to Thunderbird documentation, manual installations check for updates by default and can apply them from the program itself. The project recommendation is to keep this mechanism enabled to receive security fixes. The configuration is in **Settings → General → Thunderbird Updates**, as described in the [Managing Thunderbird Updates](https://support.mozilla.org/en-US/kb/managing-thunderbird-updates) guide.

If the internal update fails, the fallback procedure is to download a new copy and replace the application directory, preserving a previous version until validation. This path is more work than leaving everything to a package manager. I accepted this cost when I chose to keep the installation within my account.

I can use five accounts on Thunderbird and maintain an official, local, reversible installation without Snap. That is the result I needed within the conditions I chose.

## From Outlook Express to Marvin email

In 1999, helping someone with Outlook Express meant making email accessible on a computer. In 2026, no one needs to install Thunderbird to open an inbox. Webmail and mobile apps solved this a long time ago.

Still, having options remains valuable. Eduardo found the Thunderbird strange because it is no longer part of his daily life. I keep using it because it's part of mine: there are five different accounts, providers and contexts combined into one client that works well.

The email capture from Marvin ended up showing two stories. The most obvious one was about how I operate my homelab. The other was in the framing of the message: After more than two decades, I still prefer my email accounts to adapt to my chosen client, rather than the other way around.
