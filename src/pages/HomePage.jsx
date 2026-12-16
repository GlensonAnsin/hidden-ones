import { useState } from 'react'
import Background from '../features/home/Background'
import Navbar from '../components/Navbar/Navbar'
import Hero from '../features/home/Hero'
import ScrollToTop from '../components/ScrollToTop/ScrollToTop'
import { slides } from '../features/home/slides'
import { useSlideshow } from '../features/home/useSlideshow'

const SLIDE_INTERVAL_MS = 10000

const HomePage = () => {
  const [slideIndex, setSlideIndex] = useSlideshow(slides.length, SLIDE_INTERVAL_MS)
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)

  return (
    <div>
      <ScrollToTop />
      <Background image={slides[slideIndex].image} isVideoPlaying={isVideoPlaying} />
      <Navbar />
      <Hero
        slide={slides[slideIndex]}
        slideCount={slides.length}
        activeIndex={slideIndex}
        onSelectSlide={setSlideIndex}
        isVideoPlaying={isVideoPlaying}
        onTogglePlay={() => setIsVideoPlaying((playing) => !playing)}
      />
    </div>
  )
}

export default HomePage
