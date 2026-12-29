# Publishing to GitHub Pages

[Publish Ontarchon](../.github/workflows/pages.yml) builds a tagged snapshot, creates the GitHub release if needed and deploys the generated site. The Pages source must be GitHub Actions. A documentation commit on its own leaves the published site unchanged.

## Release a website change

1. Merge the reviewed website changes into `master`. Update the [changelog](../CHANGELOG.md) and complete the [preview checks](TESTING.md).
2. Start from a clean, current `master`. Select an unused tag in `vMAJOR.MINOR.PATCH` format. The example uses `v1.0.2`. Check existing tags before using it.
3. Tag the tested site commit, push that tag, then commit the matching [VERSION](../VERSION) value on `master`.

```sh
git switch master
git pull --ff-only origin master
git status --short
git tag --list
```

After confirming the working tree is clean and the tag is available, run the publication steps.

```sh
version=v1.0.2
git tag -a "$version" -m "Release Ontarchon website $version" &&
  git push origin "refs/tags/$version" &&
  printf '%s\n' "$version" > VERSION &&
  git add VERSION &&
  git commit -m "Publish Ontarchon website $version" &&
  git push origin master
```

4. Check [Actions](https://github.com/Endeavoury/Ontarchon-public/actions/workflows/pages.yml) for successful build, release and deploy jobs. Check the [release](https://github.com/Endeavoury/Ontarchon-public/releases) and visit the deployment URL. Verify both languages, a deep product link and HTTPS.

## Other triggers and recovery

- **Published release** — Publishing a release through GitHub builds its tag and skips duplicate release creation. Check `VERSION` separately before a later manual run.
- **Manual retry** — Run the workflow on `master` to deploy the tag in `VERSION`. Running on a tag selects that tag directly.
- **Rollback** — Restore a known good tag in `VERSION` and push the change to `master`. If the file already points to that tag, use the manual workflow. Keep existing tags intact.
- **Missing tag** — Compare the exact value in `VERSION` with remote tags. A tag push alone does not trigger this workflow.
- **Failed deployment** — Check job logs, Pages source and environment approvals. A release can exist even if deployment failed. Retry after correcting the cause.
