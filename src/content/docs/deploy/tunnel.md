---
title: Open a private app over SSH
description: Forward a local browser port to a server port without exposing the app to the network.
---

An SSH tunnel forwards traffic through an encrypted connection. The app can stay on the server’s `127.0.0.1` address. You do not need to open its port in the firewall.

## Find the server port

On the server, replace `demo-test` with the container name:

```sh
podman port demo-test
```

For example, `3000/tcp -> 127.0.0.1:8080` means the server port is `8080`. The container port is `3000`. Use the server port in the tunnel.

If a private app publishes on `0.0.0.0` or `[::]`, restrict its Compose port mapping before you continue. A tunnel does not hide an existing public port.

## Start the tunnel

On the workstation, replace `server` with your SSH address. Use an unused local port, such as `3300`. Replace `8080` with the server port:

```sh
ssh -o ExitOnForwardFailure=yes -N -L 127.0.0.1:3300:127.0.0.1:8080 server
```

Leave the terminal open. For an HTTP app, open [http://localhost:3300](http://localhost:3300). If the local port is busy, change `3300` in both the command and browser address.

For separate environments, use separate browser profiles. Cookies on `localhost` can cross ports. To close the tunnel, press `Ctrl+C` in the terminal.
