---
title: Before a disk wipe
description: Save the files and access details you need to rebuild the server without the original disk.
---

Do not erase the disk until you can restore each app from another device. An image contains the app, not its database. A backup on the same disk will disappear with the disk.

## List what runs on the server

Run these commands under each account that operates containers:

```sh
podman ps -a
podman volume ls
systemctl --user list-unit-files --state=enabled
```

For each app, review its deployed Compose file. Record the host paths, named volumes, image references, ports, and startup policy. Store the list privately. `podman volume ls` does not list host directories that you mount directly.

## Save a copy off the server

- Save the deployed `compose.yaml` and its encrypted SOPS file together. Record the original directory and Linux account.
- [Back up SQLite](../backup/) and any other persistent data. For other databases, follow their own backup procedures.
- Make sure that you can still pull the exact image. If you cannot, save a copy before the wipe.
- Save your SSH public keys, private network access rules, and disk recovery information. Keep the private age key separate from the backups.
- Make sure that you can access the password manager, private network, and container registry without the old server.

## Test the recovery copy

1. On another machine, open the copied SOPS file in Fort. Make sure that the required names appear.
2. Restore a copy of each database to a separate directory. Test its integrity and inspect a known record locally.
3. Make sure that external jobs cannot run from a second copy of the app. Do not run two copies against a live account.
4. Before the final backup, stop writes to the app. Keep it stopped until the move is complete.

After the wipe, [set up the server](../../server/setup/) and [restore each app](../restore/).
