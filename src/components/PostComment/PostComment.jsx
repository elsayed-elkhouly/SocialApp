import { useMutation, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { useLocation } from 'react-router-dom'

 const PostComment = ({id}) => {
    const [contnet, setontnet] = useState("")
  const {pathname} = useLocation()
  console.log(pathname);
  
 const queryClient = useQueryClient()
function creatcomment(){

   const value ={
        "content": contnet,
        "post":id
      }
  return   axios.post("https://linked-posts.routemisr.com/comments",value,{
         headers:{
           token: localStorage.getItem("token")
         }
        }
      )
}



const {isPending,mutate} = useMutation({
mutationFn:creatcomment,
onSuccess:(data)=>{
  toast.success(data.data.message);
  if(pathname == "/"){
    queryClient.invalidateQueries({
      queryKey: ["posts",id],
    });
  }else if(pathname.includes("/PostDetails")){
    queryClient.invalidateQueries({
       queryKey: ["posts",id],
    });

  }else if(pathname.includes("/profile")){
  queryClient.invalidateQueries({
       queryKey:["userpost"],
      })
  }
  setontnet("")
},




})




  return (
    <div className="join !w-full mt-2.5">
  <div className='!w-full'>
    <label className="input !w-full join-item">
    
      <input type="text" placeholder="Comment" className='!w-full ' value={contnet} onChange={(e)=>{setontnet(e.target.value)}}/>
    </label>
  </div>
  <button onClick={mutate} className="btn btn-primary join-item">
    {isPending?<i className='fa-solid fa-spinner fa-spin  text-white'></i>:<i className="fa-solid fa-paper-plane fa-rotate-by" ></i>}
  </button>
</div>
  )
} 

export default PostComment