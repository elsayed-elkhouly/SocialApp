import React from 'react'
import UserInfo from '../UserInfo/UserInfo'
import { Link } from 'react-router-dom';
import PostComment from '../PostComment/PostComment';

import axios from 'axios';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import HeaderPost from '../HeaderPost/HeaderPost';

const Post = ({ post, ispostdetales }) => {
  // console.log(post);
  const querClient = useQueryClient()

  function deletePost() {
    return axios.delete(`https://linked-posts.routemisr.com/posts/${post.id}`, {
      headers: {
        token: localStorage.getItem("token")
      }
    })
  }
  const { mutate, isPending } = useMutation({
    mutationFn: deletePost,
    onSuccess: (data) => {
      console.log(data.data);
      querClient.invalidateQueries({
        queryKey: ["userpost"]
      })
    }
  })

  return (
    <>

      <section className='w-full md:w-2\3 lg:w-1/2 p-5 mx-auto '>
        <div className="bg-blue-900 rounded-2xl p-5   ">

          {/* header  */}
          <HeaderPost name={post?.user?.name} date={post?.createdAt} src={post?.user?.photo} del={mutate} postid={post.user._id} isloding={isPending} />
          {/* body */}
          <div className="body">
            <p className='text-center mb-4'> {post.body}</p>
            <img src={post.image} className='w-full rounded-2xl' alt="" />
          </div>
          {/* comment */}
          <div className="coment">
            {post.comments.length == 0 ? <h2 className='py-3'>No Coment</h2> : ""}
            {post?.comments.length > 0 && !ispostdetales ? <div>
              <div className=" bg-blue-700 rounded-2xl my-5 p-4 border-gray-950 border-2">
                <Link to={`/PostDetails/${post.id}`}><p className=' text-center text-blue-400 text-2xl block'> view all comment</p></Link>

                <UserInfo name={post?.comments[0]?.commentCreator?.name} date={post?.comments[0]?.createdAt} src={post?.comments[0]?.commentCreator?.photo.includes("undefined") ? "https://cdn-icons-png.flaticon.com/512/6858/6858504.png" : post?.comments[0]?.commentCreator?.photo} />
                <p className='mt-2.5'> {post?.comments[0]?.content}</p>
              </div>
            </div> : <>
              {post.comments &&
                <>
                  {post.comments.slice().reverse().map(function (post, idx) {
                    return <div key={idx} className=" bg-blue-700 rounded-2xl my-5 p-4 border-gray-950 border-2">           <UserInfo
                      name={post.commentCreator?.name} date={post?.createdAt} src={post.commentCreator?.photo.includes("undefined") ? "https://cdn-icons-png.flaticon.com/512/6858/6858504.png" : post?.commentCreator?.photo} />
                      <p className='mt-2.5'> {post.content}</p>
                    </div>
                  })}
                </>
              }
            </>}
            <PostComment id={post.id} />
          </div>
        </div>
      </section>
    </>
  )
}

export default Post