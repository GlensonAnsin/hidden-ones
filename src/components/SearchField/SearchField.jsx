import { useId } from 'react'
import styles from './SearchField.module.css'

const SearchField = ({ value, onChange, label, resultCount }) => {
  const id = useId()

  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>{label}</label>
      <input
        id={id}
        type="search"
        className={styles.input}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete="off"
        spellCheck="false"
      />
      <p role="status" className={styles.count}>
        {resultCount === 1 ? '1 result' : `${resultCount} results`}
      </p>
    </div>
  )
}

export default SearchField
