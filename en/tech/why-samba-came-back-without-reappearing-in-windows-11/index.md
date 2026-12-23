# Why Samba came back without reappearing in Windows 11

Published: 2026-08-18
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/why-samba-came-back-without-reappearing-in-windows-11/
Language: en
Portuguese original: https://www.gpupo.com/posts/samba-funciona-mas-desaparece-windows-explorer/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Samba, Windows 11, Ansible, Homelab, Diagnosis, WS-Discovery

---

Six Windows shortcuts pointed to shares that appeared to have disappeared:

<figure class="editorial-photo">
  <img src="/assets/images/samba-funciona-mas-desaparece-windows-explorer/ethernet-switch.webp" alt="Two rows of network ports span the front panel of a device." width="868" height="178" loading="lazy" decoding="async">
  <figcaption>An Ethernet switch. Geek2003 / <a href="https://commons.wikimedia.org/wiki/File:2550T-PWR-Front.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Uncropped WebP copy.</figcaption>
</figure>

```text
\\192.168.0.140\common-shared
\\192.168.0.140\inbox-empresa
\\192.168.0.140\inbox-geral
\\192.168.0.140\inbox-pessoal
\\192.168.0.140\public-shared
\\192.168.0.140\work-shared
```

The SMB ports responded, but Explorer did not show the directories. After direct access returned, a second strangeness emerged: the server was still missing in **Network** on Windows 11.

The two symptoms seemed part of the same fault. The diagnosis showed two independent causes:

- a Unix permission on the parent directory blocked one of the guest accesses;
- Samba did not publish the server through the mechanism used by modern Explorer.

The difference matters because each layer requires its own test. An open port 445 does not demonstrate that the share accepts a certain identity. A share accessible via UNC path also does not demonstrate that the server will be discovered on the **Network** screen.

## What I needed to distinguish

The server was an LXC with Debian 13 on Proxmox, available at `192.168.0.140`. Samba, managed by Ansible, offered six areas:

| Share | Politics |
|---|---|
| `inbox-geral` | private, reading and writing by `gpupo` |
| `inbox-empresa` | private, reading and writing by `gpupo` |
| `inbox-pessoal` | private, reading and writing by `gpupo` |
| `work-shared` | written by `gpupo` and the group `sambashare` |
| `common-shared` | guest reading and authenticated writing |
| `public-shared` | reading and writing guest |

The client used in the diagnosis was `node6`, a Windows 11 on `192.168.0.56`.

Before changing the configuration, I asked three questions:

```text
TCP 445 responde?
        ↓
o share aceita a identidade usada?
        ↓
o servidor é descoberto pelo Explorer?
```

This sequence ended up being more useful than treating “Samba doesn't work” as a single state.

## The port responded, but guest access failed

I started with the server, without restarting services:

```bash
systemctl is-active smbd nmbd
testparm -s
ss -lntp | grep -E ':139|:445'
smbstatus --shares
```

The result weakened the general failure hypothesis:

- `smbd` and `nmbd` were active;
- `testparm` loaded the configuration without errors;
- the six shares appeared in the effective configuration;
- there was an open connection on `common-shared`.

The host had started shortly before, which explained part of the unavailability seen minutes before. It did not, however, explain why guest access to `common-shared` still received `STATUS_ACCESS_DENIED`.

I tested the six paths through the SMB protocol with the credential kept outside the repository. They all worked authentically. As a guest, the result was different:

```text
public-shared: OK
common-shared: STATUS_ACCESS_DENIED
inbox-geral:   STATUS_ACCESS_DENIED (esperado)
```

If `public-shared` accepted guests, a generic explanation like “Windows blocks anonymous access” did not cover what I observed. The difference was in the paths or effective identity used by each share.

## The problematic permission was one level higher

The configuration of `common-shared` seemed consistent with the policy:

```ini
[common-shared]
   path = /data/common-shared
   browseable = yes
   read only = yes
   guest ok = yes
   write list = gpupo
```

The directory itself also did not indicate blocking:

```text
drwxr-xr-x gpupo:gpupo /data/common-shared
```

The detail appeared when I inspected all the path components:

```bash
namei -l /data/common-shared
```

```text
drwxr-xr-x root:root   /
drwx------ gpupo:gpupo data
drwxr-xr-x gpupo:gpupo common-shared
```

The directory `/data` was at `0700`. When Samba mapped an unknown user to the guest account `nobody`, that account was unable to traverse the parent directory. The log recorded the same identity and the same failure:

```text
vfs_ChDir(/data/common-shared) failed: Permission denied
Current token: uid=65534, gid=65534
```

This behavior corresponds to path resolution in Linux: each intermediate component needs to grant search permission, represented by the execute bit in directories. Without it, the resolution ends with `EACCES`, even though the final directory has more open permissions. The distinction between reading and searching is described in [`path_resolution(7)`](https://man7.org/linux/man-pages/man7/path_resolution.7.html).

`public-shared` hid the problem because your configuration used `force user = gpupo`. The operation ended up being carried out with an identity that could go through `/data`. The two shares accepted guests in Samba, but arrived at the file system with different identities.

## `0711` opened the traverse, not the listing

My fix was to change only the root `/data` to `0711`:

```yaml
- name: Garantir raiz de dados atravessavel pelos acessos guest
  ansible.builtin.file:
    path: /data
    state: directory
    owner: gpupo
    group: gpupo
    mode: "0711"
```

The execute bit allows traversing the directory when the name of the next component is known. As the guest account was not read at the root, it is still unable to list the contents of `/data`.

Specific permissions remained on the final directories:

```text
/data                       0711
/data/inbox-geral           0700
/data/inbox-empresa         0700
/data/inbox-pessoal         0700
/data/work-shared           2770
/data/common-shared         0755
/data/public-shared         0777
```

This does not make `0711` a universal recommendation for all root shares. The decision made sense here because the names published by Samba are known, private directories remain closed and the policy of each share remains explicit. ACLs, forced identities, or other path organization may require a different boundary.

## The playbook needed to prove more than the configuration

During the diagnosis I found a flaw in the automation process itself. The playbook tried to use `smbclient`, but it did not install the package. Validation also happened before the configuration was published and before services were guaranteed to be active.

I reordered the flow to:

1. install `samba`, `samba-common`, `smbclient` and then `wsdd2`;
2. create users, groups and directories;
3. validate the template before replacing `smb.conf`;
4. guarantee active services;
5. apply pendant handlers;
6. list the six shares with authentication;
7. list `common-shared` and `public-shared` as guest.

The template now uses the validation offered by the [`ansible.builtin.template`](https://docs.ansible.com/projects/ansible/latest/collections/ansible/builtin/template_module.html) module:

```yaml
- name: Deploy Samba smb.conf configuration
  ansible.builtin.template:
    src: "/../templates/services/samba.conf.j2"
    dest: /etc/samba/smb.conf
    owner: root
    group: root
    mode: "0644"
    validate: testparm -s %s
  notify: Restart Samba services
```


After the fix, a second run ended like this:

```text
samba-server: ok=15 changed=0 failed=0
```

At this point I had evidence for the second question: the shares accepted the expected identities. I still hadn't answered why the server didn't appear in **Network**.

## UNC access and discovery are different capabilities

In `node6` the direct path worked:

```powershell
Test-Path '\\192.168.0.140\common-shared'
```

```text
True
```

Even so, the server did not appear in **File Explorer → Network**.

[Microsoft documentation](https://learn.microsoft.com/en-us/windows-server/storage/file-server/troubleshoot/smbv1-not-installed-by-default-in-windows) explains the historical separation: the old Computer Browser service depended on SMB1 and, without it, Explorer no longer lists computers using the legacy method of browsing via NetBIOS datagrams. Windows 11 does not install SMB1 client or server by default, and Microsoft recommends not reinstalling the protocol because of its security issues.

[Samba FAQ](https://wiki.samba.org/index.php/FAQ#Why_does_Windows_Network_Neighborhood_not_show_Samba_server(s)?) describes the practical consequence: with SMB2 or SMB3, the resource can still be opened directly by name or IP, while network discovery uses WSD and LLMNR. It was exactly the division observed in `node6`.

My configuration kept `min protocol = SMB2`. Reactivating SMB1 to recover the **Network** screen would have changed the sharing protocol to fix a publishing issue.

## The server started responding via WS-Discovery

In Debian 13 used in LXC, `apt-cache` did not present a candidate for `wsdd`, but offered `wsdd2` in version `1.8.7+dfsg-1.2`. [`wsdd2` packaged by Debian](https://packages.debian.org/stable/wsdd2) is described as a WSD daemon that advertises shares and responds to Probes from Windows clients. The package also implements multicast resolution over LLMNR.

I added the package and service to the Samba playbook:

```yaml
- name: Install Samba packages
  ansible.builtin.apt:
    name:
      - samba
      - samba-common
      - smbclient
      - wsdd2
    state: present

- name: Ensure Samba services are enabled and started
  ansible.builtin.service:
    name: ""
    state: started
    enabled: true
  loop:
    - smbd
    - nmbd
    - wsdd2
```

After deployment, I observed the daemon in UDP and TCP 3702, used in metadata discovery and exchange, and in UDP and TCP 5355 for LLMNR. The announced name was `SAMBA-SERVER`, in the workgroup `WORKGROUP`.

`nmbd` remained active for compatibility and NetBIOS names. The test result, however, did not depend on reactivating legacy browsing.

## I also normalized the Windows side

On the client I found this state:

```text
Rede "Cogumelo": Public
fdPHost:             Running / Manual
FDResPub:            Stopped / Manual
```

As this was a reliable home network, I created a playbook dedicated to `node6` that:

- changes only active network profiles to `Private`;
- keeps `fdPHost` and `FDResPub` automatic and active;
- only enables the private rules of the **Network Discovery** native group;
- confirms that `common-shared` remains accessible.

The services were declared as follows:

```yaml
- name: Garantir servicos de descoberta ativos
  ansible.windows.win_service:
    name: ""
    start_mode: auto
    state: started
  loop:
    - fdPHost
    - FDResPub
```

The rules were selected by group and profile, without opening doors to the public profile:

```powershell
Get-NetFirewallRule -DisplayGroup 'Network Discovery' |
  Where-Object {
    $_.Profile.ToString() -match 'Private' -and
    $_.Enabled -ne 'True'
  } |
  Enable-NetFirewallRule
```

Microsoft's guidance for diagnosing WSD applications includes checking the **Network Discovery** firewall exception and the discovery and metadata exchange ports. This is the limit I used for the rules, as per the [adapter and firewall configuration](https://learn.microsoft.com/en-us/windows/win32/wsdapi/inspecting-adapter-and-firewall-settings) documentation.

The second run of the Windows playbook was also clean:

```text
node6: ok=4 changed=0 failed=0
```

I didn't isolate each customer change into separate experiments. Therefore, the result does not demonstrate that changing the profile, starting the two services and enabling the rules were individually necessary for this server to appear. What I validated was the desired end state and the complete WSD traffic in that state.

## The Explorer interface was not my main test

An SSH session on Windows does not perfectly replicate the namespace, cache, and refresh cycle of the Explorer graphical session. Instead of treating the **Network** screen as the only evidence, I validated the protocol steps:

1. `node6` sent a multicast Probe to `239.255.255.250:3702`;
2. `wsdd2` received the Probe;
3. `node6` received `ProbeMatches` from `192.168.0.140`;
4. `SAMBA-SERVER` resolved to `192.168.0.140` by LLMNR;
5. the client reached TCP 3702 to obtain the WSD metadata;
6. `\\SAMBA-SERVER\common-shared` opened and listed the contents.

The flow is compatible with the Microsoft published specification: the client sends a multicast Probe and the discovered service returns a Probe Match. The sequence is described in the [dynamic discovery by WS-Discovery](https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-netod/a0315263-20cf-4401-95f0-1a16c942e245) scenario.

The test summary looked like this:

```text
wsd-server=192.168.0.140
probe-match=True
resolved-address=192.168.0.140
tcp445=True
wsd-tcp3702=True
share-by-name=True
```

This test proves more than a capture of the interface: the server responded to the protocol, the name resolved, the necessary ports were reachable and the share opened with the announced name.

## Two false paths were also part of the diagnosis

My first manual Probe was rejected by `wsdd2` as `Unsupported query`. The XML was semantically equivalent to what I expected and other devices responded, but I had used namespace aliases like `a:` and `d:`. The `wsdd2` parser expected the conventional prefixes `wsa:` and `wsd:`. When I repeated the envelope with these prefixes, Samba immediately responded with `ProbeMatches`.

I do not generalize this result to XML or to every WS-Discovery implementation. An incompatibility was observed in this parser, in this version, during a manual test.

I also investigated the Proxmox bridge and firewall because an auxiliary listener did not appear to receive multicast. The debug of `wsdd2` itself showed that the `node6` Probe arrived normally. I ruled out the possibility of blocking virtualization without changing the firewall.

## The state I can sustain

At the end of maintenance:

- the six shares worked with authentication;
- `common-shared` and `public-shared` worked as guests;
- `SAMBA-SERVER` responded to Probes WS-Discovery;
- `node6` resolved the name and opened the share without using the IP;
- Windows was in a private profile, with the services and discovery rules declared by the playbook;
- both playbooks repeated with `changed=0`;
- the operational configuration was registered on the homelab Wiki.

In this environment, “working Samba” needed to be divided into availability, authorization and discovery. For a similar occurrence, I would start with the same limits: I would test TCP 445, then each share with the relevant identity, and only then the WSD Probe. This order reduces the chance of changing the firewall or reactivating a legacy protocol to correct a permission that was in `/data`.

*Environment validated on August 18, 2026: Debian 13 on LXC/Proxmox, Samba 4.22.10, wsdd2 1.8.7, Windows 11 and Ansible Core 2.21.1.*
