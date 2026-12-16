import PageLayout from '../../components/PageLayout/PageLayout'
import PageHeader from '../../components/PageHeader/PageHeader'
import Skeleton from '../../components/Skeleton/Skeleton'
import pageStyles from '../../components/CatalogGrid/CatalogPage.module.css'
import { useNews } from './useNews'
import styles from './News.module.css'

const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' })

const formatDate = (value) => {
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? null : dateFormat.format(date)
}

const ArticleCard = ({ article }) => {
  const date = formatDate(article.publishedAt)

  return (
    <li className={styles.card}>
      {article.urlToImage ? (
        <img className={styles.image} src={article.urlToImage} alt="" loading="lazy" decoding="async" />
      ) : (
        <div className={styles.image} aria-hidden="true" />
      )}
      <div className={styles.body}>
        <p className={styles.meta}>
          {article.source?.name}
          {article.source?.name && date && ' · '}
          {date && <time dateTime={article.publishedAt}>{date}</time>}
        </p>
        <h2 className={styles.title}>
          <a className={styles.link} href={article.url} target="_blank" rel="noopener noreferrer">
            {article.title}
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </h2>
        {article.description && <p className={styles.excerpt}>{article.description}</p>}
      </div>
    </li>
  )
}

const SkeletonCard = () => (
  <li className={styles.card}>
    <Skeleton className={styles.image} />
    <div className={styles.body}>
      <Skeleton className={styles.skeletonMeta} />
      <Skeleton className={styles.skeletonTitle} />
      <Skeleton className={styles.skeletonLine} />
      <Skeleton className={styles.skeletonLine} />
    </div>
  </li>
)

const News = () => {
  const { articles, loading, error, reload } = useNews()
  const visible = articles.filter((article) => article.title !== '[Removed]')
  const missingKey = !import.meta.env.VITE_NEWS_API_KEY

  let content
  if (loading) {
    content = (
      <ul className={styles.grid} aria-busy="true">
        {Array.from({ length: 6 }, (_, index) => (
          <SkeletonCard key={index} />
        ))}
      </ul>
    )
  } else if (error) {
    content = (
      <div className={pageStyles.empty} role="alert">
        <p>{error.message}</p>
        {missingKey && <p>News needs an API key. See the README.</p>}
        <button type="button" className={pageStyles.clear} onClick={reload}>
          Try again
        </button>
      </div>
    )
  } else if (visible.length === 0) {
    content = (
      <div className={pageStyles.empty}>
        <p>No news articles found right now. Check back soon.</p>
      </div>
    )
  } else {
    content = (
      <ul className={styles.grid}>
        {visible.map((article) => (
          <ArticleCard key={article.url} article={article} />
        ))}
      </ul>
    )
  }

  return (
    <PageLayout title="News" description="The latest news and announcements from the Assassin's Creed world.">
      <div className={pageStyles.page}>
        <PageHeader
          eyebrow="News"
          title="Latest from the Brotherhood"
          intro="Game releases, developer interviews and event coverage from the world of Assassin&apos;s Creed."
        />
        {content}
      </div>
    </PageLayout>
  )
}

export default News
