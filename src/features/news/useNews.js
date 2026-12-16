import { useCallback, useEffect, useState } from 'react'
import { fetchAssassinsCreedNews } from '../../services/newsApi'

export function useNews() {
  const [state, setState] = useState({ articles: [], loading: true, error: null, attempt: 0 })
  const { attempt } = state

  useEffect(() => {
    const controller = new AbortController()
    fetchAssassinsCreedNews({ signal: controller.signal })
      .then((articles) => setState((prev) => ({ ...prev, articles, loading: false, error: null })))
      .catch((error) => {
        if (error.name !== 'AbortError') {
          setState((prev) => ({ ...prev, articles: [], loading: false, error }))
        }
      })
    return () => controller.abort()
  }, [attempt])

  const reload = useCallback(() => {
    setState((prev) => ({ ...prev, loading: true, error: null, attempt: prev.attempt + 1 }))
  }, [])

  return { articles: state.articles, loading: state.loading, error: state.error, reload }
}
