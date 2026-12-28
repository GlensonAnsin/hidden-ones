import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import styles from './NavSearch.module.css'

const NavSearch = () => {
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(null)
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const results = index?.search(query) ?? []

  const loadIndex = () => {
    setOpen(true)
    if (!index) import('./searchIndex').then(setIndex)
  }

  const close = () => {
    setOpen(false)
    setQuery('')
  }

  const submit = (event) => {
    event.preventDefault()
    if (!results.length) return
    navigate(results[0].path)
    close()
  }

  return (
    <form
      role="search"
      className={styles.search}
      onSubmit={submit}
      onFocus={loadIndex}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setOpen(false)}
      onKeyDown={(event) => event.key === 'Escape' && setOpen(false)}
    >
      <input
        type="search"
        className={styles.input}
        value={query}
        onChange={(event) => {
          setQuery(event.target.value)
          setOpen(true)
        }}
        placeholder="Search"
        aria-label="Search games and characters"
        autoComplete="off"
      />
      {open && index && query.trim() && (
        <ul className={styles.results}>
          {results.map(({ name, path, kind }) => (
            <li key={path}>
              <Link to={path} onClick={close}>
                <span>{name}</span>
                <span className={styles.kind}>{kind}</span>
              </Link>
            </li>
          ))}
          {!results.length && <li className={styles.none}>No matches</li>}
        </ul>
      )}
    </form>
  )
}

export default NavSearch
