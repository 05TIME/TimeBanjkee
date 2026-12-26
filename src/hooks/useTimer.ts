import { useState, useEffect, useCallback } from 'react'

export const FOCUS_DURATION_SECONDS = 25 * 60

export const useTimer = () => {
  const [timeLeft, setTimeLeft] = useState(FOCUS_DURATION_SECONDS)
  const [isRunning, setIsRunning] = useState(false)
  const [sessionsCompleted, setSessionsCompleted] = useState(0)

  useEffect(() => {
    if (!isRunning) return
    const interval = setInterval(() => {
      setTimeLeft((current) => Math.max(0, current - 1))
    }, 1000)
    return () => clearInterval(interval)
  }, [isRunning])

  useEffect(() => {
    if (isRunning && timeLeft === 0) {
      setIsRunning(false)
      setSessionsCompleted((count) => count + 1)
      setTimeLeft(FOCUS_DURATION_SECONDS)
    }
  }, [isRunning, timeLeft])

  const startTimer = useCallback(() => setIsRunning(true), [])
  const pauseTimer = useCallback(() => setIsRunning(false), [])
  const resetTimer = useCallback(() => {
    setIsRunning(false)
    setTimeLeft(FOCUS_DURATION_SECONDS)
  }, [])

  return {
    timeLeft,
    minutes: Math.floor(timeLeft / 60),
    seconds: timeLeft % 60,
    isRunning,
    startTimer,
    pauseTimer,
    resetTimer,
    sessionsCompleted,
    progress: ((FOCUS_DURATION_SECONDS - timeLeft) / FOCUS_DURATION_SECONDS) * 100,
  }
}
