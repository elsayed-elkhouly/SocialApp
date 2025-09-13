import axios from 'axios'
import React, { useContext } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import * as z from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import toast from 'react-hot-toast'
import { authContext } from '../../Context/AuthContext'

// const {inserttoken} = useContext(authContext)

const ChangePassword = () => {
const {inserttoken} = useContext(authContext)
  const navigate = useNavigate()



  const schame = z.object({
  
    
    password: z.string().regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, "vailed password"),
    newPassword: z.string().regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, "vailed password"),
    

})
  

  const { handleSubmit, register, formState: { errors } } = useForm({
    defaultValues: {
      password: "",
      newPassword:""
    },


    resolver: zodResolver(schame)
  })


async function Signup(values) {
 
  try {
     const {data}= await axios.patch("https://linked-posts.routemisr.com/users/change-password",values,{
       headers:{
        token:localStorage.getItem("token")
      }
    }
    
)

console.log(data);
toast.success(data.message),
localStorage.setItem("token",data.token),
inserttoken(data.token)




} catch (e) {
    toast.error(e.response.data.error)
}
console.log(localStorage.getItem("token"));



  }
  return (
    <section className=" my-10 p-10 w-1/2 mx-auto shadow-blue-600 shadow-2xl" >
      <h2 className='text-center mb-10'>ChangePassword form </h2>
      <form onSubmit={
        handleSubmit(Signup)
      }>

      
        {/*  input email */}
        <input type="password" placeholder="enter your Password" className="input input-primary w-full mb-8" id='password'{...register("password")} />
        {errors.password && (<p className='pb-5  text-red-600'>{errors?.password?.message} </p>)}

        {/*  input password */}
        <input type="password" placeholder="enter your newPassword" className="input input-primary w-full mb-8" id='newPassword'{...register("newPassword")} />
        {/* {errors.newPassword && (<p className='pb-5  text-red-600'>{errors?.newPassword?.message} </p>)} */}

     
        

        {/*  button form */}
        <button className="btn btn-outline btn-primary my-6" type='submit'>ChangePassword</button>

      </form>

    </section>
  )
}

export default ChangePassword