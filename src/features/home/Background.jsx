import { useState } from 'react'
import backgroundVideo from '../../assets/ac-vid.mp4'
import styles from './Background.module.css'

const Background = ({ image, isVideoPlaying }) => {
  const [layers, setLayers] = useState({ images: [image, null], front: 0 })

  if (layers.images[layers.front] !== image) {
    const back = 1 - layers.front
    const images = [...layers.images]
    images[back] = image
    setLayers({ images, front: back })
  }

  return (
    <div className={styles.background} aria-hidden="true">
      {layers.images.map(
        (src, slot) =>
          src && (
            <img
              key={slot}
              className={slot === layers.front ? `${styles.image} ${styles.visible}` : styles.image}
              src={src}
              alt=""
              decoding="async"
            />
          ),
      )}
      {isVideoPlaying && (
        <video className={styles.video} autoPlay loop muted playsInline preload="none" poster={image}>
          <source src={backgroundVideo} type="video/mp4" />
        </video>
      )}
      <div className={styles.scrim} />
    </div>
  )
}

export default Background
