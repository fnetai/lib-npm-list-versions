# Developer Guide for @fnet/npm-list-versions

## Overview

The `@fnet/npm-list-versions` library is a helpful tool for developers who need to retrieve and organize version information for npm packages. This library allows you to list all available versions of a specified npm package and provides options to sort and group them by major, minor, or patch numbers. It also enables filtering out pre-release versions, providing you with a clean version history for your package management tasks.

## Installation

You can install the `@fnet/npm-list-versions` library using either npm or yarn. Simply run one of the following commands in your terminal:

```bash
npm install @fnet/npm-list-versions
```

or

```bash
yarn add @fnet/npm-list-versions
```

## Usage

Here's how you can use `@fnet/npm-list-versions` to fetch and organize package version information:

### Basic Usage

To get a list of all stable versions of a package, you can simply call the exported `index` function with the package name:

```javascript
import listVersions from '@fnet/npm-list-versions';

(async () => {
    try {
        const versions = await listVersions({ name: 'express' });
        console.log(versions);
    } catch (error) {
        console.error(error.message);
    }
})();
```

### Excluding Pre-release Versions

If you want to exclude pre-release versions, ensure your call does not specify the `prerelease` option or sets it to `false` (which is the default behavior).

### Grouping Versions

You can group versions by major, minor, or patch numbers by setting the corresponding options:

```javascript
import listVersions from '@fnet/npm-list-versions';

(async () => {
    try {
        // Group by major version numbers
        const groupedByMajor = await listVersions({
            name: 'react',
            groupBy: { major: true }
        });
        console.log(groupedByMajor);

        // Group by minor version numbers
        const groupedByMinor = await listVersions({
            name: 'react',
            groupBy: { minor: true }
        });
        console.log(groupedByMinor);
    } catch (error) {
        console.error(error.message);
    }
})();
```

## Examples

### Retrieving All Versions

```javascript
(async () => {
    try {
        const versions = await listVersions({ name: 'lodash' });
        console.log('All Stable Versions of Lodash:', versions);
    } catch (error) {
        console.error('Error:', error.message);
    }
})();
```

### Grouping by Major Version

```javascript
(async () => {
    try {
        const versions = await listVersions({
            name: 'vue',
            groupBy: { major: true }
        });
        console.log('Versions Grouped by Major:', versions);
    } catch (error) {
        console.error('Error:', error.message);
    }
})();
```

## Acknowledgements

The `@fnet/npm-list-versions` library uses `shelljs` for executing shell commands and `semver` for version comparison and sorting, making it easier to handle version strings effectively.