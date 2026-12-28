import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import PageLayout from '../../components/PageLayout/PageLayout'
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs'
import DetailHero from '../../components/DetailHero/DetailHero'
import SectionNav from '../../components/SectionNav/SectionNav'
import ContentSection from '../../components/ContentSection/ContentSection'
import ContentBlocks from '../../components/ContentBlocks/ContentBlocks'
import { getHeadings } from '../../components/ContentBlocks/headings'
import PrevNext from '../../components/PrevNext/PrevNext'
import { useScrollSpy } from '../../hooks/useScrollSpy'
import CatalogGrid from '../../components/CatalogGrid/CatalogGrid'
import PosterCard from '../../components/PosterCard/PosterCard'
import { gamesFor } from '../links'
import { getGameLabel } from './data/meta'
import styles from './AssassinDetail.module.css'

const toLink = ({ slug, name }) => ({ slug, title: name })

const AssassinDetail = ({ assassin, entries, basePath = '/assassins', section = 'Assassins', kind = 'Assassin' }) => {
  const games = useMemo(() => gamesFor(assassin), [assassin])
  const headings = useMemo(() => getHeadings(assassin.biography), [assassin])
  const headingIds = useMemo(
    () => Object.fromEntries(headings.map(({ blockIndex, id }) => [blockIndex, id])),
    [headings],
  )
  const ids = useMemo(() => [...headings.map(({ id }) => id), 'games'], [headings])
  const activeId = useScrollSpy(ids)

  const navSections = games.length ? [...headings, { id: 'games', label: 'Games' }] : headings
  const hasNav = navSections.length > 1

  const position = entries.findIndex((item) => item.slug === assassin.slug)
  const prev = entries[position - 1]
  const next = entries[position + 1]

  const description = assassin.compact
    ? `${assassin.name}: ${assassin.rank}`
    : `Biography of ${assassin.name}, from the Assassin's Creed universe.`

  return (
    <PageLayout title={assassin.name} description={description}>
      <div className={styles.page}>
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: section, to: basePath }, { label: assassin.name }]} />
        <DetailHero
          whole
          image={assassin.poster}
          alt={`Portrait of ${assassin.name}`}
          title={assassin.name}
          eyebrow={kind}
          facts={[
            { label: 'Born', value: assassin.born },
            { label: 'Died', value: assassin.died },
            { label: 'Affiliation', value: assassin.affiliation },
            { label: assassin.compact ? 'Role' : 'Rank', value: assassin.rank },
            { label: 'Appears in', value: assassin.game && getGameLabel(assassin.game) },
          ]}
        />
        <Link className={styles.compare} to={`/compare?a=${assassin.slug}`}>Compare with another character</Link>
        <div className={hasNav ? styles.layout : styles.single}>
          {hasNav && <SectionNav sections={navSections} activeId={activeId} />}
          <div className={styles.sections}>
            <ContentSection id="biography" title="Biography">
              <ContentBlocks blocks={assassin.biography} headingIds={headingIds} />
            </ContentSection>
            {games.length > 0 && (
              <ContentSection id="games" title="Appears in these games">
                <CatalogGrid>
                  {games.map((game) => (
                    <PosterCard
                      key={game.slug}
                      to={`/acgames/${game.slug}`}
                      image={game.cardPoster ?? game.poster}
                      alt={`Cover of ${game.cardTitle ?? game.title}`}
                      title={game.cardTitle ?? game.title}
                    />
                  ))}
                </CatalogGrid>
              </ContentSection>
            )}
            <PrevNext
              prev={prev && toLink(prev)}
              next={next && toLink(next)}
              basePath={basePath}
            />
          </div>
        </div>
      </div>
    </PageLayout>
  )
}

export default AssassinDetail
