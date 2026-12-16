import './news.css'
import { useState } from 'react'
import PageLayout from '../../components/PageLayout/PageLayout'
import ImageViewer from '../../components/ImageViewer/ImageViewer'
import { useNews } from './useNews'

const News = () => {
  const { articles, loading, error } = useNews()
  const [selectedImage, setSelectedImage] = useState(null)

  if (loading) return <div>Loading...</div>
  if (error) return <div>{`Error: ${error.message}`}</div>

  return (
    <PageLayout title="News" description="The latest news and announcements from the Assassin's Creed world.">
      <div className="ac-news">
        <div className="header-container">
          <h1>Stay Updated with the Latest News</h1>
          <br />
          <p>Welcome to the News page of the Hidden Ones, your one-stop destination for all the latest updates, announcements, and insights from the world of Assassin&apos;s Creed. Keep up with the newest game releases, developer interviews, and event coverage.</p>
        </div>
        <div className="news-content">
          <ul>
            {articles.map((article) => (
              <li key={article.url}>
                <h2>{article.title}</h2>
                {article.urlToImage && (
                  <div onClick={() => setSelectedImage(article.urlToImage)}>
                    <img src={article.urlToImage} alt={article.title} style={{ width: '300px' }} />
                  </div>
                )}
                <p>{article.description}</p>
                <a href={article.url} target="_blank" rel="noopener noreferrer">Read more</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <ImageViewer src={selectedImage} onClose={() => setSelectedImage(null)} />
    </PageLayout>
  )
}

export default News
