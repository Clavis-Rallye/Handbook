---
title: Encryption at rest
---

# Encryption at rest

The standalone server keeps all data on the disk of the host: the database, the Object Storage, the logs, `.env` and the backups. An encrypted volume protects them against a copy of that disk. Such a copy can be a snapshot, an image at the provider or a disk that leaves the data center.

On the running server the volume does not protect them. There it is open, and every process with the rights reads the data in plain text.

## The layout

Every file of the installation lies on one encrypted volume. It needs no second disk, so it works on any virtual server. The layout was tested on Debian 13 with Docker Engine 29.

Set up the volume on a fresh host, before Docker writes its first file.

1. **A LUKS2 container file.** Create a file of the size you need, for example `/var/lib/clavis-data.luks` with mode 0600. Format it with `cryptsetup luksFormat --type luks2`. Open it, make an ext4 file system on it and mount it at `/srv/clavis-data`.
2. **Docker and containerd on the volume.** Stop both services. Set `data-root` in `/etc/docker/daemon.json` to `/srv/clavis-data/docker`, and `root` in `/etc/containerd/config.toml` to `/srv/clavis-data/containerd`.
3. **Nothing left on the plain disk.** Remove `/var/lib/docker` and `/var/lib/containerd`. On a fresh host they hold no data yet.
4. **No start without the volume.** Give `docker.service` and `containerd.service` a systemd drop-in each, with `ConditionPathIsMountPoint=/srv/clavis-data`. Without the mounted volume, neither service starts, so neither writes to the plain disk. Then start containerd and Docker.
5. **The checkout on the volume.** Clone the repository into a folder on the volume, for example `/srv/clavis-data/clavis`. Make `/opt/clavis` a symbolic link to it. `.env` and `backups/` are then on the volume, and every command of the install guide stays as it is.

The Compose file needs no change. `docker info` then shows `Docker Root Dir: /srv/clavis-data/docker`.

:::warning Both Docker and containerd go on the volume
Docker 29 keeps images and container layers in the store of containerd. A volume for the `data-root` of Docker alone leaves the container layers on the plain disk.
:::

## After a restart

**An encrypted server must be unlocked after every restart before it serves.** Until then the site stays down, and nothing answers on ports 80 and 443. Docker and containerd do not start, and `/srv/clavis-data` is an empty folder. This holds for every restart, also for one that the host does on its own, for example after a kernel update.

The operator of the server chooses how the volume unlocks. Choose a secure automatic way, or plan every restart with a person at hand. A key on the same disk protects nothing.

A person unlocks the volume with the passphrase:

```bash
cryptsetup open /var/lib/clavis-data.luks clavis-data      # asks for the passphrase
mount /dev/mapper/clavis-data /srv/clavis-data
systemctl start containerd docker
```

The containers start again by their restart policy. On the test server, the health check answered 20 seconds after the unlock.

## Example: a key service unlocks the volume

The project tested one automatic way. A second machine runs a key service, and the server fetches its key there at boot. The key service is Tang, and the server uses Clevis. The test ran on Debian 13 with the packages `tang`, `clevis` and `clevis-luks` of Debian. The way also worked on Ubuntu 24.04 with `clevis-luks` 20.

1. **The key service.** Install `tang` on the second machine. Its socket unit `tangd.socket` listens on port 80 by default. A systemd drop-in with `ListenStream` sets another port.
2. **Only the server may ask.** Admit only the public address of the server to the key service. A firewall rule does that, or an access list of a proxy in front of the key service.
3. **The binding.** Install `clevis` and `clevis-luks` on the server. Then bind the volume to the key service. The command reads the passphrase on standard input and adds a second keyslot. The passphrase stays valid.

   ```bash
   clevis luks bind -y -d /var/lib/clavis-data.luks -k - tang '{"url":"<url of the key service>"}'
   ```

   Clevis may print the warning "keyslot operation could fail as it requires more than available memory". The binding works anyway.
4. **The unlock at boot.** A systemd unit runs after the network is online and before containerd and Docker. It runs `clevis luks unlock -d /var/lib/clavis-data.luks -n clavis-data`, mounts the volume and lets containerd and Docker start. The tested unit has these properties:
   - It checks `/dev/mapper/clavis-data` after each try and does not trust the exit status of Clevis.
   - It limits each try with `timeout`, because Clevis has no time limit for its request.
   - It tries again for as long as the volume is locked, with `Restart=on-failure`.
   - After a late unlock it starts containerd and Docker itself. Their start at boot was skipped while the volume was locked.
   - It has an `[Install]` section. `Before=` alone only orders units that start anyway.

On the Debian test server, the unlock without a passphrase took 5 seconds, together with the start of containerd and Docker. In a rehearsal on Ubuntu 24.04, the app answered again 48 seconds after a reboot. Nobody was involved.

**What the way protects.** A copy of the disk that boots at another address gets no key, so its volume stays locked. In the rehearsal the key service answered 403 to a server whose address it did not admit. That server stayed locked after a reboot.

**What the way does not protect.** It does not protect against anyone who can boot a copy at the address of the server. Root on the running server reads the data, with or without the key service.

**While the key service does not answer**, the volume stays locked, and the passphrase still unlocks it. In the rehearsal the key service admitted the address again, and the unit unlocked the volume 17 seconds later, with no reboot. To lock a server from afar, take its address out of the rule. The server is locked from its next restart.

:::warning Keep the passphrase
Keep the passphrase in a password manager, apart from the server. It is the way in when the key service fails or goes away.
:::

:::danger Backups outside the volume
A backup that you copy to another system leaves the volume. Protect that copy on its own, for example with a backup tool that encrypts.
:::
