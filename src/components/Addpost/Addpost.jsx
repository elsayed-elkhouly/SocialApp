import { useMutation, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import React, { useRef, useState } from 'react'
import toast from 'react-hot-toast'

const Addpost = () => {

  const queryQclient= useQueryClient()
  const [imge, setImmge] = useState(null)
   const [dataimg, setData] = useState(null)
  const textpost = useRef("")
  
  const imgpost = useRef("")
  
  function handelIamge() {
    const src = URL.createObjectURL(imgpost.current.files[0])
    setImmge(src)
    setData(imgpost.current.files[0])
  }
  function Adddata() {
    
    const formdata=new FormData()
     if(textpost.current.value != ""){
      formdata.append("body",textpost.current.value)
      console.log(formdata,"1");
      
      textpost.current.value=""
    }
     if(dataimg != ""){
      formdata.append("image",dataimg)
      setData("")
      
    }
    
    return axios.post("https://linked-posts.routemisr.com/posts",formdata,{
      headers:{
        token:localStorage.getItem("token")
      }
    })
    
  }


  
  function deletImage(){
    setImmge(null),
    imgpost.current="",
    setData("")
  }
const {mutate} = useMutation({
 mutationFn:Adddata,
 onSuccess:(data)=>{console.log(data.data.message);
  toast.success(data.data.message);
  queryQclient.invalidateQueries({
    queryKey:["userpost"],
  }),
  setData(""),
  setImmge(null)
  
 },
 onError:(error)=>{console.log(error);
 }
 })


  return (

    <>
      {/* You can open the modal using document.getElementById('ID').showModal() method */}
      <button className="btn rounded-2xl bg-primary" onClick={() => document.getElementById('my_modal_3').showModal()}>Add post</button>
      <dialog id="my_modal_3" className="modal">
        <div className="modal-box relative p-0">

          {/* header */}
          <header className=' bg-black absolute top-0 w-full py-2'>
            <h3 className="font-bold text-lg text-center "> create new post</h3>
          </header>
          {/* textarea */}
          <div className='mt-10 mb-5 p-5'><textarea ref={textpost}
            placeholder="body post" className="textarea textarea-body w-full  "></textarea></div>

          {/* image */}
   
          {imgpost.current?.files? <div className='w-full p-5 relative '>
            <i onClick={deletImage} className="fa-solid fa-xmark text-white absolute end-5 top-0 cursor-pointer"></i>
            <img src={imge} alt="" className='w-full' /></div> : <div className=' image'>
            <div className="flex items-center justify-center w-full mb-5 p-5">
              <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50  dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <svg className="w-8 h-8 mb-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2" />
                  </svg>
                  <p className="mb-2 text-sm text-gray-500 dark:text-gray-400"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">SVG, PNG, JPG or GIF (MAX. 800x400px)</p>
                </div>

                <input id="dropzone-file" type="file" className="hidden" ref={imgpost} onChange={handelIamge} />
              </label>
            </div>

          </div>}


          <form method="dialog" className='p-5'>
            <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2 overflow-auto">✕</button>

            <button onClick={mutate} className="btn btn-outline p-5">send</button>
          </form>
        </div>
      </dialog>










    </>)
}

export default Addpost