import { evaluateSpendIntent, formatDecision } from "./policy.js";
import { getHederaAgentKitProfile } from "./hedera-kit.js";

const sampleIntents = [
  {
    label: "small allowlisted transfer with no human approval needed",
    intent: {
      action: "transfer_hbar",
      recipient: "0.0.1001",
      amountTinybar: 500_000,
      memo: "demo-safe-small-transfer",
      humanApproved: false,
    },
    dayState: { spentTinybar: 250_000 },
  },
  {
    label: "larger allowlisted transfer that needs human approval",
    intent: {
      action: "transfer_hbar",
      recipient: "0.0.1002",
      amountTinybar: 1_500_000,
      memo: "demo-needs-approval",
      humanApproved: false,
    },
    dayState: { spentTinybar: 250_000 },
  },
  {
    label: "blocked recipient",
    intent: {
      action: "transfer_hbar",
      recipient: "0.0.9999",
      amountTinybar: 250_000,
      memo: "demo-blocked-recipient",
      humanApproved: true,
    },
    dayState: { spentTinybar: 250_000 },
  },
];

function runDemo() {
  const profile = getHederaAgentKitProfile();

  console.log("Hedera Spend-Guard Agent");
  console.log("========================");
  console.log(`Agent Kit package: ${profile.package}`);
  console.log(`Agent Kit mode: ${profile.mode}`);
  console.log(`Core plugin count discovered: ${profile.pluginCount}`);
  console.log(`Safety pattern: ${profile.selectedSafetyPattern}`);
  console.log("");

  for (const scenario of sampleIntents) {
    console.log(`Scenario: ${scenario.label}`);
    const decision = evaluateSpendIntent(scenario.intent, undefined, scenario.dayState);
    console.log(formatDecision(decision));
    console.log("---");
  }

  console.log(
    "No transaction was broadcast. Add Hedera testnet credentials only when you want to wire this gate into real Agent Kit tools."
  );
}

runDemo();
