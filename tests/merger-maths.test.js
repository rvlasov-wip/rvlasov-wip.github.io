// Run: node --test tests/*.test.js
const { test } = require("node:test"), assert = require("node:assert");
const m = require("../assets/merger-maths.js");
const deal = { aPrice: 40, aShares: 100, aIncome: 200, tPrice: 25, tShares: 50, tIncome: 100, premium: 20, stock: 100, rate: 6, tax: 25, amort: 0, synergies: 0 };
const near = (a, b) => assert.ok(Math.abs(a - b) < 0.01, `${a} is not ${b}`);

test("all stock: 1,500 offer, 37.5m new shares, 300 / 137.5 = 2.18", () => {
  const r = m(deal); near(r.offer, 1500); near(r.newShares, 37.5); near(r.accretion, 9.09); near(r.targetOwns, 27.27); near(r.offerPE, 15);
});
test("all debt: 90 interest costs 67.5 after tax", () => { const r = m({ ...deal, stock: 0 }); near(r.newEps, 2.325); near(r.accretion, 16.25); });
test("break-even synergies give exactly zero change", () => {
  const d = { ...deal, premium: 100, amort: 20 }, r = m(d); assert.ok(r.accretion < 0); near(m({ ...d, synergies: r.breakEven }).accretion, 0);
});
test("same P/E, all stock changes nothing", () => near(m({ ...deal, premium: 0, tPrice: 40 }).accretion, 0));
test("a loss-making acquirer has no accretion figure", () => assert.equal(m({ ...deal, aIncome: -5 }).accretion, null));
