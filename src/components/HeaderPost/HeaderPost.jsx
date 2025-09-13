import { jwtDecode } from "jwt-decode"

const HeaderPost = ({ name, date, src, del, postid ,isloding}) => {


    const { user: userid } = jwtDecode(localStorage.getItem("token"))

    return (
        <div className='header flex justify-between items-center'>
            <div className='flex '>
                <div className="avatar me-3">
                    <div className="w-13 rounded-full">
                        <img src={src} />
                    </div>
                </div>
                <div>
                    <h2>{name}</h2>
                    <p>{date}</p>
                </div>
            </div>
            {userid === postid ? <div className="dropdown dropdown-end">
  <div tabIndex={0} role="button" > <i  className="fa-solid fa-ellipsis cursor-pointer"></i></div>
  <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm ">
    <li><button  onClick={del}>{isloding?<i className="fa-solid fa-spin fa-spinner fa"></i>:"Delete"}</button></li>
    <li><button>Update</button></li>
  </ul>
</div> : ""}
 
        </div>
    )
}

export default HeaderPost