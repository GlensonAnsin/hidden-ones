import { useEffect, useState } from 'react'

export function useSlideshow(length, intervalMs) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setIndex((current) => (current + 1) % length), intervalMs)
    return () => clearInterval(timer)
  }, [length, intervalMs])

  return [index, setIndex]
}
