# Ontarchon public website

[Explore the demo](https://endeavoury.github.io/Ontarchon-public/) in English or Dutch. The interactive map links to 13 product guides. The static demo runs without a Nexus backend.

## Preview

Run `node build.mjs`, then `python3 -m http.server 8080 --directory dist`.
Open [the local site](http://localhost:8080/Ontarchon-public/).

The build combines the HTML templates with the shared navigation and styles, then writes both language trees and product routes. The browser assets include Kanonis 1.0.22 and its [third-party notices](assets/THIRD-PARTY-NOTICES.txt).

## Publish

Push a version tag such as `v1.0.1`, then update `VERSION` on `master` to build the site, create the GitHub release and deploy it to Pages. Publishing a release through GitHub also deploys its tag. Use the manual workflow to redeploy an existing version.
