# Combined releases

The [latest release](https://github.com/Endeavoury/Ontarchon-public/releases/latest) contains six [Docker images](../DOCKER.md), a static site archive and SHA256SUMS. Each file uses the same version. Earlier website tags through `v1.5.1` and the separate `platform-v1.0.28` release are historical.

## Host the static site

With the GitHub CLI, GNU tar and coreutils, start in an empty directory:

```bash
set -e
version=v1.6.1
gh release download "$version" --repo Endeavoury/Ontarchon-public \
  --pattern SHA256SUMS --pattern "ontarchon-site-$version.tar.gz"
sha256sum --check --ignore-missing SHA256SUMS
mkdir site
tar -xzf "ontarchon-site-$version.tar.gz" -C site
python3 -m http.server 8080 --bind 127.0.0.1 --directory site
```

Visit [English](http://127.0.0.1:8080/en/) or [Nederlands](http://127.0.0.1:8080/nl/). The demos use fictional data. To restore an earlier combined website, extract that release into a fresh directory and switch your static host to it.

## For maintainers

Publish only verified artifacts from the private build. Update `VERSION`, guides and changelog together. The [release history](https://ontarchon.com/releases/) is generated from [CHANGELOG.md](../CHANGELOG.md). Start each entry with `## [vX.Y.Z](https://github.com/Endeavoury/Ontarchon-public/releases/tag/vX.Y.Z) · YYYY-MM-DD`, newest first. The first bullet is the summary. Tag a public documentation commit, keep source history separate, and never merge binary staging branches. Updating `VERSION` alone does not publish or deploy the website.
