import { Link } from 'react-router-dom'

const GameCard = ({ game }) => (
  <div className="ac-game">
    <div className="image-container">
      <img className="poster" src={game.cardPoster ?? game.poster} alt={`${game.cardTitle ?? game.title} poster`} />
      <Link to={`/acgames/${game.slug}`}>
        <div className="hover-content">
          <h3>View Details</h3>
        </div>
      </Link>
    </div>
    <h3>{game.cardTitle ?? game.title}</h3>
    <p>{`Release Date: ${game.cardReleaseDate ?? game.releaseDate}`}</p>
  </div>
)

export default GameCard
