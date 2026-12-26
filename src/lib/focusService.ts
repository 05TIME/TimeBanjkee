import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

const client = url && publishableKey
  ? createClient(url, publishableKey, { auth: { persistSession: false, autoRefreshToken: false } })
  : null

export interface FocusSummary {
  verified_sessions: number
  verified_focus_minutes: number
  focus_points: number
  focus_points_today: number
  focus_points_rule: string
  active_session?: { id: string; state: 'running' | 'paused'; accumulated_seconds: number } | null
}

export interface FocusResponse {
  session?: { id: string }
  verified_sessions?: number
  verified_focus_minutes?: number
  active_session?: FocusSummary['active_session']
  focus_points?: number
  focus_points_today?: number
  focus_points_rule?: string
  points_awarded?: number
  points_award_status?: string
  token_rewards_enabled?: boolean
}

export async function focusRequest(
  action: 'summary' | 'start' | 'pause' | 'resume' | 'cancel' | 'complete',
  initData: string,
  sessionId?: string,
): Promise<FocusResponse> {
  if (!client) throw new Error('TIMEŒ CHAMBER connection is not configured. Add the VITE_SUPABASE_PUBLISHABLE_KEY environment variable.')
  if (!initData) throw new Error('Telegram did not provide signed initialization data. Launch the app from Telegram.')
  const { data, error } = await client.functions.invoke('timeoe-focus', {
    body: { action, initData, ...(sessionId ? { session_id: sessionId } : {}) },
  })
  if (error) throw new Error(error.message || 'TIMEŒ CHAMBER request failed.')
  if (data?.error) throw new Error(String(data.error))
  return data as FocusResponse
}
