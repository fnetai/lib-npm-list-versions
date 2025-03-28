import semver from "semver";

/**
 * Fetches and optionally groups available versions of an npm package from the npm registry.
 *
 * @param {Object} args - The arguments object.
 * @param {string} args.name - The name of the npm package to fetch versions for.
 * @param {Object} [args.groupBy] - Options to group versions.
 * @param {boolean} [args.groupBy.major=false] - Whether to group by major version.
 * @param {boolean} [args.groupBy.minor=false] - Whether to group by minor version.
 * @param {boolean} [args.groupBy.patch=false] - Whether to group by patch version.
 * @param {boolean} [args.prerelease=false] - Whether to include prerelease versions.
 *
 * @returns {Promise<string[]|Array<[string, string[]]>>} - A sorted array of versions or grouped versions.
 */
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

    const res = await fetch(`https://registry.npmjs.org/${encodeURIComponent(name)}`);
    if (!res.ok) throw new Error(`Failed to fetch from npm registry: ${res.statusText}`);

    const data = await res.json();
    let versions = Object.keys(data.versions || {});

    versions.sort(semver.rcompare);

    if (!prerelease)
        versions = versions.filter(version => !semver.prerelease(version));

    if (groupBy.major || groupBy.minor || groupBy.patch) {
        return groupVersions(versions, groupBy);
    }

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