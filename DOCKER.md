# Ontarchon platform Docker images

Download the [latest combined release](https://github.com/Endeavoury/Ontarchon-public/releases/latest).
From `v1.6.0`, the website and Docker images use the same release tag.
The six images are Node, Lexicon, Ontology, Studio, Nexus and Website. Nexus includes the Node viewer.

Download `SHA256SUMS` and the desired `.tar.gz` files for your Linux architecture into a fresh directory.
For example, with Docker and the GitHub CLI on Linux:

```bash
set -e
version=v1.6.0
arch=amd64
gh release download "$version" --repo Endeavoury/Ontarchon-public \
  --pattern SHA256SUMS --pattern "ontarchon-website-$version-linux-$arch.tar.gz"
sha256sum --check --ignore-missing SHA256SUMS
docker load -i "ontarchon-website-$version-linux-$arch.tar.gz"
docker run --rm -p 127.0.0.1:8080:8080 "ontarchon-website:$version"
```

Open http://127.0.0.1:8080. Replace `website` with `node`, `lexicon`, `ontology`, `studio` or `nexus` to download and load another image. Use only architectures listed for that release. Checksums detect damaged downloads; obtain them from the trusted release. GitHub's automatic source archives for combined releases contain the public documentation. Download `ontarchon-site-v1.6.0.tar.gz` to host the built website directly.

The other services require configuration: Node needs a canonical model, database and authentication settings; Ontology needs its configuration document; Lexicon needs persistent storage for edits; Studio and Nexus need reachable API and identity endpoints. Supply deployment-specific configuration and secrets at runtime. Back up data before upgrades and run Node migrations explicitly before rollout.

The platform is closed source. The website repository's Apache-2.0 license does not license proprietary platform components. Third-party components retain their own licenses. Consult your Ontarchon agreement for platform usage rights.
