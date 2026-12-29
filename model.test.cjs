const test = require("node:test");
const assert = require("node:assert/strict");
const { sampleTape, scanTransfers } = require("./model.js");
test("includes the exact cutoff and preserves chronological order", () => {
  const hit = scanTransfers(sampleTape(), 500000);
  assert.equal(hit.total, 3125000);
  assert.deepEqual(
    hit.matches.map((row) => row.time),
    ["10:05", "11:22", "12:00", "13:05"],
  );
});
test("exchange destination differs from origin", () => {
  assert.equal(scanTransfers(sampleTape(), 500000, true).total, 1300000);
  assert.equal(scanTransfers(sampleTape(), 800000).matches.length, 2);
});
test("a threshold can exceed all transfers", () => {
  assert.deepEqual(scanTransfers(sampleTape(), 1250000), { matches: [], total: 0 });
  assert.throws(() => scanTransfers([], NaN));
  assert.throws(() => scanTransfers([{ usd: -1 }], 0));
});
