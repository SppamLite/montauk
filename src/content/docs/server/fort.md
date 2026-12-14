---
title: Install Fort
description: Install the Fort binary on a Linux workstation or server and select the right Compose provider.
---

[Fort Hamilton](https://github.com/SppamLite/fort-hamilton) encrypts secrets on the workstation and passes them to Podman on the server. These commands use [Fort v0.3.0-rc.1](https://github.com/SppamLite/fort-hamilton/releases/tag/v0.3.0-rc.1) on Linux `amd64`. If an app needs another release, use its version requirements instead.

## Install the binary on both machines

Run `uname -m` on each machine. Continue only if it prints `x86_64`. Install `curl` and `ca-certificates` first. Run the following as your regular user:

```sh
(
  set -e
  download=$(mktemp -d)
  cd "$download"
  release=https://github.com/SppamLite/fort-hamilton/releases/download/v0.3.0-rc.1
  curl -fLO "$release/fort-linux-amd64.tar.gz"
  curl -fLO "$release/SHA256SUMS"
  awk '$2 == "fort-linux-amd64.tar.gz"' SHA256SUMS | sha256sum --strict -c -
  tar -xzf fort-linux-amd64.tar.gz
  install -Dm755 fort "$HOME/.local/bin/fort"
)
```

Expect `fort-linux-amd64.tar.gz: OK`. If the checksum fails, stop. Do not install that archive.

```sh
export PATH="$HOME/.local/bin:$PATH"
fort --version
```

Expect `fort (v0.3.0-rc.1)`. Test `fort --version` in a new login. If the shell cannot find Fort, add the `export` line to `~/.profile` and sign in again.

On the workstation, you can now [manage secrets](../../workstation/secrets/). Fort includes SOPS and age. You do not need Podman to edit secrets.

## Install Compose on the server only

Fort uses `podman-compose` to start services. This release requires exactly `1.6.0`. In the server terminal, use `pipx` to install it for the same user who runs Podman:

```sh
pipx install 'podman-compose==1.6.0'
command -v podman-compose
podman-compose --version
systemctl --user is-active podman.socket
```

Expect the executable under `~/.local/bin`, Compose `1.6.0`, and an `active` socket. The Podman version is separate. If the server already has the required Compose version, skip the installation.

For a new app, [deploy the first version](../../deploy/app/). After a disk wipe, [restore the saved version](../../recovery/restore/) first.
