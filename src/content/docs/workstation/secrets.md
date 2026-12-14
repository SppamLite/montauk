---
title: Manage secrets with Fort
description: Create an encrypted SOPS file, edit its values, and keep the age key separate.
---

Work on your workstation. [Install Fort](../../server/fort/) first. Fort stores the values in an encrypted SOPS file. A private age key unlocks the file.

If you already have the encrypted file, [edit it](#edit-the-file). Do not create another key to open it. A new key cannot unlock an old file.

## Choose a directory

Keep one encrypted file per directory. Use a separate directory for each app and environment. The examples use `demo` for the app and `test` for the environment.

```sh
install -d -m 700 ~/.config/demo/test
cd ~/.config/demo/test
```

For local development, use the directory and filename from the app README instead. Keep real credentials and encrypted files out of public repositories.

## Create the encrypted file

Choose one of the following commands. Both create `test.sops.json` in the current directory.

### If you need a new key

Use the default SOPS key path on Linux. Do not overwrite an existing key file.

```sh
install -d -m 700 ~/.config/sops/age
fort init --file test.sops.json --save-key "$HOME/.config/sops/age/keys.txt"
```

Keep `keys.txt` private with mode `0600`. Back it up in a password manager, separate from the encrypted files. Never copy the key file to the server.

### If you already have a key

For a file with one age identity, use `age-keygen` from the [age package](https://github.com/FiloSottile/age). On Debian, install it with `sudo apt install age`.

```sh
recipient=$(age-keygen -y "$HOME/.config/sops/age/keys.txt") &&
  fort init --file test.sops.json --recipient "$recipient"
```

The recipient is the public key. This command does not change the private key.

## Edit the file

1. In the directory with the encrypted file, run `fort`.
2. Choose `Edit secrets`. Press `Ctrl+O` to open the private key file.
3. Press `Ctrl+N` to add a name and value. To edit an existing row, press `Enter`.
4. Use the exact names from the app README. Save with `Ctrl+S`.
5. Open the file again in Fort. Make sure that all required names appear.

For a linked database, keep the original application encryption keys. The age key unlocks the file, not the data in the database.

To apply a change, [restart the local command](../local/) or [deploy the encrypted file](../../deploy/app/#deploy-or-update). Restarting an existing container does not load new secrets.
