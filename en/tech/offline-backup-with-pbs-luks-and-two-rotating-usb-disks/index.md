# Offline backup with PBS, LUKS and two rotating USB disks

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
  <figcaption>A USB flash drive for comparison. My backup rotation uses external drives. Dmitry Makeev / <a href="https://commons.wikimedia.org/wiki/File:Kingston_Technology_DataTraveler_G4_USB_flash_drive_USB_3.0_32_Gb.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.en">CC BY-SA 4.0</a>. Uncropped WebP copy.</figcaption>
</figure>

To reduce this risk in my homelab, I am designing a strategy with Proxmox Backup Server (PBS), two encrypted external USB disks and a weekly rotation. The objective is simple: the disk receiving the backup is not connected after the job is finished.

This is a planned architecture, not a report of a restore already measured in production. The value of the design is in making clear the operations, the points of failure and the testing that still needs to be done.

## Solution design

Production continues on the Proxmox VE. PBS organizes the datastores and runs the checks. USB disks function as alternate destinations:

```text
                 backup semanal
Proxmox VE ─────────────────────────▶ PBS
                                      │
                                      ├── PBS_ROT_A (conectado)
                                      └── PBS_ROT_B (offline)

Depois do verify:
  desmontar → fechar LUKS → remover o disco
```

Each disk receives its own LUKS container and its own filesystem. PBS sees a mounted datastore; the operating system only sees the data while the disk is unlocked and connected.

The proposed stack is:

- Proxmox VE for production loads;
- Proxmox Backup Server for backups and checks;
- two external USB disks, identified as `PBS_ROT_A` and `PBS_ROT_B`;
- LUKS2/dm-crypt for encryption at rest;
- ext4 for the datastore filesystem;
- manual assembly or automation controlled by systemd.

## Why two rotating disks

A single offline disk creates a no-copy window when it is connected to receive the backup. With two disks, one can be on the server and the other stored elsewhere while the operation takes place.

| Week | Disk used in backup | Another album |
| --- | --- | --- |
| 1 | `PBS_ROT_A` | `PBS_ROT_B` offline |
| 2 | `PBS_ROT_B` | `PBS_ROT_A` offline |
| 3 | `PBS_ROT_A` | `PBS_ROT_B` offline |

Rotation does not automatically turn the backup into an offsite copy. If the two discs are in the same drawer, fire, theft or a physical error can still destroy them both. For a higher level of protection, I would move one of the disks to another location after each cycle or add a remote copy.

## Disk preparation needs to be destructive and explicit

The preparation flow is short:

1. identify the disk by the stable path in `/dev/disk/by-id`;
2. create a GPT table and a partition that occupies the disk;
3. apply LUKS2 to the partition;
4. open the container with a predictable name;
5. create the ext4 filesystem;
6. apply the disc label;
7. mount the filesystem in `/mnt/pbs-usb`;
8. create the PBS datastore within this mountpoint.

The most important point is not to use `/dev/sdb` or another name that may change when a second disk is connected. The identifier needs to be checked with `lsblk` and the contents of `/dev/disk/by-id` before any operation.

> [!warning] Preparation erases the disk
> `cryptsetup luksFormat`, `wipefs` and partition creation destroy the previous structure. I would run these commands only after checking the model, serial number, and full path of the device. An error at this step could erase the wrong disk.

After creation, the filesystem label helps with reading, but should not replace hardware identification. The device path and LUKS container name must be registered in the infrastructure inventory.

## The weekly cycle

The operating procedure I am considering is this:

```text
1. conectar o disco da semana
2. identificar o dispositivo
3. desbloquear o container LUKS
4. montar o filesystem
5. executar o backup no PBS
6. executar verify no datastore
7. testar um restore pequeno quando previsto no calendário
8. desmontar o filesystem
9. fechar o container LUKS
10. remover o disco e registrar a rotação
```

The backup only ends when the disk goes offline again. Leaving the USB mounted because `verify` has finished turns an offline copy into a volume permanently available to the host.

Future automation might call the PBS job and `verify`, but I would keep the physical connection, unlocking, and removal as conscious steps until the procedure is well tested. The simplicity here is a security feature, not a lack of automation.

## Verifying is not restoring

`verify` helps detect inconsistencies in the datastore, but it does not prove that a virtual machine starts or that an important file has returned to the expected state.

Therefore, the plan includes restore tests on two scales:

- restore a file to validate granular recovery;
- restore an LXC or a VM to validate operational recovery.

The initial goal is to be able to restore a critical VM in less than 15 minutes. This number is a project objective, not an already measured result. To turn it into evidence, I would record the backup size, transfer time, boot time, and which steps still require manual intervention.

The monthly checklist would look like this:

```text
[ ] backup executado
[ ] verify executado
[ ] restore de arquivo testado
[ ] restore de LXC ou VM testado
[ ] SMART dos discos verificado
[ ] rotação registrada
[ ] LUKS desbloqueado e fechado corretamente
[ ] recovery key acessível
```

## The recovery key is part of the backup

Encrypting the disk protects the data if the media is stolen, but it creates a new dependency: someone needs to be able to unlock it when the original server no longer exists.

I would keep the recovery key in at least two controlled ways, for example:

- a password manager;
- a physical copy kept in a safe place.

The key must not only exist on the PBS host. If the host and disks are lost in the same incident, the copy left on the server will not help with the restore.

It would also separate the unlock password from the credentials used by PBS. There are different layers: one protects the physical volume and the other controls the backup service.

## What does this architecture protect

The design reduces some specific risks:

- ransomware that reaches the host while the disk is stored offline;
- data exposure in case of disk theft, because the volume is encrypted;
- loss of all copies due to an isolated disk failure;
- restores that have never been tested, by turning restore into a monthly task.

It doesn't solve everything. Two disks in the same location remain vulnerable to fire, flood, simultaneous theft and operational error. Encryption also does not protect against loss of the recovery key. And a `verify` without restore does not guarantee that the recovered application will work.

## Next step: measure recovery

The next step is not to buy more storage. It's running a full cycle with non-critical data:

1. Prepare one of the disks using a stable handle;
2. create the datastore and perform a backup;
3. execute `verify`;
4. disassemble and close the LUKS;
5. disconnect the disk;
6. later reconnect, unlock and restore a test VM;
7. document time and manual decisions.

After this test, it becomes easier to decide whether the weekly rotation is sufficient, whether one of the disks should remain outside the home or whether a remote copy needs to enter the architecture.

## Conclusion

The principle of the strategy is to keep the backup destination disconnected by default and make restore a practiced operation, not a promise. PBS organizes copying and checking; LUKS reduces physical exposure; the two discs create rotation; the restore test shows whether the set really works.

For my context, I would start with this small, documented and auditable cycle. I would only increase automation after proving that I can recover a service without relying on memory or improvised commands.
