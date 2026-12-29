# Contributing to the Ontarchon website

Corrections, Dutch translations, accessibility fixes and improvements to the static site are welcome. Read the [code of conduct](CODE_OF_CONDUCT.md) before participating. For a suspected vulnerability, follow [Security](SECURITY.md).

## Choose a change

Search [existing issues](https://github.com/Endeavoury/Ontarchon-public/issues) for the page or feature. For a large change, describe the visitor's problem and proposed outcome first. Small corrections can go straight to a pull request.

## Work locally

1. Fork the repository if you need write access. Clone your fork and create a branch from the latest `master` with `git switch -c fix/dutch-product-heading`.
2. Follow the [preview instructions](README.md#run-locally). Edit [templates](templates/) and [assets](assets/) for site changes. Keep repository guides in Markdown outside those directories.
3. For copy changes, check [both dictionaries](assets/i18n/) and follow the [content guide](docs/CONTENT.md). Keep product names consistent.
4. Rebuild and complete the relevant [browser checks](docs/TESTING.md) and [accessibility checks](ACCESSIBILITY.md). For documentation, verify links and run any new commands that can be tested locally.
5. Review `git diff` and run `git diff --check`. Exclude generated output, credentials, local settings and private data.

## Open a pull request

Use an imperative subject such as “Correct the Dutch Registry description”. Target `master` and describe the visitor-visible change. Link related issues, list checks performed and include screenshots for visible changes. Note any checks still outstanding.

Keep `VERSION` unchanged for ordinary contributions. It controls [publication](docs/RELEASING.md). Include attribution and license terms for newly bundled third-party material.
