"use strict";
function sampleTape() {
  return [
    ["09:12", "Studio", "Pool", 80000],
    ["09:40", "Reserve", "Exchange", 250000],
    ["10:05", "Exchange", "Vault", 625000],
    ["10:16", "Vault", "Pool", 450000],
    ["11:22", "Reserve", "Exchange", 800000],
    ["12:00", "Pool", "Vault", 1200000],
    ["12:38", "Vault", "Studio", 125000],
    ["13:05", "Studio", "Exchange", 500000],
  ].map(([time, from, to, usd]) => ({ time, from, to, usd }));
}
function scanTransfers(tape, threshold, toExchange = false) {
  if (!Number.isSafeInteger(threshold) || threshold < 0)
    throw new RangeError("Choose a whole dollar threshold");
  const matches = tape.filter((row) => {
    if (!Number.isSafeInteger(row.usd) || row.usd < 0)
      throw new RangeError("Expected a nonnegative transfer value");
    return row.usd >= threshold && (!toExchange || row.to === "Exchange");
  });
  const total = matches.reduce((sum, row) => sum + row.usd, 0);
  return { matches, total };
}
if (typeof module !== "undefined") module.exports = { sampleTape, scanTransfers };
