const BASE_URL = 'https://api.rawg.io/api'

// RAWG names its rating buckets exceptional / recommended / meh / skip.
// The page labels "meh" as "Boring".
const RATING_TITLES = { exceptional: 'exceptional', recommended: 'recommended', boring: 'meh', skip: 'skip' }

export async function fetchGameRatings(gameId, { signal } = {}) {
  const response = await fetch(`${BASE_URL}/games/${gameId}?key=${import.meta.env.VITE_RAWG_API_KEY}`, { signal })
  if (!response.ok) throw new Error('Could not fetch resource')

  const data = await response.json()
  const percentByTitle = Object.fromEntries(data.ratings.map((rating) => [rating.title, rating.percent]))
  return {
    totalReviews: data.reviews_count,
    exceptional: percentByTitle[RATING_TITLES.exceptional],
    recommended: percentByTitle[RATING_TITLES.recommended],
    boring: percentByTitle[RATING_TITLES.boring],
    skip: percentByTitle[RATING_TITLES.skip],
  }
}
