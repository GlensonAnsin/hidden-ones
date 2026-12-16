import { Outlet, useNavigation } from 'react-router-dom'
import styles from './RouteProgress.module.css'

export const ProgressBar = ({ active = true }) => (
  <div className={styles.track} role="progressbar" aria-label="Loading page" hidden={!active}>
    <span className={styles.bar} />
  </div>
)

export const RootLayout = () => {
  const navigation = useNavigation()
  return (
    <>
      <ProgressBar active={navigation.state === 'loading'} />
      <Outlet />
    </>
  )
}
