import { Link } from 'react-router-dom'
import styles from './PrevNext.module.css'

const PrevNext = ({ prev, next, basePath }) => (
  <nav aria-label="Previous and next" className={styles.nav}>
    {prev && (
      <Link to={`${basePath}/${prev.slug}`} rel="prev" className={`${styles.link} ${styles.prev}`}>
        <span className={styles.label}>Previous</span>
        <span className={styles.title}>{prev.title}</span>
      </Link>
    )}
    {next && (
      <Link to={`${basePath}/${next.slug}`} rel="next" className={`${styles.link} ${styles.next}`}>
        <span className={styles.label}>Next</span>
        <span className={styles.title}>{next.title}</span>
      </Link>
    )}
  </nav>
)

export default PrevNext
