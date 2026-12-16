import { useParams } from 'react-router-dom'
import AssassinDetail from '../features/assassins/AssassinDetail'
import { getAssassinBySlug } from '../features/assassins/data'
import NotFoundPage from './NotFoundPage'

const AssassinDetailPage = () => {
  const { slug } = useParams()
  const assassin = getAssassinBySlug(slug)
  if (!assassin) return <NotFoundPage />
  return <AssassinDetail key={assassin.slug} assassin={assassin} />
}

export default AssassinDetailPage
