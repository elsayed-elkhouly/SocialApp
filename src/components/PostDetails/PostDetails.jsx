import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import React from 'react'
import { useParams } from 'react-router-dom'
import Post from '../Post/Post'

const PostDetails = () => {
     const {id}=  useParams()
     
    function getsinglepost() {
        return axios.get(`https://linked-posts.routemisr.com/posts/${id}`, {
            headers: {
                token: localStorage.getItem("token")
            }
        })
    }



    const { data, isLoading } = useQuery({
        queryKey: ["posts",id],
        queryFn: getsinglepost
    })
    if (isLoading) {
        return <div className='h-screen flex justify-center items-center'>
            <i className='fa-solid fa-spinner fa-spin fa-7x text-white'></i>
        </div>

    }
    console.log(data.data.post);
    

    return (<>
    
    <Post post={data.data.post} ispostdetales={true} />
    
    </>

    )
}

export default PostDetails