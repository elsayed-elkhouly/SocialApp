import Post from '../Post/Post'
import axios from 'axios'
import { useQuery } from '@tanstack/react-query'
import Addpost from '../Addpost/Addpost'

const Home = () => {
  function getAllPosts() {
    return axios.get("https://linked-posts.routemisr.com/posts?limit=50",
      {
        headers: {
          token: localStorage.getItem("token")
        }
      }
    )

  }
  const { data, isLoading } = useQuery({
    queryKey: ["Allposts"],
    queryFn: getAllPosts,
  })

  if (isLoading) {
    return <div className='h-screen flex justify-center items-center'>
      <i className='fa-solid fa-spinner fa-spin fa-7x text-white'></i>
    </div>

  }

  return (
    <>
      <div className=' flex justify-center items-center'><Addpost /></div>
      {data.data.posts.map(function (post, idx) { return <Post key={idx} post={post} /> })}
    </>
  )
}

export default Home