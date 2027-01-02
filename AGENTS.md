# AGENTS.md

Instructions for AI agents working on the JHipster website (https://www.jhipster.tech), a Docusaurus site.

## Current documentation versus historical content

The documentation under `docs/` describes the **current** JHipster release only. When a feature, option, tool or
page no longer exists, remove it: do not mark it as deprecated, write about it in the past tense, or add notes
saying it was removed. Older documentation stays available in the archives listed below.

Historical content is the exception. It records the past and must not be edited to match the current release.

### Historical paths — do not modify

- `docs/releases/` — release notes, one file per release (`YYYY-MM-DD-jhipster-release-X.Y.Z.mdx`, served at
  `/YYYY/MM/DD/jhipster-release-X.Y.Z.html`), a few other dated announcements, and the `index.mdx` listing. They
  are hidden from the sidebar. A new release adds a new note here; existing notes are not edited, except for
  the smallest change that keeps the build passing. For a link to a page that was removed or renamed in the
  current documentation, point it to the documentation archived for that release (for example,
  `https://www.jhipster.tech/documentation-archive-v1-to-v5/v2.19.0/using_angularjs.html` in the 2.19.0 release
  note).
- The documentation archive, https://www.jhipster.tech/documentation-archive/ — a snapshot of the documentation
  for each release, served at `/documentation-archive/v<version>/` and built from the
  [jhipster/documentation-archive](https://github.com/jhipster/documentation-archive) repository. Older versions
  come from [documentation-archive-v1-to-v5](https://github.com/jhipster/documentation-archive-v1-to-v5) and
  [documentation-archive-v6-to-v7](https://github.com/jhipster/documentation-archive-v6-to-v7).

`docusaurus.config.ts` builds the site as an archive when `IS_DOCS_ARCHIVE=true`: it adds a banner pointing to
the current documentation and sets `noIndex`. Leave that mode in place.

## Commands in the documentation

When a page explains how to run, test, package or start something in a generated application, use the npm
scripts that the application defines, such as `npm run app:start`, `npm run backend:unit:test`,
`npm run java:jar:prod` or `npm run docker:db:up`. `npm start` only starts the client development server, and
applications without a client don't have it. Do not use the underlying build-tool command, such as `./mvnw`,
`./gradlew`, `ng serve` or `docker compose -f src/main/docker/...`: the generator can change what the scripts run
without the documentation changing. Scripts do not always behave the same for Maven and Gradle (arguments after
`--` depend on the build tool), so check in the generator that a script exists and what it runs before naming
it. Use a raw command only when no script covers it, or when the page is specifically about that tool.

## Removing a page

- Delete the file and remove it from `sidebars.ts` and from any page that lists it.
- Add a redirect from the old URL to the closest current page in `redirects.config.ts`, and point existing
  redirects whose target is the removed page to that same page: a redirect to a path that does not exist fails
  the build.
- The build fails on broken links (`onBrokenLinks: 'throw'`), and redirects do not count as existing pages. Fix
  links to the removed page in the current documentation. In release notes, point each link to the archived
  documentation of that release, written as a full `https://www.jhipster.tech/documentation-archive.../` URL (a
  root-relative link is checked against this site's routes and breaks the build). Check that the archived URL
  exists: versions 0.17 to 5 are under `documentation-archive-v1-to-v5/`, 6 and 7 under
  `documentation-archive-v6-to-v7/`, and later versions under `documentation-archive/`. Some releases have no
  archive (for example 7.7.0, 7.8.x, 8.0.0-beta.1 and 8.0.0-beta.2): use the closest archived release. Old archives
  often use `.html` file names instead of the current slugs.

## Building

```bash
npm ci
npm run build -- --locale en
```

This is the same build that runs in CI (`.github/workflows/test-deploy.yml`).
