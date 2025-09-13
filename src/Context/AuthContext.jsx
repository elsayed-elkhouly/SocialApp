import React, { createContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'



export const authContext = createContext()

const AuthContextProvider = ({ children }) => {
  const [token, setToken] = useState(null)
  function inserttoken(tkn) {
    setToken(tkn)
  }
 function Logout(){
  localStorage.removeItem("token")
  setToken(null)
  
 }
useEffect(function(){
  if(localStorage.getItem("token") != null){
    setToken(localStorage.getItem("token"))
  }
})

  return (
    <authContext.Provider value={{
      inserttoken,
      token,
      Logout
    }}>{children}</authContext.Provider >
  )
}

export default AuthContextProvider