import { useCallback, useEffect, useRef, useState } from 'react'
import { Header } from './components/Header'
import { Timer } from './components/Timer'
import { Stats } from './components/Stats'
import { TONConnect } from './components/TONConnect'
import { useTelegram } from './hooks/useTelegram'
import { useTimer } from './hooks/useTimer'
import { focusRequest } from './lib/focusService'

function App() {
  const { webApp, user } = useTelegram()
  const timer = useTimer()
  const initData = webApp?.initData ?? ''
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [verifiedSessions, setVerifiedSessions] = useState(0)
  const [verifiedMinutes, setVerifiedMinutes] = useState(0)
  const [focusPoints, setFocusPoints] = useState(0)
  const [focusPointsToday, setFocusPointsToday] = useState(0)
  const [pointsRule, setPointsRule] = useState('10 points per eligible verified session')
  const [serviceMessage, setServiceMessage] = useState('Connecting to TIMEŒ CHAMBER…')
  const [busy, setBusy] = useState(false)
  const handledCompletionCount = useRef(0)

  const refreshSummary = useCallback(async () => {
    if (!initData) {
      setServiceMessage('Open this Mini App from Telegram to verify focus sessions.')
      return
    }
    try {
      const summary = await focusRequest('summary', initData)
      setVerifiedSessions(summary.verified_sessions ?? 0)
      setVerifiedMinutes(summary.verified_focus_minutes ?? 0)
      setFocusPoints(summary.focus_points ?? 0)
      setFocusPointsToday(summary.focus_points_today ?? 0)
      setPointsRule(summary.focus_points_rule ?? '10 points per eligible verified session')
      setSessionId(summary.active_session?.id ?? null)
      setServiceMessage('Connected to TIMEŒ CHAMBER · verified session history')
    } catch (error) {
      setServiceMessage(error instanceof Error ? error.message : 'TIMEŒ CHAMBER is unavailable.')
    }
  }, [initData])

  useEffect(() => {
    void refreshSummary()
  }, [refreshSummary])

  const startFocus = async () => {
    if (!initData || busy) return
    setBusy(true)
    try {
      const response = await focusRequest(sessionId ? 'resume' : 'start', initData, sessionId ?? undefined)
      setSessionId(response.session?.id ?? sessionId)
      timer.startTimer()
      setServiceMessage('Focus session active · time is verified by TIMEŒ CHAMBER')
    } catch (error) {
      setServiceMessage(error instanceof Error ? error.message : 'Could not start the verified session.')
    } finally {
      setBusy(false)
    }
  }

  const pauseFocus = async () => {
    if (!initData || !sessionId || busy) return
    setBusy(true)
    try {
      await focusRequest('pause', initData, sessionId)
      timer.pauseTimer()
      setServiceMessage('Session paused · verified focus time preserved')
    } catch (error) {
      setServiceMessage(error instanceof Error ? error.message : 'Could not pause the verified session.')
    } finally {
      setBusy(false)
    }
  }

  const resetFocus = async () => {
    if (busy) return
    setBusy(true)
    try {
      if (initData && sessionId) await focusRequest('cancel', initData, sessionId)
      setSessionId(null)
      timer.resetTimer()
      setServiceMessage('Session cancelled. Start again when ready.')
    } catch (error) {
      setServiceMessage(error instanceof Error ? error.message : 'Could not cancel the verified session.')
    } finally {
      setBusy(false)
    }
  }

  useEffect(() => {
    if (timer.sessionsCompleted <= handledCompletionCount.current || !sessionId || !initData) return
    handledCompletionCount.current = timer.sessionsCompleted
    const completedId = sessionId
    void focusRequest('complete', initData, completedId)
      .then(async (result) => {
        setSessionId(null)
        if (typeof result.focus_points === 'number') setFocusPoints(result.focus_points)
        setServiceMessage(
          result.points_awarded === 10
            ? 'Focus session verified · 10 points added to your ledger.'
            : result.points_award_status === 'daily_limit_reached'
              ? 'Session verified · today’s focus-points limit has been reached.'
              : 'Focus session verified and recorded in TIMEŒ CHAMBER.',
        )
        await refreshSummary()
      })
      .catch((error) => {
        setServiceMessage(error instanceof Error ? error.message : 'Session verification is pending. Please retry.')
      })
  }, [timer.sessionsCompleted, sessionId, initData, refreshSummary])

  const time = {
    ...timer,
    startTimer: startFocus,
    pauseTimer: pauseFocus,
    resetTimer: resetFocus,
  }

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-slate-950 to-slate-900 text-white">
      <Header username={user?.first_name} />
      <main className="flex-1 overflow-y-auto">
        <div className="space-y-6 pb-8">
          <Timer {...time} />
          <div className="px-4">
            <Stats timeBanked={verifiedMinutes} streak={0} sessionsCompleted={verifiedSessions} />
          </div>

          <section className="px-4">
            <div className="rounded-xl border border-cyan-700/50 bg-gradient-to-br from-slate-800 to-slate-900 p-5 shadow-lg">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-widest text-cyan-300">TIMEŒ Focus Points</p>
                  <p className="mt-2 text-4xl font-bold tabular-nums text-white">{focusPoints.toLocaleString()}</p>
                  <p className="mt-1 text-xs text-slate-400">Total internal points</p>
                </div>
                <div className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-2 text-sm font-semibold text-cyan-200">
                  +{focusPointsToday} today
                </div>
              </div>
              <div className="mt-4 border-t border-slate-700 pt-3">
                <p className="text-xs text-slate-300">{pointsRule}</p>
                <p className="mt-1 text-xs text-slate-500">Points are off-chain accounting units. They are not TON, cash, transferable tokens, or a promise of conversion.</p>
              </div>
            </div>
          </section>

          <section className="px-4 space-y-3">
            <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
              <h2 className="text-sm font-semibold text-slate-300 mb-2">TIMEŒ Focus Network</h2>
              <p className="text-xs text-slate-400">{serviceMessage}</p>
              <p className="text-xs text-slate-400 mt-2">Verified focus sessions feed TIMEŒ CHAMBER as timestamped activity data for future temporal analysis.</p>
            </div>
            <div className="rounded-lg border border-amber-700/50 bg-amber-950/30 p-4 text-xs text-amber-200">
              TIMEŒ Jetton claims and on-chain transfers are not enabled. Your focus points remain in the internal ledger.
            </div>
          </section>
        </div>
      </main>
      <footer className="border-t border-slate-700 bg-slate-900 sticky bottom-0">
        <TONConnect />
      </footer>
    </div>
  )
}

export default App
