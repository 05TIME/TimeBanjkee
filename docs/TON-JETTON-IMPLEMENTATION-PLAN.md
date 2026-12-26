# TIMEŒ TON Jetton implementation plan

**Status:** Engineering specification for testnet-first implementation. No token has been deployed or minted.

## Chain and token identity

- Network: The Open Network (TON).
- Fungible-token interface: TEP-74 Jetton.
- Working name and symbol: TIMEŒ.
- Wallet connection: TON Connect.
- First chain target: TON testnet.
- Maximum supply: intentionally unset pending a separate tokenomics decision.
- Mainnet: prohibited until separate explicit approval.

A Jetton is represented by a master contract and per-holder Jetton wallet contracts. Implement and test both sides against the official TEP-74 behavior; do not substitute an ERC-20 contract or bridge token.

## Separation of activity, points, and tokens

1. The TIMEŒ CHAMBER backend is authoritative for Telegram identity and verified focus-session duration.
2. A reward service consumes only completed, server-verified sessions and applies published eligibility rules, per-user/day limits, replay protection, and abuse controls.
3. The service writes an append-only internal reward ledger with idempotency keys and audit metadata.
4. Internal focus points are not Jettons and must never be presented as transferable or redeemable tokens.
5. A future claim service may convert eligible ledger balances into Jetton transfers only after the conversion rate, emission budget, vesting, and supply cap are approved.
6. A claim must be bound to a wallet address whose ownership is verified; a connected wallet address alone is not proof of ownership for sensitive account linking.

## Jetton contract requirements

- Implement the standard TEP-74 master/minter and Jetton wallet behavior.
- Implement TEP-64-compatible on-chain metadata and publish immutable metadata before any public token announcement.
- Enforce an explicit maximum supply in the contract before any mint-enabled test deployment. Do not hardcode a guessed supply.
- Keep mint authority in a dedicated, secured admin wallet; do not place mnemonics or private keys in source, CI variables exposed to builds, or the browser.
- Support owner-controlled minting only within the configured cap; include a tested authority handover and mint-disable/finalization path before mainnet readiness.
- Validate transfer, internal transfer, burn, excesses, and bounce behavior against the standard.
- Use integer base units only; document decimals and display formatting.
- Never make the user's browser authoritative for balances, eligibility, or reward amounts.

## TON Connect and Telegram

- Keep the public TON Connect manifest at the app origin over HTTPS; use a PNG or ICO icon URL (not SVG).
- Use the TON Connect UI SDK appropriate to the React app.
- In Telegram Mini Apps, configure the return URL to the app's Telegram launch URL.
- Verify wallet ownership server-side with TON Proof, checking the exact app domain and proof timestamp/nonce. Do not treat a wallet-connect event as proof of ownership.
- TON Connect is for wallet authorization and transaction requests; the app never handles wallet seed phrases or private keys.

## Test plan (must pass before testnet deployment)

- Compile master and wallet contracts with pinned compiler/toolchain versions.
- Unit-test initial state, zero supply, mint cap, unauthorized mint rejection, mint disable, transfers, insufficient balance, burns, bounce handling, and getter outputs.
- Run integration tests in TON Sandbox for master/wallet message flows.
- Verify metadata fields, decimals, master address, wallet derivation, and supply using independent TON tooling.
- Test wallet ownership proof: valid proof accepted; wrong domain, stale timestamp, replayed nonce, and altered payload rejected.
- Test reward-ledger idempotency, duplicate session rejection, daily caps, reversal/audit events, and claim double-spend prevention.
- Deploy only to TON testnet after the above pass, using a user-approved test wallet and explicit wallet confirmation for the deployment transaction.
- Record testnet master address, deployment transaction, compiler versions, test results, and admin address in the release record.

## Existing planning allocation (not a commitment)

The current discussion model is 40% Focus-to-Earn, 20% ecosystem, 15% treasury, 10% liquidity, 10% team/contributors, and 5% community. These percentages remain provisional. No token supply or points-to-token conversion is implied.

## Release restrictions

No mainnet deployment, minting, sale, liquidity provision, airdrop, or real-money action is authorized by this document. Each requires a separate explicit approval after independent security review and final tokenomics approval.
