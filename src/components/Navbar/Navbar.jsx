import React, { useContext } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { authContext } from '../../Context/AuthContext'

const Navbar = () => {
const {token,Logout:ContextLogout}=useContext(authContext)

const navigator =useNavigate()

function Logout(){
  ContextLogout()
 navigator("/Login")
}
  return (
    
   <div className="navbar px-16 bg-base-100 shadow-sm">
  <div className="flex-1">
   {token ?  <Link to={""} className="btn btn-ghost text-xl">Linked Post</Link>:<h2 className='tex'> Login First</h2>}
  </div>
  {token?<div className="flex gap-2">
  
    <div className="dropdown dropdown-end">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
        <div className="w-10 rounded-full">
          <img
            alt="Tailwind CSS Navbar component"
            src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
        </div>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
       
        <li><Link to={"/profile"} >Profile</Link ></li>
        <li><Link to={"/ChangePassword"} >ChangePassword</Link ></li>
        <li>
          <button onClick={Logout}  >
           Log out
          </button >
        </li>
      </ul>
    </div>
  </div>: <div className="flex-none">
    <ul className="menu menu-horizontal px-1">
       <li><Link to={"/login"} >Login</Link ></li>
        <li><Link to={"/register"} >register</Link ></li>
    </ul>
  </div>}
</div>
  )
}

export default Navbar