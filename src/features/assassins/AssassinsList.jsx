import { useState } from 'react'
import PageLayout from '../../components/PageLayout/PageLayout'
import PageHeader from '../../components/PageHeader/PageHeader'
import SearchField from '../../components/SearchField/SearchField'
import CatalogGrid from '../../components/CatalogGrid/CatalogGrid'
import PosterCard from '../../components/PosterCard/PosterCard'
import styles from '../../components/CatalogGrid/CatalogPage.module.css'

const AssassinsList = ({ assassins }) => {
  const [query, setQuery] = useState('')
  const [onlyStories, setOnlyStories] = useState(false)
  const term = query.trim().toLowerCase()
  const visible = assassins.filter((assassin) => {
    const matches = [assassin.name, assassin.cardName].some((name) => name?.toLowerCase().includes(term))
    return matches && (!onlyStories || assassin.hasDetail)
  })

  const clearFilters = () => {
    setQuery('')
    setOnlyStories(false)
  }

  return (
    <PageLayout title="Assassins" description="Meet the assassins of the Assassin's Creed series and read their stories.">
      <div className={styles.page}>
        <PageHeader
          eyebrow="The Brotherhood"
          title={<>Meet the assassins of Assassin&apos;s Creed</>}
          intro="Each character brings their own story to the series. Pick one to read their life and legacy."
        />
        <div className={styles.controls}>
          <SearchField value={query} onChange={setQuery} label="Search assassins by name" resultCount={visible.length} />
          <label className={styles.toggle}>
            <input type="checkbox" checked={onlyStories} onChange={(event) => setOnlyStories(event.target.checked)} />
            Only with a story
          </label>
        </div>
        {visible.length > 0 ? (
          <CatalogGrid>
            {visible.map((assassin) => (
              <PosterCard
                key={assassin.slug}
                to={assassin.hasDetail ? `/assassins/${assassin.slug}` : undefined}
                image={assassin.cardPoster ?? assassin.poster}
                alt={`Portrait of ${assassin.cardName ?? assassin.name}`}
                title={assassin.cardName ?? assassin.name}
                badge={assassin.hasDetail ? undefined : 'No story yet'}
              />
            ))}
          </CatalogGrid>
        ) : (
          <div className={styles.empty}>
            <p>No assassins match your filters.</p>
            <button type="button" className={styles.clear} onClick={clearFilters}>Clear filters</button>
          </div>
        )}
      </div>
    </PageLayout>
  )
}

export default AssassinsList
