// Run: node test.mjs
import assert from 'node:assert/strict';
import { goalDay, weekOf, parseGoals, formatGoals } from './logic.js';

assert.equal(goalDay(new Date(2027, 0, 1, 3, 59)), '2026-12-31');
assert.equal(goalDay(new Date(2027, 0, 1, 4, 0)), '2027-01-01');
assert.equal(goalDay(new Date(2027, 0, 1, 23, 59)), '2027-01-01');
assert.equal(weekOf('2027-01-03'), '2027-01-03');
assert.equal(weekOf('2027-01-02'), '2026-12-27');

const text = 'Goal: A: b\nWhy: c\nStep: d\nPlan: e\nPlan: f\n\nGoal: g';
assert.deepEqual(parseGoals(text)[0], { goal: 'A: b', why: 'c', step: 'd', plan: ['e', 'f'] });
assert.equal(formatGoals(parseGoals(text)), text);
for (const bad of ['', 'Why: x', 'Goal: x\nhello', 'Goal: x\nWhy: y\nWhy: z', 'Goal:']) assert.throws(() => parseGoals(bad));
console.log('ok');
