"use strict";

import shell from "shelljs";
import semver from "semver";

export default async ({ name, groupBy = {
    major: false,
    minor: false,
    patch: false
} }) => {

    if (!name) throw new Error('name is required.');

    const execution = shell.exec(`npm view ${name} versions --json`, { silent: true });
    if (execution.code !== 0) throw new Error(execution.stderr);

    const parsed = JSON.parse(execution.stdout);
    const versions = Array.isArray(parsed) ? parsed.reverse() : [parsed];

    if (groupBy.major || groupBy.minor || groupBy.patch) {
        return groupVersions(versions, groupBy);
    }

    // If no grouping is selected, return the plain versions array
    return versions;
}

function groupVersions(versions, groupBy) {
    const grouped = {};

    versions.forEach(version => {
        let pattern;
        if (groupBy.major) {
            pattern = `${semver.major(version)}`;
        } else if (groupBy.minor) {
            pattern = `${semver.major(version)}.${semver.minor(version)}`;
        } else {
            pattern = version;
        }
        
        if (!grouped[pattern]) {
            grouped[pattern] = [];
        }

        grouped[pattern].push(version);
    });

    return Object.entries(grouped);
}
