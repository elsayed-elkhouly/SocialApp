import React from 'react'

const UserInfo = ({name,date,src,del}) => {
  return (
      <div className='header flex justify-between items-center'>
<div className='flex '>
    <div className="avatar me-3">
  <div className="w-13 rounded-full">
    <img src={src}/>
  </div>
</div>
<div>
    <h2>{name}</h2>
    <p>{date}</p>
</div>
</div>
<div>
<i onClick={del} className="fa-solid fa-ellipsis cursor-pointer"></i>
</div>

        </div>
  )
}

export default UserInfo