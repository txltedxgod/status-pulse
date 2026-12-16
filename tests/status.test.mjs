import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

test('app/page.tsx fetches /api/status and supports en/uk localization', () => {
  const page = fs.readFileSync(path.join(root, 'app/page.tsx'), 'utf8');
  assert.match(page, /fetch\('\/api\/status'/);
  assert.match(page, /statuspulse_lang/);
  assert.match(page, /Welcome/);
  assert.match(page, /Вітаю/);
});

test('app/api/status/route.ts exports GET handler returning services and incidents', () => {
  const route = fs.readFileSync(path.join(root, 'app/api/status/route.ts'), 'utf8');
  assert.match(route, /export async function GET/);
  assert.match(route, /services/);
  assert.match(route, /incidents/);
});

test('UptimeBar.tsx renders history without hardcoded simulation indices', () => {
  const bar = fs.readFileSync(path.join(root, 'components/UptimeBar.tsx'), 'utf8');
  assert.doesNotMatch(bar, /i === 42 \|\| i === 18/);
});
