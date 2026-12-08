// The promise to projects on 1.0.x: the same three named exports, the same arguments.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as api from '../index.js';

assert.deepEqual(Object.keys(api).sort(), ['slideDown', 'slideToggle', 'slideUp']);
for (const name of Object.keys(api)) assert.equal(typeof api[name], 'function', name);

const source = readFileSync(new URL('../index.js', import.meta.url), 'utf8');
assert.match(source, /slideUp = \(target, duration = 500, options\)/);
assert.match(source, /slideDown = \(target, duration = 500, displayMode = 'block', options\)/);
assert.match(source, /slideToggle = \(target, duration = 500, displayMode = 'block', options\)/);
assert.doesNotMatch(source, /^import\s/m, 'the package has no dependencies');

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
assert.equal(pkg.exports['.'].default, './index.js');
assert.equal(pkg.exports['./index.js'], './index.js');
assert.equal(pkg.license, 'MIT');
console.log('ok');
