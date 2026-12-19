import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { hasTranslation, translateText } from './uiText.js';
import { TOPIC_GUIDES } from '../data/topicGuides.js';
import { POLICIES } from '../data/policies.js';
import * as tools from '../data/categoryMicroApps.js';
import { getCategoryQuickPrompts } from '../data/categoryChatConfigs.js';

import { PORTAL_CATEGORIES } from '../data/portalCategories.js';

const texts = new Set();
// Units, ids and names that stay the same in every language.
const SAME = /^(g\/dL|\/µL|mg\/dL|%|U\/L|HbA1c \(%\)|CBC|LFT \/ KFT|ALT \/ SGPT \(U\/L\)|AST \/ SGOT \(U\/L\)|)$/;
const collect = (value, key) => {
  if (typeof value === 'string') { if (key !== 'id' && key !== 'key' && !SAME.test(value)) texts.add(value); }
  else if (value && typeof value === 'object') Object.entries(value).forEach(([k, v]) => collect(v, k));
};
collect(TOPIC_GUIDES);
Object.values(tools).forEach((v) => collect(v));
PORTAL_CATEGORIES.filter((c) => c.id !== 'symptoms').forEach((c) => { texts.add(c.name); texts.add(c.description); texts.add(c.examplePrompt); });
POLICIES.forEach((p) => { texts.add(p.title); texts.add(p.summary); });
['symptoms', 'personal-health', 'family', 'parenting', 'food-nutrition', 'mind-emotions', 'sleep', 'beauty', 'medicine-tests', 'medicines', 'nri-health', 'health-schemes-india', 'private-health', 'my-research', 'family-health'].forEach((id) => getCategoryQuickPrompts(id).forEach((q) => texts.add(q)));
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).forEach((entry) => {
  const path = `${dir}/${entry.name}`;
  if (entry.isDirectory()) return walk(path);
  if (!entry.name.endsWith('.jsx')) return undefined;
  for (const m of fs.readFileSync(path, 'utf8').matchAll(/\btx\((?:"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)')/g)) texts.add(m[1] !== undefined ? JSON.parse(`"${m[1]}"`) : m[2]);
  return undefined;
});
walk('src/components');

test('every screen text has Hindi, Marathi and Gujarati', () => {
  for (const lang of ['HI', 'MR', 'GU']) assert.deepEqual([...texts].filter((s) => !hasTranslation(lang, s)), [], lang);
});
test('placeholders are filled and English falls back', () => {
  assert.equal(translateText('EN', 'Learn about {x}', { x: 'CBC' }), 'Learn about CBC');
  assert.match(translateText('HI', 'Learn about {x}', { x: 'CBC' }), /CBC/);
});
