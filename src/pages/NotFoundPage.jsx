import { Link } from 'react-router-dom'
import PageLayout from '../components/PageLayout/PageLayout'
import styles from './NotFoundPage.module.css'

const NotFoundPage = () => (
  <PageLayout title="Page not found" description="This page could not be found.">
    <section className={styles.notFound}>
      <p className={styles.code}>404</p>
      <h1>Page not found</h1>
      <p className={styles.text}>The page you are looking for does not exist or has moved.</p>
      <div className={styles.actions}>
        <Link to="/acgames" className={styles.primary}>Games</Link>
        <Link to="/assassins" className={styles.secondary}>Characters</Link>
        <Link to="/" className={styles.secondary}>Home</Link>
      </div>
    </section>
  </PageLayout>
)

export default NotFoundPage
