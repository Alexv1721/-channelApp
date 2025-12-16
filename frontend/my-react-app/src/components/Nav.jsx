import React from 'react'
import '../styles/Nav.css'
import { useNavigate } from 'react-router-dom'
const Nav = () => {
  const nav=useNavigate('')
  return (
    <div className='nav'>
<div className='mnav'>
    
<div className="home" onClick={()=>nav('/')}>
     <center>   <img src="/chat.webp" alt="" className='nav-img' /></center>
   <center>     <div>Chat</div></center>
      </div>

      <div className="mychannel"  onClick={()=>nav('/create')}>
      <center>  <img src="/tv.webp" className='nav-img' alt="" /></center>
   <center>     <div> Your<br /> Channels</div></center>
      </div>

      <div className="search"  onClick={()=>nav('/search')}>
<center>      <img src="/ser.png" className='nav-img' alt="" /></center>
  <center>    <div>Search</div></center>
      </div>
</div>

      <div className="profile"  onClick={()=>nav('/profile')}>
<center>      <img src="/pro.png" className='nav-img' alt="" /></center>
<center>      <div>Profile</div></center>
      </div>


    </div>
  )
}

export default Nav
