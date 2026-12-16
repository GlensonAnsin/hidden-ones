import styles from './Trailer.module.css'

const Trailer = ({ videoId, title }) => (
  <div className={styles.frame}>
    <iframe
      src={`https://www.youtube-nocookie.com/embed/${videoId}`}
      title={title}
      loading="lazy"
      allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
    />
  </div>
)

export default Trailer
