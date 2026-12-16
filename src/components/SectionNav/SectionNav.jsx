import { useEffect, useRef } from 'react'
import styles from './SectionNav.module.css'

const SectionNav = ({ sections, activeId }) => {
  const listRef = useRef(null)

  useEffect(() => {
    const list = listRef.current
    const active = list?.querySelector('[aria-current]')
    if (!list || !active || list.scrollWidth <= list.clientWidth) return
    list.scrollTo({ left: active.offsetLeft - (list.clientWidth - active.offsetWidth) / 2 })
  }, [activeId])

  return (
    <nav aria-label="On this page" className={styles.nav}>
      <ul ref={listRef} className={styles.list}>
        {sections.map(({ id, label }) => (
          <li key={id}>
            <a href={`#${id}`} className={styles.link} aria-current={id === activeId ? 'location' : undefined}>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default SectionNav
