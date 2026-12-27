import assert from "node:assert/strict";
import test from "node:test";
import { taxAmount, firstOrFallback, greeting, safeSum, calculateExpression } from "../web/logic.js";
import { attachRefresh, startTicker, collectOrders, updatePanel, renderNotice } from "../web/runtime.js";

test("tax rate is a percentage", () => assert.equal(taxAmount(200, 5), 10));
test("empty array receives fallback", () => assert.equal(firstOrFallback([], "none"), "none"));
test("greeting uses supplied name", () => assert.equal(greeting("Ada"), "Hello, Ada"));
test("safe sum remains correct", () => assert.equal(safeSum([5, 10]), 15));
test("refresh subscription is disposable", () => {
  let added = 0;
  let removed = 0;
  const target = {
    addEventListener() { added++; },
    removeEventListener() { removed++; }
  };
  const dispose = attachRefresh(target, () => {});
  dispose();
  assert.equal(added, 1);
  assert.equal(removed, 1);
});
test("ticker cleanup clears registered handle", () => {
  const cancelled = [];
  const fakeClock = {
    setInterval() { return 17; },
    clearInterval(id) { cancelled.push(id); }
  };
  startTicker(fakeClock, () => {})();
  assert.deepEqual(cancelled, [17]);
});
test("order retrieval preserves ordering", async () => {
  const db = {
    async findUnique({ id }) { return { id }; },
    async findMany({ ids }) { return ids.map(id => ({ id })).reverse(); }
  };
  assert.deepEqual(await collectOrders(db, [2, 1]), [{ id: 2 }, { id: 1 }]);
});
test("runtime-generated selectors remain usable", () => {
  const classes = [];
  const panel = { classList: { add(x) { classes.push(x); }, toggle(x) { classes.push(x); } } };
  updatePanel(panel, "ready");
  assert.deepEqual(classes, ["panel-active", "panel-ready"]);
  classes.length = 0;
  updatePanel(panel, "loading");
  assert.deepEqual(classes, ["panel-active", "panel-loading"]);
});

test("batch retrieval uses one query and preserves order", async () => {
  let calls = 0;
  const db = {
    async findUnique({ id }) { calls++; return { id }; },
    async findMany({ ids }) { calls++; return ids.map(id => ({ id })).reverse(); }
  };
  assert.deepEqual(await collectOrders(db, [3, 1, 2]), [{ id: 3 }, { id: 1 }, { id: 2 }]);
  assert.equal(calls, 1);
});
test("arithmetic formula works", () => assert.equal(calculateExpression("2 + 3 * 4"), 14));
test("calculator rejects function calls", () => {
  assert.throws(() => calculateExpression("Math.max(1, 2)"));
});
test("notice displays user text literally", () => {
  const element = { textContent: "", innerHTML: "" };
  renderNotice(element, "<b>Report</b>");
  assert.equal(element.textContent, "<b>Report</b>");
  assert.equal(element.innerHTML, "");
});

test("legacy order adapter retains missing records and duplicates", async () => {
  const db = {
    async findUnique({ id }) { return id === 2 ? null : { id }; }
  };
  assert.deepEqual(await collectOrders(db, [1, 2, 1]), [{ id: 1 }, null, { id: 1 }]);
});

test("partial batch adapter retains missing records and duplicates", async () => {
  const db = {
    async findUnique({ id }) { return id === 2 ? null : { id }; },
    async findMany({ ids }) { return ids.filter(id => id !== 2).map(id => ({ id })); }
  };
  assert.deepEqual(await collectOrders(db, [1, 2, 1]), [{ id: 1 }, null, { id: 1 }]);
});
