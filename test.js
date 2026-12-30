const assert = require('assert');
const { parseTab, sum, months, ageing, money } = require('./logic.js');

const sales = parseTab('Sales', [
  ['actual', 'Month', 'Segment', 'Target'],          // any column order and case
  ['1,200', '2026-12', 'A', 1500],
  ['', '', '', ''],                                  // blank rows are skipped
  [800, '2026-11', 'B', '900']
]);
assert.strictEqual(sum(sales, 'Actual'), 2000);
assert.deepStrictEqual(months(sales), ['2026-11', '2026-12']);
assert.throws(() => parseTab('Sales', [['Month']]), /missing the column "Segment"/);
assert.throws(() => parseTab('Sales', [['Month', 'Segment', 'Target', 'Actual'], ['Dec', 'A', 1, 1]]), /row 2.*Month/);
assert.throws(() => parseTab('Stock', [['Item', 'Units', 'Value', 'Days'], ['x', 1, '', 3]]), /Value/);

const a = ageing([0, 30, 31, 90, 91].map(d => ({ Units: 1, Value: 10, Days: d })));
assert.deepStrictEqual(a.map(b => b.units), [2, 1, 1, 1]);

assert.strictEqual(money(12500000), '₹1.25 Cr');
assert.strictEqual(money(-250000), '−₹2.5 L');
assert.strictEqual(money(999), '₹999');
console.log('All tests passed');
