const BASE_URL = 'https://newsapi.org/v2'

export async function fetchAssassinsCreedNews({ signal } = {}) {
  const query = new URLSearchParams({
    q: "Assassin's Creed",
    language: 'en',
    apiKey: import.meta.env.VITE_NEWS_API_KEY,
  })
  const response = await fetch(`${BASE_URL}/everything?${query}`, { signal })
  if (!response.ok) throw new Error('Could not fetch resource')

  const data = await response.json()
  return data.articles
}
