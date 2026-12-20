---
title: Verschlüsselung im Ruhezustand
---

# Verschlüsselung im Ruhezustand

Der Standalone-Server legt alle Daten auf die Festplatte des Hosts: die Datenbank, den Object Storage, die Logs, die `.env` und die Backups. Ein verschlüsseltes Volume schützt sie, wenn jemand eine Kopie dieser Festplatte bekommt. Das kann ein Snapshot sein, ein Image beim Anbieter oder eine Festplatte, die das Rechenzentrum verlässt.

Auf dem laufenden Server schützt das Volume nicht. Dort ist es geöffnet, und jeder Prozess mit Rechten liest die Daten im Klartext.

## Der Aufbau

Alle Dateien der Installation liegen auf einem verschlüsselten Volume. Es braucht keine zweite Festplatte und passt deshalb auf jeden virtuellen Server. Getestet ist der Aufbau auf Debian 13 mit Docker Engine 29.

Richte das Volume auf einem frischen Host ein, bevor Docker die erste Datei schreibt.

1. **Eine LUKS2-Containerdatei.** Lege eine Datei in der Größe an, die du brauchst, zum Beispiel `/var/lib/clavis-data.luks` mit den Rechten 0600. Formatiere sie mit `cryptsetup luksFormat --type luks2`. Öffne sie, lege ein ext4-Dateisystem an und hänge es unter `/srv/clavis-data` ein.
2. **Docker und containerd auf dem Volume.** Halte beide Services an. Setze `data-root` in `/etc/docker/daemon.json` auf `/srv/clavis-data/docker` und `root` in `/etc/containerd/config.toml` auf `/srv/clavis-data/containerd`.
3. **Nichts bleibt auf der unverschlüsselten Festplatte.** Lösche `/var/lib/docker` und `/var/lib/containerd`. Auf einem frischen Host liegen dort noch keine Daten.
4. **Kein Start ohne das Volume.** Gib `docker.service` und `containerd.service` je ein systemd-Drop-in mit `ConditionPathIsMountPoint=/srv/clavis-data`. Ohne das eingehängte Volume startet keiner der beiden Services, und keiner schreibt auf die unverschlüsselte Festplatte. Starte dann containerd und Docker.
5. **Der Checkout auf dem Volume.** Klone das Repository in einen Ordner auf dem Volume, zum Beispiel `/srv/clavis-data/clavis`. Mach `/opt/clavis` zu einem symbolischen Link darauf. Die `.env` und `backups/` liegen dann auf dem Volume, und jeder Befehl der Installationsanleitung bleibt gleich.

Die Compose-Datei braucht keine Änderung. `docker info` zeigt danach `Docker Root Dir: /srv/clavis-data/docker`.

:::warning Docker und containerd gehören beide auf das Volume
Docker 29 legt Images und die Schichten der Container im Speicher von containerd ab. Ein Volume nur für das `data-root` von Docker ließe die Schichten der Container auf der unverschlüsselten Festplatte.
:::

## Nach einem Neustart

**Ein verschlüsselter Server muss nach jedem Neustart aufgeschlossen werden, bevor er die Seite ausliefert.** Bis dahin bleibt die Seite weg, und auf den Ports 80 und 443 antwortet nichts. Docker und containerd starten nicht, und `/srv/clavis-data` ist ein leerer Ordner. Das gilt für jeden Neustart, auch für einen, den der Host selbst macht, etwa nach einem Kernel-Update.

Der Betreiber des Servers wählt, wie das Volume aufgeschlossen wird. Wähle einen sicheren automatischen Weg, oder plane jeden Neustart mit einem Menschen, der bereitsteht. Ein Schlüssel auf derselben Festplatte schützt nichts.

Ein Mensch schließt das Volume mit der Passphrase auf:

```bash
cryptsetup open /var/lib/clavis-data.luks clavis-data      # fragt nach der Passphrase
mount /dev/mapper/clavis-data /srv/clavis-data
systemctl start containerd docker
```

Die Container starten durch ihre Restart-Policy von selbst. Auf dem Testserver antwortete der Health-Check 20 Sekunden nach dem Aufschließen.

## Beispiel: Ein Schlüsselserver schließt das Volume auf

Das Projekt hat einen automatischen Weg getestet. Eine zweite Maschine betreibt einen Schlüsselserver, und der Server holt seinen Schlüssel dort beim Start ab. Der Schlüsselserver ist Tang, und auf dem Server läuft Clevis. Der Test lief auf Debian 13 mit den Debian-Paketen `tang`, `clevis` und `clevis-luks`. Der Weg funktionierte auch auf Ubuntu 24.04 mit `clevis-luks` 20.

1. **Der Schlüsselserver.** Installiere `tang` auf der zweiten Maschine. Seine Socket-Unit `tangd.socket` lauscht standardmäßig auf Port 80. Ein systemd-Drop-in mit `ListenStream` setzt einen anderen Port.
2. **Nur der Server darf fragen.** Lass zum Schlüsselserver nur die öffentliche Adresse des Servers zu. Das leistet eine Firewall-Regel oder eine Access-Liste eines Proxys vor dem Schlüsselserver.
3. **Die Bindung.** Installiere `clevis` und `clevis-luks` auf dem Server. Binde dann das Volume an den Schlüsselserver. Der Befehl liest die Passphrase von der Standardeingabe und legt einen zweiten Keyslot an. Die Passphrase bleibt gültig.

   ```bash
   clevis luks bind -y -d /var/lib/clavis-data.luks -k - tang '{"url":"<URL des Schlüsselservers>"}'
   ```

   Clevis gibt vielleicht die Warnung „keyslot operation could fail as it requires more than available memory“ aus. Die Bindung funktioniert trotzdem.
4. **Das Aufschließen beim Start.** Eine systemd-Unit läuft nach dem Start des Netzes und vor containerd und Docker. Sie ruft `clevis luks unlock -d /var/lib/clavis-data.luks -n clavis-data` auf, hängt das Volume ein und lässt containerd und Docker starten. Die getestete Unit hat diese Eigenschaften:
   - Sie prüft nach jedem Versuch `/dev/mapper/clavis-data` und verlässt sich nicht auf den Exit-Status von Clevis.
   - Sie begrenzt jeden Versuch mit `timeout`, weil Clevis für seinen Request kein Zeitlimit hat.
   - Sie versucht es erneut, solange das Volume verschlossen ist, mit `Restart=on-failure`.
   - Nach einem späten Aufschließen startet sie containerd und Docker selbst. Deren Start beim Booten fiel aus, solange das Volume verschlossen war.
   - Sie hat einen Abschnitt `[Install]`. `Before=` allein ordnet nur Units, die ohnehin starten.

Auf dem Debian-Testserver dauerte das Aufschließen ohne Passphrase 5 Sekunden, zusammen mit dem Start von containerd und Docker. Bei einem Probelauf auf Ubuntu 24.04 antwortete die App 48 Sekunden nach einem Neustart wieder. Dabei griff niemand ein.

**Was der Weg schützt.** Eine Kopie der Festplatte, die unter einer anderen Adresse startet, bekommt keinen Schlüssel. Ihr Volume bleibt verschlossen. Im Probelauf ließ der Schlüsselserver die Adresse eines Servers nicht zu und antwortete ihm mit 403. Dieser Server blieb nach einem Neustart verschlossen.

**Was der Weg nicht schützt.** Er schützt nicht vor jemandem, der eine Kopie unter der Adresse des Servers starten kann. Root auf dem laufenden Server liest die Daten, mit oder ohne Schlüsselserver.

**Solange der Schlüsselserver nicht antwortet**, bleibt das Volume verschlossen, und die Passphrase schließt es weiterhin auf. Im Probelauf ließ der Schlüsselserver die Adresse wieder zu, und 17 Sekunden später schloss die Unit das Volume auf, ohne Neustart. Um einen Server aus der Ferne zu sperren, nimm seine Adresse aus der Regel. Der Server bleibt dann ab seinem nächsten Neustart verschlossen.

:::warning Die Passphrase aufbewahren
Bewahre die Passphrase in einem Passwort-Manager auf, getrennt vom Server. Sie ist der Weg hinein, wenn der Schlüsselserver ausfällt oder wegfällt.
:::

:::danger Backups außerhalb des Volumes
Ein Backup, das du auf ein anderes System kopierst, verlässt das Volume. Schütze diese Kopie selbst, zum Beispiel mit einem Backup-Werkzeug, das verschlüsselt.
:::
