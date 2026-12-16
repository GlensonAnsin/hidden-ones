import styles from './CatalogGrid.module.css'

const CatalogGrid = ({ children }) => <ul className={styles.grid}>{children}</ul>

export default CatalogGrid
