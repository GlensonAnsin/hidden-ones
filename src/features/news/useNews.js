import { useEffect, useState } from 'react'
import { fetchAssassinsCreedNews } from '../../services/newsApi'

export function useNews() {
  const [state, setState] = useState({ articles: [], loading: true, error: null })

  useEffect(() => {
    const controller = new AbortController()
    fetchAssassinsCreedNews({ signal: controller.signal })
      .then((articles) => setState({ articles, loading: false, error: null }))
      .catch((error) => {
        if (error.name !== 'AbortError') setState({ articles: [], loading: false, error })
      })
    return () => controller.abort()
  }, [])

  return state
}
