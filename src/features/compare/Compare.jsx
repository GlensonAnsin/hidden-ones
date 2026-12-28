import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import PageLayout from '../../components/PageLayout/PageLayout'
import PageHeader from '../../components/PageHeader/PageHeader'
import SelectField from '../../components/SelectField/SelectField'
import pageStyles from '../../components/CatalogGrid/CatalogPage.module.css'
import { assassins } from '../assassins/data'
import { withDetails } from '../assassins/data/loadDetails'
import { getGameLabel } from '../assassins/data/meta'
import { templars } from '../templars/data'
import { gamesFor } from '../links'
import styles from './Compare.module.css'

const characters = [
  ...assassins,
  ...templars.map((templar) => ({ ...templar, faction: 'templars' })),
].sort((a, b) => a.name.localeCompare(b.name))
const options = characters.map(({ slug, name }) => ({ value: slug, label: name }))
const find = (slug) => characters.find((character) => character.slug === slug)

const Column = ({ slug }) => {
  const [loaded, setLoaded] = useState(null)

  useEffect(() => {
    const character = find(slug)
    if (!character) return undefined
    let current = true
    const load = character.faction === 'assassins' ? withDetails(character) : Promise.resolve(character)
    load.then((result) => current && setLoaded(result))
    return () => {
      current = false
    }
  }, [slug])

  if (!slug || loaded?.slug !== slug) return <div />

  const facts = [
    ['Born', loaded.born],
    ['Died', loaded.died],
    ['Affiliation', loaded.affiliation],
    ['Rank or role', loaded.rank],
    ['Debut', loaded.game && getGameLabel(loaded.game)],
    ['Games', gamesFor(loaded).map((game) => game.title).join(', ')],
  ]

  return (
    <article className={styles.column}>
      {loaded.poster && <img className={styles.portrait} src={loaded.poster} alt="" referrerPolicy="no-referrer" />}
      <h2>
        <Link to={`/${loaded.faction === 'assassins' ? 'assassins' : 'templars'}/${slug}`}>{loaded.name}</Link>
      </h2>
      <dl>
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value || 'Unknown'}</dd>
          </div>
        ))}
      </dl>
    </article>
  )
}

const Compare = () => {
  const [params, setParams] = useSearchParams()
  const sides = ['a', 'b']

  const choose = (side) => (slug) => {
    const next = new URLSearchParams(params)
    next.set(side, slug)
    setParams(next, { replace: true })
  }

  const random = () => {
    const pick = () => characters[Math.floor(Math.random() * characters.length)].slug
    setParams({ a: pick(), b: pick() }, { replace: true })
  }

  return (
    <PageLayout title="Compare" description="Compare two characters from Assassin's Creed side by side.">
      <div className={pageStyles.page}>
        <PageHeader eyebrow="Side by side" title="Compare characters" intro="Pick any two Assassins or Templars, or let chance decide." />
        <button type="button" className={pageStyles.clear} onClick={random}>Random pair</button>
        <div className={styles.columns}>
          {sides.map((side) => (
            <div key={side} className={styles.side}>
              <SelectField label={`Character ${side.toUpperCase()}`} value={params.get(side) ?? ''} onChange={choose(side)} options={options} allLabel="Choose" />
              <Column slug={params.get(side)} />
            </div>
          ))}
        </div>
      </div>
    </PageLayout>
  )
}

export default Compare
