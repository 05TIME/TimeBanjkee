import { Header } from './components/Header'
import { Timer } from './components/Timer'
import { Stats } from './components/Stats'
import { TONConnect } from './components/TONConnect'
import { useTelegram } from './hooks/useTelegram'
import { useTimer } from './hooks/useTimer'

function App() {
  const { user } = useTelegram()
  const timer = useTimer()
  const timeBanked = timer.sessionsCompleted * 25

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-slate-950 to-slate-900 text-white">
      <Header username={user?.first_name} />
      <main className="flex-1 overflow-y-auto">
        <div className="space-y-6 pb-8">
          <Timer {...timer} />
          <div className="px-4">
            <Stats timeBanked={timeBanked} streak={0} sessionsCompleted={timer.sessionsCompleted} />
          </div>
          <section className="px-4 space-y-3">
            <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
              <h2 className="text-sm font-semibold text-slate-300 mb-2">How it works</h2>
              <ul className="text-xs text-slate-400 space-y-1">
                <li>• Complete a 25-minute focus session.</li>
                <li>• Completed minutes are counted locally.</li>
                <li>• Reward points and token claims are not enabled yet.</li>
                <li>• Verified rewards require server-side checks and published rules.</li>
              </ul>
            </div>
            <div className="rounded-lg border border-amber-700/50 bg-amber-950/30 p-4 text-xs text-amber-200">
              Preview mode: local timer sessions are not proof of eligibility for TIMEŒ tokens.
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
