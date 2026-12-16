import { Link } from 'react-router-dom'
import styles from './Breadcrumbs.module.css'

const Breadcrumbs = ({ items }) => (
  <nav aria-label="Breadcrumb" className={styles.breadcrumbs}>
    <ol>
      {items.map((item) => (
        <li key={item.label}>
          {item.to ? <Link to={item.to}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
        </li>
      ))}
    </ol>
  </nav>
)

export default Breadcrumbs
