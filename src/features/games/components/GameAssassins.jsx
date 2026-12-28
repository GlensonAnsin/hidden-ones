import { useState } from 'react'
import PosterCard from '../../../components/PosterCard/PosterCard'
import styles from './GameAssassins.module.css'

const INITIAL = 12

const GameAssassins = ({ assassins, basePath = '/assassins' }) => {
  const [expanded, setExpanded] = useState(false)
  const shown = expanded ? assassins : assassins.slice(0, INITIAL)

  return (
    <>
      <ul className={styles.grid}>
          {shown.map((assassin) => (
            <PosterCard
              key={assassin.slug}
              whole
              to={`${basePath}/${assassin.slug}`}
              image={assassin.cardPoster ?? assassin.poster}
              alt={`Portrait of ${assassin.name}`}
              title={assassin.name}
            />
          ))}
      </ul>
      {assassins.length > INITIAL && (
        <button type="button" className={styles.more} aria-expanded={expanded} onClick={() => setExpanded((value) => !value)}>
          {expanded ? 'Show fewer' : `Show all ${assassins.length}`}
        </button>
      )}
    </>
  )
}

export default GameAssassins
