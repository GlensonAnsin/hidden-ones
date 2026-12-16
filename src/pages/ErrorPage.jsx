import { Link } from 'react-router-dom'
import PageLayout from '../components/PageLayout/PageLayout'
import styles from './ErrorPage.module.css'

const ErrorPage = () => (
  <PageLayout title="Something went wrong" description="This page could not be loaded.">
    <section className={styles.error}>
      <h1>Something went wrong</h1>
      <p className={styles.text}>
        The page could not be loaded. If the site was updated while this tab was open, reloading usually fixes it.
      </p>
      <div className={styles.actions}>
        <button type="button" className={styles.primary} onClick={() => window.location.reload()}>
          Reload
        </button>
        <Link to="/" className={styles.secondary}>Go to the home page</Link>
      </div>
    </section>
  </PageLayout>
)

export default ErrorPage
