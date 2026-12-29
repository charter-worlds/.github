#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const DEFAULT_PROFILE_PATH = 'profile/README.md';
const DEFAULT_LICENSE_PATH = 'LICENSE';
const DEFAULT_PACKAGE_JSON_URL =
  'https://raw.githubusercontent.com/charter-worlds/charter-worlds/main/package.json';
const DEFAULT_REPO_META_URL =
  'https://api.github.com/repos/charter-worlds/charter-worlds';

const STALE_PATTERNS = [
  { label: 'stale Pre-Release Notice', pattern: /pre-release notice/i },
  { label: 'stale "Private, active build" status', pattern: /private,\s*active build/i },
  { label: 'stale private organization notice', pattern: /organization is private/i },
  { label: 'stale active-development privacy notice', pattern: /private while charter worlds is under active development/i },
  { label: 'stale "Charter Worlds v0.8.0" version claim', pattern: /charter worlds v0\.8\.0/i },
  { label: 'stale neural WS relay architecture description', pattern: /unified binary ws stage relay/i },
  { label: 'bouncing users.noreply.github.com contact', pattern: /users\.noreply\.github\.com/i },
];

const REQUIRED_LINKS = [
  { label: 'Live Demo URL', url: 'https://charter-worlds.github.io/charter-worlds/demo/' },
  { label: 'Landing Page URL', url: 'https://charter-worlds.github.io/charter-worlds/' },
  { label: 'Starlight Handbook URL', url: 'https://charter-worlds.github.io/charter-worlds/handbook/' },
  { label: 'npm Package URL', url: 'https://www.npmjs.com/package/charter-worlds' },
];

function parseArgs(argv) {
  const options = {
    profile: DEFAULT_PROFILE_PATH,
    license: DEFAULT_LICENSE_PATH,
    packageJson: DEFAULT_PACKAGE_JSON_URL,
    repoMeta: DEFAULT_REPO_META_URL,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--profile' && argv[i + 1]) {
      options.profile = argv[++i];
    } else if (arg === '--license' && argv[i + 1]) {
      options.license = argv[++i];
    } else if (arg === '--package-json' && argv[i + 1]) {
      options.packageJson = argv[++i];
    } else if (arg === '--repo-meta' && argv[i + 1]) {
      options.repoMeta = argv[++i];
    } else if (arg === '--help' || arg === '-h') {
      console.log(
        [
          'Usage: node scripts/check-profile-sync.mjs [options]',
          '',
          'Options:',
          `  --profile <path>          Path to profile README (default: ${DEFAULT_PROFILE_PATH})`,
          `  --license <path>          Path to LICENSE file (default: ${DEFAULT_LICENSE_PATH})`,
          `  --package-json <url|path> Flagship package.json URL or local file`,
          `  --repo-meta <url|path>    GitHub API repo metadata URL or local file`,
        ].join('\n'),
      );
      process.exit(0);
    } else {
      throw new Error(`Unknown or incomplete argument: ${arg}`);
    }
  }

  return options;
}

async function loadJsonSource(source, label) {
  if (/^https?:\/\//i.test(source)) {
    const headers = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'charter-worlds-org-profile-sync',
    };
    const token = process.env.GITHUB_TOKEN?.trim();
    if (token && source.startsWith('https://api.github.com/')) {
      headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(source, { headers });
    if (!response.ok) {
      throw new Error(
        `Failed to fetch ${label} from ${source}: HTTP ${response.status} ${response.statusText}`,
      );
    }
    return response.json();
  }

  const resolved = path.resolve(source);
  const raw = fs.readFileSync(resolved, 'utf8');
  return JSON.parse(raw);
}

function findFlagshipTableRow(markdown) {
  const lines = markdown.split(/\r?\n/);
  return (
    lines.find((line) =>
      /^\|\s*\[`charter-worlds`\]\(https:\/\/github\.com\/charter-worlds\/charter-worlds\)\s*\|/.test(
        line.trim(),
      ),
    ) ?? null
  );
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  const errors = [];

  const profilePath = path.resolve(options.profile);
  if (!fs.existsSync(profilePath)) {
    throw new Error(`Profile README not found at ${profilePath}`);
  }
  const profileContent = fs.readFileSync(profilePath, 'utf8');

  const licensePath = path.resolve(options.license);
  if (!fs.existsSync(licensePath)) {
    errors.push(`Missing root LICENSE file at ${options.license}.`);
  } else {
    const licenseContent = fs.readFileSync(licensePath, 'utf8');
    if (!licenseContent.includes('MIT License')) {
      errors.push(`LICENSE file at ${options.license} does not contain "MIT License".`);
    }
    if (!licenseContent.includes('Copyright (c) 2026 MCP Tool Shop')) {
      errors.push(
        `LICENSE file at ${options.license} does not contain "Copyright (c) 2026 MCP Tool Shop".`,
      );
    }
  }

  for (const { label, pattern } of STALE_PATTERNS) {
    if (pattern.test(profileContent)) {
      errors.push(`Profile README contains ${label} (matched ${pattern}).`);
    }
  }

  for (const { label, url } of REQUIRED_LINKS) {
    if (!profileContent.includes(url)) {
      errors.push(`Profile README is missing required ${label}: ${url}`);
    }
  }

  const pkg = await loadJsonSource(options.packageJson, 'flagship package.json');
  const version = typeof pkg?.version === 'string' ? pkg.version.trim() : '';
  if (!version) {
    throw new Error('Flagship package.json is missing a valid "version" string.');
  }
  const expectedVersionTag = `v${version}`;

  const repoMeta = await loadJsonSource(options.repoMeta, 'GitHub repository metadata');
  const isPublicRepo =
    repoMeta?.private === false ||
    (typeof repoMeta?.visibility === 'string' &&
      repoMeta.visibility.toLowerCase() === 'public');

  const flagshipRow = findFlagshipTableRow(profileContent);
  if (!flagshipRow) {
    errors.push(
      'Profile README is missing the flagship `charter-worlds` row in the Repositories table.',
    );
  } else {
    const cells = flagshipRow
      .trim()
      .replace(/^\|/, '')
      .replace(/\|$/, '')
      .split('|')
      .map((cell) => cell.trim());
    const statusCell = cells[2] ?? '';

    if (!statusCell.includes(expectedVersionTag)) {
      errors.push(
        `Flagship table status "${statusCell}" does not match published package.json version "${expectedVersionTag}".`,
      );
    }

    if (isPublicRepo) {
      if (!/\bpublic\b/i.test(statusCell) || /\bprivate\b/i.test(statusCell)) {
        errors.push(
          `Flagship repository is public on GitHub, but profile table status is "${statusCell}".`,
        );
      }
    } else if (!/\bprivate\b/i.test(statusCell)) {
      errors.push(
        `Flagship repository is not public in GitHub metadata (private=${String(repoMeta?.private)}, visibility=${String(repoMeta?.visibility)}), but profile table status is "${statusCell}".`,
      );
    }
  }

  if (!profileContent.includes(expectedVersionTag)) {
    errors.push(
      `Profile README does not reference published flagship version "${expectedVersionTag}".`,
    );
  }

  if (errors.length > 0) {
    console.error('Org profile sync check FAILED:');
    for (const err of errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  console.log(
    `Org profile sync check PASSED (charter-worlds ${expectedVersionTag}, visibility=${isPublicRepo ? 'public' : 'private'}).`,
  );
}

main().catch((err) => {
  console.error(`Org profile sync check ERROR: ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
});
