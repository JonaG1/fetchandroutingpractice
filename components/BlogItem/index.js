import './index.css'
import {Link} from 'react-router-dom'

const BlogItem = props => {
  const {blogData} = props
  const {id, title, topic, imageUrl, avatarUrl, author} = blogData

  return (
    <Link to={`/blogs/${id}`} className="blog-item-link">
      <div className="item-container">
        <img src={imageUrl} alt="itemImage" className="item-image" />
        <div className="item-info">
          <p className="item-topic">{title}</p>
          <p className="item-title">{topic}</p>
          <div className="author-info">
            <img src={avatarUrl} alt="avatar_image" className="avatar" />
            <p className="author-name">{author}</p>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default BlogItem
