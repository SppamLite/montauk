---
title: Restore an app from a backup
description: Restore a SQLite database and its matching configuration before starting the saved image.
---

Start with the image, database, and encrypted secrets from the same [backup](../backup/). A newer database can be incompatible with an older app. Keep the original application keys.

After a disk wipe, [set up the server](../../server/setup/) and [install Fort](../../server/fort/) first. For an existing server, stop every process that uses the database.

## Prepare empty directories

The example restores `demo` in the `test` environment. Use the original paths and account from the old server. If either directory exists, preserve its contents elsewhere first. Never mix a restored database with old SQLite journal files.

On the server, create empty directories:

```sh
install -d -m 700 ~/.config/demo/test ~/.local/share/demo/test
```

## Restore the files

From the backup directory on the workstation, replace `server` with your SSH address. If the original names differ, restore the files under their original names:

```sh
scp compose.yaml test.sops.json server:.config/demo/test/
scp app.sqlite server:.local/share/demo/test/
```

On the server, restrict access and read the saved image reference:

```sh
chmod 600 ~/.local/share/demo/test/app.sqlite
cd ~/.config/demo/test && chmod 600 test.sops.json
grep 'image:' compose.yaml
```

Restore any other data mounts before launch. For each missing image, [sign in to the registry](../../deploy/app/#pull-an-image) if necessary. Run `podman pull` with the exact saved reference. Do not substitute the latest release.

## Start the saved version

1. Make sure that the old instance cannot start another job against the same live account.
2. On the server, run `cd ~/.config/demo/test && fort up`.
3. Review the files and secrets. Approve the plan and unlock the file at the prompt.
4. In Cockpit, make sure that the container runs without startup errors.
5. [Open the app](../../deploy/tunnel/) and look for a record that you know was in the backup.

If the app opens with empty data, stop it. Compare the host mount and database filename with the saved configuration. Keep the original backup until you test the restored app.
