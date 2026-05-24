# Security Notes

## Demo Boundary

This demo does not broadcast Hedera transactions by default.

The safety gate runs before transaction construction and returns an explicit allow/block decision for a proposed HBAR transfer intent.

## No Secret Handling

The repository includes only `.env.example`.

Do not commit:

- Hedera account IDs tied to real funds;
- private keys;
- API keys;
- wallet seed phrases.

## Dependency Audit

`npm audit --omit=dev` currently reports transitive issues through the official Hedera Agent Kit / Hiero SDK dependency tree:

- `protobufjs`;
- `ws`;
- `@hiero-ledger/sdk`;
- `@hashgraph/hedera-agent-kit`.

The demo does not parse untrusted protobuf descriptors, run a public server, or broadcast transactions. Still, these audit results are useful feedback for the Agent Kit maintainers and should be included in the bounty feedback link.

## Production Gap

Before turning this into a real agent:

- add explicit human approval for every transfer above policy threshold;
- keep private keys outside the agent runtime when possible;
- log approved actions to an append-only audit trail;
- separate policy decision from transaction submission;
- add testnet integration tests with low-balance accounts only.

