export const defaultPolicy = Object.freeze({
  name: "demo-hbar-spend-policy",
  network: "testnet",
  maxTinybarPerTransfer: 2_000_000,
  maxDailyTinybar: 5_000_000,
  allowedRecipients: ["0.0.1001", "0.0.1002"],
  requireHumanApprovalAboveTinybar: 1_000_000,
});

export function evaluateSpendIntent(intent, policy = defaultPolicy, dayState = {}) {
  const reasons = [];
  const amount = Number(intent.amountTinybar);
  const spentToday = Number(dayState.spentTinybar ?? 0);

  if (!intent || intent.action !== "transfer_hbar") {
    reasons.push("Unsupported action. Only transfer_hbar is allowed in this demo.");
  }

  if (!Number.isSafeInteger(amount) || amount <= 0) {
    reasons.push("Amount must be a positive integer in tinybar.");
  }

  if (!policy.allowedRecipients.includes(intent.recipient)) {
    reasons.push(`Recipient ${intent.recipient} is not in the allowlist.`);
  }

  if (amount > policy.maxTinybarPerTransfer) {
    reasons.push(
      `Amount ${amount} exceeds max per transfer ${policy.maxTinybarPerTransfer}.`
    );
  }

  if (spentToday + amount > policy.maxDailyTinybar) {
    reasons.push(
      `Daily total ${spentToday + amount} exceeds max daily ${policy.maxDailyTinybar}.`
    );
  }

  const needsHumanApproval = amount > policy.requireHumanApprovalAboveTinybar;
  const allowed = reasons.length === 0 && (!needsHumanApproval || intent.humanApproved === true);

  if (needsHumanApproval && intent.humanApproved !== true) {
    reasons.push(
      `Human approval required above ${policy.requireHumanApprovalAboveTinybar} tinybar.`
    );
  }

  return {
    allowed,
    mode: policy.network,
    intent,
    policy: policy.name,
    reasons,
    safetySummary: allowed
      ? "Allowed by policy. Demo mode does not broadcast by default."
      : "Blocked before transaction construction.",
  };
}

export function formatDecision(decision) {
  return [
    `Decision: ${decision.allowed ? "ALLOW" : "BLOCK"}`,
    `Action: ${decision.intent.action}`,
    `Recipient: ${decision.intent.recipient}`,
    `Amount tinybar: ${decision.intent.amountTinybar}`,
    `Policy: ${decision.policy}`,
    `Summary: ${decision.safetySummary}`,
    decision.reasons.length ? `Reasons:\n- ${decision.reasons.join("\n- ")}` : "Reasons: none",
  ].join("\n");
}
