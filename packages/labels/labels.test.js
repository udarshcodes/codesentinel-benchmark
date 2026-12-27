import { test } from "node:test";
import assert from "node:assert/strict";
import { normalizeLabel, formatCode } from "./labels.js";

test("normalizeLabel returns cleaned text", () => {
  assert.equal(normalizeLabel("  demo  "), "demo");
});

test("formatCode retains padding", () => {
  assert.equal(formatCode(7), "007");
});
