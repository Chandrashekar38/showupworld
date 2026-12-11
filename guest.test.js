import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import * as core from './core.js';

const app = readFileSync(new URL('./app.js', import.meta.url), 'utf8')
  .replace(/^import .*;\n/, '');

function open(storage, date) {
  const elements = new Map();
  const element = () => ({
    textContent: '', value: '', dataset: {},
    append() {}, replaceChildren(...children) { this.children = children; },
    setAttribute() {}, focus() {}
  });
  function get(id) {
    if (!elements.has(id)) elements.set(id, element());
    return elements.get(id);
  }
  runInNewContext(app, {
    ...core, dayKey: () => core.dayKey(date),
    document: { getElementById: get, createElement: element, addEventListener() {} },
    localStorage: { getItem: key => storage.get(key), setItem: (key, value) => storage.set(key, value) }
  });
  return get;
}

test('a returning guest opens their own goal with day 1 preserved on day 2', () => {
  const storage = new Map();
  const day1 = open(storage, new Date(2026, 11, 10, 19));
  assert.equal(day1('mode').textContent, 'Sample mode');
  day1('switch').onclick();
  day1('goalText').value = 'Read 15 minutes';
  day1('goalForm').onsubmit({ preventDefault() {} });
  day1('done').onclick();
  const saved = storage.get('showupworld.v1');
  assert.equal(JSON.parse(saved).logs['0'], 'done');
  const day2 = open(storage, new Date(2026, 11, 11, 9));
  assert.equal(day2('mode').textContent, 'My 30-day goal');
  assert.equal(day2('day').textContent, 'Day 2 of 30');
  assert.equal(day2('days').children[0].dataset.state, 'done');
  assert.equal(storage.get('showupworld.v1'), saved);
  day2('switch').onclick();
  assert.equal(day2('switch').textContent, 'Return to my goal');
  day2('switch').onclick();
  assert.equal(day2('goal').textContent, 'Read 15 minutes');
});
