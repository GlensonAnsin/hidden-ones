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
import ShareButton from '../../components/ShareButton/ShareButton'
import GameAssassins from './components/GameAssassins'
import Expansions from './components/Expansions'
import SeriesPosition from './components/SeriesPosition'
import { assassinsIn, templarsIn } from '../links'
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

const ordinal = (n) => {
  const suffix = n % 100 >= 11 && n % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] ?? 'th'
  return `${n}${suffix}`
}

const mainCount = games.filter((item) => item.storyOrder).length

const toLink = ({ slug, title }) => ({ slug, title })

const GameDetail = ({ game }) => {
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const thumbnails = useRef([])
  const { ratings, loading, error } = useGameRatings(game.rawgId)

  const gameAssassins = useMemo(() => assassinsIn(game), [game])
  const gameTemplars = useMemo(() => templarsIn(game), [game])

  const sections = useMemo(() => {
    const list = [{ id: 'overview', label: 'Overview' }]
    if (game.trailerId) list.push({ id: 'trailer', label: 'Trailer' })
    TEXT_SECTIONS.slice(1).forEach(({ id, key, label }) => {
      if (game[key]?.length) list.push({ id, label })
    })
    if (gameAssassins.length) list.push({ id: 'assassins', label: 'Assassins' })
    if (gameTemplars.length) list.push({ id: 'templars', label: 'Templars' })
    if (game.expansions?.length) list.push({ id: 'expansions', label: 'Expansions' })
    if (game.gallery?.length) list.push({ id: 'gallery', label: 'Gallery' })
    list.push({ id: 'reviews', label: 'Reviews' })
    return list
  }, [game, gameAssassins, gameTemplars])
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
            { label: 'Developer', value: game.developer },
            { label: 'Publisher', value: game.publisher },
            { label: 'Setting', value: game.settingInfo },
            { label: 'Protagonist', value: game.protagonist },
            { label: 'Story order', value: game.storyOrder && `${ordinal(game.storyOrder)} of ${mainCount}` },
            { label: 'Install size (PC)', value: game.size },
          ]}
        />
        <div className={styles.meta}>
          <SeriesPosition index={position} total={games.length} prev={prev && toLink(prev)} next={next && toLink(next)} basePath="/acgames" />
          <ShareButton title={game.title} />
        </div>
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
            {gameAssassins.length > 0 && (
              <ContentSection id="assassins" title="Assassins in this game">
                <GameAssassins assassins={gameAssassins} />
              </ContentSection>
            )}
            {gameTemplars.length > 0 && (
              <ContentSection id="templars" title="Templars and their forerunners">
                <GameAssassins assassins={gameTemplars} basePath="/templars" />
              </ContentSection>
            )}
            {game.expansions?.length > 0 && (
              <ContentSection id="expansions" title="Expansions and DLC">
                <Expansions items={game.expansions} />
              </ContentSection>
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
