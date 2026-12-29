# Security policy

This repository publishes the static Ontarchon website. Its security scope includes browser scripts, bundled dependencies, build inputs, release automation and the deployed pages.

## Report a concern privately

1. Open the repository's [Security tab](https://github.com/Endeavoury/Ontarchon-public/security). If **Report a vulnerability** is available, use it to contact the maintainers privately.
2. If private reporting is unavailable, use a private contact listed on the [owner's profile](https://github.com/Endeavoury). If no channel is listed, request a private contact in a public issue without describing the vulnerability.
3. Include the affected URL or file, release tag or commit, observed impact and a minimal description of how you encountered it. Remove credentials, tokens and personal data.

Keep sensitive details out of public issues, pull requests, screenshots and logs. Coordinate disclosure with the maintainers.

## Versions and fixes

Identify the affected version using the [release history](https://github.com/Endeavoury/Ontarchon-public/releases). Include the observation date for a live page because a previous tag can be redeployed. This repository publishes no fixed support window or response deadline.

## For maintainers

Review changes to the publishing workflow and bundled scripts carefully. Everything in `assets/` is copied to the public site. If a secret is exposed, revoke or rotate it promptly and review affected artifacts and history. Removing a file from the latest commit alone leaves earlier copies accessible.
