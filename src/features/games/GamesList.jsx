import { useState } from 'react'
import PageLayout from '../../components/PageLayout/PageLayout'
import PageHeader from '../../components/PageHeader/PageHeader'
import SearchField from '../../components/SearchField/SearchField'
import CatalogGrid from '../../components/CatalogGrid/CatalogGrid'
import PosterCard from '../../components/PosterCard/PosterCard'
import styles from '../../components/CatalogGrid/CatalogPage.module.css'

const releaseYear = (game) => (game.cardReleaseDate ?? game.releaseDate).slice(-4)

const GamesList = ({ games }) => {
  const [query, setQuery] = useState('')
  const term = query.trim().toLowerCase()
  const visible = games.filter((game) =>
    [game.title, game.cardTitle].some((name) => name?.toLowerCase().includes(term)),
  )

  return (
    <PageLayout title="AC Games" description="Every Assassin's Creed game, with plot, setting, gameplay and reception.">
      <div className={styles.page}>
        <PageHeader
          eyebrow="The series"
          title={<>Explore the Assassin&apos;s Creed games</>}
          intro="Each game has its own setting, story and cast. Pick one to read about its plot, gameplay and reception."
        />
        <div className={styles.controls}>
          <SearchField value={query} onChange={setQuery} label="Search games by title" resultCount={visible.length} />
        </div>
        {visible.length > 0 ? (
          <CatalogGrid>
            {visible.map((game) => (
              <PosterCard
                key={game.slug}
                to={`/acgames/${game.slug}`}
                image={game.cardPoster ?? game.poster}
                alt={`Cover of ${game.cardTitle ?? game.title}`}
                title={game.cardTitle ?? game.title}
                subtitle={releaseYear(game)}
                badge={game.spinOff ? 'Spin-off' : undefined}
              />
            ))}
          </CatalogGrid>
        ) : (
          <div className={styles.empty}>
            <p>No games match &ldquo;{query}&rdquo;.</p>
            <button type="button" className={styles.clear} onClick={() => setQuery('')}>Clear search</button>
          </div>
        )}
      </div>
    </PageLayout>
  )
}

export default GamesList
