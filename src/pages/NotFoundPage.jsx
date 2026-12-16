import { Link } from 'react-router-dom'
import PageLayout from '../components/PageLayout/PageLayout'

const NotFoundPage = () => (
  <PageLayout>
    <div className="not-found">
      <h2>Page not found</h2>
      <Link to="/">Back to home</Link>
    </div>
  </PageLayout>
)

export default NotFoundPage
