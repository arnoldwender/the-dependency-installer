import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';

const sourcePath = path.resolve(import.meta.dirname, '../src/utils/storage.ts');
const tsCode = fs.readFileSync(sourcePath, 'utf8');
const jsCode = ts.transpileModule(tsCode, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText;

const mod = { exports: {} };
vm.runInNewContext(jsCode, { module: mod, exports: mod.exports });
const { parseStoredAchievements, parseNonNegativeInt } = mod.exports;

test('parseNonNegativeInt rejects NaN, negative, float, and non-digit payloads', () => {
  assert.equal(parseNonNegativeInt(null), 0);
  assert.equal(parseNonNegativeInt('abc'), 0);
  assert.equal(parseNonNegativeInt('-5'), 0);
  assert.equal(parseNonNegativeInt('12.5'), 0);
  assert.equal(parseNonNegativeInt(' 42 '), 42);
});

test('parseStoredAchievements filters unknown IDs, non-arrays, and duplicates', () => {
  const known = ['first-install', 'share-card'];
  assert.deepEqual([...parseStoredAchievements('{"a":1}', known)], []);
  assert.deepEqual([...parseStoredAchievements('42', known)], []);
  assert.deepEqual(
    [...parseStoredAchievements('["first-install","unknown","first-install",123,"share-card"]', known)],
    ['first-install', 'share-card'],
  );
});
