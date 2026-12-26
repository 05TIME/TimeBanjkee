# TIMEŒ TimeBanjkee

**Live app:** https://timebanjkee-focus.hatchable.site

**TIMEBanjkee is the Focus-to-Earn module of the TIMEŒ platform.** It connects Telegram focus sessions, TON wallet connectivity, and the shared TIMEŒ CHAMBER temporal data plane.

## Integrated architecture

- Product: React + Vite Telegram Mini App.
- Wallet connection: TON Connect UI.
- Shared data plane: Supabase TIMEŒ CHAMBER (`yauaylftivkrhtaiepnu`).
- Verified activity API: `timeoe-focus` Edge Function.
- Temporal analysis: TIMEŒ engine adapter in `05TIME/TIME--Project`.

## Current functionality

- 25-minute focus timer with pause, resume and cancel.
- Telegram signed initialization data is sent to the server unchanged.
- The Edge Function verifies Telegram's HMAC signature and freshness.
- Server timestamps accumulate focus duration; only sessions with at least 25 verified minutes are marked completed.
- Verified activity is stored in TIMEŒ CHAMBER and can be aggregated by the TIMEŒ temporal engine.
- TON wallet connection UI is available.

## Configuration

Set the following in the app hosting environment:

```env
VITE_SUPABASE_URL=https://yauaylftivkrhtaiepnu.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_TIMEOE_CHAMBER_PUBLISHABLE_KEY
```

Set `TELEGRAM_BOT_TOKEN` as a Supabase Edge Function secret for the TIMEŒ CHAMBER project. Never place it in the browser, Vite variables, GitHub, or chat.

See [TIMEŒ integration details](docs/TIMEOE-INTEGRATION.md).

## Reward and token status

The backend currently verifies focus activity only. It does **not** issue focus points, token balances, claims, or on-chain transfers. The TIMEŒ token direction is TON / TEP-74, testnet first. Maximum supply and reward conversion/emission policy remain TBD. The allocation table in [the working tokenomics draft](docs/TOKENOMICS-DRAFT.md) is a planning model, not a launch commitment.

Mainnet deployment, minting, liquidity funding, token sale, and real-money actions require separate explicit approval.

## Development

```bash
npm install
npm run dev
npm run build
```
