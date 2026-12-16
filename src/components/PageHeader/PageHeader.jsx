import styles from './PageHeader.module.css'

const PageHeader = ({ eyebrow, title, intro }) => (
  <header className={styles.header}>
    {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
    <h1 className={styles.title}>{title}</h1>
    {intro && <p className={styles.intro}>{intro}</p>}
  </header>
)

export default PageHeader
