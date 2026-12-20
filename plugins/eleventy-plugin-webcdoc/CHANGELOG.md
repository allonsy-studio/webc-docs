# @allons-y/eleventy-plugin-webcdoc

## 0.1.1

### Patch Changes

-   Declare Node 24 or later in `engines`. The packages already needed it, and CI tests only Node 26 and 24, but the field was missing, so package managers didn't warn on older Node. Node 20 reached end of life on 2026-04-30, and Node 22 entered maintenance on 2025-10-21 and reaches end of life on 2027-04-30. Node 24 (in maintenance since 2026-10-20) is supported until 2028-04-30, and Node 26 (LTS since 2026-10-28) until 2029-04-30. (📝 [#28](https://github.com/allonsy-studio/webc-docs/pull/28)) — thanks [@castastrophe](https://github.com/castastrophe)!
-   Updated `@allons-y/webcdoc` 0.1.0 → 0.1.1 ([diff](https://github.com/allonsy-studio/webc-docs/compare/@allons-y/webcdoc@0.1.0...@allons-y/webcdoc@0.1.1))

## 0.1.0

### Minor Changes

-   Adds an Eleventy plugin that generates the webcdoc document inside the build, with the site's helpers and global data in view, and writes `webcdoc.json` plus a `webcdoc` global data entry. (📝 [#5](https://github.com/allonsy-studio/webc-docs/pull/5)) — thanks [@castastrophe](https://github.com/castastrophe)!

### Patch Changes

-   Reads the package version from `package.json` instead of a hardcoded constant, so `SCHEMA_VERSION`, `VERSION`, and the `generator` field no longer lag behind a release. (📝 [#20](https://github.com/allonsy-studio/webc-docs/pull/20)) — thanks [@castastrophe](https://github.com/castastrophe)!
-   Updated `@allons-y/webcdoc` 0.1.0-beta.0 → 0.1.0 ([diff](https://github.com/allonsy-studio/webc-docs/compare/@allons-y/webcdoc@0.1.0-beta.0...@allons-y/webcdoc@0.1.0))
