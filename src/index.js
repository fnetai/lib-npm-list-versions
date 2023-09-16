"use strict";

import shell from "shelljs";
import semver from "semver";

export default async ({
    name,
    groupBy = {
        major: false,
        minor: false,
        patch: false
    },
    prerelease = false
}) => {

    if (!name) throw new Error('name is required.');

    const execution = shell.exec(`npm view ${name} versions --json`, { silent: true });
    if (execution.code !== 0) throw new Error(execution.stderr);

    const parsed = JSON.parse(execution.stdout);
    let versions = Array.isArray(parsed) ? parsed : [parsed];

    versions.sort(semver.rcompare);

    if (!prerelease)
        versions = versions.filter(version => !semver.prerelease(version));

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

    const sortedGroups = Object.entries(grouped).sort((a, b) => {
        const convertToFullSemver = (version) => {
            const parts = version.split('.');
            while (parts.length < 3) {
                parts.push('0');
            }
            return parts.join('.');
        };

        const versionA = convertToFullSemver(a[0]);
        const versionB = convertToFullSemver(b[0]);
        return semver.rcompare(versionA, versionB);
    });

    return sortedGroups;
}
