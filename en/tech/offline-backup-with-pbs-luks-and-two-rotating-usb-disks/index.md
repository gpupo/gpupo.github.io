# My plan for offline backups with PBS, LUKS and two USB drives

Published: 2026-08-06
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/offline-backup-with-pbs-luks-and-two-rotating-usb-disks/
Language: en
Portuguese original: https://www.gpupo.com/artigos/backup-offline-pbs-usb-rotativo/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Backup, Proxmox, Homelab, Security, LUKS

---

A backup that remains connected to the server remains exposed to the same incident that brings down production. If ransomware gains access to the host, it can reach the backup destination as well. If the disk breaks along with the server, the local copy does not solve the problem.

<figure class="editorial-photo">
  <img src="/assets/images/backup-offline-pbs-usb-rotativo/pendrive-kingston.webp" alt="A white and silver USB stick with a red loop rests on a pale surface." width="1500" height="756" loading="lazy" decoding="async">
  <figcaption>A USB flash drive for comparison. I plan to rotate external drives. Dmitry Makeev / <a href="https://commons.wikimedia.org/wiki/File:Kingston_Technology_DataTraveler_G4_USB_flash_drive_USB_3.0_32_Gb.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.en">CC BY-SA 4.0</a>. Uncropped WebP copy.</figcaption>
</figure>

To reduce this risk in my homelab, I am designing a strategy with Proxmox Backup Server (PBS), two encrypted external USB disks and a weekly rotation. The objective is simple: the disk receiving the backup is not connected after the job is finished.

I still need to test whether I can restore a critical VM in under 15 minutes. That’s the target I’m designing for.

## Solution design

Production continues on Proxmox VE. PBS organizes the datastores and runs the checks. USB disks function as alternate destinations:

```text
                 weekly backup
Proxmox VE ─────────────────────────▶ PBS
                                      │
                                      ├── PBS_ROT_A (connected)
                                      └── PBS_ROT_B (offline)

After verify:
  unmount → close LUKS → remove the drive
```

Each disk receives its own LUKS container and its own filesystem. PBS sees a mounted datastore; the operating system only sees the data while the disk is unlocked and connected.

The proposed stack is:

- Proxmox VE for production workloads;
- Proxmox Backup Server for backups and checks;
- two external USB disks, identified as `PBS_ROT_A` and `PBS_ROT_B`;
- LUKS2/dm-crypt for encryption at rest;
- ext4 for the datastore filesystem;
- manual mounting or automation controlled by systemd.

## Why two rotating disks

With just one drive, I’d have no offline copy while that drive was connected for backup. With two disks, one can be on the server and the other stored elsewhere while the operation takes place.

| Week | Disk used in backup | Other drive |
| --- | --- | --- |
| 1 | `PBS_ROT_A` | `PBS_ROT_B` offline |
| 2 | `PBS_ROT_B` | `PBS_ROT_A` offline |
| 3 | `PBS_ROT_A` | `PBS_ROT_B` offline |

Rotation does not automatically turn the backup into an offsite copy. If the two drives are in the same drawer, fire, theft or a physical error can still destroy them both. For a higher level of protection, I would move one of the disks to another location after each cycle or add a remote copy.

## Check the target before preparing the drive

> **Preparation erases the disk**
>
> `cryptsetup luksFormat`, `wipefs` and partition creation destroy the previous structure. I would run these commands only after checking the model, serial number, and full path of the device. An error at this step could erase the wrong disk.

Before partitioning, I’d check the model, serial number and path under `/dev/disk/by-id` against `lsblk`. A name like `/dev/sdb` can change when another drive is connected.

1. identify the disk by the stable path in `/dev/disk/by-id`;
2. create a GPT table and a partition that occupies the disk;
3. apply LUKS2 to the partition;
4. open the container with a predictable name;
5. create the ext4 filesystem;
6. apply the filesystem label;
7. mount the filesystem in `/mnt/pbs-usb`;
8. create the PBS datastore within this mountpoint.

After creation, the filesystem label helps with reading, but should not replace hardware identification. The device path and LUKS container name must be registered in the infrastructure inventory.

## The weekly cycle

The operating procedure I am considering is this:

```text
1. connect this week’s drive
2. identify the device
3. unlock the LUKS container
4. mount the filesystem
5. run the backup in PBS
6. run verify on the datastore
7. test a small restore when scheduled
8. unmount the filesystem
9. close the LUKS container
10. remove the drive and log the rotation
```

For a manually mounted volume, I’d put the datastore in [offline maintenance mode](https://pbs.proxmox.com/docs/maintenance.html) and wait for active tasks to finish before unmounting it. For a [removable datastore managed by PBS](https://pbs.proxmox.com/docs/storage.html), I’d use the PBS unmount option. If that fails, I’d leave the drive connected until I resolve the problem.

The backup only ends when the disk goes offline again. Leaving the USB mounted because `verify` has finished turns an offline copy into a volume permanently available to the host.

Future automation might call the PBS job and `verify`, but I would keep the physical connection, unlocking, and removal as conscious steps until the procedure is well tested. The simplicity here is a security feature, not a lack of automation.

## Verifying is not restoring

`verify` helps detect inconsistencies in the datastore, but it does not prove that a virtual machine starts or that an important file has returned to the expected state.

Therefore, the plan includes restore tests on two scales:

- restore a file to validate granular recovery;
- restore an LXC or a VM to validate operational recovery.

To check whether I can meet the 15-minute target, I’d record the backup size, transfer time, boot time, and which steps still require manual intervention.

The monthly checklist would look like this:

```text
[ ] backup completed
[ ] verify completed
[ ] file restore tested
[ ] LXC or VM restore tested
[ ] SMART status checked on both drives
[ ] rotation logged
[ ] LUKS container unlocked and closed successfully
[ ] recovery key accessible
```

## The recovery key is part of the backup

Encrypting the disk protects the data if the media is stolen, but it creates a new dependency: someone needs to be able to unlock it when the original server no longer exists.

I would keep the recovery key in at least two controlled ways, for example:

- a password manager;
- a physical copy kept in a safe place.

If I lose the PBS host, I’ll need to unlock the drive on another machine. Keeping the only copy of the key on that host would defeat the purpose.

I’d also keep the unlock password from the credentials used by PBS. There are different layers: one protects the physical volume and the other controls the backup service.

## What this design would protect

The design reduces some specific risks:

- ransomware that reaches the host while the disk is stored offline;
- data exposure in case of disk theft, because the volume is encrypted;
- loss of all copies due to an isolated disk failure;
- restores that have never been tested, by turning restore into a monthly task.

It doesn't solve everything. Two disks in the same location remain vulnerable to fire, flood, simultaneous theft and operational error. Encryption also does not protect against loss of the recovery key. And a `verify` without restore does not guarantee that the recovered application will work.

## Next step: measure recovery

The next step is not to buy more storage. It's running a full cycle with non-critical data:

1. identify the drive by its stable device path before preparing it;
2. create the datastore and perform a backup;
3. execute `verify`;
4. confirm that the filesystem is unmounted and close the LUKS mapping;
5. disconnect the disk;
6. later reconnect, unlock and restore a test VM;
7. document time and manual decisions.

After this test, it becomes easier to decide whether the weekly rotation is sufficient, whether one of the disks should remain outside the home or whether a remote copy needs to enter the architecture.

I’d automate more steps only after I could recover the service by following the written procedure without improvising commands.
