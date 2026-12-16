import Navbar from '../Navbar/Navbar'
import Footer from '../Footer/Footer'
import ScrollToTop from '../ScrollToTop/ScrollToTop'
import SkipLink from '../SkipLink/SkipLink'
import BackToTop from '../BackToTop/BackToTop'
import PageTitle from '../PageTitle/PageTitle'
import styles from './PageLayout.module.css'

const PageLayout = ({ children, title, description }) => (
  <div className={styles.layout}>
    <PageTitle title={title} description={description} />
    <SkipLink />
    <ScrollToTop />
    <Navbar />
    <main id="main" tabIndex={-1} className={styles.main}>
      {children}
    </main>
    <Footer />
    <BackToTop />
  </div>
)

export default PageLayout
