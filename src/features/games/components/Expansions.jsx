import styles from './Expansions.module.css'

const Expansions = ({ items }) => (
  <ul className={styles.list}>
    {items.map(({ title, year, note }) => (
      <li key={title} className={styles.item}>
        <p className={styles.head}>
          <span className={styles.title}>{title}</span>
          {year && <span className={styles.year}>{year}</span>}
        </p>
        {note && <p className={styles.note}>{note}</p>}
      </li>
    ))}
  </ul>
)

export default Expansions
