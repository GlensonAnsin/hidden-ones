import './assassins.css'
import PageLayout from '../../components/PageLayout/PageLayout'
import AssassinCard from './AssassinCard'

const AssassinsList = ({ assassins }) => (
  <PageLayout title="Assassins" description="Meet the assassins of the Assassin's Creed series and read their stories.">
    <div className="assassins">
      <div className="header-container">
        <h1>Meet the Icons of <span>Assassin&apos;s Creed</span></h1>
        <br />
        <p>The Assassin&apos;s Creed series is renowned for its richly developed characters, each bringing unique stories and perspectives to the overarching narrative. Explore the lives and legacies of these iconic figures.</p>
      </div>
      {assassins.map((assassin) => (
        <AssassinCard key={assassin.slug} assassin={assassin} />
      ))}
    </div>
    <br />
  </PageLayout>
)

export default AssassinsList
