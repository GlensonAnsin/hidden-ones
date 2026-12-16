import styles from './Skeleton.module.css'

const Skeleton = ({ className = '' }) => (
  <span className={`${styles.skeleton} ${className}`} aria-hidden="true" />
)

export default Skeleton
