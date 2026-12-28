import { useLoaderData } from 'react-router-dom'
import AssassinDetail from '../features/assassins/AssassinDetail'
import { assassins, getAssassinBySlug } from '../features/assassins/data'
import { withDetails } from '../features/assassins/data/loadDetails'
import NotFoundPage from './NotFoundPage'

export const loader = ({ params }) => {
  const assassin = getAssassinBySlug(params.slug)
  return assassin ? withDetails(assassin) : null
}

const AssassinDetailPage = () => {
  const assassin = useLoaderData()
  if (!assassin) return <NotFoundPage />
  return <AssassinDetail key={assassin.slug} assassin={assassin} entries={assassins} />
}

export default AssassinDetailPage
