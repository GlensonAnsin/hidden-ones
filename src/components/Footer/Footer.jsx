import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

const links = [
  { to: '/', label: 'Home' },
  { to: '/acgames', label: 'AC Games' },
  { to: '/assassins', label: 'Assassins' },
  { to: '/templars', label: 'Templars' },
  { to: '/timeline', label: 'Timeline' },
  { to: '/compare', label: 'Compare' },
  { to: '/news', label: 'News' },
]

const Footer = () => (
  <footer className={styles.footer}>
    <div className={styles.inner}>
      <div>
        <p className={styles.brand}>
          Hidden <span>Ones</span>
        </p>
        <p className={styles.note}>
          Assassin&apos;s Creed is a trademark of Ubisoft. Hidden Ones is an unofficial fan site.
        </p>
      </div>
      <nav aria-label="Footer">
        <ul className={styles.links}>
          {links.map(({ to, label }) => (
            <li key={to}>
              <Link to={to}>{label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
    <p className={styles.copy}>&copy; {new Date().getFullYear()} Hidden Ones</p>
  </footer>
)

export default Footer
