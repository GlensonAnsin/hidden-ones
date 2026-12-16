import styles from './ContactLinks.module.css'

const GITHUB_USER = /^[a-z\d](?:[a-z\d-]{0,38})$/i

const mailtoUrl = (value) => {
  const email = value?.trim()
  return email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? `mailto:${email}` : null
}

const githubUrl = (value) => {
  const input = value?.trim()
  if (!input) return null

  let user = input.replace(/^@/, '')
  if (/^[a-z][a-z\d+.-]*:/i.test(input)) {
    try {
      const url = new URL(input)
      if (url.protocol !== 'https:' || !/^(www\.)?github\.com$/i.test(url.hostname)) return null
      user = url.pathname.split('/').filter(Boolean)[0] ?? ''
    } catch {
      return null
    }
  }

  return GITHUB_USER.test(user) ? `https://github.com/${user}` : null
}

const ContactLinks = () => {
  const mail = mailtoUrl(import.meta.env.VITE_CONTACT_EMAIL)
  const github = githubUrl(import.meta.env.VITE_CONTACT_GITHUB)

  if (!mail && !github) {
    return <p className={styles.empty}>Contact details have not been set up yet.</p>
  }

  return (
    <ul className={styles.list}>
      {mail && (
        <li>
          <a className={styles.card} href={mail}>
            <span className={styles.label}>Email</span>
            <span className={styles.value}>{mail.replace('mailto:', '')}</span>
          </a>
        </li>
      )}
      {github && (
        <li>
          <a className={styles.card} href={github} target="_blank" rel="noopener noreferrer">
            <span className={styles.label}>GitHub</span>
            <span className={styles.value}>
              {github.replace('https://', '')}
              <span className="visually-hidden"> (opens in a new tab)</span>
            </span>
          </a>
        </li>
      )}
    </ul>
  )
}

export default ContactLinks
