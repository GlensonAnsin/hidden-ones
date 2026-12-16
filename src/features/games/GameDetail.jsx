import { useMemo, useRef, useState } from 'react'
import PageLayout from '../../components/PageLayout/PageLayout'
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs'
import DetailHero from '../../components/DetailHero/DetailHero'
import SectionNav from '../../components/SectionNav/SectionNav'
import ContentSection from '../../components/ContentSection/ContentSection'
import ContentBlocks from '../../components/ContentBlocks/ContentBlocks'
import Trailer from '../../components/Trailer/Trailer'
import RatingBars from '../../components/RatingBars/RatingBars'
import Lightbox from '../../components/Lightbox/Lightbox'
import PrevNext from '../../components/PrevNext/PrevNext'
import { useScrollSpy } from '../../hooks/useScrollSpy'
import { useGameRatings } from './useGameRatings'
import { games } from './data'
import styles from './GameDetail.module.css'

const TEXT_SECTIONS = [
  { id: 'overview', key: 'summary', label: 'Overview' },
  { id: 'characters', key: 'keyCharacters', label: 'Characters', heading: 'Key Characters' },
  { id: 'plot', key: 'plot', label: 'Plot' },
  { id: 'setting', key: 'setting', label: 'Setting' },
  { id: 'gameplay', key: 'gameplay', label: 'Gameplay' },
  { id: 'themes', key: 'themes', label: 'Themes' },
  { id: 'reception', key: 'reception', label: 'Reception' },
]

const toLink = ({ slug, title }) => ({ slug, title })

const GameDetail = ({ game }) => {
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const thumbnails = useRef([])
  const { ratings, loading, error } = useGameRatings(game.rawgId)

  const sections = useMemo(() => {
    const list = [{ id: 'overview', label: 'Overview' }]
    if (game.trailerId) list.push({ id: 'trailer', label: 'Trailer' })
    TEXT_SECTIONS.slice(1).forEach(({ id, key, label }) => {
      if (game[key]?.length) list.push({ id, label })
    })
    if (game.gallery?.length) list.push({ id: 'gallery', label: 'Gallery' })
    list.push({ id: 'reviews', label: 'Reviews' })
    return list
  }, [game])
  const ids = useMemo(() => sections.map((section) => section.id), [sections])
  const activeId = useScrollSpy(ids)

  const lightboxImages = useMemo(
    () => (game.gallery ?? []).map((src, index) => ({ src, alt: `${game.title} screenshot ${index + 1}` })),
    [game],
  )

  const position = games.findIndex((item) => item.slug === game.slug)
  const prev = games[position - 1]
  const next = games[position + 1]

  const closeLightbox = () => {
    const index = lightboxIndex
    setLightboxIndex(null)
    if (index !== null) thumbnails.current[index]?.focus()
  }

  return (
    <PageLayout title={game.title} description={`${game.title}: plot, setting, gameplay, themes and reception.`}>
      <div className={styles.page}>
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'AC Games', to: '/acgames' }, { label: game.title }]} />
        <DetailHero
          image={game.poster}
          alt={`${game.title} poster`}
          title={game.title}
          eyebrow="Game"
          facts={[
            { label: 'Release Date', value: game.releaseDate },
            { label: 'Platform', value: game.platform },
            { label: 'Size', value: game.size },
          ]}
        />
        <div className={styles.layout}>
          <SectionNav sections={sections} activeId={activeId} />
          <div className={styles.sections}>
            <ContentSection id="overview" title="Overview">
              <ContentBlocks blocks={game.summary} />
            </ContentSection>
            {game.trailerId && (
              <ContentSection id="trailer" title="Trailer">
                <Trailer videoId={game.trailerId} title={`${game.title} trailer`} />
              </ContentSection>
            )}
            {TEXT_SECTIONS.slice(1).map(({ id, key, label, heading }) =>
              game[key]?.length ? (
                <ContentSection key={id} id={id} title={heading ?? label}>
                  <ContentBlocks blocks={game[key]} />
                </ContentSection>
              ) : null,
            )}
            {game.gallery?.length > 0 && (
              <ContentSection id="gallery" title="Gallery">
                <ul className={styles.gallery}>
                  {lightboxImages.map((image, index) => (
                    <li key={image.src}>
                      <button
                        type="button"
                        className={styles.thumb}
                        ref={(element) => { thumbnails.current[index] = element }}
                        onClick={() => setLightboxIndex(index)}
                        aria-label={`View screenshot ${index + 1} of ${lightboxImages.length}`}
                      >
                        <img src={image.src} alt={image.alt} width="480" height="270" loading="lazy" decoding="async" />
                      </button>
                    </li>
                  ))}
                </ul>
              </ContentSection>
            )}
            <ContentSection id="reviews" title="Reviews">
              <RatingBars ratings={ratings} available={Boolean(game.rawgId)} loading={loading} error={error} />
            </ContentSection>
            <PrevNext
              prev={prev && toLink(prev)}
              next={next && toLink(next)}
              basePath="/acgames"
            />
          </div>
        </div>
      </div>
      <Lightbox images={lightboxImages} index={lightboxIndex} onClose={closeLightbox} onIndexChange={setLightboxIndex} />
    </PageLayout>
  )
}

export default GameDetail
