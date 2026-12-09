import { constants, copyFileSync, cpSync, lstatSync, mkdirSync, mkdtempSync, readFileSync,
  realpathSync, renameSync, rmdirSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const name = 'faysaru-ux-design';
const repository = 'FaisalZTN/faysaru-ux-design';
const marker = '.faysaru-installer.json';
const root = fileURLToPath(new URL('../', import.meta.url));
const source = join(root, 'skills', name);
const releases = 'https://api.github.com/repos/' + repository + '/releases/latest';
const help = 'Usage: node scripts/skill.mjs <install|update|uninstall|status|check-update> [--global]';
const versionPattern = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;

function entry(path) {
  try {
    return lstatSync(path);
  } catch (error) {
    if (error.code === 'ENOENT') return undefined;
    throw error;
  }
}

function directory(path, create = false) {
  let info = entry(path);
  if (!info && create) {
    try {
      mkdirSync(path);
    } catch (error) {
      if (error.code !== 'EEXIST') throw error;
    }
    info = lstatSync(path);
  }
  if (info && !info.isDirectory()) throw new Error('Expected a real directory: ' + path);
  return Boolean(info);
}

function readVersion(path) {
  if (!entry(path)?.isFile()) throw new Error('Expected a regular version file: ' + path);
  const version = readFileSync(path, 'utf8').trim();
  if (!versionPattern.test(version)) throw new Error('Invalid version in ' + path);
  return version;
}

function compareVersions(left, right) {
  const a = left.split('.').map(BigInt);
  const b = right.split('.').map(BigInt);
  for (let index = 0; index < a.length; index++) {
    if (a[index] > b[index]) return 1;
    if (a[index] < b[index]) return -1;
  }
  return 0;
}

function installedVersion(destination) {
  if (!directory(destination)) return null;
  const path = join(destination, marker);
  if (!entry(path)?.isFile()) return undefined;
  const data = JSON.parse(readFileSync(path, 'utf8'));
  if (data?.repository !== repository || data.format !== 1 ||
      typeof data.version !== 'string' || !versionPattern.test(data.version)) {
    throw new Error('Unrecognized installer metadata: ' + path);
  }
  return data.version;
}

async function checkUpdate(version) {
  if (!version) throw new Error('No managed installation at this scope. Run status for details.');
  const response = await fetch(releases, {
    headers: { Accept: 'application/vnd.github+json', 'User-Agent': name },
    signal: AbortSignal.timeout(10000),
    redirect: 'error',
  });
  if (response.status === 404) {
    console.log('No stable release found on GitHub.');
    return;
  }
  if (!response.ok) throw new Error('GitHub release lookup failed (HTTP ' + response.status + ').');
  const { tag_name: tag } = await response.json();
  if (typeof tag !== 'string' || !tag.startsWith('v') || !versionPattern.test(tag.slice(1))) {
    throw new Error('Unexpected release tag format.');
  }
  const message = compareVersions(tag.slice(1), version) > 0 ? 'Update available' : 'No newer release';
  console.log(message + ': installed v' + version + ', latest ' + tag);
  console.log('https://github.com/' + repository + '/releases/tag/' + tag);
}

function changeInstallation(action, agents, destination) {
  const current = installedVersion(destination);
  if (current === undefined) {
    throw new Error('Existing unmanaged installation. Move it to a backup manually: ' + destination);
  }
  if (action === 'install' && current) throw new Error('Already installed. Use update or status.');
  if (action === 'update' && !current) throw new Error('Skill is missing. Use install.');
  if (action === 'uninstall' && !current) {
    console.log('Skill is already absent.');
    return;
  }

  let version;
  if (action !== 'uninstall') {
    version = readVersion(join(root, 'VERSION'));
    if (version !== readVersion(join(source, 'VERSION')) || !entry(join(source, 'SKILL.md'))?.isFile()) {
      throw new Error('The source skill is incomplete or its version does not match.');
    }
    if (current && compareVersions(version, current) <= 0) {
      if (version !== current) throw new Error('Update would downgrade v' + current + ' to v' + version + '.');
      console.log('v' + version + ' is already installed.');
      return;
    }
  }

  const backups = join(agents, 'faysaru-ux-design-backups');
  directory(backups, true);
  const transaction = mkdtempSync(join(backups, action + '-'));
  const previous = join(transaction, name);
  if (action === 'uninstall') {
    renameSync(destination, previous);
    console.log('Uninstalled. Backup: ' + previous);
    return;
  }

  const stage = join(transaction, 'staged');
  try {
    cpSync(source, stage, {
      recursive: true,
      filter(path) {
        const info = lstatSync(path);
        if (!info.isDirectory() && !info.isFile()) throw new Error('Unsafe source entry: ' + path);
        return true;
      },
    });
    copyFileSync(join(root, 'LICENSE'), join(stage, 'LICENSE'), constants.COPYFILE_EXCL);
    writeFileSync(join(stage, marker), JSON.stringify({ repository, format: 1, version }) + '\n', { flag: 'wx' });
  } catch (error) {
    throw new Error('Unable to stage the skill. Inspect ' + transaction + '. ' + error.message);
  }

  if (current) renameSync(destination, previous);
  try {
    if (entry(destination)) throw new Error('Destination appeared during installation: ' + destination);
    renameSync(stage, destination);
  } catch (error) {
    if (current && !entry(destination)) renameSync(previous, destination);
    throw new Error('Install failed. Inspect ' + transaction + '. ' + error.message);
  }
  if (current) console.log('Previous installation: ' + previous);
  else rmdirSync(transaction);
  console.log('Installed v' + version + ': ' + destination);
}

async function main([action, ...options]) {
  if (!action || action === '--help') {
    console.log(help);
    return;
  }
  if (!['install', 'update', 'uninstall', 'status', 'check-update'].includes(action) ||
      options.length > 1 || options.some(option => option !== '--global')) {
    throw new Error(help);
  }
  const scope = realpathSync(options.includes('--global') ? homedir() : process.cwd());
  const agents = join(scope, '.agents');
  const skills = join(agents, 'skills');
  const destination = join(skills, name);

  if (action === 'status' || action === 'check-update') {
    directory(agents);
    directory(skills);
    const version = installedVersion(destination);
    if (action === 'check-update') return checkUpdate(version);
    const state = version ? 'Installed v' + version : version === null ? 'Absent' : 'Unmanaged';
    console.log(state + ': ' + destination);
    return;
  }

  const install = action === 'install';
  if (!directory(agents, install) || !directory(skills, install)) {
    if (action === 'uninstall') console.log('Skill is already absent.');
    else throw new Error('Skill is missing. Use install.');
    return;
  }
  const lock = join(agents, '.faysaru-ux-design.lock');
  try {
    mkdirSync(lock);
  } catch (error) {
    if (error.code === 'EEXIST') throw new Error('Another operation holds the installer lock: ' + lock);
    throw error;
  }
  try {
    changeInstallation(action, agents, destination);
  } finally {
    rmdirSync(lock);
  }
}

try {
  await main(process.argv.slice(2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
