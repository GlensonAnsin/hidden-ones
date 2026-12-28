import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import NavSearch from '../../features/search/NavSearch'
import styles from './Navbar.module.css'

const links = [
  { to: '/', label: 'Home' },
  { to: '/acgames', label: 'AC Games' },
  { to: '/assassins', label: 'Assassins' },
  { to: '/templars', label: 'Templars' },
  { to: '/timeline', label: 'Timeline' },
  { to: '/news', label: 'News' },
]

const Navbar = () => {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <Link to="/" className={styles.logo} onClick={() => setOpen(false)}>
          Hidden <span>Ones</span>
        </Link>
        <NavSearch />
        <button
          ref={toggleRef}
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label="Menu"
          onClick={() => setOpen(!open)}
        >
          <span className={styles.burger} aria-hidden="true" />
        </button>
        <nav aria-label="Main">
          <ul id="site-menu" className={styles.menu} data-open={open}>
            {links.map(({ to, label }) => (
              <li key={to}>
                <NavLink to={to} end={to === '/'} className={styles.link} onClick={() => setOpen(false)}>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
