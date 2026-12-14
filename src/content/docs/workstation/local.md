---
title: Run an app locally
description: Pass encrypted development values to a local process without a plaintext environment file.
---

Use this procedure for apps that read environment variables. You do not need a container. Use test credentials, a separate local database, and test destinations for outgoing requests.

## Prepare the workstation

1. Install the runtime and dependencies from the app README.
2. Install the [SOPS command-line tool](https://github.com/getsops/sops/releases). Run `sops --version` in a new terminal.
3. [Create the local encrypted file](../secrets/) with Fort. Use the filename that the app expects.

Fort includes its own copy of SOPS. Local scripts that call `sops exec-env` need the separate command-line tool.

## Start the process

If the project already wraps its start command in `sops exec-env`, run that script directly. Do not wrap it again.

Otherwise, start in the project root. This example uses `secrets/test.sops.json` and an npm app. Replace both with the file and command for your project:

```sh
sops exec-env secrets/test.sops.json 'npm run dev'
```

SOPS passes decrypted values to the child process. Do not print its environment. Before you import data, make sure that the app uses the test environment.

After a change to the encrypted file, stop the process and run the command again.
