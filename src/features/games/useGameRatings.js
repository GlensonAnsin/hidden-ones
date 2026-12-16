import { useEffect, useState } from 'react'
import { fetchGameRatings } from '../../services/rawg'

export function useGameRatings(rawgId) {
  const [state, setState] = useState({ ratings: null, loading: Boolean(rawgId), error: null })

  useEffect(() => {
    if (!rawgId) return undefined
    const controller = new AbortController()
    fetchGameRatings(rawgId, { signal: controller.signal })
      .then((ratings) => setState({ ratings, loading: false, error: null }))
      .catch((error) => {
        if (error.name !== 'AbortError') setState({ ratings: null, loading: false, error })
      })
    return () => controller.abort()
  }, [rawgId])

  return state
}
