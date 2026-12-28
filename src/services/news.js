export async function fetchAssassinsCreedNews({ signal } = {}) {
  const response = await fetch(`${import.meta.env.BASE_URL}news.json`, { signal, cache: 'no-cache' })
  if (!response.ok) throw new Error('Could not fetch resource')
  return response.json()
}
