---
tags:
  - npm-list-versions
  - flownet
  - index
  - node
  - npm
  - semver

summary: |
  The index for `fnetai/lib-npm-list-versions` (`@fnet/npm-list-versions`): a Flownet node
  that reads the versions of an npm package from the npm registry, newest first, and can
  group them by major or minor. `@fnet/npm-pick-versions` builds on it, and the Flownet CLI
  uses it to find the React version of a form.

queries:
  # Questions
  - "What is @fnet/npm-list-versions?"
  - "How do I list the versions of an npm package from a Flownet node?"

  # Noun/keyword phrases
  - "npm-list-versions"
  - "npm package versions grouped by major"

  # Imperative/task forms
  - "List the stable versions of an npm package, newest first"
---

# `@fnet/npm-list-versions`

A Flownet node that asks the npm registry for the versions of a package. It answers them
newest first, without prereleases unless asked. It can group them by major or by minor.

| Document | What it answers |
|---|---|
| [reference/npm-list-versions.md](expert/reference/npm-list-versions.md) | The input, what it returns flat and grouped, who uses it, how to build and test it, and its limits. |

Sources synced with it: `src/` (the node) and `fnet/` (the input schema and the how-to).
