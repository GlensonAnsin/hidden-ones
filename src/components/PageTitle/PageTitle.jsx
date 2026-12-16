const PageTitle = ({ title, description }) => (
  <>
    <title>{title ? `${title} · Hidden Ones` : 'Hidden Ones'}</title>
    {description && <meta name="description" content={description} />}
  </>
)

export default PageTitle
