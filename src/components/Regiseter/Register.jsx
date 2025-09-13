import { zodResolver } from '@hookform/resolvers/zod'
import axios from 'axios'
import React from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import * as z from 'zod'

const Register = () => {
 const navigate = useNavigate()



  const schame = z.object({
    name: z.string().min(3, "min lentgh 3").max(15, "max lentgh 15"),
    email: z.email("invailed email"),
    password: z.string().regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, "vailed password"),
    rePassword: z.string().regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, "vailed repassword"),
    dateOfBirth: z.coerce.date().refine(function (value) {
      const currentDate = new Date().getFullYear();
      const userdate = value.getFullYear();
      if (currentDate - userdate >= 18) {
        return true;
      } return false
    }, "must >18"),
    gender: z.enum(["male" , "female"])
  }).refine(function(value){
    if(value.password === value.rePassword){
      return true


    }
    return false
  },{
  message: "Passwords don't match",
  path: ["rePassword"], // عشان يربط المسج بالـ rePassword field
})
  

  const { handleSubmit, register, formState: { errors } } = useForm({
    // defaultValues: {
    //   name: "",
    //   email: "",
    //   password: "",
    //   rePassword: "",
    //   dateOfBirth: "",
    //   gender: "",
    // },


    resolver: zodResolver(schame)
  })


async function Signup(values) {
 
   try{
      const {data} =await axios.post("https://linked-posts.routemisr.com/users/signup",values)
    console.log(data);
     toast.success(data.message)
     navigate("/login")
  }
    
    catch(e){
     toast.error(e.response.data.error)
    
    
    }
  }
  return (
    <section className=" my-10 p-10 w-1/2 mx-auto shadow-blue-600 shadow-2xl" >
      <h2 className='text-center mb-10'>register form </h2>
      <form onSubmit={
        handleSubmit(Signup)
      }>

        {/*  input name */}
        <input type="text" placeholder="enter your name" className="input input-primary w-full mb-8 " id='name'{...register("name")} />
        {errors.name && (<p className='pb-5  text-red-600'>{errors?.name?.message} </p>)}

        {/*  input email */}
        <input type="email" placeholder="enter your email" className="input input-primary w-full mb-8" id='email'{...register("email")} />
        {errors.email && (<p className='pb-5  text-red-600'>{errors?.email?.message} </p>)}

        {/*  input password */}
        <input type="password" placeholder="enter your password" className="input input-primary w-full mb-8" id='password'{...register("password")} />
        {errors.password && (<p className='pb-5  text-red-600'>{errors?.password?.message} </p>)}

        {/*  input rePassword */}
        <input type="password" placeholder="enter your password" className="input input-primary w-full mb-8" id='rePassword'{...register("rePassword")} />
        {errors.rePassword && (<p className='pb-5  text-red-600'>{errors?.rePassword?.message} </p>)}

        {/*  input dateOfBirth */}
        <input type="date" placeholder="enter your date" className="input input-primary w-full mb-8" id='dateOfBirth' {...register("dateOfBirth")} />
        {errors.dateOfBirth && (<p className='pb-5  text-red-600'>{errors?.dateOfBirth?.message} </p>)}

        <div className="dec">

          {/*  input of female */}
          <input type="radio" name="gender" className="radio radio-primary ms-3 " id='female'{...register("gender")} value="female" />
          <label htmlFor="female"> female</label>
          {/*  input of male */}
          <input type="radio" name="gender" className="radio radio-primary ms-3" id='male'{...register("gender")} value="male" />
          <label htmlFor="male"> male</label>


        </div>

        {/*  button form */}
        <button className="btn btn-outline btn-primary my-6" type='submit'>submit</button>

      </form>

    </section>
  )
}

export default Register