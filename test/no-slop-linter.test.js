'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const {
  BANNED,
  countSentences,
  countWords,
  repeatedWords,
  lint
} = require('../tools/no-slop-linter');

const CLI = path.resolve(__dirname, '../tools/no-slop-linter.js');

test('the banned-word list is populated and contains unique entries', () => {
  assert.ok(BANNED.length >= 40);
  assert.equal(new Set(BANNED).size, BANNED.length);
});

test('counts words and sentences', () => {
  assert.equal(countWords('First sentence. Second one!'), 4);
  assert.equal(countSentences('Dr. Lee has 3.5 hours. Is that enough?'), 2);
});

test('counts paragraphs and characters in the report', () => {
  const report = lint('A clear sentence.\n\nAnother clear sentence.');
  assert.equal(report.summary.characters, 42);
  assert.equal(report.summary.paragraphs, 2);
  assert.equal(report.summary.sentences, 2);
});

test('finds banned wording without matching inside unrelated words', () => {
  const report = lint('Delve into this topic. The delivery was late.');
  const matches = report.findings.filter(item => item.type === 'banned wording');
  assert.equal(matches.length, 1);
  assert.equal(matches[0].label, 'delve');
  assert.equal(matches[0].line, 1);
});

test('detects configured rhetorical patterns and em dashes', () => {
  const report = lint("It's not just a draft, it's a test — keep reviewing.");
  const labels = report.findings.map(item => item.label);
  assert.ok(labels.includes('not just X, it is Y'));
  assert.ok(labels.includes('em dash'));
});

test('reports non-stop words repeated more than twice', () => {
  assert.deepEqual(repeatedWords('Draft draft draft, then revise.'), [
    { word: 'draft', count: 3 }
  ]);
});

test('rejects non-string input', () => {
  assert.throws(() => lint(null), {
    name: 'TypeError',
    message: 'lint(text) expects a string.'
  });
});

test('CLI returns 0 and valid JSON for a clean draft', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'no-slop-test-'));
  const file = path.join(dir, 'clean.txt');
  try {
    fs.writeFileSync(file, 'Clear wording helps readers understand the point.');
    const result = spawnSync(process.execPath, [CLI, file], { encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr);
    const report = JSON.parse(result.stdout);
    assert.equal(report.summary.issueCount, 0);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('CLI returns 1 when the draft contains a finding', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'no-slop-test-'));
  const file = path.join(dir, 'flagged.txt');
  try {
    fs.writeFileSync(file, 'Delve into this topic.');
    const result = spawnSync(process.execPath, [CLI, file], { encoding: 'utf8' });
    assert.equal(result.status, 1);
    assert.equal(JSON.parse(result.stdout).summary.issueCount, 1);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('CLI returns 2 when the input file is missing', () => {
  const result = spawnSync(process.execPath, [CLI, '/definitely/missing/no-slop.txt'], {
    encoding: 'utf8'
  });
  assert.equal(result.status, 2);
  assert.match(result.stderr, /Cannot read/);
});

test('the command catalog contains exactly 104 numbered entries with correct key names', () => {
  const catalog = fs.readFileSync(path.resolve(__dirname, '../COMMANDS.md'), 'utf8');
  const numberedHeadings = catalog.split(String.fromCharCode(10)).filter(line => {
    const prefixLength = line.startsWith('### **') ? 6 : line.startsWith('## **') ? 5 : 0;
    if (!prefixLength) return false;
    const rest = line.slice(prefixLength);
    const period = rest.indexOf('.');
    const number = rest.slice(0, period);
    return period > 0 && rest.includes('`/') && [...number].every(char => char >= '0' && char <= '9');
  });
  assert.equal(numberedHeadings.length, 104);
  assert.ok(catalog.includes('### **8. **`/focus`'));
  assert.ok(catalog.includes('## **102. `/feed-back`'));
  assert.ok(catalog.includes('## **104. `/rememory`'));
});

test('the command catalog keeps /feedback as a compatibility alias, not a numbered command', () => {
  const catalog = fs.readFileSync(path.resolve(__dirname, '../COMMANDS.md'), 'utf8');
  assert.ok(catalog.includes('| `/feedback` | Compatibility alias for `/feed-back`'));
  const numberedHeadings = catalog.split(String.fromCharCode(10)).filter(line => {
    const prefixLength = line.startsWith('### **') ? 6 : line.startsWith('## **') ? 5 : 0;
    if (!prefixLength) return false;
    const rest = line.slice(prefixLength);
    const period = rest.indexOf('.');
    const number = rest.slice(0, period);
    return period > 0 && rest.includes('`/') && [...number].every(char => char >= '0' && char <= '9');
  });
  assert.equal(numberedHeadings.some(line => line.includes('`/feedback`')), false);
});

test('plugin manifests and package metadata use one consistent version', () => {
  const rootManifest = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../plugin.json'), 'utf8'));
  const toolsManifest = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../tools/plugin.json'), 'utf8'));
  const codexManifest = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../.codex-plugin/plugin.json'), 'utf8'));
  const packageMetadata = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../package.json'), 'utf8'));

  assert.equal(rootManifest.name, 'no-slop-allowed');
  assert.equal(toolsManifest.name, rootManifest.name);
  assert.equal(codexManifest.name, rootManifest.name);
  assert.equal(toolsManifest.version, rootManifest.version);
  assert.equal(codexManifest.version, rootManifest.version);
  assert.equal(packageMetadata.version, rootManifest.version);
});

test('the skill bundles the same command reference as the repository root', () => {
  const rootCatalog = fs.readFileSync(path.resolve(__dirname, '../COMMANDS.md'), 'utf8');
  const skillCatalog = fs.readFileSync(
    path.resolve(__dirname, '../skills/no-slop-writing/COMMANDS.md'),
    'utf8'
  );
  const skill = fs.readFileSync(
    path.resolve(__dirname, '../skills/no-slop-writing/SKILL.md'),
    'utf8'
  );
  const manifest = JSON.parse(
    fs.readFileSync(path.resolve(__dirname, '../plugin.json'), 'utf8')
  );

  assert.equal(skillCatalog, rootCatalog);
  assert.match(skill, /companion `COMMANDS.md` file in this skill folder/);
  assert.equal(manifest.skills, './skills');
});
