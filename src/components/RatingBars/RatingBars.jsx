import styles from './RatingBars.module.css'

const ROWS = [
  ['Exceptional', 'exceptional'],
  ['Recommended', 'recommended'],
  ['Boring', 'boring'],
  ['Skip', 'skip'],
]

const RatingBars = ({ ratings, available = true, loading = false, error = null }) => {
  if (!available || error) {
    return <p className={styles.message}>Ratings unavailable.</p>
  }

  return (
    <div className={styles.ratings} aria-busy={loading}>
      <p className={styles.total}>
        {loading ? (
          <span className={`${styles.skeleton} ${styles.totalSkeleton}`} />
        ) : (
          <>
            <b>{ratings?.totalReviews ?? 0}</b> reviews on RAWG
          </>
        )}
      </p>
      <ul className={styles.rows}>
        {ROWS.map(([label, key]) => {
          const percent = ratings?.[key] ?? 0
          return (
            <li key={key} className={styles.row}>
              <span className={styles.label}>{label}</span>
              {loading ? (
                <span className={`${styles.track} ${styles.skeleton}`} />
              ) : (
                <>
                  <span className={styles.track} role="img" aria-label={`${label} ${percent}%`}>
                    <span className={styles.fill} style={{ inlineSize: `${percent}%` }} />
                  </span>
                  <span className={styles.value} aria-hidden="true">{percent}%</span>
                </>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default RatingBars
