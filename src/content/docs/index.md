---
title: Engineering handbook
description: Set up a Linux server, deploy apps with Podman and Fort, and restore data after a disk wipe.
tableOfContents: false
pagination: false
---

Montauk covers the steps that stay the same across projects. Keep the image, ports, data paths, and required secrets in each app’s README.

## Start with a fresh server

If you plan to erase a disk, [save and test your backups first](./recovery/checklist/).

1. [Set up Debian, SSH, Cockpit, and Podman](./server/setup/).
2. [Install Fort and its Compose provider](./server/fort/).
3. [Create the encrypted file](./workstation/secrets/) or [restore an existing app](./recovery/restore/).
4. For a new app, [deploy it](./deploy/app/).

## On a running server

| Task | Guide |
| --- | --- |
| Change an image, Compose file, or secret | [Deploy or update](./deploy/app/#deploy-or-update) |
| Open a dashboard without exposing its port | [Start an SSH tunnel](./deploy/tunnel/) |
| Find out why an app stopped | [Troubleshoot a container](./deploy/diagnose/) |
| Save a database before an upgrade | [Back up SQLite](./recovery/backup/) |

## On your workstation

Use [Fort to edit secrets](./workstation/secrets/#edit-the-file). To run the app without a container, [pass the secrets to a local command](./workstation/local/).
