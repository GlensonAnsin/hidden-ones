import './gameDetail.css'
import { Fragment, useState } from 'react'
import PageLayout from '../../components/PageLayout/PageLayout'
import BackButton from '../../components/BackButton/BackButton'
import ImageViewer from '../../components/ImageViewer/ImageViewer'
import ContentBlocks from '../../components/ContentBlocks/ContentBlocks'
import { useGameRatings } from './useGameRatings'

const SECTIONS = [
  { key: 'keyCharacters', className: 'key-characters-container', heading: 'Key Characters' },
  { key: 'plot', className: 'plot-container', heading: 'Plot' },
  { key: 'setting', className: 'setting-container', heading: 'Setting' },
  { key: 'gameplay', className: 'gameplay-container', heading: 'Gameplay' },
  { key: 'themes', className: 'themes-container', heading: 'Themes' },
  { key: 'reception', className: 'reception-container', heading: 'Reception' },
]

const RATING_ROWS = [
  ['Exceptional', 'exceptional'],
  ['Recommended', 'recommended'],
  ['Boring', 'boring'],
  ['Skip', 'skip'],
]

const GameDetail = ({ game }) => {
  const [selectedImage, setSelectedImage] = useState(null)
  const { ratings } = useGameRatings(game.rawgId)
  const hasRatings = Boolean(game.rawgId)

  return (
    <PageLayout title={game.title} description={`${game.title}: plot, setting, gameplay, themes and reception.`}>
      <div className="container">
        <BackButton to="/acgames" />
        <div className="poster-detail-container">
          <div className="poster-container">
            <img className="ac-poster" src={game.poster} alt={`${game.title} poster`} />
          </div>
          <div className="details-container">
            <h2>{game.title}</h2>
            <br />
            <h4>{`Release Date: ${game.releaseDate}`}</h4>
            <h4>{`Platform: ${game.platform}`}</h4>
            <h4>{`Size: ${game.size}`}</h4>
            <br />
            <ContentBlocks blocks={game.summary} />
          </div>
        </div>
        <br />
        <div className="content-container">
          <div className="trailer-container">
            <h3>Trailer</h3>
            <div className="video-container">
              <iframe src={`https://www.youtube.com/embed/${game.trailerId}`} title={`${game.title} trailer`}></iframe>
            </div>
          </div>
          <br />
          {SECTIONS.map(({ key, className, heading }) => (
            <Fragment key={key}>
              <div className={className}>
                <h3>{heading}</h3>
                <ContentBlocks blocks={game[key]} />
              </div>
              <br />
            </Fragment>
          ))}
          <div className="gallery-container">
            <h3>Gallery</h3>
            <div className="pic-container">
              {game.gallery.map((picture, index) => (
                <div key={picture} onClick={() => setSelectedImage(picture)} className="pic">
                  <img src={picture} alt={`${game.title} screenshot ${index + 1}`} />
                </div>
              ))}
            </div>
          </div>
          <br />
          <div className="reviews-container">
            <h3>Reviews</h3>
            <p>Reviews based on RAWG data:</p>
            <br />
            <p><b>Total Reviews: </b><span>{hasRatings ? ratings?.totalReviews : 'N/A'}</span></p>
            <br />
            <div className="reviews">
              {RATING_ROWS.map(([label, key]) => (
                <p key={key}>
                  <b>{`${label}: `}</b>
                  {hasRatings && '%'}
                  <span>{hasRatings ? ratings?.[key] : 'N/A'}</span>
                </p>
              ))}
            </div>
          </div>
          <br />
        </div>
      </div>
      <ImageViewer src={selectedImage} onClose={() => setSelectedImage(null)} />
    </PageLayout>
  )
}

export default GameDetail
