'use strict';
(function (g) {
  /** Parses "Payer 1200.50 A,B,C" lines. Amounts become integer paise (no float drift). */
  function parse(text) {
    return text.split('\n').map((l) => l.trim()).filter(Boolean).map((l, i) => {
      const m = l.match(/^(\S+)\s+(\d+(?:\.\d{1,2})?)\s+(\S+)$/);
      if (!m) throw new Error(`Line ${i + 1}: use "Payer amount name1,name2"`);
      const participants = [...new Set(m[3].split(',').filter(Boolean))];
      return { payer: m[1], amount: Math.round(parseFloat(m[2]) * 100), participants };
    });
  }
  /** Net balance per person: positive = is owed money. Remainder paise are spread deterministically. */
  function balances(expenses) {
    const b = {};
    for (const e of expenses) {
      const n = e.participants.length, base = Math.floor(e.amount / n), rem = e.amount - base * n;
      b[e.payer] = (b[e.payer] || 0) + e.amount;
      e.participants.forEach((p, i) => { b[p] = (b[p] || 0) - (base + (i < rem ? 1 : 0)); });
    }
    return b;
  }
  /** Greedy: largest debtor pays largest creditor. Yields at most (people - 1) transfers. O(n^2 log n). */
  function settle(bal) {
    const cr = [], db = [], out = [];
    for (const [n, v] of Object.entries(bal)) (v > 0 ? cr : db).push([n, Math.abs(v)]);
    const desc = (a, b) => b[1] - a[1];
    cr.sort(desc); db.sort(desc);
    while (cr.length && db.length && cr[0][1] > 0 && db[0][1] > 0) {
      const [c, d] = [cr[0], db[0]], x = Math.min(c[1], d[1]);
      out.push({ from: d[0], to: c[0], amount: x });
      c[1] -= x; d[1] -= x;
      if (!c[1]) cr.shift();
      if (!d[1]) db.shift();
      cr.sort(desc); db.sort(desc);
    }
    return out;
  }
  const api = { parse, balances, settle };
  if (typeof module === 'object') module.exports = api; else g.SettleUp = api;
})(this);
