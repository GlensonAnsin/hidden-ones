import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getInitials } from './initials'
import styles from './PosterCard.module.css'

const PosterCard = ({ to, image, title, subtitle, alt, badge, whole }) => {
  const [failed, setFailed] = useState(false)
  const content = (
    <>
      {image && !failed ? (
        <img className={`${styles.image} ${whole ? styles.whole : ''}`} src={image} alt={alt} loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={() => setFailed(true)} />
      ) : (
        <span className={`${styles.image} ${styles.initials}`} aria-hidden="true">{getInitials(title)}</span>
      )}
      <span className={styles.body}>
        <span className={styles.title}>{title}</span>
        {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
        {badge && <span className={styles.badge}>{badge}</span>}
      </span>
    </>
  )

  return (
    <li className={styles.item}>
      {to ? (
        <Link to={to} className={styles.card}>{content}</Link>
      ) : (
        <div className={`${styles.card} ${styles.static}`}>{content}</div>
      )}
    </li>
  )
}

export default PosterCard
