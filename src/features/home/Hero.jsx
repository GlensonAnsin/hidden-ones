import './Hero.css'
import playButton from '../../assets/play-button.png'
import pauseButton from '../../assets/pause-button.png'

const Hero = ({ slide, slideCount, activeIndex, onSelectSlide, isVideoPlaying, onTogglePlay }) => (
  <div className="hero">
    <div className="hero-text">
      <p>{slide.text1}</p>
      <p>{slide.text2}</p>
    </div>
    <div className="hero-dot-play">
      <ul className="hero-dots">
        {Array.from({ length: slideCount }, (_, index) => (
          <li
            key={index}
            onClick={() => onSelectSlide(index)}
            className={index === activeIndex ? 'hero-dot orange' : 'hero-dot'}
          ></li>
        ))}
      </ul>
      <div className="hero-play">
        <img
          onClick={onTogglePlay}
          src={isVideoPlaying ? pauseButton : playButton}
          alt={isVideoPlaying ? 'Pause background video' : 'Play background video'}
        />
        <p>Play video</p>
      </div>
    </div>
  </div>
)

export default Hero
