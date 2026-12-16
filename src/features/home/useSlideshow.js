import { useEffect, useState, useSyncExternalStore } from 'react'

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

const subscribeToReducedMotion = (onChange) => {
  const query = window.matchMedia(REDUCED_MOTION_QUERY)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

const getReducedMotion = () => window.matchMedia(REDUCED_MOTION_QUERY).matches

export function useSlideshow(length, intervalMs, { paused = false } = {}) {
  const [index, setIndex] = useState(0)
  const prefersReducedMotion = useSyncExternalStore(subscribeToReducedMotion, getReducedMotion, () => false)
  const stopped = paused || prefersReducedMotion

  useEffect(() => {
    if (stopped) return
    const timer = setTimeout(() => setIndex((current) => (current + 1) % length), intervalMs)
    return () => clearTimeout(timer)
  }, [index, stopped, length, intervalMs])

  return [index, setIndex]
}
