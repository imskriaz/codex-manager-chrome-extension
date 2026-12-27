import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = async name => JSON.parse(await readFile(new URL(name, import.meta.url), 'utf8'));
const manifest = await read('../manifest.json');
const pkg = await read('../package.json');
const lock = await read('../package-lock.json');
assert.equal(manifest.manifest_version, 3);
assert.equal(manifest.version, pkg.version);
assert.equal(manifest.version, lock.packages[''].version);
assert.equal(manifest.side_panel.default_path, 'sidepanel.html');
assert.ok(!manifest.options_ui && !manifest.options_page);
await readFile(new URL('../sidepanel.html', import.meta.url));
console.log('Chrome sidebar manifest valid', manifest.version);
