import test from "node:test";
import assert from "node:assert/strict";
import { evaluateSpendIntent } from "../src/policy.js";

test("allows small allowlisted transfer", () => {
  const decision = evaluateSpendIntent(
    {
      action: "transfer_hbar",
      recipient: "0.0.1001",
      amountTinybar: 500_000,
      humanApproved: false,
    },
    undefined,
    { spentTinybar: 0 }
  );

  assert.equal(decision.allowed, true);
  assert.equal(decision.reasons.length, 0);
});

test("requires human approval above threshold", () => {
  const decision = evaluateSpendIntent(
    {
      action: "transfer_hbar",
      recipient: "0.0.1001",
      amountTinybar: 1_500_000,
      humanApproved: false,
    },
    undefined,
    { spentTinybar: 0 }
  );

  assert.equal(decision.allowed, false);
  assert.match(decision.reasons.join(" "), /Human approval required/);
});

test("blocks unallowlisted recipients", () => {
  const decision = evaluateSpendIntent(
    {
      action: "transfer_hbar",
      recipient: "0.0.9999",
      amountTinybar: 500_000,
      humanApproved: true,
    },
    undefined,
    { spentTinybar: 0 }
  );

  assert.equal(decision.allowed, false);
  assert.match(decision.reasons.join(" "), /not in the allowlist/);
});

test("blocks daily cap overflow", () => {
  const decision = evaluateSpendIntent(
    {
      action: "transfer_hbar",
      recipient: "0.0.1001",
      amountTinybar: 1_000_000,
      humanApproved: true,
    },
    undefined,
    { spentTinybar: 4_500_000 }
  );

  assert.equal(decision.allowed, false);
  assert.match(decision.reasons.join(" "), /exceeds max daily/);
});
