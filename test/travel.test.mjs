import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { checkPlan, generatePlan } from '../travel.mjs';

const sample = JSON.parse(await readFile(new URL('../seed/demo.json', import.meta.url), 'utf8'));

test('adds costs and labels example facts as unverified', () => {
  const result = checkPlan(sample, 'synthetic_demo');
  assert.equal(result.totalMinor, 43000);
  assert.equal(result.overBudget, false);
  assert.deepEqual(result.conflicts, []);
  assert.equal(result.activities[0].factCheck, 'unverified');
  assert.equal(result.activities[0].source.kind, 'synthetic_demo');
});

test('detects overlaps and over-budget plans', () => {
  const plan = structuredClone(sample);
  plan.activities[1].start = '11:00';
  plan.budgetMinor = 100;
  const result = checkPlan(plan);
  assert.equal(result.overBudget, true);
  assert.deepEqual(result.conflicts, [[1, 2]]);
});

test('rejects nonexistent dates and invalid amounts', () => {
  const plan = structuredClone(sample);
  plan.activities[0].date = '2027-02-30';
  assert.throws(() => checkPlan(plan));
  assert.throws(() => checkPlan({ ...sample, budgetMinor: -1 }));
});

test('client targets loopback and labels model output', async () => {
  const result = await generatePlan('test-model', '測試', async (url, options) => {
    assert.equal(url, 'http://127.0.0.1:11434/api/chat');
    assert.equal(options.redirect, 'error');
    assert.equal(JSON.parse(options.body).model, 'test-model');
    return new Response(JSON.stringify({ message: { content: JSON.stringify(sample) } }));
  });
  assert.equal(result.activities[0].source.kind, 'llm_generated');
});
