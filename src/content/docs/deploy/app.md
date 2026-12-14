---
title: Deploy or update an app
description: Copy the files that changed, run Fort on the server, and test the app in Cockpit.
---

For an update, copy only what changed. For a new server, finish [server setup](../../server/setup/) and [install Fort](../../server/fort/) first.

The examples use `server` for your SSH address, `demo` for the app, and `test` for the environment. Use the actual paths from your app README. Keep the server path stable. Fort uses it to identify the deployment.

| Change | What to do |
| --- | --- |
| Compose only | [Copy Compose and run Fort](#deploy-or-update). |
| A secret | [Edit the file](../../workstation/secrets/#edit-the-file), copy it, and run Fort. |
| A new version | [Pull the image](#pull-an-image), back up the app, and deploy the new Compose file. |
| No change | Restart the same container in Cockpit. You do not need the age key. |

## First deploy only

1. On the server, create the configuration and data directories as your regular user:

   ```sh
   install -d -m 700 ~/.config/demo/test ~/.local/share/demo/test
   ```

2. On your workstation, [prepare the secrets](../../workstation/secrets/) in `~/.config/demo/test/`. Put a private copy of the app’s `compose.yaml` beside `test.sops.json`.
3. Review the image, ports, data mounts, and [Fort secret mappings](https://github.com/SppamLite/fort-hamilton/blob/v0.3.0-rc.1/docs/compose-secrets.md). A private web app can publish a port on `127.0.0.1` for an [SSH tunnel](../tunnel/).
4. If the app already has data, [restore it](../../recovery/restore/) before the first start. Otherwise, pull the image below.

## Pull an image

Fort does not download images. For each new image, use the full reference from the app release. A digest after `@sha256:` identifies one exact image.

1. On the workstation, set `image:` in the private Compose file to that reference.
2. For a private GitHub package, run `podman login ghcr.io` on the server. Enter your GitHub username and a classic token with `read:packages`. Your account needs access to the package.
3. On the server, replace `IMAGE` with the same reference. Run this as the user who runs Fort:

   ```sh
   podman pull IMAGE
   ```

4. For an upgrade, [back up the current version](../../recovery/backup/) before you replace the server files.

## Deploy or update

On the workstation, run both copy commands for a first deploy. For an update, use only the command for the file that changed.

For Compose or image changes:

```sh
scp ~/.config/demo/test/compose.yaml server:.config/demo/test/
```

For secret changes:

```sh
scp ~/.config/demo/test/test.sops.json server:.config/demo/test/
```

On the server, use the Cockpit terminal or an interactive SSH session:

```sh
cd ~/.config/demo/test && fort up
```

1. Review the project path, image, and selected secrets. If the plan matches your changes, approve it with `y`.
2. Paste the private age key only at the unlock prompt. Do not save it on the server.
3. In Cockpit, open `Podman containers`. Make sure that the container runs. If the app defines a health test, wait for `Healthy`.
4. [Open the app](../tunnel/) and test a normal operation. If the app does not respond, [read the logs](../diagnose/).

Fort starts containers but does not test the app. Podman stores runtime secrets without encryption in the default file store. Keep that store on encrypted storage.
