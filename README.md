# Hedera Spend-Guard Agent

Status: bounty demo, no mainnet spend.

## Purpose

Hedera Spend-Guard Agent is a small Week 1 Hedera AI Agent Bounty demo. It shows a basic agent workflow that checks an HBAR transfer intent against a human-readable spend policy before execution.

The demo focuses on a simple safety idea:

- an agent may propose a transfer;
- policy checks recipient, amount, daily cap, and human approval;
- unsafe intents are blocked before transaction construction;
- safe intents are clearly explained;
- nothing is broadcast by default.

## Bounty Fit

Hedera AI Agent Bounty Week 1 asks builders to ship a basic agent on Hedera using Hedera Agent Kit.

This project uses:

- `@hashgraph/hedera-agent-kit`;
- `@hashgraph/hedera-agent-kit/plugins`;
- a pre-execution payment-safety gate that can be wired in front of Hedera Agent Kit tools.

It also follows the bounty safety rule that agents should not be able to use or drain user funds without explicit user consent.

## Run

Install dependencies:

```bash
npm install
```

Run the demo:

```bash
npm run demo
```

Run tests:

```bash
npm test
```

Expected test result:

```text
4 tests pass
```

Optional dependency audit:

```bash
npm audit --omit=dev
```

Current audit notes are summarized in `SECURITY_NOTES.md`.

## Demo Scenarios

The CLI prints three policy decisions:

- small allowlisted transfer: allowed;
- larger transfer without human approval: blocked;
- unallowlisted recipient: blocked.

## Safety Boundary

This is not a custody product, wallet, audit, or mainnet app.

By default:

- no Hedera transaction is broadcast;
- no private key is required;
- no mainnet account is used;
- no funds are moved.

Only add Hedera testnet credentials if you want to wire the policy gate into a real Hedera Agent Kit testnet tool flow.

## Project Links

- Hedera AI Agent Bounty: https://ai-bounties.hedera.com/
- Hedera Agent Kit JS: https://github.com/hashgraph/hedera-agent-kit-js
- Feedback issue: https://github.com/hashgraph/hedera-agent-kit-js/issues/855
- Public repo: https://github.com/davidweb3-ctrl/hedera-spend-guard-agent

## Submission Checklist

- [x] Public GitHub repo.
- [ ] Demo or social URL.
- [x] Hedera Agent Kit feedback issue URL.
- [ ] Wallet address for payout.
- [ ] Bounty form submission.
