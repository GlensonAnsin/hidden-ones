import { Link } from 'react-router-dom'
import Background from './Background'
import styles from './Hero.module.css'

const Hero = ({
  slide,
  slideCount,
  activeIndex,
  onSelectSlide,
  isVideoPlaying,
  onTogglePlay,
  ...interactionProps
}) => (
  <section className={styles.hero} aria-label="Introduction" {...interactionProps}>
    <Background image={slide.image} isVideoPlaying={isVideoPlaying} />
    <div className={styles.content}>
      <p className={styles.eyebrow}>Hidden Ones</p>
      <h1 className={styles.quote}>
        <span className={styles.line}>{slide.text1}</span>{' '}
        <span className={styles.line}>{slide.text2}</span>
      </h1>
      <div className={styles.actions}>
        <Link to="/acgames" className={styles.primary}>
          Explore the games
        </Link>
        <Link to="/assassins" className={styles.secondary}>
          Meet the assassins
        </Link>
      </div>
    </div>
    <div className={styles.controls}>
      <div className={styles.dots} role="group" aria-label="Quotes">
        {Array.from({ length: slideCount }, (_, index) => (
          <button
            key={index}
            type="button"
            className={styles.dot}
            aria-label={`Show quote ${index + 1}`}
            aria-current={index === activeIndex ? 'true' : undefined}
            onClick={() => onSelectSlide(index)}
          />
        ))}
      </div>
      <button
        type="button"
        className={styles.play}
        aria-pressed={isVideoPlaying}
        aria-label={isVideoPlaying ? 'Pause background video' : 'Play background video'}
        onClick={onTogglePlay}
      >
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
          {isVideoPlaying ? (
            <path fill="currentColor" d="M6 5h4v14H6zM14 5h4v14h-4z" />
          ) : (
            <path fill="currentColor" d="M8 5v14l11-7z" />
          )}
        </svg>
        <span aria-hidden="true">{isVideoPlaying ? 'Pause video' : 'Play video'}</span>
      </button>
    </div>
  </section>
)

export default Hero
