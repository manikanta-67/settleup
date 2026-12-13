'use strict';
function run() {
  const out = $('#out'); out.replaceChildren();
  try {
    const tx = SettleUp.settle(SettleUp.balances(SettleUp.parse($('#in').value)));
    if (!tx.length) return void out.append(el('p', {}, 'Everyone is settled.'));
    out.append(el('table', {}, ...tx.map((t) => el('tr', {}, el('td', {}, `${t.from} pays ${t.to}`), el('td', {}, inr(t.amount / 100))))));
  } catch (e) { out.append(el('p', { className: 'err' }, e.message)); }
}
$('#in').addEventListener('input', run); run();
