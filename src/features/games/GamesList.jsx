import './games.css'
import PageLayout from '../../components/PageLayout/PageLayout'
import GameCard from './GameCard'

const GamesList = ({ games }) => (
  <PageLayout title="AC Games" description="Every Assassin's Creed game, with plot, setting, gameplay and reception.">
    <div className="ac-games">
      <div className="header-container">
        <h1>Explore the <span>Assassin&apos;s Creed</span> Series</h1>
        <br />
        <p>The Assassin&apos;s Creed series takes players on a journey through time, blending historical events with thrilling action and stealth gameplay. Each game offers a unique setting, a compelling story, and unforgettable characters. Explore the evolution of the series and discover your next adventure.</p>
      </div>
      {games.map((game) => (
        <GameCard key={game.slug} game={game} />
      ))}
    </div>
    <br />
  </PageLayout>
)

export default GamesList
