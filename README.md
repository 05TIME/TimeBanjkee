# TIMEŒ TimeBanjkee

**Live app:** https://timebanjkee-focus.hatchable.site

**TIMEBanjkee is the Focus-to-Earn module of the TIMEŒ platform.** It connects Telegram focus sessions, TON wallet connectivity, and the shared TIMEŒ CHAMBER temporal data plane.

## Integrated architecture

- Product: React + Vite Telegram Mini App.
- Wallet connection: TON Connect UI.
- Shared data plane: Supabase TIMEŒ CHAMBER (`yauaylftivkrhtaiepnu`).
- Verified activity and internal points API: `timeoe-focus` Edge Function.
- Temporal analysis: TIMEŒ engine adapter in `05TIME/TIME--Project`.

## Current functionality

- 25-minute focus timer with pause, resume and cancel.
- Telegram signed initialization data is sent to the server unchanged.
- The Edge Function verifies Telegram's HMAC signature and freshness.
- Server timestamps accumulate focus duration; only sessions with at least 25 verified minutes are marked completed.
- Verified activity is stored in TIMEŒ CHAMBER and can be aggregated by the TIMEŒ temporal engine.
- Eligible verified sessions receive 10 internal focus points, with a provisional maximum of one award per user per UTC day.
- The dashboard displays total internal points and points awarded today.
- TON wallet connection UI is available, but points are not currently claimable or transferable on-chain.

## Configuration

Set the following in the app hosting environment:

```env
VITE_SUPABASE_URL=https://yauaylftivkrhtaiepnu.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_TIMEOE_CHAMBER_PUBLISHABLE_KEY
```

Set `TELEGRAM_BOT_TOKEN` as a Supabase Edge Function secret for the TIMEŒ CHAMBER project. Never place it in the browser, Vite variables, GitHub, or chat.

See [TIMEŒ integration details](docs/TIMEOE-INTEGRATION.md).

## Reward and token boundary

Focus points are off-chain accounting units, not TON, cash, transferable Jettons, or a promise of token conversion. The points-to-token rate and maximum Jetton supply remain TBD. The TON / TEP-74 direction remains testnet-first.

Mainnet deployment, minting, claims, liquidity funding, token sale, and real-money actions require separate explicit approval.

## Development

```bash
npm install
npm run dev
npm run build
```
