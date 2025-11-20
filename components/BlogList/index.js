import {Component} from 'react'
import './index.css'
import Loader from 'react-loader-spinner'
import BlogItem from '../BlogItem'

class BlogList extends Component {
  state = {blogData: [], isLoading: true}

  componentDidMount() {
    this.getBlogData()
  }

  getBlogData = async () => {
    const response = await fetch('https://apis.ccbp.in/blogs')
    const data = await response.json()
    const updatedDate = data.map(each => ({
      id: each.id,
      title: each.title,
      imageUrl: each.image_url,
      avatarUrl: each.avatar_url,
      topic: each.topic,
      author: each.author,
    }))
    this.setState({blogData: updatedDate, isLoading: false})
  }

  render() {
    const {blogData, isLoading} = this.state
    return (
      <div className="blog-list-container">
        {isLoading ? (
          <div data-testid="loader">
            <Loader type="TailSpain" color="00bfff" height={50} width={50} />
          </div>
        ) : (
          blogData.map(each => <BlogItem key={each.id} blogData={each} />)
        )}
      </div>
    )
  }
}
export default BlogList
