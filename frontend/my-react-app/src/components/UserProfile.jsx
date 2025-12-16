import React, { useState } from 'react';
import '../styles/UserProfile.css'; // Import the CSS file for styling
import axios from 'axios';
// import PopupMessage from './opupMessage'
// import { ToastContainer } from 'react-toastify';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
const UserProfile = ({ username, email, onLogout }) => {
const [user,setuser]=useState({username:'',email:''})
const nav=useNavigate('')
useEffect(()=>{
    async function valid() {
     try{
      const res=await axios.get('http://localhost:5000/user/user',{headers:{Authorization:localStorage.getItem('ctoken')}})
   console.log(res.data.data,'hesd');
setuser({username:res.data.data.username,email:res.data.data.email})
     }
     catch(err){
   
     }
    }
    valid()
  },[])
  function handlelogout(){
localStorage.removeItem('ntoken')
PopupMessage({ message: 'Logout ', type: 'warn' });
setTimeout(() => {
  nav('/login')
}, 2000);
  }
    return (
    <div className="user-profile-container">
      <div className="user-profile-card">
        <h2 className="user-profile-title">User Profile</h2>
        <div className="user-profile-info">
          <p><strong>Username:</strong> {user.username}</p>
          <p><strong>Email:</strong> {user.email}</p>
        </div>
        <button  className="user-profile-logout-btn" onClick={handlelogout}>Logout</button>
      </div>
      {/* <ToastContainer/> */}
    </div>
  );
};

export default UserProfile;
