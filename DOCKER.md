# Ontarchon platform Docker images

Download the [latest combined release](https://github.com/Endeavoury/Ontarchon-public/releases/latest).
From `v1.6.0`, the website and Docker images use the same release tag.
The six images are Node, Lexicon, Ontology, Studio, Nexus and Website. Nexus includes the Node viewer.

## Pull from GitHub Packages

The [release page](https://ontarchon.com/releases/) lists versions and provides a copyable command for each package. On Linux/amd64, pull the version you want from GitHub Container Registry:

```bash
docker pull ghcr.io/endeavoury/ontarchon-public/node:v1.6.1
docker pull ghcr.io/endeavoury/ontarchon-public/lexicon:v1.6.1
docker pull ghcr.io/endeavoury/ontarchon-public/ontology:v1.6.1
docker pull ghcr.io/endeavoury/ontarchon-public/studio:v1.6.1
docker pull ghcr.io/endeavoury/ontarchon-public/nexus:v1.6.1
docker pull ghcr.io/endeavoury/ontarchon-public/website:v1.6.1
```

Pin a version or digest for repeatable deployments. `latest` follows the newest published release. Preview the website with `docker run --rm -p 127.0.0.1:8080:8080 ghcr.io/endeavoury/ontarchon-public/website:v1.6.1`.

## Install from release archives

Download `SHA256SUMS` and the desired `.tar.gz` files for your Linux architecture into a fresh directory.
For example, with Docker and the GitHub CLI on Linux:

```bash
set -e
version=v1.6.1
arch=amd64
gh release download "$version" --repo Endeavoury/Ontarchon-public \
  --pattern SHA256SUMS --pattern "ontarchon-website-$version-linux-$arch.tar.gz"
sha256sum --check --ignore-missing SHA256SUMS
docker load -i "ontarchon-website-$version-linux-$arch.tar.gz"
docker run --rm -p 127.0.0.1:8080:8080 "ontarchon-website:$version"
```

Open http://127.0.0.1:8080. Replace `website` with `node`, `lexicon`, `ontology`, `studio` or `nexus` to download and load another image. Use only architectures listed for that release. Checksums detect damaged downloads; obtain them from the trusted release. GitHub's automatic source archives for combined releases contain the public documentation. Download `ontarchon-site-v1.6.1.tar.gz` to host the built website directly.

The other services require configuration: Node needs a canonical model, database and authentication settings; Ontology needs its configuration document; Lexicon needs persistent storage for edits; Studio and Nexus need reachable API and identity endpoints. Supply deployment-specific configuration and secrets at runtime. Back up data before upgrades and run Node migrations explicitly before rollout.

Node, Lexicon, Ontology, Studio and Nexus are proprietary. Images offered under
the [Ontarchon Community License 1.0](COMMUNITY-LICENSE.md) permit free
non-commercial use and a 30-day internal, non-production commercial evaluation.
[Request a paid license](https://github.com/Endeavoury/Ontarchon-public/issues/new?template=commercial_license.md)
before other commercial use. Filing an issue grants no commercial rights.

Images that bundle these terms include `/licenses/ontarchon/LICENSE.md`.
The Website image uses the [Apache 2.0 license](LICENSE) for the website.
Third-party components retain their own licenses. For earlier releases, consult
the terms supplied with your release or your separate Ontarchon agreement.
