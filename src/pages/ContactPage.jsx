import PageLayout from '../components/PageLayout/PageLayout'
import PageHeader from '../components/PageHeader/PageHeader'
import ContactLinks from '../features/contact/ContactLinks'
import pageStyles from '../components/CatalogGrid/CatalogPage.module.css'

const ContactPage = () => (
  <PageLayout title="Contact" description="Get in touch with the developer of Hidden Ones.">
    <div className={pageStyles.page}>
      <PageHeader
        eyebrow="Contact"
        title="Get in touch"
        intro="Questions, feedback or a bug to report? Reach the developer through any of these."
      />
      <ContactLinks />
    </div>
  </PageLayout>
)

export default ContactPage
