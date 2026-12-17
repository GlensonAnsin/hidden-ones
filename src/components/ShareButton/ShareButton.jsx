import { useEffect, useRef, useState } from 'react'
import styles from './ShareButton.module.css'

const ShareButton = ({ title }) => {
  const [message, setMessage] = useState('')
  const timer = useRef(0)

  useEffect(() => () => clearTimeout(timer.current), [])

  const announce = (text) => {
    setMessage(text)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setMessage(''), 4000)
  }

  const share = async () => {
    const url = window.location.href
    try {
      if (navigator.share) {
        await navigator.share({ title, url })
        return
      }
      await navigator.clipboard.writeText(url)
      announce('Link copied to the clipboard.')
    } catch (error) {
      if (error?.name !== 'AbortError') announce('Sharing is not available. Copy the address from the browser bar.')
    }
  }

  return (
    <div className={styles.wrap}>
      <button type="button" className={styles.button} onClick={share} aria-label={`Share ${title}`}>
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" />
        </svg>
        Share
      </button>
      <p role="status" aria-live="polite" className={styles.status}>{message}</p>
    </div>
  )
}

export default ShareButton
