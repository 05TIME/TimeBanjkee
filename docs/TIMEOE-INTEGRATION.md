# TIMEŒ Focus Network integration

TimeBanjkee is the Focus-to-Earn module of the wider TIMEŒ platform.

## Shared infrastructure

- Supabase project: TIMEŒ CHAMBER
- Project ref: `yauaylftivkrhtaiepnu`
- Edge Function: `timeoe-focus`
- Function endpoint: `https://yauaylftivkrhtaiepnu.supabase.co/functions/v1/timeoe-focus`
- Temporal data tables: `timeoe_focus_accounts`, `timeoe_focus_sessions`, `timeoe_focus_events`
- Existing TIMEŒ temporal analysis records remain in `timeoe_chambers`, `timeoe_scenarios`, `timeoe_simulation_runs`, and HAUNTRACE audit records in `timeoe_execution_traces`.

## Runtime flow

1. Telegram supplies raw `WebApp.initData`; the client forwards it unchanged.
2. The Edge Function validates the Telegram HMAC signature and freshness using the server-only `TELEGRAM_BOT_TOKEN`.
3. The function records start, pause, resume, cancellation, and completion server-side.
4. A session is marked completed only after at least 1,500 accumulated seconds are verified by server timestamps.
5. Focus events become temporal activity data available to TIMEŒ analysis workflows.
6. The client cannot insert or edit focus records directly; the three focus tables have RLS enabled and no `anon` or `authenticated` grants.

## Configuration

Set the following Vite variables in the app hosting environment:

- `VITE_SUPABASE_URL=https://yauaylftivkrhtaiepnu.supabase.co`
- `VITE_SUPABASE_PUBLISHABLE_KEY` = the TIMEŒ CHAMBER publishable key.

Set `TELEGRAM_BOT_TOKEN` as a Supabase Edge Function secret. Do not place it in Vite variables, GitHub, source code, or browser storage. The function uses the project's server-provided Supabase service credential for writes.

## Reward boundary

This integration verifies and records focus activity only. It does not award points, create token balances, mint tokens, or promise financial returns. Token name/symbol TIMEŒ, TON network, TEP-74 direction and testnet-first deployment remain the agreed design. Maximum supply and reward conversion/emission policy remain undecided.

## TIMEŒ engine integration

The focus event stream is a timestamped behavioral dataset. TIMEŒ's temporal engine may analyze aggregate focus duration, session cadence, and completion patterns after privacy and consent rules are defined. Forecasts and causal claims must remain model-validated and uncertainty-labelled; focus activity must not be treated as proof of productivity or financial outcomes.
