import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PageLayout from '../../components/PageLayout/PageLayout'
import PageHeader from '../../components/PageHeader/PageHeader'
import SearchField from '../../components/SearchField/SearchField'
import SelectField from '../../components/SelectField/SelectField'
import CatalogGrid from '../../components/CatalogGrid/CatalogGrid'
import PosterCard from '../../components/PosterCard/PosterCard'
import { GAME_LABELS, GAME_ORDER, getGameShortLabel } from './data/meta'
import styles from '../../components/CatalogGrid/CatalogPage.module.css'

const PAGE_SIZE = 60
const assassinCopy = {
  pageTitle: 'Assassins',
  description: "Meet the assassins of the Assassin's Creed series, across the games, spin-offs and other media.",
  eyebrow: 'The Brotherhood',
  title: "Meet the assassins of Assassin's Creed",
  intro: 'Every assassin from across the series. Filter by the game they appear in, then pick one to read their story.',
  noun: 'assassins',
}

const AssassinsList = ({ assassins, basePath = '/assassins', copy = assassinCopy }) => {
  const navigate = useNavigate()
  const gameOptions = GAME_ORDER.filter((key) => assassins.some((assassin) => assassin.game === key)).map((key) => ({ value: key, label: GAME_LABELS[key] }))
  const [query, setQuery] = useState('')
  const [game, setGame] = useState('')
  const [paging, setPaging] = useState({ key: '', count: PAGE_SIZE })
  const gridRef = useRef(null)
  const focusIndex = useRef(null)

  const term = query.trim().toLowerCase()
  const visible = assassins.filter((assassin) => {
    const matches = [assassin.name, assassin.cardName].some((name) => name?.toLowerCase().includes(term))
    return matches && (!game || assassin.game === game)
  })

  const filterKey = `${term}|${game}`
  const count = paging.key === filterKey ? paging.count : PAGE_SIZE
  const shown = visible.slice(0, count)

  useEffect(() => {
    if (focusIndex.current === null) return
    gridRef.current?.querySelectorAll('a')[focusIndex.current]?.focus()
    focusIndex.current = null
  }, [shown.length])

  const loadMore = () => {
    if (count + PAGE_SIZE >= visible.length) focusIndex.current = shown.length
    setPaging({ key: filterKey, count: count + PAGE_SIZE })
  }

  const clearFilters = () => {
    setQuery('')
    setGame('')
  }

  const openRandom = () => {
    const pool = visible.length ? visible : assassins
    navigate(`${basePath}/${pool[Math.floor(Math.random() * pool.length)].slug}`)
  }

  return (
    <PageLayout title={copy.pageTitle} description={copy.description}>
      <div className={styles.page}>
        <PageHeader eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} />
        <div className={styles.controls}>
          <SearchField value={query} onChange={setQuery} label={`Search ${copy.noun} by name`} resultCount={visible.length} />
          <SelectField label="Appears in" value={game} onChange={setGame} options={gameOptions} />
          <button type="button" className={styles.random} onClick={openRandom}>Surprise me</button>
        </div>
        {visible.length > 0 ? (
          <>
            <div ref={gridRef}>
            <CatalogGrid>
              {shown.map((assassin) => (
                <PosterCard
                whole
                  key={assassin.slug}
                  to={assassin.hasDetail ? `${basePath}/${assassin.slug}` : undefined}
                  image={assassin.cardPoster ?? assassin.poster}
                  alt={`Portrait of ${assassin.cardName ?? assassin.name}`}
                  title={assassin.cardName ?? assassin.name}
                  subtitle={getGameShortLabel(assassin.game) ?? assassin.rank}
                />
              ))}
            </CatalogGrid>
            </div>
            <div className={styles.more}>
              <p role="status" className={styles.moreProgress}>
                Showing {shown.length} of {visible.length} {copy.noun}
              </p>
              {shown.length < visible.length && (
                <button
                  type="button"
                  className={styles.moreButton}
                  onClick={loadMore}
                >
                  Show more
                </button>
              )}
            </div>
          </>
        ) : (
          <div className={styles.empty}>
            <p>No {copy.noun} match your filters.</p>
            <button type="button" className={styles.clear} onClick={clearFilters}>Clear filters</button>
          </div>
        )}
      </div>
    </PageLayout>
  )
}

export default AssassinsList
