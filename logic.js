// Pure data functions, shared by the page and test.js.
var TABS = {
  Sales: ['Month', 'Segment', 'Target', 'Actual'],
  Cash: ['Month', 'Cash', 'Collections', 'Receivables', 'Overdue'],
  Stock: ['Item', 'Units', 'Value', 'Days']
};
var TEXT_COLUMNS = ['Month', 'Segment', 'Item'];
var BUCKETS = [['0–30 days', 30], ['31–60 days', 60], ['61–90 days', 90], ['Over 90 days', Infinity]];

// Turns a sheet's rows (header row first) into objects; throws rather than show wrong numbers.
function parseTab(tab, values) {
  var header = (values[0] || []).map(function (h) { return String(h).trim().toLowerCase(); });
  var cols = TABS[tab].map(function (name) {
    var i = header.indexOf(name.toLowerCase());
    if (i < 0) throw new Error('Tab "' + tab + '" is missing the column "' + name + '".');
    return i;
  });
  return values.slice(1)
    .map(function (row, n) { return { row: row, line: n + 2 }; })
    .filter(function (r) { return r.row.some(function (c) { return String(c).trim() !== ''; }); })
    .map(function (r) {
      var out = {};
      TABS[tab].forEach(function (name, k) {
        var raw = String(r.row[cols[k]] == null ? '' : r.row[cols[k]]).trim();
        var bad = function () { throw new Error('Tab "' + tab + '", row ' + r.line + ': "' + raw + '" is not a valid ' + name + '.'); };
        if (name === 'Month') {
          if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(raw)) bad();
          out[name] = raw;
        } else if (TEXT_COLUMNS.indexOf(name) >= 0) {
          out[name] = raw;
        } else {
          var num = Number(raw.replace(/[,₹\s]/g, ''));
          if (raw === '' || !isFinite(num)) bad();
          out[name] = num;
        }
      });
      return out;
    });
}

function sum(rows, key) {
  return rows.reduce(function (t, r) { return t + r[key]; }, 0);
}

function months(rows) {
  return rows.map(function (r) { return r.Month; })
    .filter(function (m, i, a) { return a.indexOf(m) === i; }).sort();
}

function ageing(stock) {
  var floor = -Infinity;
  return BUCKETS.map(function (b) {
    var lo = floor, hi = b[1];
    floor = hi;
    var rows = stock.filter(function (r) { return r.Days > lo && r.Days <= hi; });
    return { label: b[0], rows: rows, units: sum(rows, 'Units'), value: sum(rows, 'Value') };
  });
}

// Indian short form: lakh and crore.
function money(n) {
  var a = Math.abs(n), s = n < 0 ? '−' : '';
  if (a >= 1e7) return s + '₹' + (a / 1e7).toFixed(2) + ' Cr';
  if (a >= 1e5) return s + '₹' + (a / 1e5).toFixed(1) + ' L';
  return s + '₹' + Math.round(a).toLocaleString('en-IN');
}

if (typeof module !== 'undefined') module.exports = { TABS: TABS, parseTab: parseTab, sum: sum, months: months, ageing: ageing, money: money };
