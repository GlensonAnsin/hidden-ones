import { Link } from 'react-router-dom'

const AssassinCard = ({ assassin }) => (
  <div className="assassin">
    <div className="image-container">
      <img className="poster" src={assassin.cardPoster ?? assassin.poster} alt={assassin.cardName ?? assassin.name} />
      <Link to={assassin.hasDetail ? `/assassins/${assassin.slug}` : '/assassins/'}>
        <div className="hover-content">
          <h3>View Story</h3>
        </div>
      </Link>
    </div>
    <h3>{assassin.cardName ?? assassin.name}</h3>
  </div>
)

export default AssassinCard
