import { useParams } from 'react-router-dom'
import AssassinDetail from '../features/assassins/AssassinDetail'
import { getTemplarBySlug, templars } from '../features/templars/data'
import NotFoundPage from './NotFoundPage'

const TemplarDetailPage = () => {
  const { slug } = useParams()
  const templar = getTemplarBySlug(slug)
  if (!templar) return <NotFoundPage />
  return <AssassinDetail key={slug} assassin={templar} entries={templars} basePath="/templars" section="Templars" kind="Templar" />
}

export default TemplarDetailPage
