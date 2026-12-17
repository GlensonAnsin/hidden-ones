import { useMemo } from 'react'
import PageLayout from '../../components/PageLayout/PageLayout'
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs'
import DetailHero from '../../components/DetailHero/DetailHero'
import SectionNav from '../../components/SectionNav/SectionNav'
import ContentSection from '../../components/ContentSection/ContentSection'
import ContentBlocks from '../../components/ContentBlocks/ContentBlocks'
import { getHeadings } from '../../components/ContentBlocks/headings'
import PrevNext from '../../components/PrevNext/PrevNext'
import { useScrollSpy } from '../../hooks/useScrollSpy'
import { assassins } from './data'
import { FACTION_LABELS, GAME_LABELS } from './data/meta'
import styles from './AssassinDetail.module.css'

const withStory = assassins.filter((assassin) => assassin.hasDetail)
const toLink = ({ slug, name }) => ({ slug, title: name })

const AssassinDetail = ({ assassin }) => {
  const headings = useMemo(() => getHeadings(assassin.biography), [assassin])
  const headingIds = useMemo(
    () => Object.fromEntries(headings.map(({ blockIndex, id }) => [blockIndex, id])),
    [headings],
  )
  const ids = useMemo(() => headings.map(({ id }) => id), [headings])
  const activeId = useScrollSpy(ids)

  const hasNav = headings.length > 1

  const position = withStory.findIndex((item) => item.slug === assassin.slug)
  const prev = withStory[position - 1]
  const next = withStory[position + 1]

  const description = assassin.compact
    ? `${assassin.name}: ${assassin.rank}`
    : `Biography of ${assassin.name}, from the Assassin's Creed universe.`

  return (
    <PageLayout title={assassin.name} description={description}>
      <div className={styles.page}>
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Characters', to: '/assassins' }, { label: assassin.name }]} />
        <DetailHero
          image={assassin.poster}
          alt={`Portrait of ${assassin.name}`}
          title={assassin.name}
          eyebrow={FACTION_LABELS[assassin.faction] ?? 'Character'}
          facts={[
            { label: 'Born', value: assassin.born },
            { label: 'Died', value: assassin.died },
            { label: 'Affiliation', value: assassin.affiliation },
            { label: assassin.compact ? 'Role' : 'Rank', value: assassin.rank },
            { label: 'Game', value: GAME_LABELS[assassin.game] },
          ]}
        />
        <div className={hasNav ? styles.layout : styles.single}>
          {hasNav && <SectionNav sections={headings} activeId={activeId} />}
          <div className={styles.sections}>
            <ContentSection id="biography" title="Biography">
              <ContentBlocks blocks={assassin.biography} headingIds={headingIds} />
            </ContentSection>
            <PrevNext
              prev={prev && toLink(prev)}
              next={next && toLink(next)}
              basePath="/assassins"
            />
          </div>
        </div>
      </div>
    </PageLayout>
  )
}

export default AssassinDetail
