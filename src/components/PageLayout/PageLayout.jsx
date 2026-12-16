import Navbar from '../Navbar/Navbar'
import Footer from '../Footer/Footer'
import ScrollToTop from '../ScrollToTop/ScrollToTop'

const PageLayout = ({ children, withFooter = true }) => (
  <div>
    <ScrollToTop />
    <Navbar />
    {children}
    {withFooter && <Footer />}
  </div>
)

export default PageLayout
