# TIMEŒ TON Jetton v2.1

TIMEŒ's TON contract work starts from the TON Core / Acton Jetton v2.1 Tolk reference implementation. The upstream source is preserved under `contracts/`, with the upstream baseline tests and generated wrappers under `tests/` and `wrappers/`.

Upstream implementation: https://github.com/ton-blockchain/acton-contracts/tree/master/jetton-v2.1
Official creation guide: https://docs.ton.org/contracts/standard/tokens/jettons/create
Official standard: https://github.com/ton-blockchain/TEPs/blob/master/text/0074-jettons-standard.md

## Current status

- TON network: confirmed.
- Standard: TEP-74 Jetton with TEP-89 wallet discovery behavior from the upstream v2.1 implementation.
- Contract sources: staged from upstream.
- Baseline test files: staged from upstream.
- TIMEŒ-specific modifications: not yet applied.
- Build/test result: not yet run; complete Acton project configuration and scripts still need to be added.
- Testnet deployment: not performed.
- Mainnet deployment and minting: not authorized.

## Required sequence

1. Restore and pin the upstream Acton project configuration, script set, and toolchain versions.
2. Run the unmodified upstream build and full tests; record exact versions and results.
3. Design the TIMEŒ supply cap and mint-disable behavior, then implement as a small reviewed delta.
4. Add metadata and confirm TEP-64 compatibility, decimals, and image hosting.
5. Add TIMEŒ-specific tests for cap enforcement, unauthorized minting, mint shutdown, admin transfer, wallet derivation, transfer, burn, and bounced messages.
6. Run local emulation and testnet deployment with a dedicated test wallet. Verify master and wallet addresses and transactions independently.
7. Obtain independent contract review before any mainnet decision.

## Security boundaries

- Never commit mnemonics, private keys, API keys, Telegram bot tokens, or `.env` files.
- Keep admin authority in a dedicated wallet; use multisig for any production authority.
- The browser must never calculate authoritative reward eligibility or hold signing keys.
- Focus rewards must be sourced from server-verified, idempotent CHAMBER ledger entries.
- No reward conversion rate, supply, mint, claim, sale, or liquidity promise is established by this code.
- Mainnet scripts must remain disabled until separately approved.

## Attribution

The contract sources, tests, and wrappers in this folder are derived from the upstream TON Core / Acton Jetton v2.1 project. Preserve its license and attribution notices.