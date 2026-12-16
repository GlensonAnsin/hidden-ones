import styles from './ContentSection.module.css'

const ContentSection = ({ id, title, children }) => (
  <section id={id} aria-labelledby={`${id}-title`} className={styles.section}>
    <h2 id={`${id}-title`} className={styles.title}>{title}</h2>
    {children}
  </section>
)

export default ContentSection
