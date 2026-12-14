---
title: Troubleshoot a container
description: Find failures in Fort, Podman, Cockpit, and startup after a reboot.
---

On the server, sign in as the user who ran `fort up`. Do not use `sudo` for Podman. Root has a separate container store.

## The app does not start

In Cockpit, open `Podman containers` and select the container logs. For the same information in a terminal, replace `demo-test` with your container name:

```sh
podman ps -a
podman logs --tail 50 demo-test
podman port demo-test
```

Do not publish logs that contain private values. If a database migration fails, keep the app stopped. Preserve the data before you attempt a [restore](../../recovery/restore/).

| Symptom | Next step |
| --- | --- |
| Fort cannot select a file | Keep `compose.yaml` and exactly one SOPS file in the launch directory. |
| Fort rejects Compose | Run `command -v podman-compose` and `podman-compose --version`. Compare them with the [Fort requirements](../../server/fort/). |
| The image is missing | [Pull the exact reference](../app/#pull-an-image) as the user who runs Fort. |
| Cockpit shows no containers | Compare `id -un` in both terminals. Run `systemctl --user status podman.socket`. |
| The app still uses the old secret | Copy the new encrypted file and run `fort up`. A restart reuses the old value. |
| The browser cannot connect | Compare `podman port` with the destination of your [SSH tunnel](../tunnel/). |

## The app stops after logout

Run `loginctl show-user "$USER" -p Linger` on the server. If it reports `Linger=no`, run `sudo loginctl enable-linger "$USER"` as the regular user. Sign out of SSH and Cockpit. Sign back in and inspect the container uptime.

## The app stops after a reboot

A container restart is not a host reboot test. First, make sure that the server booted and the disk unlocked. Then inspect the user service:

```sh
systemctl --user cat podman-restart.service
systemctl --user is-enabled podman-restart.service
```

Compare the `ExecStart` filter with the project restart policy. For example, [Podman 5.4.2](https://github.com/containers/podman/blob/v5.4.2/contrib/systemd/system/podman-restart.service.in) selects `always`, not `unless-stopped`.

If the service matches your policy, review which other containers it affects before enabling it:

```sh
systemctl --user enable podman-restart.service
```

If the policy does not match, start the existing container in Cockpit. Choose the boot policy for that project before you change it. Test a planned reboot with console access and make sure that the app opens afterward.
