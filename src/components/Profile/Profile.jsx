import React from 'react'
import { jwtDecode } from "jwt-decode";
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import Addpost from '../Addpost/Addpost';
import Post from '../Post/Post';

const Profile = () => {


const{user:userid} = jwtDecode(localStorage.getItem("token"))

    function getuserpost(){
     return axios.get(`https://linked-posts.routemisr.com/users/${userid}/posts`,{
      headers:{
        token:localStorage.getItem("token")
      }
     })


    }
   const {data,isLoading}  =useQuery({
      queryKey:["userpost"],
      queryFn:getuserpost,
    })
 console.log(data);
 
   if(isLoading){
return <div className='h-screen flex justify-center items-center'>
    <i className='fa-solid fa-spinner fa-spin fa-7x text-white'></i>
  </div>

  }
  return (
    <>
      <div className=' flex justify-center items-center'><Addpost/></div>
    
{data.data.posts.slice().reverse().map(function(post,idx){return <Post key={idx} post={post} />})}</>
  )
}

export default Profile