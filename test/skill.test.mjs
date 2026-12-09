import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync,
  symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';

const root = fileURLToPath(new URL('../', import.meta.url));
const name = 'faysaru-ux-design';
const skill = join(root, 'skills', name);
const version = readFileSync(join(root, 'VERSION'), 'utf8').trim();
const installer = join(root, 'scripts', 'skill.mjs');
const read = path => readFileSync(path, 'utf8').replaceAll('\r\n', '\n');

function fixture(t) {
  const scope = mkdtempSync(join(tmpdir(), 'faysaru-test-'));
  t.after(() => rmSync(scope, { recursive: true, force: true }));
  const agents = join(scope, '.agents');
  return {
    scope,
    agents,
    destination: join(agents, 'skills', name),
    backups: join(agents, 'faysaru-ux-design-backups'),
    run(action, { code = 0, script = installer, global = false } = {}) {
      const args = [script, action];
      if (global) args.push('--global');
      const result = spawnSync(process.execPath, args, {
        cwd: scope,
        encoding: 'utf8',
        env: { ...process.env, HOME: scope, USERPROFILE: scope },
      });
      assert.ifError(result.error);
      assert.equal(result.status, code, result.stdout + result.stderr);
      return result.stdout + result.stderr;
    },
  };
}

test('skill metadata, reference routing, and documentation links', () => {
  const content = read(join(skill, 'SKILL.md'));
  const frontmatter = /^---\nname: ([a-z-]+)\ndescription: (.+)\n---\n/.exec(content);
  assert.ok(frontmatter);
  assert.equal(frontmatter[1], name);
  assert.ok(frontmatter[2].length <= 1024);
  assert.match(content, new RegExp('v' + version.replaceAll('.', '\\.')));
  assert.equal(read(join(skill, 'VERSION')).trim(), version);
  const metadata = read(join(skill, 'agents', 'openai.yaml'));
  assert.match(metadata, /^interface:\n  display_name: "Faysaru UX Design Intelligence"\n/);
  assert.match(metadata, /default_prompt: "Use \$faysaru-ux-design /);
  for (const file of readdirSync(join(skill, 'references'))) {
    assert.ok(content.includes('(references/' + file + ')'), file);
  }
  for (const relative of ['README.md', 'README.id.md', 'GUIDE.md', 'GUIDE.id.md', 'docs/RELEASE-CHECKLIST.md',
    'skills/' + name + '/SKILL.md']) {
    const path = join(root, relative);
    for (const [, target] of read(path).matchAll(/\]\(([^\s)]+)\)/g)) {
      const local = target.split('#')[0];
      if (!local || /^[a-z]+:/i.test(local)) continue;
      assert.ok(existsSync(join(dirname(path), local)), relative + ' links to ' + local);
    }
  }
  const laws = read(join(skill, 'references', 'laws-of-ux.md'));
  assert.equal(laws.split('\n').filter(line => line.startsWith('|')).length - 2, 25);
});

test('missing status and uninstall leave the project untouched', t => {
  const f = fixture(t);
  assert.match(f.run('status'), /^Absent/);
  assert.match(f.run('uninstall'), /already absent/);
  assert.match(f.run('update', { code: 1 }), /Skill is missing/);
  assert.equal(existsSync(f.agents), false);
});

test('install copies skill and license and rejects a second install', t => {
  const f = fixture(t);
  assert.match(f.run('install'), /Installed v/);
  assert.equal(read(join(f.destination, 'SKILL.md')), read(join(skill, 'SKILL.md')));
  assert.equal(read(join(f.destination, 'LICENSE')), read(join(root, 'LICENSE')));
  assert.match(f.run('install', { code: 1 }), /Already installed/);
  assert.match(f.run('status'), /Installed v/);
  assert.match(f.run('update'), /already installed/);
});

test('global install resolves the user home even from a different project directory', t => {
  const f = fixture(t);
  const otherProject = mkdtempSync(join(tmpdir(), 'faysaru-project-'));
  t.after(() => rmSync(otherProject, { recursive: true, force: true }));
  const result = spawnSync(process.execPath, [installer, 'install', '--global'], {
    cwd: otherProject,
    encoding: 'utf8',
    env: { ...process.env, HOME: f.scope, USERPROFILE: f.scope },
  });
  assert.equal(result.status, 0, result.stderr);
  assert.ok(existsSync(join(f.destination, 'SKILL.md')));
  assert.ok(!existsSync(join(otherProject, '.agents')));
});

test('an update replaces the full tree, keeps edits in a backup, and rejects downgrades', t => {
  const f = fixture(t);
  f.run('install');
  writeFileSync(join(f.destination, 'custom.md'), 'Local notes');
  const build = join(f.scope, 'next version');
  const script = join(build, 'scripts', 'skill.mjs');
  mkdirSync(dirname(script), { recursive: true });
  cpSync(installer, script);
  cpSync(skill, join(build, 'skills', name), { recursive: true });
  cpSync(join(root, 'LICENSE'), join(build, 'LICENSE'));
  const [major, minor, patch] = version.split('.');
  const next = [major, minor, Number(patch) + 1].join('.');
  writeFileSync(join(build, 'VERSION'), next);
  writeFileSync(join(build, 'skills', name, 'VERSION'), next);
  assert.match(f.run('update', { script }), /Previous installation/);
  assert.equal(read(join(f.destination, 'VERSION')), next);
  assert.ok(!existsSync(join(f.destination, 'custom.md')));
  const backup = readdirSync(f.backups).find(path => path.startsWith('update-'));
  assert.equal(read(join(f.backups, backup, name, 'custom.md')), 'Local notes');
  assert.match(f.run('update', { code: 1 }), /would downgrade/);
});

test('uninstall preserves the complete skill and leaves sibling skills alone', t => {
  const f = fixture(t);
  f.run('install');
  writeFileSync(join(f.destination, 'custom.md'), 'Local notes');
  const sibling = join(dirname(f.destination), 'another-skill');
  mkdirSync(sibling);
  assert.match(f.run('uninstall'), /Uninstalled. Backup/);
  assert.ok(!existsSync(f.destination));
  assert.ok(existsSync(sibling));
  const backup = readdirSync(f.backups).find(path => path.startsWith('uninstall-'));
  assert.equal(read(join(f.backups, backup, name, 'custom.md')), 'Local notes');
});

test('an unmanaged installation is preserved', t => {
  const f = fixture(t);
  mkdirSync(f.destination, { recursive: true });
  const original = join(f.destination, 'SKILL.md');
  writeFileSync(original, 'Manual installation');
  for (const action of ['install', 'update', 'uninstall']) {
    assert.match(f.run(action, { code: 1 }), /unmanaged installation/);
    assert.equal(read(original), 'Manual installation');
  }
});

test('refuses linked destinations and leaves the target untouched', t => {
  const f = fixture(t);
  const target = join(f.scope, 'linked folder');
  mkdirSync(target);
  mkdirSync(dirname(f.destination), { recursive: true });
  symlinkSync(target, f.destination, process.platform === 'win32' ? 'junction' : 'dir');
  assert.match(f.run('install', { code: 1 }), /Expected a real directory/);
  assert.deepEqual(readdirSync(target), []);
});

test('an existing operation lock stops mutations', t => {
  const f = fixture(t);
  f.run('install');
  const lock = join(f.agents, '.faysaru-ux-design.lock');
  mkdirSync(lock);
  assert.match(f.run('uninstall', { code: 1 }), /holds the installer lock/);
  assert.ok(existsSync(lock));
  assert.ok(existsSync(f.destination));
});
