import { Link } from 'react-router-dom'
import styles from './SeriesPosition.module.css'

const SeriesPosition = ({ index, total, prev, next, basePath }) => (
  <nav aria-label="Series position" className={styles.strip}>
    {prev ? (
      <Link to={`${basePath}/${prev.slug}`} className={styles.step} aria-label={`Earlier release: ${prev.title}`}>
        <span aria-hidden="true">&larr;</span>
        <span className={styles.name}>{prev.title}</span>
      </Link>
    ) : (
      <span />
    )}
    <p className={styles.count}>
      <strong>{index + 1}</strong> of {total} in the series list
    </p>
    {next ? (
      <Link to={`${basePath}/${next.slug}`} className={`${styles.step} ${styles.right}`} aria-label={`Later release: ${next.title}`}>
        <span className={styles.name}>{next.title}</span>
        <span aria-hidden="true">&rarr;</span>
      </Link>
    ) : (
      <span />
    )}
  </nav>
)

export default SeriesPosition
