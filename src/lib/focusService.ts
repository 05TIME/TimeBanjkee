import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

const client = url && publishableKey
  ? createClient(url, publishableKey, { auth: { persistSession: false, autoRefreshToken: false } })
  : null

export interface FocusSummary {
  verified_sessions: number
  verified_focus_minutes: number
  active_session?: { id: string; state: 'running' | 'paused'; accumulated_seconds: number } | null
}

export async function focusRequest(
  action: 'summary' | 'start' | 'pause' | 'resume' | 'cancel' | 'complete',
  initData: string,
  sessionId?: string,
): Promise<{ session?: { id: string }; verified_sessions?: number; verified_focus_minutes?: number; active_session?: FocusSummary['active_session'] }> {
  if (!client) throw new Error('TIMEŒ CHAMBER connection is not configured. Add the VITE_SUPABASE_PUBLISHABLE_KEY environment variable.')
  if (!initData) throw new Error('Telegram did not provide signed initialization data. Launch the app from Telegram.')
  const { data, error } = await client.functions.invoke('timeoe-focus', {
    body: { action, initData, ...(sessionId ? { session_id: sessionId } : {}) },
  })
  if (error) throw new Error(error.message || 'TIMEŒ CHAMBER request failed.')
  if (data?.error) throw new Error(String(data.error))
  return data
}
