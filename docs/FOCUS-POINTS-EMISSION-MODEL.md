# TIMEŒ Focus Points — Emission Model v0.1

**Status:** Modelling assumption only. Not a token promise, reward entitlement, or approved token-conversion policy.

## Baseline assumption

- One completed, server-verified focus session = 25 minutes.
- Provisional internal reward = **10 focus points per eligible session**.
- One session per active user per day is used for the baseline scenario only.
- Internal focus points are off-chain accounting units. They are not TIMEŒ Jettons, cash, transferable assets, or a claim against the token treasury.
- No points-to-token conversion rate is defined.
- No maximum token supply is inferred from these scenarios.

## Baseline activity scenarios

Assuming 365 days per year and one eligible session per active user per day:

| Daily active users | Points/day | Points/30-day month | Points/year |
|---:|---:|---:|---:|
| 1,000 | 10,000 | 300,000 | 3,650,000 |
| 5,000 | 50,000 | 1,500,000 | 18,250,000 |
| 10,000 | 100,000 | 3,000,000 | 36,500,000 |

Formula:
- Points/day = daily active users × eligible sessions per user per day × 10.
- Points/year = points/day × 365.

These are activity-volume scenarios, not a forecast of users or guaranteed issuance. Multiple sessions, eligibility rates, caps, and downtime change actual totals.

## Required policy decisions before production rewards

1. Define maximum eligible sessions per user per day and minimum anti-abuse interval.
2. Define whether paused, interrupted, offline, or overlapping sessions qualify.
3. Define eligibility, reversals, dispute handling, and account sanctions.
4. Define per-user and global daily/monthly reward budgets.
5. Define expiry or non-expiry of internal points and treatment of inactive accounts.
6. Define whether points are ever convertible; if so, approve a conversion rate, vesting, claim schedule, and emission budget separately.
7. Model abuse, bot farms, multi-accounting, and Sybil resistance before enabling rewards.

## Server and ledger controls

- Verify Telegram WebApp initData on the server, including signature and freshness.
- Accept completion only from server-recorded start/completion timestamps and verified elapsed duration.
- Enforce idempotency keys and reject duplicate or overlapping session completions.
- Maintain an append-only reward ledger with source session ID, user ID, rule version, points delta, reason, timestamp, and audit metadata.
- Apply corrections as compensating ledger entries; do not silently overwrite historical awards.
- Keep all privileged reward writes server-side. Never trust client-supplied points or token balances.
- Do not enable token claims or on-chain transfers as part of this model.

## Token supply boundary

The provisional Focus-to-Earn allocation remains 40% of a future token allocation model only. It does not define the total token supply or the value of a focus point. The Jetton maximum supply remains **TBD** until the complete reward, conversion, vesting, treasury, and emission model is approved and stress-tested.

## Release gates

- Product and abuse policy approved.
- Ledger schema and server-side award function reviewed.
- Automated tests cover duplicate sessions, caps, reversals, concurrent requests, and unauthorized writes.
- Monitoring and reconciliation are in place.
- Independent security review before any token claim or deployment.
- Testnet only for initial on-chain integration. Mainnet, minting, sales, liquidity, airdrops, and real-money actions remain disabled pending separate explicit approval.
