import { Link } from 'react-router-dom'
import { getInitials } from './initials'
import styles from './PosterCard.module.css'

const PosterCard = ({ to, image, title, subtitle, alt, badge }) => {
  const content = (
    <>
      {image ? (
        <img className={styles.image} src={image} alt={alt} loading="lazy" decoding="async" />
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
