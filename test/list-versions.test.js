import { test, expect, afterEach } from 'bun:test';
import listVersions from '../.workspace/bun/dist/default/esm/index.js';

// The registry document of a made-up package: only `versions` is read, in no order.
const VERSIONS = ['1.0.0', '2.1.0', '1.2.3', '2.0.0', '2.1.1', '3.0.0-beta.1', '1.2.4', '0.9.0'];

const realFetch = globalThis.fetch;
let asked;
const registry = (status = 200) => {
  globalThis.fetch = async (url) => {
    asked = String(url);
    return new Response(JSON.stringify({ versions: Object.fromEntries(VERSIONS.map((v) => [v, {}])) }),
      { status, statusText: status === 200 ? 'OK' : 'Not Found' });
  };
};
afterEach(() => { globalThis.fetch = realFetch; });

test('lists the versions newest first, without prereleases', async () => {
  registry();
  expect(await listVersions({ name: '@scope/pkg' })).toEqual(['2.1.1', '2.1.0', '2.0.0', '1.2.4', '1.2.3', '1.0.0', '0.9.0']);
  expect(asked).toBe('https://registry.npmjs.org/%40scope%2Fpkg');
});

test('keeps prereleases when asked', async () => {
  registry();
  expect((await listVersions({ name: 'pkg', prerelease: true }))[0]).toBe('3.0.0-beta.1');
});

test('groups by major and by minor, newest group first', async () => {
  registry();
  expect(await listVersions({ name: 'pkg', groupBy: { major: true } })).toEqual([
    ['2', ['2.1.1', '2.1.0', '2.0.0']],
    ['1', ['1.2.4', '1.2.3', '1.0.0']],
    ['0', ['0.9.0']],
  ]);
  expect((await listVersions({ name: 'pkg', groupBy: { minor: true } })).map(([key]) => key))
    .toEqual(['2.1', '2.0', '1.2', '1.0', '0.9']);
});

test('throws without a name, and when the registry does not have the package', async () => {
  await expect(listVersions({})).rejects.toThrow('name is required.');
  registry(404);
  await expect(listVersions({ name: 'nope' })).rejects.toThrow('Failed to fetch from npm registry');
});

// The one call to the real registry: a package of ours whose old versions do not change.
test('reads the real npm registry', async () => {
  const versions = await listVersions({ name: '@fnet/npm-list-versions' });
  expect(versions).toContain('0.1.35');
  expect(versions.indexOf('0.1.35')).toBeLessThan(versions.indexOf('0.1.27'));
}, 30000);
