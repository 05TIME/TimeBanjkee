# TIMEŒ TimeBanjkee

A Telegram Mini App prototype for focused work sessions, built with React, Vite, and TON Connect.

## Current status

- 25-minute local focus timer.
- Local completed-session counter; it is not a verified reward record.
- TON Connect UI integration is configured for the app domain.
- Token issuance, reward claims, referrals, leaderboards, and on-chain transfers are not enabled.
- No TIMEŒ token master contract or mainnet deployment is represented by this repository.

## Reward and security boundaries

The browser timer is a productivity feature only. It must not be used as proof of reward eligibility. Before points or tokens are credited, a backend must validate Telegram WebApp initData, enforce session and daily limits, apply anti-abuse checks, and write an auditable server-side ledger. Client-side code must never be allowed to set token balances.

Any future token allocation, maximum supply, emission schedule, conversion rate, vesting, claim rules, and liquidity plan require explicit approval and publication before users are promised rewards. The current tokenomics draft is in docs/TOKENOMICS-DRAFT.md and is not a launch commitment.

## Development

```bash
npm install
npm run dev
npm run build
```

## TON Connect

The provider uses the manifest at https://time-project-n8er.vercel.app/tonconnect-manifest.json. The manifest must be served over HTTPS from the production application domain. Update the URL in src/main.tsx if the production domain changes.

## Roadmap

1. Validate the frontend build and Telegram Mini App behavior.
2. Implement server-side Telegram authentication and a reward ledger.
3. Define reward policy and token supply only after user approval.
4. Build and test a TEP-74-compatible Jetton contract on TON testnet.
5. Conduct independent security review before considering mainnet.

Mainnet deployment, minting, liquidity funding, token sales, and real-money actions are out of scope without separate explicit approval.
