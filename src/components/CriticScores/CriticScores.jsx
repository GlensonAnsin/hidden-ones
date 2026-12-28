import styles from './CriticScores.module.css'

// Reads "PS3: 91/100", "4.5/5" or "91% recommend" into a platform, a label and a value out of 100.
const readScore = (text) => {
  const [, platform, label = text] = text.match(/^(?:(.+?):\s*)?(.*)$/)
  const [, points, max] = label.match(/([\d.]+)\s*\/\s*(\d+)/) ?? []
  const percent = max ? (points / max) * 100 : parseFloat(label)
  return { platform, label, percent: Number.isNaN(percent) ? null : percent }
}

const tone = (percent) => {
  if (percent >= 80) return styles.high
  return percent >= 65 ? styles.mid : styles.low
}

const Metacritic = ({ scores }) => {
  const average = Math.round(scores.reduce((sum, { percent }) => sum + percent, 0) / scores.length)

  return (
    <div className={styles.summary}>
      <div className={`${styles.dial} ${tone(average)}`} style={{ '--score': average }}>
        <span>{average}</span>
      </div>
      <p className={styles.heading}>Metacritic</p>
      <p className={styles.caption}>
        {scores.length > 1 ? `Average of ${scores.length} platforms, out of 100` : 'Out of 100'}
      </p>
      {scores.length > 1 && (
        <ul className={styles.platforms}>
          {scores.map(({ platform, percent }) => (
            <li key={platform}>
              {platform} <b>{percent}</b>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

const CriticScores = ({ data }) => {
  if (!data) return <p className={styles.note}>No critic reviews found for this game.</p>

  const reviews = data.reviews.map(({ name, scores }) => ({ name, scores: scores.map(readScore) }))
  const metacritic = reviews.find(({ name }) => name === 'Metacritic')
  const outlets = reviews.filter((review) => review !== metacritic)

  return (
    <>
      <div className={styles.layout}>
        {metacritic && <Metacritic scores={metacritic.scores} />}
        <ul className={styles.outlets}>
          {outlets.flatMap(({ name, scores }) =>
            scores.map(({ platform, label, percent }) => (
              <li key={`${name}${platform}`} className={styles.outlet}>
                <span>
                  {name}
                  {platform && <span className={styles.platform}>{platform}</span>}
                </span>
                <span className={styles.track} aria-hidden="true">
                  <span className={`${styles.fill} ${tone(percent)}`} style={{ inlineSize: `${percent ?? 0}%` }} />
                </span>
                <b className={styles.score}>{label}</b>
              </li>
            )),
          )}
        </ul>
      </div>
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
