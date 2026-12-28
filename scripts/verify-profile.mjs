// SPDX-License-Identifier: MIT
// Copyright (c) 2026 MCP Tool Shop
// scripts/verify-profile.mjs
// Verifies charter-worlds/.github/profile/README.md stays free of stale private/pre-release
// notices and retains required public v1.0.0 release links.

import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const THIS_DIR = dirname(fileURLToPath(import.meta.url));
const DEFAULT_PROFILE_PATH = resolve(THIS_DIR, '..', 'profile', 'README.md');

const BANNED_PATTERNS = [
  { re: /pre-release notice/i, label: 'stale "Pre-Release Notice"' },
  { re: /organization is private/i, label: 'stale "organization is private" notice' },
  { re: /private,\s*active build/i, label: 'stale "Private, active build" status' },
  { re: /private while charter worlds is under active development/i, label: 'stale private development notice' },
  { re: /charter worlds v0\.8\.0/i, label: 'stale "Charter Worlds v0.8.0" version claim' },
  { re: /unified binary ws stage relay/i, label: 'stale neural WS relay architecture description' },
  { re: /users\.noreply\.github\.com/i, label: 'bouncing users.noreply.github.com contact' },
];

const REQUIRED_PATTERNS = [
  { re: /v1\.0\.0/, label: 'public v1.0.0 release reference' },
  { re: /https:\/\/github\.com\/charter-worlds\/charter-worlds/, label: 'charter-worlds repository link' },
  { re: /https:\/\/charter-worlds\.github\.io\/charter-worlds\/demo\//, label: 'live 3DGS showcase demo link' },
  { re: /https:\/\/charter-worlds\.github\.io\/charter-worlds\/handbook\//, label: 'Starlight handbook link' },
];

export function verifyProfileReadme(profilePath = DEFAULT_PROFILE_PATH) {
  const errors = [];
  if (!existsSync(profilePath)) {
    return { ok: false, errors: [`Missing profile README at ${profilePath}`] };
  }
  const content = readFileSync(profilePath, 'utf8');
  if (!content.trim()) {
    return { ok: false, errors: [`Profile README at ${profilePath} is empty`] };
  }

  for (const rule of BANNED_PATTERNS) {
    if (rule.re.test(content)) {
      errors.push(`[profile-drift] profile/README.md contains ${rule.label}`);
    }
  }
  for (const rule of REQUIRED_PATTERNS) {
    if (!rule.re.test(content)) {
      errors.push(`[profile-drift] profile/README.md is missing ${rule.label}`);
    }
  }

  return { ok: errors.length === 0, errors };
}

const isCliInvocation =
  process.argv[1] && resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url));

if (isCliInvocation) {
  const target = process.argv[2] ? resolve(process.argv[2]) : DEFAULT_PROFILE_PATH;
  const result = verifyProfileReadme(target);
  if (!result.ok) {
    console.error('[verify-profile] FAILED with', result.errors.length, 'error(s):');
    for (const err of result.errors) {
      console.error('  -', err);
    }
    process.exit(1);
  }
  console.log(JSON.stringify({ status: 'VERIFY_PROFILE_OK', path: target }, null, 2));
}
