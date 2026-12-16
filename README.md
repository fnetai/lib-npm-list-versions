# @fnet/npm-list-versions

This project provides a simple utility to retrieve and manage the version history of a specified npm package. It allows users to efficiently view all versions of a package available on the npm repository, and provides options for grouping these versions based on major, minor, or patch-level changes.

## How It Works

The tool fetches the version list of a specified npm package directly from the npm registry (`https://registry.npmjs.org/<name>`) with `fetch`; it does not need the npm program. The results are then processed to provide a neat, reverse-sorted list of all available versions. If required, the versions can also be grouped by major, minor, or patch releases to better analyze the release pattern.

## Key Features

- **Version Retrieval**: Accesses the full list of versions for a given npm package.
- **Version Sorting**: Provides versions in descending order for easy analysis.
- **Pre-release Filtering**: Optionally excludes pre-release versions to focus on stable releases.
- **Version Grouping**: Groups versions by major, minor, or patch increments to help users track progress at different levels of detail.

## Conclusion

The `@fnet/npm-list-versions` utility offers a straightforward way to examine and categorize npm package versions, providing clarity and insight into the update history of any selected package. This can be especially helpful for developers seeking to understand version progression or determine compatibility with different versions.