import { Pause, Play, RotateCcw } from 'lucide-react'
import type { useTimer } from '../hooks/useTimer'

type TimerState = ReturnType<typeof useTimer>

export const Timer = ({
  minutes, seconds, isRunning, startTimer, pauseTimer, resetTimer, progress,
}: TimerState) => (
  <section className="flex flex-col items-center justify-center py-12 px-4">
    <div className="relative w-64 h-64 mb-8">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200" aria-label="Focus timer progress">
        <circle cx="100" cy="100" r="90" fill="none" stroke="#334155" strokeWidth="4" />
        <circle cx="100" cy="100" r="90" fill="none" stroke="#0ea5e9" strokeWidth="4"
          strokeDasharray={565} strokeDashoffset={565 * (1 - progress / 100)}
          strokeLinecap="round" className="transition-all duration-300" />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl font-bold text-cyan-400 tabular-nums">
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </div>
          <div className="text-sm text-slate-400 mt-2">Focus Time</div>
        </div>
      </div>
    </div>
    <div className="flex gap-4 justify-center">
      {!isRunning ? (
        <button type="button" onClick={startTimer} aria-label="Start focus timer"
          className="bg-cyan-500 hover:bg-cyan-600 text-white rounded-full p-4 transition-colors">
          <Play size={24} fill="currentColor" />
        </button>
      ) : (
        <button type="button" onClick={pauseTimer} aria-label="Pause focus timer"
          className="bg-cyan-500 hover:bg-cyan-600 text-white rounded-full p-4 transition-colors">
          <Pause size={24} fill="currentColor" />
        </button>
      )}
      <button type="button" onClick={resetTimer} aria-label="Reset focus timer"
        className="bg-slate-600 hover:bg-slate-700 text-white rounded-full p-4 transition-colors">
        <RotateCcw size={24} />
      </button>
    </div>
  </section>
)
