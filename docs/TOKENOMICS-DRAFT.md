# TIMEŒ Tokenomics — Working Draft

**Status:** Discussion model only. Not a final allocation, offer, or token launch commitment.

## Confirmed design direction

- Token name: TIMEŒ
- Symbol: TIMEŒ
- Network: TON
- Intended standard: TEP-74 Jetton
- First deployment environment: TON testnet
- Maximum supply: TBD
- Mainnet deployment: not authorized

## Illustrative allocation model

| Allocation | Share | Intended purpose |
|---|---:|---|
| Focus-to-Earn rewards | 40% | Rewards under verified and published eligibility rules |
| Ecosystem development | 20% | Product development and integrations |
| Treasury | 15% | Operating and contingency reserve |
| Liquidity | 10% | Potential future liquidity, subject to separate approval |
| Team and contributors | 10% | Long-term vesting for contributors |
| Community incentives | 5% | Community and partner programs |
| **Total** | **100%** | |

These percentages are a working model and may change before any deployment or public commitment.

## Supply must remain undecided

Do not choose a maximum supply until the reward model has been stress-tested against expected active users, retention, eligible sessions per user, daily and lifetime caps, points per verified session, emission horizon, unclaimed balances, conversion policy, treasury reserves, vesting, and any future liquidity requirements.

## Illustrative activity scenarios (not token supply)

At one eligible session per active user per day, and 10 internal focus points per session:

| Active users | Points per year |
|---:|---:|
| 1,000 | 3,650,000 |
| 5,000 | 18,250,000 |
| 10,000 | 36,500,000 |

Internal focus points must remain separate from token balances until a conversion and emission policy is approved.

## Required controls before rewards

1. Verify raw Telegram WebApp initData server-side using Telegram's documented validation procedure.
2. Record session start and completion on the server; do not trust browser-only timer completion.
3. Enforce daily limits, replay protection, rate limits, and abuse detection.
4. Maintain an auditable reward ledger with controlled adjustments.
5. Keep token claims disabled until rules, contract, and audit are ready.
6. Record on-chain transaction references for any future claims.

## Deployment gates

- Build and unit tests pass.
- Contract tests pass in a local emulator.
- Testnet deployment and getter/transfer tests pass.
- Metadata and wallet behavior are independently checked.
- Security review completed.
- Separate explicit approval obtained before any mainnet deployment, minting, liquidity funding, sale, or real-money action.
