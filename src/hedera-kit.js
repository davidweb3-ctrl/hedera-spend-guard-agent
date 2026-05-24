import { AgentMode } from "@hashgraph/hedera-agent-kit";
import { allCorePlugins } from "@hashgraph/hedera-agent-kit/plugins";

export function getHederaAgentKitProfile() {
  return {
    package: "@hashgraph/hedera-agent-kit",
    mode: AgentMode.AUTONOMOUS,
    pluginCount: allCorePlugins.length,
    selectedSafetyPattern: "pre-execution policy gate for HBAR transfer intents",
    note:
      "The demo imports Hedera Agent Kit and uses demo mode unless testnet credentials are explicitly configured.",
  };
}
