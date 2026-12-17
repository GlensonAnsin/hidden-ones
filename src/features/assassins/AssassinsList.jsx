import { useState } from 'react'
import PageLayout from '../../components/PageLayout/PageLayout'
import PageHeader from '../../components/PageHeader/PageHeader'
import SearchField from '../../components/SearchField/SearchField'
import SelectField from '../../components/SelectField/SelectField'
import CatalogGrid from '../../components/CatalogGrid/CatalogGrid'
import PosterCard from '../../components/PosterCard/PosterCard'
import { FACTION_LABELS, GAME_LABELS, GAME_SHORT_LABELS } from './data/meta'
import styles from '../../components/CatalogGrid/CatalogPage.module.css'

const PAGE_SIZE = 60
const toOptions = (labels) => Object.entries(labels).map(([value, label]) => ({ value, label }))
const factionOptions = toOptions(FACTION_LABELS)
const gameOptions = toOptions(GAME_LABELS)

const AssassinsList = ({ assassins }) => {
  const [query, setQuery] = useState('')
  const [faction, setFaction] = useState('')
  const [game, setGame] = useState('')
  const [paging, setPaging] = useState({ key: '', count: PAGE_SIZE })

  const term = query.trim().toLowerCase()
  const visible = assassins.filter((assassin) => {
    const matches = [assassin.name, assassin.cardName].some((name) => name?.toLowerCase().includes(term))
    return matches && (!faction || assassin.faction === faction) && (!game || assassin.game === game)
  })

  const filterKey = `${term}|${faction}|${game}`
  const count = paging.key === filterKey ? paging.count : PAGE_SIZE
  const shown = visible.slice(0, count)

  const clearFilters = () => {
    setQuery('')
    setFaction('')
    setGame('')
  }

  return (
    <PageLayout title="Characters" description="Browse the characters of the Assassin's Creed series, from assassins and Templars to allies, civilians and the Isu.">
      <div className={styles.page}>
        <PageHeader
          eyebrow="The Cast"
          title={<>Characters of Assassin&apos;s Creed</>}
          intro="Assassins, Templars, allies, civilians and Isu from across the series. Filter by faction or game, then pick a character to read their story."
        />
        <div className={styles.controls}>
          <SearchField value={query} onChange={setQuery} label="Search characters by name" resultCount={visible.length} />
          <SelectField label="Faction" value={faction} onChange={setFaction} options={factionOptions} />
          <SelectField label="Game" value={game} onChange={setGame} options={gameOptions} />
        </div>
        {visible.length > 0 ? (
          <>
            <CatalogGrid>
              {shown.map((assassin) => (
                <PosterCard
                  key={assassin.slug}
                  to={assassin.hasDetail ? `/assassins/${assassin.slug}` : undefined}
                  image={assassin.cardPoster ?? assassin.poster}
                  alt={`Portrait of ${assassin.cardName ?? assassin.name}`}
                  title={assassin.cardName ?? assassin.name}
                  subtitle={GAME_SHORT_LABELS[assassin.game] ?? assassin.rank}
                />
              ))}
            </CatalogGrid>
            <div className={styles.more}>
              <p role="status" className={styles.moreProgress}>
                Showing {shown.length} of {visible.length} characters
              </p>
              {shown.length < visible.length && (
                <button
                  type="button"
                  className={styles.moreButton}
                  onClick={() => setPaging({ key: filterKey, count: count + PAGE_SIZE })}
                >
                  Show more
                </button>
              )}
            </div>
          </>
        ) : (
          <div className={styles.empty}>
            <p>No characters match your filters.</p>
            <button type="button" className={styles.clear} onClick={clearFilters}>Clear filters</button>
          </div>
        )}
      </div>
    </PageLayout>
  )
}

export default AssassinsList
