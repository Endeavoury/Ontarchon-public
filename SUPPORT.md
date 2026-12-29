# Support

For questions about the website, start with the [README](README.md). For platform concepts, open **Documentation** or **Products** on the [website](https://endeavoury.github.io/Ontarchon-public/).

## Common problems

| Symptom | What to check |
| --- | --- |
| Local preview returns 404 | Serve `dist` from the repository root and include `/Ontarchon-public/` in the URL. Check the capital O. |
| Edits are missing | Rebuild with `node build.mjs` and refresh. Published pages come from a release tag. |
| Product page is empty | Open the site over HTTP locally. Check that JavaScript is enabled and `product.js` loads. |
| The site opens in Dutch | The root looks for Dutch anywhere in the browser language list. Select **EN** or bookmark the English page. |
| A browser shows a certificate warning | Do not bypass it. Report the hostname, time and browser message without private information. |

## Contact the project

- [Report a website bug](https://github.com/Endeavoury/Ontarchon-public/issues/new?template=bug_report.md)
- [Request an improvement](https://github.com/Endeavoury/Ontarchon-public/issues/new?template=feature_request.md)
- [Suggest a documentation or translation correction](https://github.com/Endeavoury/Ontarchon-public/issues/new?template=documentation.md)
- [Report an accessibility barrier](ACCESSIBILITY.md#report-a-barrier)
- [Report a security concern privately](SECURITY.md)

GitHub issues are public. Use fictional examples and remove private information from attachments.
