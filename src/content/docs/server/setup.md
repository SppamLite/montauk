---
title: Start with a fresh server
description: Install Debian stable, set up private access, and run Podman without root.
---

Run this once per server. The commands use Debian stable on `amd64`. On another Linux distribution, use the [Cockpit package guide](https://cockpit-project.org/running.html) and the equivalent packages.

## Install Debian

If you plan to reuse a disk, finish the [backup checklist](../../recovery/checklist/) first. The installer can erase the disk.

1. Download the [Debian installer](https://www.debian.org/distrib/) on your workstation. Write the image to a spare USB drive.
2. Boot the server from the USB drive. Select the target disk by model and size.
3. For a dedicated disk, choose guided partitioning with encrypted LVM. Make sure that encryption covers home directories, container storage, and swap.
4. Create a regular account with `sudo` access. In the software selection, keep the standard system utilities. Cockpit does not need a desktop.
5. Restart the server. Test the disk unlock and sign in at the console.

Keep the recovery information off the server. If the disk needs a passphrase at boot, plan how to enter it after a power cut.

## Set up private access

At the server console, run `sudo apt update` and `sudo apt upgrade`. Restrict SSH (TCP 22) and Cockpit (TCP 9090) to trusted devices before you install them. Debian can start services during installation.

If you use Tailscale, follow the [Debian instructions](https://tailscale.com/download/linux/debian). Run `sudo tailscale up` and approve the server. Limit access in your Tailscale policy and host firewall. Tailscale alone does not block other network interfaces.

On the server, install the tools:

```sh
sudo apt install openssh-server cockpit cockpit-podman podman uidmap passt dbus-user-session pipx curl ca-certificates
sudo systemctl enable --now ssh.service cockpit.socket
ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub
```

The last command prints the SSH host key fingerprint. Keep it for the next step.

## Test the SSH login

In this handbook, `server` means your SSH address. Replace it with `your-user@your-host` or an SSH alias. Use the same account for Cockpit, Podman, and Fort.

On your workstation, use an existing SSH key. If you need a new key, run `ssh-keygen -t ed25519`. Do not overwrite an existing key.

If the server accepts a first login by password, run these commands on the workstation:

```sh
ssh-copy-id server
ssh server
```

Otherwise, add the workstation public key to `~/.ssh/authorized_keys` at the server console. Run `ssh server` on the workstation.

Before you accept the host key, compare the fingerprint with the console output. After a reinstall, a saved fingerprint can differ. Resolve the mismatch at the console before replacing the saved entry.

## Set up rootless Podman

Rootless Podman runs containers under your regular account. In the SSH session, make sure that both files list an ID range for your user:

```sh
grep -F "$USER:" /etc/subuid /etc/subgid
```

If either range is missing, follow the [rootless Podman guide](https://github.com/containers/podman/blob/main/docs/tutorials/rootless_tutorial.md). Otherwise, run:

```sh
podman --remote=false info --format '{{.Host.Security.Rootless}} {{.Version.Version}}'
systemctl --user enable --now podman.socket
sudo loginctl enable-linger "$USER"
loginctl show-user "$USER" -p Linger
```

Expect `true` and Podman 5 or later, then `Linger=yes`. The socket lets Cockpit see your containers. Lingering keeps user services active after logout. It does not guarantee [startup after a reboot](../../deploy/diagnose/#the-app-stops-after-a-reboot).

## Open Cockpit

From a trusted workstation, open `https://your-host:9090`. Use the host address without the SSH username. Make sure that the certificate belongs to your server before you sign in.

Open `Podman containers` as the same regular user. An empty list is normal on a fresh server. Next, [install Fort](../fort/).
