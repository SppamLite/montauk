---
title: Back up SQLite before an upgrade
description: Save a consistent SQLite database, its Compose file, and encrypted secrets together.
---

Use this procedure for one app with one SQLite database in a host directory. For extra databases or volumes, back up each one before you proceed. Use encrypted storage on both machines. The SQLite backup itself is not encrypted.

## Prepare the server

On Debian, run `sudo apt install sqlite3`. Use the regular account that runs the container. Replace the example names and paths with the values from the deployed Compose file:

```sh
container=demo-test
config="$HOME/.config/demo/test"
db="$HOME/.local/share/demo/test/app.sqlite"
```

The example uses `test.sops.json` in the configuration directory. If the filename differs, change it below. Make sure that the database path points to the host file, not the path inside the container.

## Stop writes and save a copy

Stop all processes that write to the database. For a single container, run:

```sh
podman stop "$container"
```

After it stops, run this block in the same terminal. It creates a new private directory for each backup. Do not use `cp` on a live SQLite database.

```sh
(
  set -e
  umask 077
  backup=$(mktemp -d "$HOME/demo-backup.XXXXXXXX")
  cd "$backup"
  cp "$config/compose.yaml" "$config/test.sops.json" .
  sqlite3 -readonly "$db" '.backup app.sqlite'
  sqlite3 -readonly app.sqlite 'PRAGMA integrity_check; PRAGMA foreign_key_check;'
  printf 'Backup directory: %s\n' "$backup"
)
```

Expect `ok` followed by the backup directory. If you see errors or extra rows, stop and investigate. Do not use that copy for an upgrade.

## Copy the backup off the server

On the workstation, open a directory on encrypted storage. Replace `server` with the SSH address and `BACKUP_PATH` with the full path from the last step:

```sh
scp -r server:BACKUP_PATH .
```

In the copied directory, run:

```sh
sqlite3 -readonly app.sqlite 'PRAGMA integrity_check; PRAGMA foreign_key_check;'
```

Expect only `ok`. Make sure that Fort can open the copied secrets. Keep the age key elsewhere.

For a routine backup, run `podman start "$container"` in the original server terminal. For an upgrade, [deploy the new version](../../deploy/app/#deploy-or-update). For a disk wipe, finish the [recovery checklist](../checklist/).
