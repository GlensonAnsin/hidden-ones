import { useState } from 'react'
import PageLayout from '../components/PageLayout/PageLayout'
import Hero from '../features/home/Hero'
import { slides } from '../features/home/slides'
import { useSlideshow } from '../features/home/useSlideshow'

const SLIDE_INTERVAL_MS = 10000

const HomePage = () => {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [hasFocus, setHasFocus] = useState(false)
  const [slideIndex, setSlideIndex] = useSlideshow(slides.length, SLIDE_INTERVAL_MS, {
    paused: isHovered || hasFocus || isVideoPlaying,
  })

  const handleBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setHasFocus(false)
  }

  return (
    <PageLayout description="Games, assassins and news from the Assassin's Creed universe.">
      <Hero
        slide={slides[slideIndex]}
        slideCount={slides.length}
        activeIndex={slideIndex}
        onSelectSlide={setSlideIndex}
        isVideoPlaying={isVideoPlaying}
        onTogglePlay={() => setIsVideoPlaying((playing) => !playing)}
        onPointerEnter={() => setIsHovered(true)}
        onPointerLeave={() => setIsHovered(false)}
        onFocus={(event) => event.target.matches(':focus-visible') && setHasFocus(true)}
        onBlur={handleBlur}
      />
    </PageLayout>
  )
}

export default HomePage
