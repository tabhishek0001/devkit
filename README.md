# DevKit

A free, browser-first developer toolkit for common encoding, formatting, conversion, inspection and testing tasks. Tools run locally in your browser wherever possible.

## Development

Open `index.html` in a modern browser or serve this repository as a static site.


## Doc Sansar Hub browser delivery

DevKit is packaged as a static browser application under `browser/`. The Hub release manifest is `.browser-app-manifest.json`. The application is designed to run at `/hub/app/devkit` after its stable release has been synchronized into the reviewed Hub product snapshot.

- The app is served from the Doc Sansar domain; no separate product subdomain is required.
- Tool input is processed in the browser. The only browser storage use is the local theme preference.
- No product backend, remote API or customer-data upload is part of this build.
- The app uses same-package CSS and JavaScript assets. The browser delivery build does not depend on external font CDNs.
- The Hub application shell checks the customer's active entitlement and repeats the check for each static asset request.

### Release synchronization

Publish a stable release whose tag matches `VERSION` (for the current source, `v1.0.0`). The `Sync DevKit browser app to Doc Sansar Hub` workflow validates that exact tag and opens a pull request updating `hub/products/devkit/`. Configure `HUB_SYNC_TOKEN` in this repository with Contents and Pull requests access to `tabhishek0001/hub`. The sync workflow uses the Windows self-hosted runner and does not deploy directly to production.
