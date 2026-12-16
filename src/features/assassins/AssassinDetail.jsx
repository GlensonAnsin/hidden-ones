import './assassinDetail.css'
import PageLayout from '../../components/PageLayout/PageLayout'
import BackButton from '../../components/BackButton/BackButton'
import ContentBlocks from '../../components/ContentBlocks/ContentBlocks'

const AssassinDetail = ({ assassin }) => (
  <PageLayout title={assassin.name} description={`Biography of ${assassin.name}, from the Assassin's Creed universe.`}>
    <div className="assassins-container">
      <BackButton to="/assassins" />
      <div className="assassin-poster-detail-container">
        <div className="assassin-poster-container">
          <img className="assassin-poster" src={assassin.poster} alt={assassin.name} />
        </div>
        <div className="assassin-details-container">
          <h2>{assassin.name}</h2>
          <br />
          <h4>{`Born: ${assassin.born}`}</h4>
          <h4>{`Died: ${assassin.died}`}</h4>
          <h4>{`Affiliation: ${assassin.affiliation}`}</h4>
          <h4>{`Rank: ${assassin.rank}`}</h4>
        </div>
      </div>
      <br />
      <div className="biography-container">
        <h3>Biography</h3>
        <ContentBlocks blocks={assassin.biography} />
      </div>
      <br />
    </div>
  </PageLayout>
)

export default AssassinDetail
