import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PageLayout from '../../components/PageLayout/PageLayout'
import PageHeader from '../../components/PageHeader/PageHeader'
import pageStyles from '../../components/CatalogGrid/CatalogPage.module.css'
import { games } from '../games/data'
import { assassinsIn, templarsIn } from '../links'
import settings from './settings'
import styles from './Timeline.module.css'

const FEATURED = 4

const releaseDate = (game) => new Date(game.releaseDate.length === 4 ? `July 1, ${game.releaseDate}` : game.releaseDate)
const formatYear = (year) => (year < 0 ? `${-year} BCE` : `${Math.floor(year)} CE`)

const orders = {
  history: {
    label: 'By historical era',
    list: games.filter((game) => settings[game.slug]).sort((a, b) => settings[a.slug][0] - settings[b.slug][0]),
  },
  release: {
    label: 'By release date',
    list: [...games].sort((a, b) => releaseDate(a) - releaseDate(b)),
  },
}

const Entry = ({ game, order }) => {
  const cast = useMemo(() => [...assassinsIn(game), ...templarsIn(game)], [game])
  const [year, place] = settings[game.slug] ?? []

  return (
    <li className={styles.entry}>
      <p className={styles.when}>{order === 'history' ? formatYear(year) : releaseDate(game).getFullYear()}</p>
      <h2 className={styles.title}>
        <Link to={`/acgames/${game.slug}`}>{game.title}</Link>
      </h2>
      <p className={styles.where}>{place ?? game.settingInfo}</p>
      {cast.length > 0 && (
        <ul className={styles.cast}>
          {cast.slice(0, FEATURED).map((character) => (
            <li key={character.slug}>
              <Link to={`/${character.faction === 'assassins' ? 'assassins' : 'templars'}/${character.slug}`}>{character.name}</Link>
            </li>
          ))}
          {cast.length > FEATURED && <li>and {cast.length - FEATURED} more</li>}
        </ul>
      )}
    </li>
  )
}

const Timeline = () => {
  const [order, setOrder] = useState('history')

  return (
    <PageLayout title="Timeline" description="The Assassin's Creed series in historical and release order.">
      <div className={pageStyles.page}>
        <PageHeader eyebrow="Through the ages" title="Series timeline" intro="Follow the series through history, or in the order the games came out." />
        <div className={styles.switch} role="group" aria-label="Order">
          {Object.entries(orders).map(([key, { label }]) => (
            <button key={key} type="button" aria-pressed={key === order} onClick={() => setOrder(key)}>
              {label}
            </button>
          ))}
        </div>
        <ol className={styles.list}>
          {orders[order].list.map((game) => (
            <Entry key={game.slug} game={game} order={order} />
          ))}
        </ol>
      </div>
    </PageLayout>
  )
}

export default Timeline
