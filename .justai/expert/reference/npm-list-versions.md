---
tags:
  - npm-list-versions
  - reference
  - npm
  - semver
  - registry
  - node

summary: |
  The reference for `@fnet/npm-list-versions`: a Flownet node that reads
  https://registry.npmjs.org/<name> with fetch and returns the package's versions sorted
  newest first (semver), without prereleases unless prerelease is true. With groupBy major or
  minor it returns [key, versions[]] pairs, newest group first. It throws without a name and
  when the registry does not answer OK. @fnet/npm-pick-versions builds on it; the Flownet CLI
  uses it for the React version of a form (features.react_version). Covers how to build and
  test it, and its limits (public registry only, no auth).

queries:
  # Questions
  - "How does the Flownet CLI choose the React version of a form?"
  - "What does npm-list-versions return with groupBy major?"
  - "Does npm-list-versions include prerelease versions?"
  - "Does npm-list-versions need the npm program?"
  - "Can npm-list-versions read a private package or another registry?"

  # Noun/keyword phrases
  - "listVersions name groupBy prerelease"
  - "registry.npmjs.org versions semver rcompare"

  # Imperative/task forms
  - "Group the versions of an npm package by major"
---

# `@fnet/npm-list-versions`

## What it is for

A build sometimes has to choose a version: the newest React 19, the newest of each major.
That choice starts from the list of versions on npm. This node reads that list and puts it in
order, so the choice above it is a few lines.

## Input

| Field | Default | |
|---|---|---|
| `name` | required | the package, scoped or not (`react`, `@fnet/list-files`) |
| `groupBy` | none | `{ major: true }`, `{ minor: true }` or `{ patch: true }` |
| `prerelease` | `false` | keep versions like `3.0.0-beta.1` |

## What it returns

```js
import listVersions from '@fnet/npm-list-versions';

await listVersions({ name: 'react' });
// ['19.3.1', '19.3.0', ...]                                 newest first

await listVersions({ name: 'react', groupBy: { major: true } });
// [['19', ['19.3.1', ...]], ['18', ['18.3.1', ...]], ...]   newest group first, newest first inside
```

- Flat: an array of version strings, sorted with `semver.rcompare`.
- Grouped: an array of `[key, versions]`. The key is the major (`'19'`) or the major and minor
  (`'19.3'`). With `patch`, each version is its own group. When more than one is true, `major`
  wins, then `minor`.

It throws `name is required.` without a name, and `Failed to fetch from npm registry: <status>`
when the registry does not answer OK (an unknown package gives `Not Found`).

## Who composes it

- **`@fnet/npm-pick-versions`** (`fnetai/lib-pick-npm-versions`) asks it with
  `groupBy: { major: true }` and takes the newest version of each major. The Flownet CLI writes
  the version ranges of a node's dependencies from that.
- **The Flownet CLI** (`src/builder/api/init-dependencies/index.js` and `bun.js`): a project
  with a form (`form_enabled`) and automatic dependencies asks it for the majors of `react`. It
  takes the group of `features.react_version` and adds `react` and `react-dom` at `^<major>`.

## Build, test and run

```sh
fnode build          # builds .workspace/bun/dist (esm, cjs and the cli)
bun test test        # test/list-versions.test.js
bun .workspace/bun/dist/cli/esm/index.js --name react
```

The test gives `fetch` a made-up registry answer and checks the order, prereleases, both
groupings, the URL of a scoped name and both errors. One more test reads the real registry
for this package's own versions.

The runtime is node (no `runtime:` in `fnode.yml`); a move to bun is step 2 of fnetai/cli#196.

## Limits

- **The public registry only.** The URL is `https://registry.npmjs.org`; `.npmrc`, another
  registry and a token are not read, so a private package is `Not Found`.
- **No cache.** Every call is a request. The CLI caches what `@fnet/npm-pick-versions` answers
  in `.workspace/<name>/.cache/`.
- **Deprecated versions are listed** like the others.
