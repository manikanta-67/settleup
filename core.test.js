const test = require('node:test'), assert = require('node:assert');
const S = require('./core.js');
test('balances sum to zero and settle clears all debts', () => {
  const ex = S.parse('A 1000 A,B,C\nB 333 A,B,C\nC 1 A,B');
  const b = S.balances(ex);
  assert.equal(Object.values(b).reduce((x, y) => x + y, 0), 0);
  const tx = S.settle(b);
  assert.ok(tx.length <= Object.keys(b).length - 1);
  tx.forEach((t) => { b[t.from] += t.amount; b[t.to] -= t.amount; });
  assert.ok(Object.values(b).every((v) => v === 0));
});
test('rejects malformed input', () => assert.throws(() => S.parse('oops')));
