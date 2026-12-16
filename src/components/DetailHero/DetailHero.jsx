import styles from './DetailHero.module.css'

const DetailHero = ({ image, alt, title, eyebrow, facts }) => (
  <header className={styles.hero}>
    <img className={styles.poster} src={image} alt={alt} width="400" height="600" />
    <div className={styles.body}>
      {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
      <h1 className={styles.title}>{title}</h1>
      <dl className={styles.facts}>
        {facts.map(({ label, value }) => (
          <div key={label} className={styles.fact}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </header>
)

export default DetailHero
