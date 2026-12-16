import './Background.css'
import backgroundVideo from '../../assets/ac-vid.mp4'

const Background = ({ image, isVideoPlaying }) => {
  if (isVideoPlaying) {
    return (
      <video className="background fade-in" autoPlay loop muted>
        <source src={backgroundVideo} type="video/mp4" />
      </video>
    )
  }
  return <img className="background fade-in" src={image} alt="" />
}

export default Background
