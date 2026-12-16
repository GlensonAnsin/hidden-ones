import { useParams } from 'react-router-dom'
import GameDetail from '../features/games/GameDetail'
import { getGameBySlug } from '../features/games/data'
import NotFoundPage from './NotFoundPage'

const GameDetailPage = () => {
  const { slug } = useParams()
  const game = getGameBySlug(slug)
  if (!game) return <NotFoundPage />
  return <GameDetail key={game.slug} game={game} />
}

export default GameDetailPage
