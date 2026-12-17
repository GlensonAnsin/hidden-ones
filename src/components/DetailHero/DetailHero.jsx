import { useState } from 'react'
import { getInitials } from '../PosterCard/initials'
import styles from './DetailHero.module.css'

const DetailHero = ({ image, alt, title, eyebrow, facts, whole }) => {
  const [failed, setFailed] = useState(false)
  return (
  <header className={styles.hero}>
    {image && !failed ? (
      <img className={`${styles.poster} ${whole ? styles.whole : ''}`} src={image} alt={alt} width="400" height="600" referrerPolicy="no-referrer" onError={() => setFailed(true)} />
    ) : (
      <span className={`${styles.poster} ${styles.initials}`} aria-hidden="true">{getInitials(title)}</span>
    )}
    <div className={styles.body}>
      {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
      <h1 className={styles.title}>{title}</h1>
      <dl className={styles.facts}>
        {facts.filter(({ value }) => value).map(({ label, value }) => (
          <div key={label} className={styles.fact}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </header>
  )
}

export default DetailHero
