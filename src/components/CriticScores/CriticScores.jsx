import styles from './CriticScores.module.css'

const CriticScores = ({ data }) => {
  if (!data) return <p className={styles.note}>No critic reviews found for this game.</p>

  return (
    <>
      <dl className={styles.scores}>
        {data.reviews.map(({ name, scores }) => (
          <div key={name} className={styles.outlet}>
            <dt>{name}</dt>
            {scores.map((score) => (
              <dd key={score}>{score}</dd>
            ))}
          </div>
        ))}
      </dl>
      <p className={styles.note}>
        Scores from{' '}
        <a href={data.url} target="_blank" rel="noopener noreferrer">
          Wikipedia<span className="visually-hidden"> (opens in a new tab)</span>
        </a>
        , CC BY-SA.
      </p>
    </>
  )
}

export default CriticScores
